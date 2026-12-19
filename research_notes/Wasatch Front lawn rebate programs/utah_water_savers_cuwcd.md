# Utah Water Savers Landscape Incentive Program (CUWCD and Division of Water Resources variants), Wasatch Front, as of Dec 2026

Method note. Pages read in full with fetch.sh (HTTP 200): utahwatersavers.com program-eligibility-page (all 3 pages), cuwcd-landscape-incentive-program-details (residential and commercial), division-of-water-resources-landscape-incentive-program-details, landscapeincentiveprogram, faqs; conservewater.utah.gov/grass-removal-rebates/ (same content as /landscape-rebates/); slowtheflow.org/rebates/central-utah/ (only a menu page). Read only partly (first ~2,500 chars): conservewater May 2023 requirements PDF. The CUWCD rural page was read through the whole residential section and the start of the commercial section (rate, cap, lawn-replacement rules, and the start of Switch to Drip); its commercial Switch to Drip and commercial Treebate text was not read. FAILED / not reachable: drive.google.com (example plans full-size PDF, 403 from proxy); cdn.prod.website-files.com (example plan JPGs and the linked PDFs such as Less Than 8 Feet, Filter and Pressure Reducer examples, Excluded Tree List; not on the allowed host list, not attempted). The Plant Coverage Calculator itself was not found. None of the Utah Water Savers pages carry a date, so "current as of Dec 2026" is inferred from the live site, not stated.

## 1. Which Wasatch Front cities map to which program (eligibility list)

### Takeaway
The eligibility list is 3 pages (pagination parameter is `?a9d4fe52_page=2` and `?a9d4fe52_page=3`; a plain `?page=2` just returns page 1). On utahwatersavers.com, Wasatch Front cities split into: (a) CUWCD "main" page at $3.00/sq ft, (b) CUWCD "rural" page at $1.50/sq ft, (c) hand-offs to other districts (Jordan Valley via slowtheflow.org; Weber Basin via mywaterutah.org). No Wasatch Front city on the list links to the Division of Water Resources page (those are Tooele, Cache, Grand, Iron etc.).

### Cited Findings
Page 1 of 3: https://www.utahwatersavers.com/program-eligibility-page ; page 2 and 3: https://www.utahwatersavers.com/program-eligibility-page?a9d4fe52_page=2 and ...?a9d4fe52_page=3. All facts in this section are from those three pages.

