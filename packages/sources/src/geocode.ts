import type { GeocodeClient, GeocodeResult, MatchQuality } from "./types";
import { SourceShapeError } from "./types";

/**
 * US Census Bureau geocoder.
 *
 * Chosen over a commercial geocoder for three reasons: it is public domain, it
 * needs no API key, and it shares data lineage with the other federal sources
 * this product reads. US-only, which matches V1 scope exactly.
 *
 * NOT YET VERIFIED AGAINST A LIVE RESPONSE. The parsing below is written to
 * the documented shape; the build environment's egress policy blocks
 * geocoding.geo.census.gov, so the first real call is the first test of these
 * field paths. Run `pnpm --filter @np/sources test` plus one manual call
 * before trusting it in production.
 */

const ENDPOINT = "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress";

/**
 * Default fetch, wrapped rather than passed bare.
 *
 * `= fetch` captures the global function without its binding, so calling it as
 * `this.fetchImpl(...)` sets `this` to the instance and the Workers runtime
 * throws "Illegal invocation: function called with incorrect `this` reference".
 * It works in Node, which is more forgiving, so this only shows up in
 * production — it took out all 67 ZIPs on the first real ingestion run.
 */
const defaultFetch: typeof fetch = (...args) => fetch(...args);

/**
 * Census matches are ALWAYS interpolated, never rooftop.
 *
 * The service works by finding the street segment containing the address
 * range and interpolating a position along it — that is what the `tigerLine`
 * and `side` fields in every response describe. It does not hold building
 * footprints, so it cannot produce a rooftop-accurate point, and pretending
 * otherwise would make `matchQuality` a field that always says the same thing
 * while implying it varies.
 *
 * Which leaves `"rooftop"` meaning exactly one thing in this system: a pin the
 * gardener placed themselves. They know which part of the yard they mean, and
 * dragging the pin genuinely earns higher confidence than anything we can
 * derive from a street address.
 */
const CENSUS_MATCH_QUALITY: MatchQuality = "interpolated";

function zipFrom(match: Record<string, unknown>): string | null {
  const components = match["addressComponents"];
  if (!components || typeof components !== "object") return null;
  const zip = (components as Record<string, unknown>)["zip"];
  return typeof zip === "string" && /^\d{5}$/.test(zip) ? zip : null;
}

export class CensusGeocodeClient implements GeocodeClient {
  constructor(private readonly fetchImpl: typeof fetch = defaultFetch) {}

  async geocode(address: string): Promise<GeocodeResult | null> {
    const url = new URL(ENDPOINT);
    url.searchParams.set("address", address);
    url.searchParams.set("benchmark", "Public_AR_Current");
    url.searchParams.set("format", "json");

    const response = await this.fetchImpl(url, {
      headers: { accept: "application/json" },
    });

    if (!response.ok) {
      throw new SourceShapeError("census-geocoder", `HTTP ${response.status}`);
    }

    const body = (await response.json()) as Record<string, unknown>;
    const result = body["result"];
    if (!result || typeof result !== "object") {
      throw new SourceShapeError("census-geocoder", "missing result object");
    }

    const matches = (result as Record<string, unknown>)["addressMatches"];
    if (!Array.isArray(matches)) {
      throw new SourceShapeError("census-geocoder", "addressMatches is not an array");
    }

    // No match is a normal outcome for a typo, not an error.
    const first = matches[0] as Record<string, unknown> | undefined;
    if (!first) return null;

    const coordinates = first["coordinates"];
    if (!coordinates || typeof coordinates !== "object") {
      throw new SourceShapeError("census-geocoder", "match has no coordinates");
    }

    const { x, y } = coordinates as { x?: unknown; y?: unknown };
    if (typeof x !== "number" || typeof y !== "number") {
      throw new SourceShapeError("census-geocoder", "coordinates are not numeric");
    }

    const zip = zipFrom(first);
    if (!zip) {
      // Without a ZIP we cannot look up a hardiness zone, so this is a
      // failed geocode from our point of view even though Census answered.
      return null;
    }

    const matchedAddress = first["matchedAddress"];

    return {
      // Census returns x as longitude and y as latitude. Swapping these is the
      // classic silent geospatial bug — it puts Salt Lake City in Antarctica.
      longitude: x,
      latitude: y,
      matchedAddress: typeof matchedAddress === "string" ? matchedAddress : address,
      zip,
      matchQuality: CENSUS_MATCH_QUALITY,
    };
  }
}

