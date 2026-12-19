import { describe, expect, it } from "vitest";
import { CensusGeocodeClient, FallbackGeocodeClient, UtahAddressPointClient, parseUtahAddress } from "./geocode";
import { SourceShapeError, type GeocodeClient } from "./types";

/**
 * Fixture responses in the shape the Census geocoder returns.
 *
 * MATCH is a response captured from the live service on 10 October 2026 for
 * 451 S State St, Salt Lake City. Fields we do not read are kept so the
 * fixture stays a faithful sample.
 */
function respondWith(body: unknown, status = 200): typeof fetch {
  return (async () =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json" },
    })) as unknown as typeof fetch;
}

const MATCH = {
  result: {
    input: {
      address: { address: "451 S State St, Salt Lake City, UT 84111" },
      benchmark: { isDefault: true, benchmarkDescription: "Public Address Ranges - Current Benchmark", id: "4", benchmarkName: "Public_AR_Current" },
    },
    addressMatches: [
      {
        tigerLine: { side: "L", tigerLineId: "176067423" },
        coordinates: { x: -111.888147804451, y: 40.759545544294 },
        addressComponents: {
          zip: "84111",
          streetName: "STATE",
          preType: "",
          city: "SALT LAKE CITY",
          preDirection: "S",
          suffixDirection: "",
          fromAddress: "401",
          state: "UT",
          suffixType: "ST",
          toAddress: "499",
          suffixQualifier: "",
          preQualifier: "",
        },
        matchedAddress: "451 S STATE ST, SALT LAKE CITY, UT, 84111",
      },
    ],
  },
};

describe("Census geocoder", () => {
  it("reads coordinates and ZIP from a match", async () => {
    const client = new CensusGeocodeClient(respondWith(MATCH));
    const result = await client.geocode("451 S State St, Salt Lake City, UT 84111");

    expect(result).not.toBeNull();
    expect(result!.zip).toBe("84111");
    expect(result!.matchedAddress).toContain("STATE");
  });

  it("does not swap latitude and longitude", async () => {
    const client = new CensusGeocodeClient(respondWith(MATCH));
    const result = await client.geocode("anywhere");

    // Census returns x as longitude and y as latitude. Swapping puts Salt
    // Lake City in the Southern Ocean, and nothing downstream would notice.
    expect(result!.longitude).toBeCloseTo(-111.888, 3);
    expect(result!.latitude).toBeCloseTo(40.7595, 3);
    expect(result!.latitude).toBeGreaterThan(0);
    expect(result!.longitude).toBeLessThan(0);
  });

  it("reports interpolated quality, because Census cannot do better", async () => {
    const client = new CensusGeocodeClient(respondWith(MATCH));
    const result = await client.geocode("anywhere");
    expect(result!.matchQuality).toBe("interpolated");
  });

  it("returns null for no match rather than throwing", async () => {
    const client = new CensusGeocodeClient(respondWith({ result: { addressMatches: [] } }));
    expect(await client.geocode("not a real address at all")).toBeNull();
  });

  it("returns null when a match carries no ZIP, since we cannot look up a zone", async () => {
    const noZip = {
      result: {
        addressMatches: [
          { matchedAddress: "X", coordinates: { x: -111, y: 40 }, addressComponents: {} },
        ],
      },
    };
    const client = new CensusGeocodeClient(respondWith(noZip));
    expect(await client.geocode("somewhere")).toBeNull();
  });

  it("throws on a malformed envelope rather than guessing", async () => {
    const client = new CensusGeocodeClient(respondWith({ unexpected: true }));
    await expect(client.geocode("x")).rejects.toThrow(SourceShapeError);
  });

  it("throws on non-numeric coordinates", async () => {
    const bad = {
      result: {
        addressMatches: [
          {
            matchedAddress: "X",
            coordinates: { x: "-111.8", y: "40.7" },
            addressComponents: { zip: "84108" },
          },
        ],
      },
    };
    const client = new CensusGeocodeClient(respondWith(bad));
    await expect(client.geocode("x")).rejects.toThrow(SourceShapeError);
  });

  it("throws on an HTTP error", async () => {
    const client = new CensusGeocodeClient(respondWith({}, 503));
    await expect(client.geocode("x")).rejects.toThrow(/503/);
  });
});

