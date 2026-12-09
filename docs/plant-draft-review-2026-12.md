# The 31 new draft plants: what to check first

Status: 6 December 2026. For Rachel.

The plant sheet (`data/plants/wasatch-plants.csv`) grew from 33 to 64 rows.
The 31 new rows are the plants recommended in
[the verified research report](../reports/Wasatch%20Front%20native%20plants%20verified.md),
which links the source for every fact. Like the first 33, every new row reads
`Claude draft (unreviewed)` and `draft`, so none of them reach gardeners until
you approve them on the review page.

## How these drafts differ from the first 33

These rows are **partly sourced**. Where the research found a value (mostly on
Conservation Garden Park's plant pages, USU's Native Plant Species Finder and
Plant Select), the row uses it. Where it did not, there are two cases:

- **Required by the import** (pH, drainage, sun hours, water, zones, size, deer,
  pollinator): a draft estimate from general plant knowledge, as with the first
  33. These are listed below.
- **Optional** (bloom months, and "under 24 inches" where the height is
  borderline): **left blank** rather than guessed.

**pH and drainage are estimates for all 31.** No source gave them. Drainage is
a hard rule in the scoring engine, so it decides whether a plant is ever shown
on clay. Please look at it first.

An empty toxicity note still means "not checked", not "safe".

## Decisions needed before approving

- **Cacti and yucca have no plant form.** The sheet's forms are groundcover,
  wildflower, grass, shrub, tree or vine. Plains pricklypear, claret cup and
  Harriman's yucca are left blank (allowed on drafts). A reviewed plant needs a
  form, so we either add a "cactus or succulent" form (a code change) or pick
  the closest existing one. Your call.
- **Names to confirm:** wavyleaf oak (*Quercus x undulata* or *Q. undulata*),
  and fire chalice (*Epilobium canum*, the one recorded in Wasatch counties;
  Conservation Garden Park's page is *E. californica*).
- **Native or regionally native:** marked `regionally_native` because the
  research found no Wasatch Front county record: fernbush, Harriman's yucca,
  Utah daisy, western sundancer daisy, butterfly weed.
- **Kinnikinnick wants acid soil.** Its draft pH (5.0 to 7.0) means the engine
  will rule it out of most Wasatch Front yards. It grows wild here only above
  7,000 ft. Keep it, or drop it.

## Plant by plant

"Sourced" values come from the report. "Estimated" values are drafts to check.
pH and drainage are estimated for every plant, so they are not repeated.

| Plant | Sourced | Estimated | Left blank |
|---|---|---|---|
| Munro's globemallow | size, sun, water, zones, bloom, native | deer, pollinator | |
| Gooseberry-leaf globemallow | size, sun, water, zones, native | deer, pollinator | bloom |
| Sticky purple geranium | size, sun, water, zones, bloom, native, deer | pollinator | under 24 in |
| Mallow ninebark | size, sun, water, zones, bloom, native | deer, pollinator | |
| Curl-leaf mountain mahogany | size (10 ft, the middle of 5 to 15 ft), sun, water, zones, bloom, native | deer, pollinator | |
| Littleleaf mountain mahogany | size, sun, water, zones, bloom, native | deer, pollinator | |
| Mormon tea | size, sun, water, zones, bloom, native | deer, pollinator, toxicity note | |
| Wavyleaf oak | size, sun, water, zones, native | deer, pollinator | bloom |
| Utah juniper | size, sun, water, zones, native, deer | pollinator | bloom |
| Singleleaf pinyon | size, sun, water, zones, native | deer, pollinator, edible (pine nuts) | bloom |
| Plains pricklypear | size, sun, water, zones, bloom, native | deer, pollinator | form |
| Claret cup cactus | size, sun, water, zones, bloom, native | deer, pollinator | form |
| Wasatch penstemon | height, bloom, native | width, sun, water, zones, deer, pollinator | |
| Fire chalice | size, sun, water, zones, bloom, native | deer, pollinator | |
| Utah daisy | size, sun, water, zones, bloom | native (see above), deer, pollinator | |
| Littleleaf pussytoes | size, sun, water, zones, bloom, native, deer | pollinator | |
| Longleaf phlox | size, sun, water, zones, bloom, native | deer, pollinator | |
| Lacy buckwheat | size, sun, water, zones, bloom, native | form (shrub), deer, pollinator | under 24 in |
| Bridges' penstemon | size (sources disagree), sun, zones, bloom, native | water (sources disagree), deer, pollinator | under 24 in |
| Butterfly weed | size, sun, water, zones | native (see above), deer, pollinator | bloom |
| Western sundancer daisy | size, sun, water, zones | native (see above), deer, pollinator | bloom |
| Rocky Mountain goldenrod | size, sun, water, zones, native | deer, pollinator | bloom |
| Prairie junegrass | height, bloom, native | width, sun, water, zones, deer | under 24 in |
| Idaho fescue | height, bloom, native | width, sun, water, zones, deer | under 24 in |
| Sandberg bluegrass | height, water, bloom, native | width, sun, zones, deer | |
| Bottlebrush squirreltail | height, bloom, native, awn warning | width, sun, water, zones, deer | |
| Fernbush | size, sun, water, zones, native | bloom (sources disagree; drafted as Jun to Sep), deer, pollinator | |
| Rockspray | sun, zones, native | size, water, deer, pollinator | bloom |
| Kinnikinnick | size, sun, water, zones, native | deer, pollinator | bloom |
| Spearleaf stonecrop | native | size, sun, water, zones, deer, pollinator | bloom |
| Harriman's yucca | size, sun, water, zones, bloom, deer | native (see above), pollinator | form |