/* ---- Utah address points ------------------------------------------------------------------- */

/**
 * Utah's official address points (UGRC), as a second geocoder.
 *
 * The Census geocoder interpolates along street segments, and its ranges miss
 * some Utah streets outright: on 19 December 2026 it found no match at all for
 * a real American Fork address on a short grid street, in any spelling, while
 * the state's address points held it. The state's list holds a point for each
 * address, so a match here is exact, not interpolated.
 *
 * The typed address is tidied into the state's form ("East" to "E", "Street"
 * to "ST") and matched exactly on the full street address, together with the
 * ZIP code when one is given, otherwise the city. Without a comma we cannot
 * tell where the street ends and the city begins, so every leading run of
 * words is tried and the longest match wins.
 */
const UGRC_ADDRESS_POINTS =
  "https://services1.arcgis.com/99lidPhWCzftIe9K/arcgis/rest/services/UtahAddressPoints/FeatureServer/0/query";

const ABBREVIATIONS: Record<string, string> = {
  NORTH: "N",
  SOUTH: "S",
  EAST: "E",
  WEST: "W",
  STREET: "ST",
  AVENUE: "AVE",
  ROAD: "RD",
  DRIVE: "DR",
  LANE: "LN",
  COURT: "CT",
  CIRCLE: "CIR",
  BOULEVARD: "BLVD",
  PLACE: "PL",
  PARKWAY: "PKWY",
  HIGHWAY: "HWY",
  TERRACE: "TER",
  TRAIL: "TRL",
  COVE: "CV",
};

export interface UtahAddressQuery {
  /** Candidate full street addresses, in the state's form, longest first. */
  streets: string[];
  zip: string | null;
  /** Candidate city names, used only when there is no ZIP. */
  cities: string[];
}

/** Splits a typed address into what the state's address list can be asked for. Null when it cannot be. */
export function parseUtahAddress(address: string): UtahAddressQuery | null {
  // Keep only letters, digits, spaces and commas: the parts become a query, so nothing else may pass.
  const clean = address.toUpperCase().replace(/[^A-Z0-9, ]/g, " ").replace(/\s+/g, " ").trim();
  const zipMatch = /\b(\d{5})(?:\s?\d{4})?\s*$/.exec(clean);
  const zip = zipMatch ? zipMatch[1]! : null;
  let rest = zipMatch ? clean.slice(0, zipMatch.index) : clean;
  rest = rest.replace(/[ ,]*\b(UT|UTAH)\s*,?\s*$/, "").replace(/[ ,]+$/, "");

  const words = (s: string) =>
    s
      .split(/[ ,]+/)
      .filter(Boolean)
      .map((w) => ABBREVIATIONS[w] ?? w);

  let streets: string[];
  let cities: string[];
  const comma = rest.indexOf(",");
  if (comma >= 0) {
    streets = [words(rest.slice(0, comma)).join(" ")];
    const city = words(rest.slice(comma + 1)).join(" ");
    cities = city ? [city] : [];
  } else {
    const all = words(rest).slice(0, 12);
    streets = [];
    cities = [];
    for (let n = all.length; n >= 2; n--) {
      streets.push(all.slice(0, n).join(" "));
      if (n < all.length) cities.push(all.slice(n).join(" "));
    }
  }
  streets = streets.filter((s) => /^\d/.test(s));
  if (streets.length === 0 || (!zip && cities.length === 0)) return null;
  return { streets, zip, cities };
}

