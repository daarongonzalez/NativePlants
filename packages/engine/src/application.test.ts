import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { rebateProgramFileSchema, type Cell, type PlanLayout, type PlanPlant } from "@np/shared";
import { checkPlan } from "./rebate";
import { emitterCount, projectDescription } from "./application";

/** Runs against the real Utah rules. The plants are invented, not horticultural claims. */
const program = rebateProgramFileSchema.parse(
  JSON.parse(readFileSync(fileURLToPath(new URL("../../../data/rebates/ut-landscape-incentive.json", import.meta.url)), "utf8")),
);

const plant = (id: string, over: Partial<PlanPlant> = {}): PlanPlant => ({
  id,
  commonName: id,
  scientificName: `Testus ${id}`,
  matureHeightCm: 45,
  matureWidthCm: 150,
  lifeCycle: "perennial",
  plantForm: "wildflower",
  staysUnder24In: true,
  reviewStatus: "draft",
  ...over,
});

const P = (plantId: string): Cell => ({ kind: "plant", plantId });
const M: Cell = { kind: "mulch" };
const L: Cell = { kind: "lawn" };
const H: Cell = { kind: "pavers" };

function describeFor(layout: PlanLayout, plants: PlanPlant[], address?: string) {
  const check = checkPlan(program, layout, plants);
  return { check, text: projectDescription({ layout, check, plants, rules: program.rules, address }) };
}

describe("projectDescription", () => {
  // 20 x 15 ft: 12 squares, all planted with a 5 ft wide plant, so cover passes.
  const sage = plant("Sage");
  const bed: PlanLayout = { areaKind: "front", widthFt: 20, depthFt: 15, cells: Array(12).fill(P("Sage")) };

  it("says what replaces the lawn, where, and how big", () => {
    const { text } = describeFor(bed, [sage], "123 Main St, Sandy, UT");
    expect(text).toContain("replace 300 sq ft of lawn in our front yard at 123 Main St, Sandy, UT");
    expect(text).toContain("measures 20 by 15 ft");
  });

  it("names each plant with its count and scientific name", () => {
    const { check, text } = describeFor(bed, [sage]);
    expect(text).toContain(`We will plant ${emitterCount(check)} plants of one kind: 12 Sage (Testus Sage).`);
  });

  it("states the cover and the drip and mulch rules", () => {
    const { text } = describeFor(bed, [sage]);
    expect(text).toMatch(/cover about \d+% of the ground/);
    expect(text).toContain("3 to 4 inches of mulch");
    expect(text).toContain("no more than 5 gallons per hour");
  });

  it("leaves out the cover sentence when cover falls short", () => {
    const sparse: PlanLayout = { ...bed, cells: [P("Sage"), ...Array(11).fill(M)] };
    expect(describeFor(sparse, [sage]).text).not.toContain("will cover about");
  });

  it("mentions kept lawn only when it is wide enough", () => {
    // 4 columns x 3 rows: the left two columns stay lawn (10 ft wide).
    const wide: PlanLayout = { ...bed, cells: [L, L, P("Sage"), P("Sage"), L, L, P("Sage"), P("Sage"), L, L, P("Sage"), P("Sage")] };
    expect(describeFor(wide, [sage]).text).toContain("150 sq ft of lawn stays");
    // One column of lawn is a 5 ft strip, which fails the 8 ft rule.
    const narrow: PlanLayout = { ...bed, cells: [L, P("Sage"), P("Sage"), P("Sage"), L, P("Sage"), P("Sage"), P("Sage"), L, P("Sage"), P("Sage"), P("Sage")] };
    expect(describeFor(narrow, [sage]).text).not.toContain("lawn stays");
  });

  it("says pavers are not part of the incentive", () => {
    const paved: PlanLayout = { ...bed, cells: [H, ...Array(11).fill(P("Sage"))] };
    expect(describeFor(paved, [sage]).text).toContain("25 sq ft of pavers, which we understand is not part of the incentive");
  });

  it("promises park strip heights only when every plant passes", () => {
    const strip: PlanLayout = { areaKind: "park_strip", widthFt: 30, depthFt: 5, cells: Array(6).fill(P("Sage")) };
    expect(describeFor(strip, [sage]).text).toContain("under 24 inches");
    const tall = plant("Sage", { matureHeightCm: 90, staysUnder24In: false });
    expect(describeFor(strip, [tall]).text).not.toContain("under 24 inches");
  });
});