- Page intro: unincorporated areas are also eligible in Duchesne, Iron, Juab, Summit, Utah, Wasatch, Washington and Weber counties; Weber, Davis, Summit and Morgan residents are told to apply via mywater.weberbasin.gov; Washington County residents go to wcwcd.gov.
- SALT LAKE COUNTY, CUWCD main details page (cuwcd-landscape-incentive-program-details, $3.00): Cottonwood Heights, Holladay, Millcreek, Murray, Salt Lake City, Sandy.
- SALT LAKE COUNTY, CUWCD rural details page (central-utah-water-conservancy-district-lip-details-rural, $1.50): Alta, Brighton, Copperton, Emigration Canyon.
- SALT LAKE COUNTY, handed to Jordan Valley WCD via https://slowtheflow.org/rebates/jordan-valley/ (not a UWS details page): Bluffdale, Draper, Herriman, Kearns Metro Township, Magna, Midvale, Riverton, South Jordan, South Salt Lake, Taylorsville, West Jordan, West Valley City, White City Metro Township.
- UTAH COUNTY, CUWCD main page ($3.00): Alpine, American Fork, Cedar Hills, Elk Ridge, Lehi, Lindon, Payson, Salem, Santaquin, Spanish Fork, Vineyard.
- UTAH COUNTY, CUWCD rural page ($1.50): Cedar Fort, Eagle Mountain, Elberta, Eureka, Fairfield, Genola, Goshen, Highland, Mapleton, Orem, Pleasant Grove, Provo, Saratoga Springs, Springville, Spring Lake, Woodland Hills, Utah County Unincorp. (Also on the same page, outside the four counties asked: Wasatch/Duchesne/Uintah/Juab-area places such as Midway, Nephi, Vernal, Roosevelt, Tabiona, Levan, Mona.)
- DAVIS COUNTY: all listed Davis places link to https://mywaterutah.org/ (Weber Basin): Bountiful, Centerville, Clearfield, Clinton, Davis County, Farmington, Fruit Heights, Kaysville, Layton, North Salt Lake, South Weber, Sunset, Syracuse, West Bountiful, West Point, Woods Cross, Kanesville, Hill AFB.
- WEBER COUNTY: all link to https://mywaterutah.org/: Farr West, Harrisville, Huntsville, Eden, Hooper, Marriott-Slaterville, North Ogden, Ogden, Plain City, Pleasant View, Riverdale, Roy, South Ogden, Taylor, Uintah City, Washington Terrace, West Haven, West Warren, Weber County - Wasatch Front Unincorp.
- Division of Water Resources page (division-of-water-resources-landscape-incentive-program-details) is linked only from non-Wasatch-Front places: Beryl, Blanding, Cedar City, Enoch, Grand County Unincorp., Grantsville, Hyde Park, Iron County Unincorp., Moab, Monticello, Newcastle, Nibley, North Logan, Richmond, Smithfield, Tooele City, Tremonton, Wellsville.
- Cross-check, state list of cities with qualifying ordinances (https://conservewater.utah.gov/grass-removal-rebates/): includes Cottonwood Heights, Holladay, Millcreek, Murray, Salt Lake City, Sandy, Alpine, American Fork, Cedar Hills, Elk Ridge, Lehi, Lindon, Payson, Salem, Santaquin, Spanish Fork, Vineyard and the JVWCD and Weber Basin cities. It does NOT list Orem, Provo, Pleasant Grove, Highland, Springville, Mapleton, Saratoga Springs, Eagle Mountain, Alta, Brighton, Copperton or Emigration Canyon, even though the UWS eligibility page lists them (on the rural page).

### Inferences
- The two CUWCD pages are keyed to the city: the $3.00 page covers 17 cities on or near the Wasatch Front; the $1.50 "rural" page covers the rest of CUWCD territory, including the large Utah County cities Orem, Provo, Pleasant Grove, Highland, Springville. Anyone in those cities gets half the rate.
- Because the state ordinance list omits Orem/Provo/etc., those cities may qualify under a different (CUWCD-specific) basis; the CUWCD page's wording is only "city that has adopted Water Efficiency Standards" and the rural page omits that sentence. This is unresolved.
- Jordan Valley (most of Salt Lake County) and Weber Basin (Davis, Weber) rules are not on utahwatersavers.com and need their own researcher.

### Gaps
- Salt Lake County unincorporated (other than Kearns, Magna, Emigration Canyon etc.) is not listed as such. Not checked with CUWCD.
- Whether the Eagle Mountain/Orem/Provo rural mapping is deliberate or a list error: not confirmed.

## 2. Program details: CUWCD main ($3.00), CUWCD rural ($1.50), Division of Water Resources ($2.00)

### Takeaway
Rate for "our" cities: $3.00/sq ft lawn replacement in the 17 CUWCD main-page cities; $1.50 in CUWCD rural-page cities; $2.00/sq ft only in the Division of Water Resources program (not applicable to any Wasatch Front city on the list). Our baseline ($2) matches the DWR page, not CUWCD. The program landing page's "up to $3 per square foot" is the CUWCD main-page rate.

### Cited Findings
Sources: CUWCD main https://www.utahwatersavers.com/cuwcd-landscape-incentive-program-details ; CUWCD rural https://www.utahwatersavers.com/central-utah-water-conservancy-district-lip-details-rural ; DWR https://www.utahwatersavers.com/division-of-water-resources-landscape-incentive-program-details ; landing https://www.utahwatersavers.com/landscapeincentiveprogram.

Who runs it
- Landing page: "Utah Water Saver's Landscape Incentive Program offers up to $3 per square foot ... park strip, side yard, and full yard conversions. Commercial projects, irrigation retrofit, and tree-planting incentives are also available in certain areas." Apply at app.utahwatersavers.com (landing).
- CUWCD pages are headed "Central Utah Water Conservancy District Landscape Incentive Program Details" (residential and commercial tabs) (CUWCD main).
- DWR page: "This program is run by the Utah Division of Water Resources" (DWR). State page says apply via Slow the Flow and DWR coordinator is WaterRebates@utah.gov, 801-928-4270 (https://conservewater.utah.gov/grass-removal-rebates/). CUWCD phone 801-226-7100 is on the same state page.

Rates and caps
- CUWCD main, residential: lawn replacement $3.00/sq ft; Switch to Drip $1.00/sq ft; Treebate $50/tree, up to 10 trees per project; max $50,000 per property (CUWCD main).
- CUWCD main, commercial: same $3.00 / $1.00 / $50 per tree up to 10; max $100,000 per project (CUWCD main).
- CUWCD rural, residential and commercial: lawn replacement $1.50/sq ft; Switch to Drip $0.50/sq ft; Treebate $50/tree up to 10; max $50,000 per property residential, $100,000 per property commercial (CUWCD rural).
- DWR: $2.00 per sq ft of grass removed; max $50,000 per application (DWR).
- No separate rate for park strips, front vs back yard, or "Localscapes" designs appears on any of the three pages (searched text; "Localscapes" is not mentioned on the details pages, only linked in the site footer).
- Older state PDF (May 2023, applies to Hyde Park only) shows $1.50/sq ft and $50,000/property under the state program: flag as dated 2023 (https://conservewater.utah.gov/wp-content/uploads/2023/05/Landscape-Incentives-Requirements-May-2023.pdf).

Eligibility, CUWCD (main and rural, lawn replacement)
- Main page only: "Property is located in a city that has adopted Water Efficiency Standards" (CUWCD main). The sentence is absent from the rural page text I read (CUWCD rural).
- Must have existing well-maintained, living lawn at the initial site visit; work started or completed before a site visit and approval to proceed is ineligible; complete within 12 months of the initial site visit; irrigation must be on for inspections, typically unavailable Oct 15 to Apr 15 in cities with secondary water (both CUWCD pages).
- Minimum 200 sq ft, can be several areas in aggregate (both). Switch to Drip: 200 sq ft minimum if not combined with lawn removal.
- No incentive for impervious hardscape (concrete, asphalt, pavers), water features, rubber mulch, artificial turf; replacing lawn with native/drought-tolerant lawn does not qualify; landscape fabric allowed but not recommended (residential; both).
- Commercial CUWCD: functional hardscape replacing lawn (seating areas, paths, sport courts, play areas, pavilions) may qualify at staff discretion; artificial turf, water features, supplementary parking, sidewalks, roadways do not (CUWCD main; the rural page repeats this).
- Switch to Drip: needs a defined planting bed with intentional ornamental plants, and existing operable overhead spray in the bed at the site visit (both).
- Agreement and IRS W-9 sent after completion; paid to property owner only (both).

Completed-project rules, CUWCD (identical on main and rural)
- No lawn area, length or width under 8 ft; 50% perennial cover at maturity at ground plane, excluding tree canopy, annuals, bulbs; plants in the ground (potted plants allowed but do not count); 3-4 in of organic or inorganic mulch, no rubber mulch; drip on its own zone separate from overhead spray; dedicated filter and pressure reducer per zone, accessible; one drip type per zone (point source or in-line); emitters max 5 gph; no micro-sprays, bubblers, adjustable emitters or soaker hoses; park strip: 50% perennial cover and no perennials over 24 in at maturity, plants needing pruning to stay under 24 in not allowed; irrigation operational and leak-free at final visit; hardscape max 50% of front yard landscaped area and 75% of back yard landscaped area (residential lawn replacement); defects can be corrected within 60 days of inspection or the remaining time frame, whichever is greater.
- Treebate: trees in the project area only, not standalone; not on the Excluded Tree List PDF; plant tags at final visit; residential: no trees in park strips under 10 ft wide or within 10 ft of a home; commercial: not in park strips or parking islands under 10 ft wide or within 10 ft of buildings, easements, electrical boxes; in-ground, single-stemmed, at least 1 in caliper measured 6 in above ground; at least 10 ft tall and wide at maturity; drip irrigated (CUWCD main). The commercial hardscape cap is not stated in the commercial lawn-replacement text.

Eligibility and rules, DWR (differences)
- Applies to residential, commercial, industrial, institutional, government, schools, HOA common areas, multi-family; golf courses, parks, athletic fields, sod farms not eligible (DWR).
- Project area 200 sq ft or larger, with exemptions where all lawn is removed from a parking strip or other isolated lawn area (DWR).
- Applicant must be property owner, participating voluntarily (projects required by code are ineligible), one incentive per project area, agrees not to return area to lawn, project must not be on agricultural land, must be served by a retail water provider (private well not eligible) (DWR).
- Complete within 365 days of application approval (CUWCD: 12 months from initial site visit) (DWR).
- Cover: waterwise perennials and/or shrubs must cover at least 50% of the converted area at maturity (canopy cover), "roughly three plants per 100 ft2"; trees encouraged but do not count (DWR). CUWCD wording excludes annuals and bulbs and says "ground plane".
- Mulch: 2-4 inches of permeable gravel, rock, shredded bark or similar (CUWCD requires 3-4 in) (DWR).
- Concrete does not qualify; pavers, brick, stone and other permeable materials allowed if 50% coverage is met. No hardscape percentage cap, no park strip 24 in height rule, no tree incentive, no one-drip-type-per-zone rule and no rule on drip type on the DWR page (DWR).
- Drip: sprinkler heads capped or converted, emitters max 5 gph, no micro-sprays or bubblers, separate zone, filter and pressure regulator (DWR). Soaker hoses are not mentioned.
- Landscape fabric, if used, must be permeable to water and air (DWR).
- Min lawn width 8 ft (same as CUWCD).
- State ordinance minimums for a city to qualify: no lawn on parking strips; no lawn under 8 ft wide in new development; max 50% lawn in front and side yards of new residential (not for lots under 250 sq ft landscaped); max 20% lawn in new commercial/industrial/institutional/multi-family common areas outside active recreation (https://conservewater.utah.gov/grass-removal-rebates/).

### Inferences
- Differences from our baseline: the CUWCD pages match the baseline on everything except the rate ($3.00 or $1.50, not $2.00) and add Switch to Drip ($1.00 or $0.50), Treebate ($50/tree up to 10), the $50,000/$100,000 caps, the 60-day correction window and the commercial track. The baseline's "50% perennial cover, no tree canopy, annuals, bulbs", "min 200 sq ft", "3-4 in mulch", "12 months", "park strip 24 in", "hardscape 50% front / 75% back", "paused Oct 15-Apr 15", "W-9 and agreement" and "paid to owner" all match CUWCD wording. The baseline appears to blend the CUWCD rules with the DWR $2.00 rate.
- Baseline "pre-approval site visit": CUWCD requires a site visit and approval to proceed; DWR requires a virtual pre-conversion site visit.
- Hardscape caps in the baseline apply only to the CUWCD residential lawn-replacement text; DWR instead bans concrete only.

### Gaps
- Commercial rural Switch to Drip and commercial rural Treebate text not read. No rate differentiation by yard type or Localscapes found. Localscapes is not an incentive criterion on these pages.
- The rural page's residential cap statement is "$50,000 per property"; commercial rural also says "per property" ($100,000), while main commercial says "per project".

## 3. Application contents, steps, timelines, example plans

### Takeaway
Application = photos of the current yard + a landscape plan/design + project description (CUWCD) or base map + landscape plan (DWR). Site visit, approval, 12 months to build, final visit, agreement and W-9, payment about 90 days. The example plans link goes to a base map and design examples document (3 JPG pages in a pop-up on the DWR page, plus a Google Drive full-size file) that I could not open.

### Cited Findings
- Steps on the landing page: confirm city eligibility; register at app.utahwatersavers.com; add a property to identify water provider; click Apply Now; upload photos of current yard and add a landscape plan; technician reviews and schedules a pre-project site visit; on approval 12 months to complete; request final visit with photos of the finished project; pay arrives by mail about 90 days after agreement and W-9 are signed (https://www.utahwatersavers.com/landscapeincentiveprogram; FAQ repeats 90 days: https://www.utahwatersavers.com/faqs).
- Plan rules: "Example landscape plans can be found here, however the submitted plan must be unique to your property/project (professional designs are not required)" (landing page). FAQ: a plan helps determine eligibility and lets staff give feedback (faqs).
- Review time: technicians review new applications daily; if no response within two weeks, use "Ask a Utah Water Savers Technician" (faqs). Digital application only (faqs).
- Lawn: dormant lawn is eligible, neglected lawn is not (landing); qualifying lawn is living, maintained, reasonably free of weeds (faqs).
- Do not remove lawn before approval (DWR; also CUWCD pages).
- CUWCD application must include current photos of the existing landscape, a 2-dimensional landscape design showing the project area, and a project description of what replaces the lawn (CUWCD main). No plan format, scale or north-arrow rule appears on the CUWCD pages.
- DWR 9 steps: eligibility; base map; photos; landscape plan; apply (incomplete applications declined); virtual pre-conversion site verification; sign participation agreement then start; upload photos and schedule final inspection; W-9, then check mailed from the State of Utah (DWR).
- DWR base map must: show current landscape; identify lawn areas to be removed; give dimensions and area (sq ft) per project area; label each area (backyard, front yard, side yard, park strip); an aerial image from Google Maps is acceptable (DWR).
- DWR landscape plan must: label sprinkler heads to be capped or converted; label waterwise plants/planting areas; show perennials/shrubs covering 50% of the converted area at maturity (about 3 plants per 100 sq ft); label ground cover (bark mulch, rock, etc.) (DWR).
- Example plans for DWR: pop-up with three images named "WRE Base Map & Design Examples" Page 1 to 3 on the page, and a full-size version on Google Drive; the text says examples are on "page 1 and 2 of our resource document" and a Google Maps aerial example is on page 2 (DWR; raw page HTML). I could not view the images, so I cannot report dimensions, plant labels, irrigation symbols, north arrow or scale shown in them.
- Plant Coverage Calculator: mentioned only in the FAQ: "Plant coverage is calculated using the plant's mature width which can be found on the plant tag at purchase. Our Plant Coverage Calculator is a helpful resource in determining if you will have 50% perennial plant coverage" (https://www.utahwatersavers.com/faqs). No link was present in the page text or HTML I fetched, so the tool, its inputs and its formula are not documented; it is likely inside the applicant portal (unverified).

### Inferences
- Coverage is therefore computed from each plant's mature width (spread), not height; a typical way to compute that is the sum of the footprints (pi x (width/2)^2) divided by project area, but the program's own formula is not published in anything I could read. The DWR rule of thumb of 3 plants per 100 sq ft implies roughly 17 sq ft of canopy per plant (about 4.6 ft mature spread).
- A web search for the calculator returned no utahwatersavers.com page for it; other results (SNWA worksheet, Moab) are different programs and should not be used.

### Gaps
- Contents of the example plans (dimensions, labels, irrigation, north arrow, scale): not readable in this session (Google Drive and CDN blocked).
- Calculator URL and method: not found.
- Application deadlines or program end date, funding exhaustion notices: none stated on any page read. 2026 vs earlier: all pages undated; only the 2023 state PDF is explicitly dated (and is old).
