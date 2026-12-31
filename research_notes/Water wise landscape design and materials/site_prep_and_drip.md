# Site preparation and drip irrigation for water-wise lawn replacement, Wasatch Front, Utah

Research date: 2026-12-19. Method note: pages marked FULL were fetched and read with fetch.sh (long pages truncated by the tool at the limits noted). Pages marked SNIPPET were seen only as WebSearch snippets and are labelled so. Fetch/search summaries from WebSearch are secondary; anything marked SNIPPET should be verified before the product states it as fact.

**Pages read in full (fetch.sh OK):**
- Utah Water Savers, Division of Water Resources (DWR) program details — https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details
- Utah Water Savers, CUWCD program details — https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details
- USU, DIY Guide to Backyard Drip Irrigation (June 2025) — https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation
- USU, Preserving Trees During and After Lawn Removal (Mar 2025) — https://extension.usu.edu/cwel/research/preserving-trees-during-and-after-lawn-removal
- USU Forestry, Drip Irrigation for Trees (first ~part read; the page was long) — https://extension.usu.edu/forestry/trees-cities-towns/tree-care/drip-irrigation.php
- Utah Homeowner Landscape Resources PDF (Utah DWR, 2025), sheets #10, #11, #14, #15, #16 — https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf
- Conservation Garden Park (JVWCD), "Why Weed Barrier Fabric is a Weed" — https://conservationgardenpark.jvwcd.gov/blog/354/why-weed-barrier-fabric-is-a-weed
- CSU Extension, Xeriscaping: Retrofit Your Yard — https://extension.colostate.edu/resource/xeriscaping-retrofit-your-yard/
- Slow the Flow rebates landing page — https://slowtheflow.org/rebates/

