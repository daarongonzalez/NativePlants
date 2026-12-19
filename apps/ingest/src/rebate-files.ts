/**
 * Every rebate program file in data/rebates/, as the import job loads them.
 *
 * One file per program and rate: where a district pays two rates (Central
 * Utah Water and Weber Basin), each rate is its own program with its own list
 * of communities. A community belongs to exactly one program; a test checks it.
 */
import utahDwr from "../../../data/rebates/ut-landscape-incentive.json";
import cuwcd from "../../../data/rebates/ut-cuwcd-landscape.json";
import cuwcdRural from "../../../data/rebates/ut-cuwcd-landscape-rural.json";
import jvwcd from "../../../data/rebates/ut-jvwcd-lawn-replacement.json";
import wbwcd from "../../../data/rebates/ut-wbwcd-lawn-exchange.json";
import wbwcdStandard from "../../../data/rebates/ut-wbwcd-lawn-exchange-standard.json";

export const REBATE_FILES: readonly unknown[] = [utahDwr, cuwcd, cuwcdRural, jvwcd, wbwcd, wbwcdStandard];