/**
 * UTAH_POINT is a response captured from Utah's address points (UGRC) on
 * 19 December 2026 for American Fork City Hall, 51 E Main St.
 */
const UTAH_POINT = {
  features: [
    {
      attributes: { FullAdd: "51 E MAIN ST", City: "AMERICAN FORK", ZipCode: "84003" },
      geometry: { x: -111.79731814989579, y: 40.37702380730375 },
    },
  ],
};

describe("parseUtahAddress", () => {
  it("splits street, city and ZIP at the comma", () => {
    expect(parseUtahAddress("51 E Main St, American Fork UT 84003")).toEqual({ streets: ["51 E MAIN ST"], zip: "84003", cities: ["AMERICAN FORK"] });
  });

  it("reads a Utah grid address", () => {
    expect(parseUtahAddress("702 E 480 S, American Fork UT 84003")?.streets).toEqual(["702 E 480 S"]);
  });

  it("shortens words to the state's form", () => {
    expect(parseUtahAddress("51 East Main Street, American Fork, Utah 84003")?.streets).toEqual(["51 E MAIN ST"]);
  });

  it("tries every leading run of words when there is no comma", () => {
    const q = parseUtahAddress("51 E Main St American Fork UT 84003")!;
    expect(q.streets).toContain("51 E MAIN ST");
    expect(q.streets[0]).toBe("51 E MAIN ST AMERICAN FORK");
  });

  it("uses the city when there is no ZIP", () => {
    expect(parseUtahAddress("51 E Main St, American Fork, UT")).toEqual({ streets: ["51 E MAIN ST"], zip: null, cities: ["AMERICAN FORK"] });
  });

  it("drops quotes and other symbols, since the parts become a query", () => {
    expect(parseUtahAddress("51 E Main St'; DROP, American Fork 84003")?.streets).toEqual(["51 E MAIN ST DROP"]);
  });

  it("gives up without a house number", () => {
    expect(parseUtahAddress("Main St, American Fork")).toBeNull();
  });
});

describe("Utah address points", () => {
  it("returns the state's point for an exact match", async () => {
    let asked = "";
    const client = new UtahAddressPointClient((async (url: URL) => {
      asked = url.searchParams.get("where") ?? "";
      return new Response(JSON.stringify(UTAH_POINT), { status: 200 });
    }) as unknown as typeof fetch);
    const match = await client.geocode("51 E Main St, American Fork UT 84003");
    expect(asked).toBe("FullAdd IN ('51 E MAIN ST') AND ZipCode = '84003'");
    expect(match).toEqual({
      latitude: 40.37702380730375,
      longitude: -111.79731814989579,
      matchedAddress: "51 E MAIN ST, AMERICAN FORK, UT, 84003",
      zip: "84003",
      matchQuality: "interpolated",
    });
  });

  it("returns null when the state has no such address", async () => {
    expect(await new UtahAddressPointClient(respondWith({ features: [] })).geocode("1 Nowhere Rd, Lehi 84043")).toBeNull();
  });

  it("throws on an ArcGIS error, which comes with a 200", async () => {
    const client = new UtahAddressPointClient(respondWith({ error: { code: 400, message: "bad query" } }));
    await expect(client.geocode("51 E Main St, American Fork UT 84003")).rejects.toThrow(SourceShapeError);
  });
});

describe("FallbackGeocodeClient", () => {
  const found = { latitude: 40, longitude: -111, matchedAddress: "X", zip: "84003", matchQuality: "interpolated" as const };
  const none: GeocodeClient = { geocode: async () => null };
  const hit: GeocodeClient = { geocode: async () => found };
  const down: GeocodeClient = {
    geocode: async () => {
      throw new SourceShapeError("census-geocoder", "HTTP 503");
    },
  };

  it("asks the next geocoder when the first finds nothing", async () => {
    expect(await new FallbackGeocodeClient(none, hit).geocode("a")).toBe(found);
  });

  it("asks the next geocoder when the first is down", async () => {
    expect(await new FallbackGeocodeClient(down, hit).geocode("a")).toBe(found);
  });

  it("returns null when every geocoder answered with no match", async () => {
    expect(await new FallbackGeocodeClient(none, down).geocode("a")).toBeNull();
  });

  it("throws when every geocoder failed", async () => {
    await expect(new FallbackGeocodeClient(down, down).geocode("a")).rejects.toThrow(SourceShapeError);
  });
});