const quote = (s: string) => `'${s.replace(/'/g, "''")}'`;

export class UtahAddressPointClient implements GeocodeClient {
  constructor(private readonly fetchImpl: typeof fetch = defaultFetch) {}

  async geocode(address: string): Promise<GeocodeResult | null> {
    const query = parseUtahAddress(address);
    if (!query) return null;

    const place = query.zip ? `ZipCode = ${quote(query.zip)}` : `City IN (${query.cities.map(quote).join(", ")})`;
    const url = new URL(UGRC_ADDRESS_POINTS);
    url.searchParams.set("where", `FullAdd IN (${query.streets.map(quote).join(", ")}) AND ${place}`);
    url.searchParams.set("outFields", "FullAdd,City,ZipCode");
    url.searchParams.set("returnGeometry", "true");
    url.searchParams.set("outSR", "4326");
    url.searchParams.set("f", "json");

    const response = await this.fetchImpl(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(8_000) });
    if (!response.ok) throw new SourceShapeError("ugrc-address-points", `HTTP ${response.status}`);
    const body = (await response.json()) as Record<string, unknown>;
    // ArcGIS reports errors with a 200 and an `error` object.
    if (body["error"]) throw new SourceShapeError("ugrc-address-points", JSON.stringify(body["error"]).slice(0, 200));
    const features = body["features"];
    if (!Array.isArray(features)) throw new SourceShapeError("ugrc-address-points", "features is not an array");

    type Point = { street: string; city: string; zip: string; x: number; y: number };
    const points = features.flatMap((f): Point[] => {
      const a = ((f as { attributes?: Record<string, unknown> }).attributes ?? {}) as Record<string, unknown>;
      const g = (f as { geometry?: { x?: unknown; y?: unknown } }).geometry;
      const street = typeof a["FullAdd"] === "string" ? a["FullAdd"] : "";
      const zip = typeof a["ZipCode"] === "string" ? a["ZipCode"] : "";
      if (!street || !/^\d{5}$/.test(zip) || typeof g?.x !== "number" || typeof g?.y !== "number") return [];
      return [{ street, city: typeof a["City"] === "string" ? a["City"] : "", zip, x: g.x, y: g.y }];
    });
    // The longest street wins: "702 E 480 S" over "702 E 480" when both exist.
    const best = points.sort((p, q) => q.street.length - p.street.length)[0];
    if (!best) return null;

    return {
      longitude: best.x,
      latitude: best.y,
      matchedAddress: [best.street, best.city, "UT", best.zip].filter(Boolean).join(", "),
      zip: best.zip,
      // "rooftop" is kept for a pin the gardener places (see CENSUS_MATCH_QUALITY).
      matchQuality: "interpolated",
    };
  }
}

/**
 * Asks each geocoder in turn and returns the first match. A geocoder that
 * fails is skipped, so one service being down does not stop a lookup; if every
 * one fails, the last failure is thrown.
 */
export class FallbackGeocodeClient implements GeocodeClient {
  private readonly clients: GeocodeClient[];
  constructor(...clients: GeocodeClient[]) {
    this.clients = clients;
  }

  async geocode(address: string): Promise<GeocodeResult | null> {
    let failure: unknown = null;
    let answered = false;
    for (const client of this.clients) {
      try {
        const match = await client.geocode(address);
        answered = true;
        if (match) return match;
      } catch (error) {
        failure = error;
      }
    }
    if (!answered && failure) throw failure;
    return null;
  }
}

/** The geocoder for the Wasatch Front: Census first, then Utah's own address points. */
export function wasatchGeocoder(fetchImpl?: typeof fetch): GeocodeClient {
  return new FallbackGeocodeClient(new CensusGeocodeClient(fetchImpl), new UtahAddressPointClient(fetchImpl));
}
