import { SQUARE_SQFT, type PlanLayout, type PlanPlant, type RebateCheck, type RebateRule } from "@np/shared";

/**
 * What a gardener uploads with a rebate application, besides photos: the plan
 * drawing (the plan document itself) and a short description of what replaces
 * the lawn. Utah's program asks for "a project description of what will
 * replace the lawn" (rule E1).
 *
 * The description is written in the gardener's own voice, because they send
 * it. It states only what the plan and its check support: a sentence that
 * depends on a rule appears only when that rule passed.
 *
 * Pure, no I/O.
 */

const AREA_PHRASES: Record<PlanLayout["areaKind"], string> = {
  front: "our front yard",
  back: "our backyard",
  park_strip: "the park strip in front of our home",
};

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export interface ProjectDescriptionInput {
  layout: PlanLayout;
  check: RebateCheck;
  /** The plants the plan uses, for their scientific names. */
  plants: readonly PlanPlant[];
  /** The program's rules, to find which outcome belongs to which check. */
  rules: readonly Pick<RebateRule, "code" | "checkKey">[];
  address?: string | null | undefined;
}

/** Point-source drip: one emitter at each plant. */
export function emitterCount(check: Pick<RebateCheck, "plants">): number {
  return check.plants.reduce((sum, t) => sum + t.plantCount, 0);
}

export function projectDescription({ layout, check, plants, rules, address }: ProjectDescriptionInput): string {
  const passed = (key: string) => {
    const code = rules.find((r) => r.checkKey === key)?.code;
    return check.outcomes.some((o) => o.code === code && o.result === "pass");
  };
  const lawnSqft = layout.cells.filter((c) => c.kind === "lawn").length * SQUARE_SQFT;
  const paverSqft = layout.cells.filter((c) => c.kind === "pavers").length * SQUARE_SQFT;
  const replacedSqft = check.totalSqft - lawnSqft;
  const where = AREA_PHRASES[layout.areaKind] + (address ? ` at ${address}` : "");

  const sentences: string[] = [];
  sentences.push(
    `We plan to replace ${fmt(replacedSqft)} sq ft of lawn in ${where} with water-wise perennial plants, mulch and drip irrigation.`,
  );
  sentences.push(`The project area measures ${layout.widthFt} by ${layout.depthFt} ft, as shown in the attached plan.`);
  if (lawnSqft > 0 && passed("lawn_width")) {
    sentences.push(`${fmt(lawnSqft)} sq ft of lawn stays, and every part of it is at least 8 ft wide.`);
  }
  if (paverSqft > 0) {
    sentences.push(`The plan includes ${fmt(paverSqft)} sq ft of pavers, which we understand is not part of the incentive.`);
  }

  const byId = new Map(plants.map((p) => [p.id, p]));
  const named = check.plants.map((t) => {
    const sci = byId.get(t.plantId)?.scientificName;
    return `${t.plantCount} ${t.commonName}${sci ? ` (${sci})` : ""}`;
  });
  const total = emitterCount(check);
  if (named.length > 0) {
    const kinds = named.length === 1 ? "one kind" : `${named.length} kinds`;
    sentences.push(`We will plant ${total} plants of ${kinds}: ${joinList(named)}.`);
  }
  if (passed("coverage")) {
    sentences.push(
      `When fully grown, the perennials will cover about ${Math.round(check.coveragePct)}% of the ground, measured by their mature width.`,
    );
  }
  if (layout.areaKind === "park_strip" && passed("park_strip_height")) {
    sentences.push("Every plant stays under 24 inches tall when fully grown, without pruning.");
  }
  sentences.push(
    "The open ground will be covered with 3 to 4 inches of mulch. No rubber mulch, artificial turf or new lawn will be added.",
  );
  sentences.push(
    "The area will be watered by drip irrigation on its own zone, separate from any sprinklers, with a filter and pressure reducer, one type of drip, and emitters of no more than 5 gallons per hour.",
  );
  return sentences.join(" ");
}

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
