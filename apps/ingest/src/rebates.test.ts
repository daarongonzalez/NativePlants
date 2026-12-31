import { describe, expect, it } from "vitest";
import { rebateProgramFileSchema, type RebateProgramFile } from "@np/shared";
import { REBATE_FILES } from "./rebate-files";

/**
 * The committed program files are what the import job loads. If one stops
 * matching the schema, the job would write nothing, so catch it here first.
 */
const parsed = REBATE_FILES.map((f) => rebateProgramFileSchema.safeParse(f));
const files = parsed.flatMap((p) => (p.success ? [p.data] : [])) as RebateProgramFile[];

describe.each(REBATE_FILES.map((f, i) => [(f as { code?: string }).code ?? `file ${i + 1}`, i] as const))("the %s file", (_code, i) => {
  const p = parsed[i]!;

  it("passes validation as committed", () => {
    expect(p.success ? [] : p.error.issues).toEqual([]);
  });

  it("states where it came from and when it was checked", () => {
    if (!p.success) throw new Error("invalid file");
    expect(p.data.sourceUrl).toMatch(/^https:\/\//);
    expect(p.data.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(p.data.verifiedBy.length).toBeGreaterThan(10);
  });

  it("keeps the program's own words next to every plain version", () => {
    if (!p.success) throw new Error("invalid file");
    for (const rule of p.data.rules) {
      expect(rule.sourceText.length).toBeGreaterThan(20);
      expect(rule.plainText.length).toBeGreaterThan(20);
    }
  });

  it("uses each rule code once", () => {
    if (!p.success) throw new Error("invalid file");
    const codes = p.data.rules.map((r) => r.code);
    expect(new Set(codes).size).toBe(codes.length);
  });
});

describe("the rebate files together", () => {
  it("use each program code once", () => {
    const codes = files.map((f) => f.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("send each community to one program only", () => {
    const seen = new Map<string, string>();
    const twice: string[] = [];
    for (const f of files) {
      for (const a of f.areas) {
        const key = a.communityName.toLowerCase();
        if (seen.has(key)) twice.push(`${a.communityName}: ${seen.get(key)} and ${f.code}`);
        seen.set(key, f.code);
      }
    }
    expect(twice).toEqual([]);
  });

  it("pay the rates the programs publish", () => {
    const rate = (code: string) => files.find((f) => f.code === code)?.perSqftAmount;
    expect(rate("ut-cuwcd-landscape")).toBe(3);
    expect(rate("ut-cuwcd-landscape-rural")).toBe(1.5);
    expect(rate("ut-jvwcd-lawn-replacement")).toBe(3);
    expect(rate("ut-wbwcd-lawn-exchange")).toBe(2.5);
    expect(rate("ut-wbwcd-lawn-exchange-standard")).toBe(1.25);
  });

  it("rejects a plan check with no automatic check behind it", () => {
    const f = files[0]!;
    const broken = { ...f, rules: [{ ...f.rules.find((r) => r.checkType === "plan_check")!, checkKey: null }] };
    expect(rebateProgramFileSchema.safeParse(broken).success).toBe(false);
  });
});