**Fetch failures / not usable:** www.localscapes.com (HTTP 000, empty) and localscapes.jvwcd.gov (proxy 403), so no Localscapes primary text; digitalcommons.usu.edu (403, so the PDF version of the USU drip guide and "Efficient Irrigation of Trees and Shrubs" were not read); planttalk.colostate.edu (403); weberbasin.gov (www. host 403); cuwcd.gov/landscape-incentive-program (404); denverwater.org lawn-replacement URL guessed (404). The USU "Maintaining a Water-wise Landscape" page (https://extension.usu.edu/laep/research/maintaining_water_wise) was fetched but only grepped, not read fully; its run-time example text was cut off, so only its search snippet is cited.

---

## 1. Rebate rules that constrain site prep and irrigation (the "hard rules" the product must encode)

### Takeaway
Both Utah Water Savers programs require a living lawn at the pre-approval visit, drip only on its own zone with a dedicated filter and pressure reducer, emitters of 5 gph or less, and 2–4 in (DWR) or 3–4 in (CUWCD) of mulch. Rebates are $2/sq ft (DWR) and $3/sq ft (CUWCD lawn replacement), and the final inspection needs working irrigation. Rules differ between the two programs, so the plan generator needs a program switch.

### Cited Findings
- Lawn must be alive at the pre-conversion visit. DWR: "Project area must be currently landscaped with a living, maintained lawn. If lawn has been killed or removed prior to a pre-conversion site visit and application approval, you are not eligible." "Do not remove any lawn until the application has been approved and the participation agreement has been completed." — [DWR details](https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details)
- CUWCD: needs "existing well-maintained, living lawn in the project area at initial site visit"; projects started or completed before the site visit and approval are ineligible. — [CUWCD details](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)
- Amounts: DWR $2.00/sq ft, max $50,000 per application, in cities with qualifying ordinances — [DWR details](https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details). CUWCD lawn replacement $3.00/sq ft, Switch to Drip $1.00/sq ft, Treebate $50/tree up to 10, $50,000 max per residential property — [CUWCD details](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details). Slow the Flow's overview says lawn replacement is $1.50–3.00/sq ft and Switch to Drip $0.50–1.00/sq ft depending on city — [Slow the Flow](https://slowtheflow.org/rebates/)
- Minimum project area 200 sq ft (aggregate allowed at CUWCD; DWR allows exemptions for isolated areas such as a parking strip). No remaining lawn strip narrower than 8 ft. — [DWR](https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details); [CUWCD](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)
- Deadlines: DWR, complete within 365 days of approval; CUWCD, within 12 months of the initial site visit. Non-compliant items can be corrected within 60 days of the final inspection or the remaining time frame, whichever is greater. — same two pages
- Inspection window: CUWCD says irrigation must be on and operational for completed-project visits, "typically unavailable between October 15th and April 15th in cities with secondary irrigation water." (Applies to the CUWCD page; the DWR page does not state this window.) — [CUWCD details](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)
- Drip rules, DWR: drip must be on a separate zone from overhead spray; existing sprinkler heads must be capped or converted to drip; emitters ≤ 5 gph; micro-sprays and bubblers not permitted; "Filter and pressure regulator must be installed with drip lines." — [DWR](https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details)
- Drip rules, CUWCD: own zone separate from overhead spray; each zone/valve has a dedicated filter and pressure reducer, accessible and visible at the final visit; each zone/valve uses only one drip type (point-source or in-line); emitters ≤ 5 gph; micro-sprays, bubblers, adjustable drip emitters and soaker hoses not permitted; irrigation must be leak-free at the final visit. — [CUWCD](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)
- Mulch depth: DWR requires all non-hardscape area covered in 2–4 in of permeable gravel, rock, shredded bark or similar. CUWCD requires 3–4 in of organic or inorganic mulch; rubber mulch not allowed. Landscape fabric is allowed but not recommended; DWR says it must be permeable if used. — [DWR](https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details); [CUWCD](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)
- Plant cover: DWR needs waterwise perennials and/or shrubs covering ≥ 50% of the area at maturity, "roughly three plants per 100 ft²"; trees may not count toward the 50%. CUWCD needs 50% perennial ground-plane cover at maturity (tree canopy, annuals, bulbs excluded) with plants in the ground. Parkstrips (CUWCD): no perennials over 24 in tall at maturity. — same two pages
- Hardscape caps (CUWCD): ≤ 50% of the front yard landscaped area and ≤ 75% of the backyard. DWR: concrete, artificial turf, pools and water features do not qualify; pavers, brick and stone permitted if the 50% plant rule is met. — same two pages
- Treebate (CUWCD): trees need ≥ 1-in caliper, ≥ 10 ft tall and wide at maturity, and drip irrigation meeting the same rules; in-line drip throughout the root zone is "strongly recommended" for trees; trees within 10 ft of a home or in parkstrips under 10 ft wide are ineligible. — [CUWCD](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)

### Inferences
- The two programs conflict on mulch depth (2–4 in DWR vs 3–4 in CUWCD). A safe default for any program is 3–4 in.
- "Drip only, own zone, filter plus pressure reducer per zone, one drip type per zone" can be modelled as hard validation rules: each zone has 1 valve, 1 filter, 1 regulator, and a single type of drip (point-source or in-line).
- Lawn must stay alive until the site visit, so the product timeline should start with apply, wait for the visit, then a signed agreement, and only then start removal.

### Gaps
- Per-city rebate rates (Salt Lake City, Sandy, Draper, West Jordan etc.) were not individually confirmed; Slow the Flow's city lookup is dynamic.
- The CUWCD qualifying filter / pressure reducer / drip example PDFs (linked on the CUWCD page, hosted on cdn.prod.website-files.com) were not fetched. The DWR page has no inspection-closure dates.

---

## 2. Lawn removal methods

### Takeaway
Utah's state guide lists four methods: sod cutter, glyphosate herbicide, solarization (summer, a few months) and cardboard plus 2–4 in of mulch (a few months). It names no single "recommended" method. USU's tree-protection guide prefers hand tools, herbicide or plastic/cardboard over heavy machinery near trees. Remove only after the rebate visit and approval.

### Cited Findings
- Utah DWR sheet #10: sod cutters are quick but "strip away organic matter that benefits your soil"; in some cases lawn and excess soil removal may be needed to reach grade, and adding compost is suggested. Nonselective herbicide such as glyphosate: "thorough results may require several weeks and multiple treatments." Chemical-free: solarization with clear plastic is "an option during the summer months, though it's not always 100% effective"; cardboard plus a 2–4 in mulch layer is another; "Both processes take a few months." — [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf)
- USU (Mar 2025): near trees, use hand tools (shovel, sod cutter, grub hoe) keeping depth minimal so fine roots stay; or herbicide, wait 7 days, mow as short as possible and reapply; or clear-plastic solarization (works best in direct sun in warm months, may take a few months, plastic must be removed afterward) or black-plastic occultation; or cardboard plus degradable materials under mulch, avoiding waxed or glossy cardboard. Removing turf in late fall through early spring gives trees an adjustment period. — [USU CWEL](https://extension.usu.edu/cwel/research/preserving-trees-during-and-after-lawn-removal)
- USU: plastic sheeting laid on the ground around trees reduces water and air to roots, and rock/gravel cover holds heat and may restrict root growth. 2–4 in of mulch should be kept 6–8 in from the trunk. — same page
- Existing trees: roots are mostly in the top ~20 in; sudden irrigation loss "effectively creates drought conditions"; USU's rough estimate is 5 gal per 1 in of trunk diameter every two weeks in summer. — same page
- Cardboard instead of fabric: Utah DWR sheet says cardboard between soil and mulch can inhibit weeds where weeds are a constant issue. — [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf)
- Landscape fabric: Conservation Garden Park (JVWCD) says woven fabric worked about one to two seasons, damages soil life, and recommends "a HEAVY coat of organic mulch 2-4” deep" instead (2–3 in for fine mulch like compost, 3–4 in for shredded bark). Fabric is still preferred beneath gravel/decomposed-granite paths. — [Conservation Garden Park](https://conservationgardenpark.jvwcd.gov/blog/354/why-weed-barrier-fabric-is-a-weed)
- CSU step one: remove plants, mulch and landscape fabric; "Be sure that any turf and weeds are completely dead or removed before proceeding." — [CSU Extension](https://extension.colostate.edu/resource/xeriscaping-retrofit-your-yard/)
- SNIPPET (not read in full): CSU's lawn-removal guidance said solarization means watering, sealing clear plastic edges and leaving it 4–8 weeks in June–August, and that bluegrass may survive, taking "a season or more." The source was planttalk.colostate.edu, which was blocked. A separate non-CSU source gave sheet mulching as 6–10 months. — WebSearch snippet results (search listing planttalk.colostate.edu/wp-content/uploads/2023/03/How-to-Remove-All-or-Part-of-Your-Lawn.pdf) — unverified
- SNIPPET: CSU weed handout says rhizomatous weeds (bermudagrass, bindweed) "may not be killed – or can move back in from borders"; University of Arizona publication AZ1371 calls glyphosate the easiest, safest chemical for bermudagrass; a Colorado extension answer says glyphosate works only on green, actively growing grass and that solarization/sheet mulching on deeply rooted species can take many months; multiple cycles are needed before planting. — https://cmg.extension.colostate.edu/wp-content/uploads/sites/59/2020/04/Handout-Weed-Management-CMG-2020.pdf, https://extension.arizona.edu/sites/extension.arizona.edu/files/pubs/az1371.pdf, https://ask.extension.org/kb/faq.php?id=805640 — unverified snippets, none Utah-specific
- SNIPPET: sod cutter rental. Home Depot-type rentals were reported in sources as roughly $50–100/day for gas-powered units (manual $20–50/day), with inconsistent and old sources; local KSL Classifieds private listings showed $65/day (Salt Lake City) and $75/day (Draper, Sandy). Note: no confirmed Salt Lake Home Depot rate. — https://classifieds.ksl.com/search/keyword/Sod%20Cutters/Rent/sort/4 and https://www.sod-prices.com/sod-tools/renting-home-depot-sod-cutter.html (snippets)

### Inferences
- No Utah source read gave a sod cutter cut depth or a Utah-specific plan for Kentucky bluegrass vs bermudagrass. Kentucky bluegrass is the common Wasatch Front turf and spreads by rhizomes; a rough working default is a cut depth of 1–2 in (typical equipment range; not sourced) — mark as an assumption in the product.
- A sensible product default: cardboard/mulch or solarization for small flat lawns without trees; sod cutter for quick jobs if the grade needs lowering (to leave room for 3–4 in of mulch at path/edge height); herbicide only if the user chooses it, given the several-weeks, multiple-pass timing.
- Because the lawn must be alive at the visit, then killed, solarization needs warm months. If approval arrives in fall or winter, the product should offer cardboard/mulch or sod cutter, or defer to spring.

### Gaps
- Sod cutter cut depth and Wasatch-specific rental price: not found in a verifiable source. Disposal (green-waste drop-off rules/fees, composting sod) for Salt Lake County: not found. Bermudagrass control in Utah (rare on the Wasatch Front but present): no Utah source found. Waiting time between herbicide and planting: only "several weeks and multiple treatments" (Utah DWR sheet).

---

## 3. Soil preparation, grading, drainage and existing sprinklers

### Takeaway
Sources disagree on amending: the Utah state guide says add compost to improve structure (and aerate compacted clay), while CSU says most drought-tolerant plants do best in leaner soil and need no amendments. No source read gave a compost quantity. The only sourced grading figure is the code minimum: 6 in of fall in the first 10 ft from the foundation.

### Cited Findings
- Utah DWR sheet #11: understand soil type (mason jar test: fill jar half with soil, add water, shake, let settle 24–48 hours); USU and BYU offer affordable lab tests of pH, nutrients and texture; "prepare it for planting by adding organic matter like compost"; for compacted clay "aerate to enhance root penetration and water flow." — [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf)
- CSU: "Most drought-tolerant plants will not require soil amendments and perform better in the long term in leaner soils"; compaction is the biggest problem; loosen with a spade/fork; do not walk on wet soil; test soil if unsure. Container natives grown in soilless mix should have the planting site amended with some organic material or have the media washed off. — [CSU Extension](https://extension.colostate.edu/resource/xeriscaping-retrofit-your-yard/)
- CSU: gravel mulch lets water drain from crowns quickly and suits many natives; weed fabric is not needed under mulch. Group plants with similar water needs in the same irrigation hydrozone. — same page
- Existing sprinklers: DWR requires heads to be capped or converted; the state sheet gives the conversion path: choose a sprinkler to convert, cap the rest on the same zone, add a pressure regulator, and for secondary water add a valve filter and flush cap at the end of each drip zone. — [DWR details](https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details); [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf)
- USU: conversion kits with a sprinkler-canister-shaped adapter (often with an internal pressure reducer) make retrofit easy; for the rebate, filter and regulator must still be clearly visible/accessible, so a buried in-canister regulator may not satisfy CUWCD (see Inferences). — [USU DIY drip guide](https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation); [CUWCD](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)
- SNIPPET: the Utah Residential Code (IRC) requires grade to fall at least 6 in within the first 10 ft of a foundation (i.e. 5%), with drains or swales where barriers prevent it, and impervious surfaces within 10 ft sloped at least 2% away. A Utah landscaping contractor page suggests 6–8 in of fall in expansive clay. — https://up.codes/viewer/utah/irc-2021/chapter/4/foundations and https://www.trucoservices.com/posts/how-to-grade-your-yard-for-proper-drainage-in-utah (snippet; contractor page is marketing)
- Rain-garden sheet in the same Utah DWR PDF mentions digging a hole 12 in deep and checking that water drains within 24 hours — [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf) (text fragment read; the full instructions were not read)

### Inferences
- Product default for alkaline clay: do not over-amend. A reasonable plan is loosening/aerating and top-dressing or lightly blending compost only for bed areas with poor structure, plus 3–4 in surface mulch. Compost quantity in cu yd per 1,000 sq ft per inch can be calculated (1 in over 1,000 sq ft = 83 cu ft ≈ 3.1 cu yd), but the recommended depth to apply was not found in a source — treat as the product's assumption.
- Grading: use 6 in drop in the first 10 ft (≈ 5%) as the minimum near the house per code; the product should flag that a sod cutter plus 3–4 in of mulch can raise final grade, so mulch should end at least a few inches below siding/ the foundation's weep screed — the latter is not sourced.
- A conversion kit with a built-in regulator hidden in a canister may fail the "visible and accessible" check; the safer plan is a standalone filter + regulator above the valve in a valve box.

### Gaps
- Compost application rate for Wasatch alkaline clay (inches or cu yd), pH figures, and any USU "don't amend" guidance: not found (Localscapes pages and digitalcommons.usu.edu PDFs unreachable). A USU-specific slope-from-house figure was not found, only the IRC code (snippet).

---

## 4. Drip layout, parts and sizing

### Takeaway
USU gives the key numbers: 10–30 psi operating pressure; 120–200 mesh filtration; ½-in blank supply tubing with ¼-in "spaghetti" lines for point-source; ½-in in-line with emitters 12–18 in apart for trees; and an emitter count by plant canopy size. The rebate's 5 gph cap is easy to satisfy with USU's 1–4 gph emitters.

### Cited Findings
- Pressure: home irrigation systems run 40–100 psi but most drip is designed for 10–30 psi; inline pressure reducers before the valve cost $10–40. — [USU DIY drip guide](https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation). Utah DWR sheet #14 also says 10–30 psi, with a pressure-reducing valve, and mainline filter, valve filters and flush caps for secondary water. — [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf)
- Filter: secondary water requires filtering; potable water is typically fine; most systems need "120–200 mesh"; disk or screen filters; inspect/clean monthly in the growing season, weekly if sediment is heavy or during spring runoff. — [USU DIY drip guide](https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation)
- Flow check: fill a 5-gal bucket from a spigot and time it; USU's example is 60 s = 300 gph; supply line size changes available flow. — same page
- Layout: ½-in blank supply tube "snaked" through the bed, spaghetti tubes with emitters to each plant; dense plantings use a grid of ½-in tubing with pressure-compensating emitters; one drip type per zone is a rebate rule. Staples every 2–3 ft. — same USU page
- Point-source vs in-line (Utah DWR sheet #14): in-line for moderate to dense beds, tubing in parallel rows at the same spacing as the tubing's emitters, perpendicular to slope, 1–4 in from hardscape edges; point-source for sparse to moderate beds, ½-in blank tubing placed 6–10 in from plants, stake it, multiple emitters on trees; trees can be ringed with in-line tubing, first circle ≥ 6 in from the trunk and rings out to the canopy. — [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf)
- Emitter table (USU Table 1; the "large trees" row is garbled in the fetched text, shown as "11-4"): flowers/small shrubs, 1–3 ft canopy: 1 emitter at 1 gph; large shrubs, 4–6 ft: 2 emitters at 2 gph; small trees, 7–10 ft: 3 emitters at 2 gph; large trees: 4–6 emitters at 2–4 gph for the 11-(14?) ft class, 6–12 emitters at 2–4 gph at 15–20 ft, and 12+ at 4 gph above 21 ft. — [USU DIY drip guide](https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation) (table reading uncertain; confirm against the PDF)
- Emitter formula: number = (plant area × 50–60% wetted) ÷ ft² wetted per emitter; USU's example is a 15-ft crown, loam, 60% wetted, 21 ft² per emitter, so 6 emitters. An average perennial in loam or clay needs one 1 gph emitter; in sand, two emitters run half as long. Emitters at the tree dripline, rings every 3–4 ft as the tree grows; add emitters over time ("very common for trees and shrubs to die 3–4 years after planting" because emitter counts weren't increased). — same page
- Design rules (USU Forestry): wet at least 50% of root area (60%+ better); each foot of elevation change shifts pressure by 0.433 psi; emitters should be above ground; use low-pressure backflow preventers on culinary water. — [USU Forestry](https://extension.usu.edu/forestry/trees-cities-towns/tree-care/drip-irrigation.php)
- Trees: ½-in pressure-compensating in-line tubing with emitters 12–18 in apart in a grid/circle, trunk kept dry, no trenching through roots; in-line tubing works under mulch, but not buried soil. — [USU CWEL tree guide](https://extension.usu.edu/cwel/research/preserving-trees-during-and-after-lawn-removal)
- Water use: peak landscape-plant need ≈ 0.25–0.30 in/day in most of Utah; turf ≈ 0.15–0.20 in/day. Conversion factor 0.623 gal per sq ft per inch. Plant factors: 1.00 groundcover/flower beds/small shrubs; 0.70 native plants in semi-arid areas and large shrubs; 0.40 established low-water natives. — [USU DIY drip guide](https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation); [USU Forestry](https://extension.usu.edu/forestry/trees-cities-towns/tree-care/drip-irrigation.php)
- USU run time arithmetic: runtime = gallons needed ÷ (emitters × gph); example one 1 gph emitter = 1 gal in 1 hour, two = 30 min. (SNIPPET from the "Maintaining a Water-wise Landscape" page, https://extension.usu.edu/laep/research/maintaining_water_wise; not read in full). The rest of the snippet cited ~0.75 in/week for established shrubs in northern Utah and a Utah DWR talk suggesting about 15 min every other day at planting — unverified.
- Utah DWR sheet #18 pointer: the "Landscape Water Requirement Tool" Google Sheet builds a schedule per hydrozone — [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf) (sheet not read).
- Winterizing, SNIPPET only: Wasatch Front irrigation firms advise blowing out in October (one says Oct 15–31, another late September), draining drip tubing and low spots, opening line ends, and removing/storing filter, regulator and timer indoors; professional blowouts quoted at $75–$250. All commercial sources with a sales interest. — https://www.trucoservices.com/posts/how-to-winterize-your-sprinkler-system-in-utah, https://www.stormsprinklers.com/guides/utah-sprinkler-winterization-guide

### Inferences
- A zone-conversion recipe consistent with rebate rules: valve (existing) > filter (120–200 mesh) > pressure regulator (≈ 15–25 psi, within 10–30) > ½-in mainline > ½-in blank laterals with ¼-in microtubing (point-source) or ½-in in-line tubing (dense beds), flush cap on each lateral end. The regulator spec within the range is the writer's pick.
- For the product's plant sizes (from USU Table 1): groundcover/perennial 1×1 gph; small shrub 1×1 gph; large shrub 2×2 gph; small tree 3×2 gph; large tree 4–6×2–4 gph or an in-line ring. All stay at ≤ 5 gph per emitter, satisfying the 5 gph cap. In-line tubing with 0.5–1.0 gph emitters at 12-in spacing also stays under the cap (USU Table 2 shows 0.5–1.0 gph).
- Canopy count: DWR's "roughly three plants per 100 ft²" implies about 22 plants for 750 sq ft and 30 for 1,000 sq ft; rebate cover is at maturity, so drip counts at planting should be fewer and the system must be revised as plants grow.
- Cannot confirm a single "Utah-standard" run schedule: derive runtime from gallons ÷ emitter flow using the USU plant factors, and prompt users to use a smart controller; do not invent minutes per week.

### Gaps
- A Utah-sourced run schedule (minutes/week by month for perennials, shrubs, trees on clay) was not obtained; USU irrigation-schedule and Landscape Water Requirement sheets (#18) were not read. Primary Utah winterizing guidance for drip (USU/water district) not found. Maximum lateral lengths (e.g. ½-in line length limits, ¼-in tubing 3–10 ft limits) were not found in any source read.

---

## 5. Typical parts list and cost, 500–1,000 sq ft conversion

### Takeaway
No Utah source gives a bill of materials. The values below are estimated from USU's regulator price ($10–40) and non-Utah snippet prices; DIY irrigation parts for one or two zones are likely a few hundred dollars. All itemised figures are inferences or low-quality snippets and need local price checks.

### Cited Findings
- USU: inline pressure reducers cost $10–40. — [USU DIY drip guide](https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation)
- USU: some sprinkler supply stores design a drip system at no cost if you buy the supplies from them. — same page
- Utah DWR: use a smart controller; Utah Water Savers offers a smart controller rebate up to $100. — [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf); [Slow the Flow](https://slowtheflow.org/rebates/)
- SNIPPET (non-Utah retail pages; low reliability): filters about $8–18 for small ones (one farm-supply list: ¾-in filter $16.95, 1-in $65.95, ¾-in 15 psi regulator ~$12.50); ½-in drip tubing about $0.10–0.70/ft; emitters $0.15–0.50 each; a generic parts list is backflow preventer, regulator, filter, mainline, emitters, fittings, end caps, stakes, timer. — https://chathamfarmsupply.com/files/articles/uploads/drip_irrigation_parts_list_last_updated_july_13_2024.pdf (snippet; vendor prices from 2024, not Utah)
- Mulch quantities (arithmetic, not sourced): at 3–4 in depth, 1,000 sq ft needs 250–333 cu ft (≈ 9.3–12.3 cu yd); 500 sq ft needs 125–167 cu ft (≈ 4.6–6.2 cu yd).

### Inferences
- Example parts list for a 750 sq ft bed on two zones (assumed, ~22 plants): 2 valves in a box if new zones are required (or reuse existing valves), 2 filters, 2 regulators, ~150–250 ft of ½-in tubing, ~25–40 ¼-in microtubes, ~30–60 emitters, 2 flush caps, 1 tee/elbow/coupler assortment, 1 staple box (staples every 2–3 ft = about 100), 1 punch tool, and optionally a smart controller. An approximate parts cost of $150–$450 (the writer's estimate from the cited unit prices; unverified for Utah in 2026).

### Gaps
- No Utah retailer price check (e.g. local irrigation supply houses) was possible. Cost of new valves/trenching or a new backflow device was not found.

---

## 6. Installation season and timeline (Wasatch Front)

### Takeaway
Rebate visits and final inspections need irrigation running, so the practical build window is spring to early fall, with the Oct 15–Apr 15 inspection pause under CUWCD (secondary-water cities). USU says late fall to early spring is better for removing turf around existing trees.

### Cited Findings
- Inspection pause: CUWCD final visits typically unavailable Oct 15–Apr 15 in secondary-water cities. — [CUWCD](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)
- Time to finish: DWR 365 days from approval; CUWCD 12 months from initial site visit; 60-day correction window. — [DWR](https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details); [CUWCD](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)
- USU: tree adjustment is easier if turf is removed in late fall through early spring; water at about 5 gal per inch of trunk diameter every two weeks in summer. — [USU CWEL](https://extension.usu.edu/cwel/research/preserving-trees-during-and-after-lawn-removal)
- USU: most drip systems should be flushed and inspected at start of season and filters cleaned monthly. — [USU CWEL](https://extension.usu.edu/cwel/research/preserving-trees-during-and-after-lawn-removal); [USU DIY drip guide](https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation)
- Solarization is a summer method that takes a few months. — [Utah Homeowner Landscape Resources](https://conservewater.utah.gov/wp-content/uploads/2025/03/Utah-Homeowner-Landscape-Resources.pdf)

### Inferences
- Suggested timeline (assumption): apply in winter/early spring; site visit; then kill the lawn (cardboard from March/April or solarize June–August); install drip and mulch; plant in spring or September–early October so plants establish before the freeze; final inspection before Oct 15 (CUWCD) or in spring. Two-to-six-month removal methods plus the Oct 15 cutoff mean a fall start can slip the rebate to the next April.
- Plant-in-spring versus fall guidance specific to Utah natives was not sourced here (covered by the plant researchers).

### Gaps
- DWR/other district inspection closure dates (only CUWCD states the Oct 15–Apr 15 window); JVWCD/Salt Lake City specifics not fetched. Last-frost and first-frost dates for Wasatch cities were not sourced.

---

## 7. Total cost per sq ft, DIY vs contractor (2025–2026)

### Takeaway
No primary or independent source was obtained. Only contractor marketing pages and aggregator summaries (snippets) are available, so treat all cost figures below as weak. Contractor-installed conversion appears to run roughly $4–16 per sq ft across Utah sources, versus $1–5 per sq ft DIY, with rebates of $2–3/sq ft offsetting part of it.

### Cited Findings
- SNIPPET: A Salt Lake City contractor page (Truco Services) gives $8–16/sq ft; park strips $2,000–5,000, front yards $8,000–18,000 — https://www.trucoservices.com/posts/xeriscape-contractor-by-salt-lake-city-ut (contractor marketing; date not confirmed)
- SNIPPET: Another guide, $8–12/sq ft, with a 2,000 sq ft conversion at $18,000–24,000; a third source $4.50–15/sq ft statewide; Washington County Water Conservancy District (St. George, southern Utah, not Wasatch) quotes $4–6/sq ft contractor-installed; DIY about $1–5/sq ft. — https://askdoss.com/how-much-does-landscaping-cost-in-utah-in-2026/ , https://xperiencelandscaping.com/blog/utah-landscaping-cost-guide , https://xeriscaping.com/xeriscaping-cost/ (snippets via search summary; individual attributions to specific URLs are not confirmed, since the search summary combined them)
- Rebate offsets: $2/sq ft (DWR) or $3/sq ft (CUWCD) — [DWR](https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details); [CUWCD](https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details)
- Sod cutter local rental benchmark $65–75/day (KSL Classifieds private listings; snippet) — https://classifieds.ksl.com/search/keyword/Sod%20Cutters/Rent/sort/4

### Inferences
- Because the DIY irrigation parts (~$0.20–0.60/sq ft from the estimate above) are a small part of cost, the main DIY costs are mulch, plants and labor; the 2025–2026 contractor figures aren't verifiable. The product should present cost as an editable range and show the rebate separately.

### Gaps
- No dated, independent 2025–2026 Wasatch Front cost-per-square-foot survey; no verified plant, mulch (per cu yd) or rock price. Mulch/rock per cubic yard prices from local landscape yards are needed for the quantity-to-cost step.
