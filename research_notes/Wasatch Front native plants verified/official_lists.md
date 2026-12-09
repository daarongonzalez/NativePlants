# Native plants on official Utah / Wasatch Front water-wise lists (read from the lists themselves)

**Read-status summary (what was and was not read).**
Read in full: (1) CGP "Plant List - Utah Natives" PDF (2 pages, updated 3/16/2007); (2) CGP "Utah-Natives.pdf" Water-wise Landscape Design brochure (the second PDF); (3) CGP plant database, via the site's own filter endpoint with "Utah Native" ticked (125 records) and every one of the 125 per-plant pages, plus all 1,468 per-plant pages for the full database (to read each plant's "Utah Native" flag); (4) CUWCD 2020 Plant List PDF (6 pages; text layer is garbled, so I read all six pages as rendered images); (5) USU "Water-Wise Plants for Utah Landscapes" list page; (6) USU Utah House Water-Wise Plant List PDF (4 pages; I read the pages as images to see its "Utah native plant" symbol); (7) USU Native Plant Species Finder, list view (237 records) and all 237 per-plant pages; (8) USU fact sheets: Landscaping in Dry Shade, Prince's Plume, Mexican Cliffrose, Mountain Beebalm; the Eagle Mountain page and its PDF.
Failed / not reached: digitalcommons.usu.edu PDFs (HTTP 000; this blocks the Eagle Mountain "10 low-water..." brochures 2873-2877 and Shrub Selection 2075); the Eagle Mountain page and PDF themselves contain no plant table; no USU park-strip plant fact sheet was found (only the Parkstrip Redesign Demonstration Garden page, which names no species in the text I read). Not attempted (blocked list): plants.usda.gov, unps.org, localscapes.com. Not read: Red Butte lists, Plant Select, Weber Basin database, SLC Public Utilities list (out of this brief's scope or blocked for PDFs).

**Abbreviations used in tables.** G07 = CGP "Plant List - Utah Natives" PDF (2007). GB = CGP "Utah-Natives.pdf" brochure. CU = CUWCD 2020 Plant List. UH = Utah House list marked with its "Utah native plant" symbol. WW = USU Water-Wise Plants for Utah Landscapes list (WW(genus) = list gives only "Genus species/spp.", not this species). USUF = USU Native Plant Species Finder. CGP DB = CGP plant database. CUWCD, USU WW and G07 do NOT print native status per plant, except as noted; where I say "native" for them, it comes from CGP's flag, the USU Finder (which is a native-species list) or the Utah House symbol.

**Two big cautions for the report writer.**
1. CGP's own PDF titled "Utah Natives" is not strictly native. It names Aurinia saxatilis (basket of gold), Centranthus ruber, Cerastium tomentosum, Salvia officinalis, Artemisia dracunculus 'French tarragon', Marrubium vulgare, Caragana arborescens, Prunus tomentosa, Saccharum ravennae, Picea pungens etc. in the same table as natives ([G07 PDF](https://conservationgardenpark.jvwcd.gov/file/b8e0dd60-3a91-4e51-9a0f-267757f61cc1/Plant-List---Utah-Natives.pdf)). Its own database flags the first six as "Utah Native: No" (checked below). Use the database flag, not the PDF title.
2. CGP's "Utah Native: Yes" flag is itself loose. It is "Yes" for California poppy, Geranium sanguineum, Salvia azurea, a Gaura cultivar and others that are not Utah natives by any botanical range I know (my judgment, unsourced; listed separately below). Meanwhile it is "No" for Purshia mexicana (cliffrose), which the USU Finder and USU fact sheet treat as a Utah native.

## Key question 1: What natives does Conservation Garden Park list (PDF lists and plant database), with facts?

### Takeaway
The CGP database flags 125 of its 1,468 plants "Utah Native: Yes" and gives form, size, light, irrigation, zone and a "Park Strip Plant" tag for each. Removing the 33 you already have, cultivars and 11 doubtful flags leaves about 80 species-level natives (tables below). Of the first-pass report's ~50 candidates, most are confirmed; several are corrected or rejected (end of this section).

### Cited Findings
- The database search form posts to /plants/getPlantsAdvanced; `UtahNative=true` returns "125 records". Other parameters on the form: PlantType, LightRequirement, WaterRequirement, LocalscapesPDE (Park Strip Plant etc.), GardenAreas, IsGroundcover, IsPlantSelect, IsNativar and others. Letter browsing (getPlantsByLetter?letter=All) returns all 1,468 plants. — [CGP plants page](https://conservationgardenpark.jvwcd.gov/plants); [UtahNative=true results](https://conservationgardenpark.jvwcd.gov/plants/getPlantsAdvanced?UtahNative=true)
- The "Utah Native" flag is Yes for 125 plants, No for 1,340, and 3 records returned no readable page (ids 3347-3349). Every per-plant page prints: Plant Type, Mature Size, Utah Native, Nativar, Localscapes role (Infill / Foundation / Perimeter / Park Strip Plant / Tree / Central Open Shape), Hardiness Zone, Light Requirement, Irrigation Requirement. Irrigation scale: Very Low = water to establish; Low = 1/2" every 10-14 days; Moderate = 1/2" every 7-10 days; High = more than once a week. — e.g. [Utah daisy page](https://conservationgardenpark.jvwcd.gov/plants/794/utah-daisy)
- The 33 already-held species that CGP flags native (so "also named" by CGP DB): Penstemon strictus, P. palmeri, P. eatonii, Linum perenne var. lewisii, Achillea millefolium (listed as "Lawn & Blends", park strip tag, native Yes), Aquilegia caerulea, Eriogonum umbellatum, Asclepias speciosa, Monarda fistulosa, Oenothera caespitosa, Ratibida columnifera, Salvia dorrii, Artemisia tridentata, Ericameria nauseosa (4 entries), Cercocarpus montanus, Fallugia paradoxa ("Canyon Plume"), Purshia tridentata, Rhus trilobata, Amelanchier utahensis, Prunus virginiana, Ribes aureum, Acer grandidentatum, Quercus gambelii, Bouteloua gracilis, Berberis (Mahonia) repens. — [CGP natives search](https://conservationgardenpark.jvwcd.gov/plants/getPlantsAdvanced?UtahNative=true)
- Of your 33, these are NOT flagged native in CGP's database: Gaillardia aristata (no species entry), Sphaeralcea coccinea (none), Heuchera parvifolia (none), Cornus sericea (only cultivars 'Baileyi', 'Kelseyi', 'Flaviramea', 'Budd's Yellow', all Nativar), Symphoricarpos oreophilus (none; CGP has S. albus), Sambucus cerulea (none; only S. nigra/racemosa cultivars), Achnatherum hymenoides and Pseudoroegneria spicata (none in the DB; the G07 PDF does not name them either; the GB brochure names "Indian Rice Grass"). Source: my search of all 1,468 pages' botanical names. — [CGP all plants](https://conservationgardenpark.jvwcd.gov/plants/getPlantsByLetter?letter=All)
- The G07 PDF (2007) lists these species not on your 33 (table below shows which the database confirms as native): Cupressus arizonica, Pinus aristata, Chilopsis linearis, Pinus edulis, Juniperus scopulorum/osteosperma/communis, Acer glabrum, Quercus x pauciloba, Abies concolor, Robinia neomexicana, Picea pungens, Amelanchier alnifolia and var. pumila, Yucca baccata/baileyi/harrimaniae/utahensis, Nolina microcarpa, Artemisia nova, A. frigida, Atriplex canescens/confertifolia, Cercocarpus ledifolius/intricatus, Amorpha fruticosa, Ephedra viridis, Chamaebatiaria millefolium, Forestiera neomexicana, Gutierrezia sarothrae, Mahonia fremontii/haematocarpa, Pachistima myrsinites, Philadelphus microphyllus, Prunus besseyi, Rhus glabra, Shepherdia argentea, Symphoricarpos albus; perennials Penstemon rostriflorus, comarrhenus, angustifolius var. dulcis, cyananthus, whippleanus, Salvia azurea (+ var. grandiflora), Sphaeralcea munroana/caespitosa/grossulariifolia, Mirabilis multiflora, Asclepias tuberosa, Cryptantha flava, Erigeron speciosus/flagellaris, Eriogonum ovalifolium/jamesii/corymbosum, Gaillardia pinnatifida, Geranium viscosissimum, Hedysarum boreale, Iris missouriensis, Lotus rigidus, Phlox longifolia, Psilostrophe sparsiflora, Stanleya pinnata, Tetraneuris acaulis, Viguiera multiflora, Argemone munita, Astragalus utahensis, Aquilegia formosa/scopulorum, Delphinium occidentale, Calylophus hartwegii/lavandulifolius, Zauschneria californica subsp. latifolia; grasses Sporobolus airoides, Elymus cinereus, E. canadensis, Schizachyrium scoparium, Andropogon gerardii, Bouteloua curtipendula, Poa fendleriana, Buchloe dactyloides; groundcovers Arctostaphylos uva-ursi, Antennaria parvifolia; Opuntia erinacea; Clematis ligusticifolia. — [G07 PDF](https://conservationgardenpark.jvwcd.gov/file/b8e0dd60-3a91-4e51-9a0f-267757f61cc1/Plant-List---Utah-Natives.pdf)
- The GB brochure names, as "favorite Utah natives": Alkali sacaton, blue grama, Great Basin wildrye, Indian rice grass, little bluestem; shadscale, Dorr sage, Harriman's yucca, cliffrose, Apache plume, oakleaf sumac, Utah serviceberry, Mormon tea, littleleaf mockorange, mountain big sagebrush, creeping Oregon grape, golden currant, fernbush; desert four o'clock, greenstem paperflower, gooseberryleaf globemallow, hummingbird flower, Indian paintbrush, little beebalm, penstemons, showy sandwort, silver sage, sticky geranium, sulfur-flower buckwheat, sundancer daisy, tufted evening primrose, Utah ladyfinger, Utah sweetvetch; trees bigtooth maple, white fir, Gambel oak, curl-leaf mountain mahogany, pinyon pine. It says natives are marketed as "Utah's Choice" at participating nurseries. — [GB brochure](https://conservationgardenpark.jvwcd.gov/file/5654c035-b037-4528-99e9-87e4b1ba1dda/Utah-Natives.pdf)
- G07 names these but the DATABASE flags them "Utah Native: No" (so reject as non-native per CGP): Aurinia saxatilis, Centranthus ruber, Cerastium tomentosum, Salvia officinalis, Marrubium vulgare, Caragana arborescens, Prunus tomentosa, Saccharum ravennae, Berberis (Mahonia) fendleri is also No, Pinus aristata (No), Penstemon pinifolius (No), P. pseudospectabilis (No), P. davidsonii (No), P. hirsutus (No), P. cardinalis (No), Agastache rupestris (No), Callirhoe involucrata (No), Heuchera pulchella (No), Yucca glauca/rostrata/filamentosa (No), Opuntia imbricata (No), Thelesperma ambiguum (No), Purshia mexicana (No), Pink muhly Muhlenbergia capillaris (No; [page](https://conservationgardenpark.jvwcd.gov/plants/1342/pink-muhlygrass)), Phlox subulata 'Emerald Blue' (No). Source: my parse of each page's "Utah Native:" line. — [CGP all plants](https://conservationgardenpark.jvwcd.gov/plants/getPlantsByLetter?letter=All)

**Database table: species-level natives NOT on your 33 of 33.** Size = "Mature Size" as printed. "Park strip plant?" = the Localscapes role includes "Park Strip Plant". CGP page = plant id (URL https://conservationgardenpark.jvwcd.gov/plants/ID/slug; each id below links to its page). Every row's native status is "Utah Native: Yes" at CGP.

#### Perennials and wildflowers (33)

| Species (as CGP prints it) | Common name | Type | Mature size | Light | Irrigation | Zones | Park strip plant? | Other lists naming it | CGP page |
|---|---|---|---|---|---|---|---|---|---|
| Phlox longifolia | Longleaf Phlox | Perennial | 4-12" tall x 18"-2' wide | full sun, part sun/shade | Low | 5 to 8 | no | G07 | [40](https://conservationgardenpark.jvwcd.gov/plants/40/longleaf-phlox) |
| Iris missouriensis | Missouri Iris | Perennial | 12"-2' tall x 8-12" wide | full sun | Moderate | 3 to 8 | no | G07,USUF | [48](https://conservationgardenpark.jvwcd.gov/plants/48/missouri-iris) |
| Viguiera multiflora | Showy Goldeneye | Perennial | 6" tall and wide | full sun | Low | 2 to 8 | YES | G07,WW | [70](https://conservationgardenpark.jvwcd.gov/plants/70/showy-goldeneye) |
| Geranium viscosissimum | Sticky Purple Geranium | Perennial | 2' tall and wide | full sun | Moderate | 5 to 7 | no | G07,GB,CU,USUF | [80](https://conservationgardenpark.jvwcd.gov/plants/80/sticky-purple-geranium) |
| Berlandiera lyrata | Chocolate Flower | Perennial | 12-18" tall and wide | full sun, part sun/shade | Very Low | 4 to 10 | YES | CU,WW | [100](https://conservationgardenpark.jvwcd.gov/plants/100/chocolate-flower) |
| Epilobium (syn Zauschneria) californica | Fire Chalice | Perennial | 12-18" tall x 12-24" wide | full sun, part sun/shade | Very Low | 5 to 9 | YES | G07(Zauschneria),GB(Zauschneria),CU(Z. garrettii/latifolia),WW(Zauschneria sp.),USUF(Garretts firechalice) | [101](https://conservationgardenpark.jvwcd.gov/plants/101/fire-chalice) |
| Mirabilis multiflora | Desert Four O'Clock | Perennial | 12"-2' tall x 5-8' wide | full sun, part sun/shade | Very Low | 3 to 8 | no | G07,GB,CU,UH,WW,USUF | [102](https://conservationgardenpark.jvwcd.gov/plants/102/desert-four-oclock) |
| Psilostrophe sparsiflora | Greenstem Paperflower | Perennial | 12-24" tall and wide | full sun | Very Low | 5 to 9 | no | G07,GB | [103](https://conservationgardenpark.jvwcd.gov/plants/103/greenstem-paperflower) |
| Eriogonum jamesii | James Buckwheat | Perennial | 8-16" tall x 24" wide | full sun | Very Low | 4 to 8 | no | G07,CU,WW(genus) | [277](https://conservationgardenpark.jvwcd.gov/plants/277/james-buckwheat) |
| Lotus rigidus | Mohave Lotus | Perennial | 1-3' tall and wide | full sun | Low | 7 to 10 | no | G07 | [285](https://conservationgardenpark.jvwcd.gov/plants/285/mohave-lotus) |
| Cryptantha flava | Golden Catspaw | Perennial | 12" tall x 18" wide | full sun | Very Low | 3 to 8 | no | G07 | [315](https://conservationgardenpark.jvwcd.gov/plants/315/golden-catspaw) |
| Sphaeralcea grossulariifolia | Gooseberry-Leaf Globemallow | Perennial | 12-36" tall x 12-24" wide | full sun | Very Low | 3 to 8 | no | G07,GB,CU,WW(genus),USUF | [318](https://conservationgardenpark.jvwcd.gov/plants/318/gooseberry-leaf-globemallow) |
| Eriogonum corymbosum | Lacy Buckwheat | Perennial | 2' tall x 4' wide | full sun | Very Low | 3 to 8 | no | G07,CU,WW(genus) | [328](https://conservationgardenpark.jvwcd.gov/plants/328/lacy-buckwheat) |
| Argemone munita | Prickly Poppy | Perennial | 15"-3.5' tall x 6-20" wide | full sun | Very Low | 5 to 10 | no | G07 | [347](https://conservationgardenpark.jvwcd.gov/plants/347/prickly-poppy) |
| Penstemon rostriflorus | Bridges' Penstemon | Perennial | 12"-2' tall x 18"-2' wide | full sun, part sun/shade | Very Low | 4 to 10 | no | G07,CU,WW(genus) | [394](https://conservationgardenpark.jvwcd.gov/plants/394/bridges-penstemon) |
| Antennaria parvifolia | Littleleaf Pussytoes | Perennial | 3-6" tall x 18" wide | full sun, part sun/shade | Very Low | 2 to 7 | no | G07,CU,WW(genus) | [426](https://conservationgardenpark.jvwcd.gov/plants/426/littleleaf-pussytoes) |
| Asclepias tuberosa | Orange Butterflyweed | Perennial | 12"-2.5' tall x 12-18" wide | full sun | Low | 3 to 9 | no | G07,CU,UH,WW,USUF | [495](https://conservationgardenpark.jvwcd.gov/plants/495/orange-butterflyweed) |
| Aquilegia formosa | Western Columbine | Perennial | 2-3' tall x 18" wide | full sun, part sun/shade, full shade | Moderate | 4 to 8 | no | G07,WW(genus) | [731](https://conservationgardenpark.jvwcd.gov/plants/731/western-columbine) |
| Sphaeralcea munroana | Munroe Globemallow | Perennial | 2-3' tall x 1-2' wide | full sun | Very Low | 3 to 8 | no | G07,CU,WW(genus),USUF | [757](https://conservationgardenpark.jvwcd.gov/plants/757/munroe-globemallow) |
| Penstemon sepalulus | Littlecup Penstemon | Perennial | 2' tall x 2-3' wide | full sun | Very Low | 4 to 8 | no | CU,WW(genus) | [793](https://conservationgardenpark.jvwcd.gov/plants/793/littlecup-penstemon) |
| Erigeron utahensis var. utahensis | Utah Daisy | Perennial | 6-8" tall x 8-10" wide | full sun | Very Low | 4 to 8 | YES | WW(genus) | [794](https://conservationgardenpark.jvwcd.gov/plants/794/utah-daisy) |
| Penstemon venustus | Venus Penstemon | Perennial | 12"-2' tall and wide | full sun | Very Low | 4 to 8 | no | WW(genus) | [800](https://conservationgardenpark.jvwcd.gov/plants/800/venus-penstemon) |
| Carex nebrascensis | Nebraska Sedge | Perennial | 12-36" tall x 12-18" wide | full sun, part sun/shade, full shade | High | 4 to 8 | no | USUF | [1026](https://conservationgardenpark.jvwcd.gov/plants/1026/nebraska-sedge) |
| Dalea purpurea | Purple Prairie Clover | Perennial | 12-36" tall x 12-18" wide | full sun | Low | 3 to 8 | no | CU | [1370](https://conservationgardenpark.jvwcd.gov/plants/1370/purple-prairie-clover) |
| Aquilegia desertorum | Arizona Columbine | Perennial | 18" tall x 15" wide | part sun/shade, full shade | Low | 5 to 8 | no | WW(genus) | [1394](https://conservationgardenpark.jvwcd.gov/plants/1394/arizona-columbine) |
| Typha latifolia | Broadleaf Cattail | Perennial | 4-6' tall and wide | full sun, part sun/shade | High | 3 to 10 | no | USUF | [1412](https://conservationgardenpark.jvwcd.gov/plants/1412/broadleaf-cattail) |
| Juncus arcticus ssp. littoralis | Mountain Rush | Perennial | 1-4' tall and wide | full sun | High | 4 to 9 | no | - | [1413](https://conservationgardenpark.jvwcd.gov/plants/1413/mountain-rush) |
| Geum triflorum | Prairie Smoke Avens | Perennial | 6-18" tall x 6-12" wide | full sun | Low | 3 to 7 | no | CU | [1555](https://conservationgardenpark.jvwcd.gov/plants/1555/prairie-smoke-avens) |
| Tetraneuris (syn Hymenoxys) acaulis v. ivesiana | Western Sundancer Daisy | Perennial | 6-12" tall x 6-9" wide | full sun | Very Low | 4 to 9 | YES | G07(Tetraneuris),GB,CU(Hymenoxys),WW(Hymenoxys),UH- | [1735](https://conservationgardenpark.jvwcd.gov/plants/1735/western-sundancer-daisy) |
| Iliamna rivularis | Mountain Hollyhock | Perennial | 3-6' tall x 2-3' wide | full sun, part sun/shade | Moderate | 5 to | no | CU | [1813](https://conservationgardenpark.jvwcd.gov/plants/1813/mountain-hollyhock) |
| Solidago multiradiata | Rocky Mountain Goldenrod | Perennial | 6-12" tall x 6-12" wide | full sun | Low | 4 to 9 | YES | - | [3265](https://conservationgardenpark.jvwcd.gov/plants/3265/rocky-mountain-goldenrod) |
| Epipactis gigantea | Stream Orchid | Perennial | 12"-3' tall x 4-6" wide | part sun/shade, full shade | High | 5 to 10 | no | - | [3336](https://conservationgardenpark.jvwcd.gov/plants/3336/stream-orchid) |
| Datura wrightii | Sacred Datura | Perennial | 4-5' tall and wide | full sun, part sun/shade | Very Low | 7 to 11 | YES | - | [3340](https://conservationgardenpark.jvwcd.gov/plants/3340/sacred-datura) |

#### Shrubs (24)

| Species (as CGP prints it) | Common name | Type | Mature size | Light | Irrigation | Zones | Park strip plant? | Other lists naming it | CGP page |
|---|---|---|---|---|---|---|---|---|---|
| Forestiera neomexicana | New Mexico Privet | Shrub | 12-18' tall x 12' wide | full sun, part sun/shade | Very Low | 4 to 9 | no | G07,CU,UH,WW | [123](https://conservationgardenpark.jvwcd.gov/plants/123/new-mexico-privet) |
| Cercocarpus ledifolius | Curl-leaf Mountain Mahogany | Shrub | 5-15' tall x 5-15' wide | full sun | Very Low | 3 to 8 | no | G07,GB,CU,UH,WW(genus),USUF | [124](https://conservationgardenpark.jvwcd.gov/plants/124/curl-leaf-mountain-mahogany) |
| Prunus besseyi | Western Sand Cherry | Shrub | 6' tall x 6' wide | full sun, part sun/shade | Moderate | 3 to 6 | no | G07,CU,WW,USUF | [129](https://conservationgardenpark.jvwcd.gov/plants/129/western-sand-cherry) |
| Shepherdia argentea | Silver Buffaloberry | Shrub | 6-12' tall x 6-10' wide | full sun | Low | 3 to 6 | no | G07,UH,WW,USUF | [213](https://conservationgardenpark.jvwcd.gov/plants/213/silver-buffaloberry) |
| Chamaebatiaria millefolium | Fernbush | Shrub | 4-6' tall and wide | full sun | Very Low | 4 to 10 | no | G07,GB,CU,UH,WW,USUF | [228](https://conservationgardenpark.jvwcd.gov/plants/228/fernbush) |
| Arctostaphylos uva-ursi | Kinnikinnick | Shrub | 4" tall x 3-6' wide | full sun, part sun/shade, full shade | Low | 2 to 6 | YES | G07,CU,UH,WW,USUF | [327](https://conservationgardenpark.jvwcd.gov/plants/327/kinnikinnick) |
| Ephedra viridis | Mormon Tea | Shrub | 2-5' tall and wide | full sun | Very Low | 3 to 6 | no | G07,GB,CU,WW,USUF | [333](https://conservationgardenpark.jvwcd.gov/plants/333/mormon-tea) |
| Paxistima myrsinites | Mountain Lover | Shrub | 12"-2' tall x 4-5' wide | full shade | Moderate | 3 to 6 | no | USUF | [335](https://conservationgardenpark.jvwcd.gov/plants/335/mountain-lover) |
| Nolina microcarpa | Beargrass | Shrub | 4' tall x 6' wide | full sun | Very Low | 5 to 10 | no | G07 | [383](https://conservationgardenpark.jvwcd.gov/plants/383/beargrass) |
| Juniperus communis | Common Juniper | Shrub | 12"-2' tall x 8-10' wide | full sun | Very Low | 2 to 6 | YES | G07,WW(genus),USUF | [460](https://conservationgardenpark.jvwcd.gov/plants/460/common-juniper) |
| Symphoricarpos albus | Snowberry | Shrub | 3-6' tall and wide | full sun, part sun/shade, full shade | Low | 3 to 7 | no | G07,WW(genus),USUF | [465](https://conservationgardenpark.jvwcd.gov/plants/465/snowberry) |
| Rhus glabra | Smooth Sumac | Shrub | 9-15' tall and wide | full sun, part sun/shade, full shade | Low | 3 to 9 | no | G07,CU,UH,WW(genus),USUF | [489](https://conservationgardenpark.jvwcd.gov/plants/489/smooth-sumac) |
| Atriplex canescens | Four-Wing Saltbrush | Shrub | 12"-6' tall x 3-7' wide | full sun | Very Low | 2 to 10 | no | G07,USUF | [505](https://conservationgardenpark.jvwcd.gov/plants/505/four-wing-saltbrush) |
| Amelanchier alnifolia | Saskatoon Serviceberry | Shrub | 12' tall and wide | full sun, part sun/shade | Low | 3 to 10 | no | G07,CU,WW(genus),USUF | [523](https://conservationgardenpark.jvwcd.gov/plants/523/saskatoon-serviceberry) |
| Cercocarpus intricatus | Littleleaf Mountain Mahogany | Shrub | 4-5' tall x 3-4' wide | full sun | Very Low | 4 to 7 | no | G07,WW(genus),USUF | [571](https://conservationgardenpark.jvwcd.gov/plants/571/littleleaf-mountain-mahogany) |
| Berberis haematocarpa | Redberry Mahonia | Shrub | 6-12' tall and wide | full sun | Very Low | 5 to 9 | no | G07,CU | [629](https://conservationgardenpark.jvwcd.gov/plants/629/redberry-mahonia) |
| Philadelphus microphyllus | Littleleaf Mock Orange | Shrub | 3' tall and wide | full sun, part sun/shade | Low | 5 to 9 | no | G07,GB,CU,WW(genus) | [675](https://conservationgardenpark.jvwcd.gov/plants/675/littleleaf-mock-orange) |
| Atriplex confertifolia | Shadscale | Shrub | 3' tall and wide | full sun | Very Low | 3 to 6 | no | G07,GB,WW,USUF | [760](https://conservationgardenpark.jvwcd.gov/plants/760/shadscale) |
| Artemisia filifolia | Sand Sagebrush | Shrub | 3-4' tall x 4-5' wide | full sun | Very Low | 4 to 8 | no | WW(genus),USUF | [787](https://conservationgardenpark.jvwcd.gov/plants/787/sand-sagebrush) |
| Elaeagnus commutata | Silverberry | Shrub | 10-12' tall x 4-6' wide | full sun | Low | 2 to 6 | no | - | [888](https://conservationgardenpark.jvwcd.gov/plants/888/silverberry) |
| Holodiscus discolor | Oceanspray | Shrub | 4-5' tall x 3' wide | full sun, part sun/shade, full shade | Low | 5 to 10 | no | - | [899](https://conservationgardenpark.jvwcd.gov/plants/899/oceanspray) |
| Lonicera involucrata | Twinberry Honeysuckle | Shrub | 6' tall x 10' wide | full sun, part sun/shade, full shade | Low | 5 to 8 | no | USUF | [1172](https://conservationgardenpark.jvwcd.gov/plants/1172/twinberry-honeysuckle) |
| Berberis fremontii | Fremont Mahonia | Shrub | 3-8' tall and wide | full sun | Very Low | 5 to 10 | no | G07,WW | [1453](https://conservationgardenpark.jvwcd.gov/plants/1453/fremont-mahonia) |
| Physocarpus malvaceus | Mallow Ninebark | Shrub | 3-6' tall and wide | full sun, part sun/shade | Low | 5 to | no | CU,WW(genus),USUF | [2950](https://conservationgardenpark.jvwcd.gov/plants/2950/mallow-ninebark) |

#### Ornamental grasses (5)

| Species (as CGP prints it) | Common name | Type | Mature size | Light | Irrigation | Zones | Park strip plant? | Other lists naming it | CGP page |
|---|---|---|---|---|---|---|---|---|---|
| Leymus cinereus | Great Basin Wildrye | Ornamental Grass | 2-5' tall x 1-3' wide | full sun | Moderate | 4 to 8 | no | GB,USUF | [104](https://conservationgardenpark.jvwcd.gov/plants/104/great-basin-wildrye) |
| Schizachyrium scoparium | Little Bluestem | Ornamental Grass | 1-3' tall x 1' wide | full sun | Low | 5 to 9 | no | G07,GB,CU,WW,USUF | [113](https://conservationgardenpark.jvwcd.gov/plants/113/little-bluestem) |
| Sporobolus airoides | Alkali Sacaton | Ornamental Grass | 4' tall x 3' wide | full sun, part sun/shade | Very Low | 4 to 9 | no | G07,GB,USUF | [379](https://conservationgardenpark.jvwcd.gov/plants/379/alkali-sacaton) |
| Bouteloua curtipendula | Sideoats Grama | Ornamental Grass | 18"-2.5' tall x 18"-2' wide | full sun | Low | 4 to 9 | no | G07,WW,USUF | [516](https://conservationgardenpark.jvwcd.gov/plants/516/sideoats-grama) |
| Deschampsia cespitosa | Tufted Hairgrass | Ornamental Grass | 1-3' tall x 1-2' wide | part sun/shade, full shade | Moderate | 4 to 8 | no | CU,USUF | [3136](https://conservationgardenpark.jvwcd.gov/plants/3136/tufted-hairgrass) |

#### Lawn and blends (turf-type) (1)

| Species (as CGP prints it) | Common name | Type | Mature size | Light | Irrigation | Zones | Park strip plant? | Other lists naming it | CGP page |
|---|---|---|---|---|---|---|---|---|---|
| Bouteloua (syn Buchloë) dactyloides | Buffalo Grass | Lawn & Blends | 2-5" tall | full sun | Low | 3 to 9 | no | G07,WW(Buchloe),CU(cultivar Legacy only) | [496](https://conservationgardenpark.jvwcd.gov/plants/496/buffalo-grass) |

#### Cactus and succulents (8)

| Species (as CGP prints it) | Common name | Type | Mature size | Light | Irrigation | Zones | Park strip plant? | Other lists naming it | CGP page |
|---|---|---|---|---|---|---|---|---|---|
| Yucca baccata | Banana Yucca | Cactus or Succulent | 4' tall and wide | full sun, part sun/shade | Very Low | 5 to 12 | no | G07 | [252](https://conservationgardenpark.jvwcd.gov/plants/252/banana-yucca) |
| Opuntia polyacantha var. erinacea | Grizzlybear Pricklypear | Cactus or Succulent | 4-12" tall x 3' wide | full sun | Very Low | 4 to 10 | no | G07(Opuntia erinacea) | [292](https://conservationgardenpark.jvwcd.gov/plants/292/grizzlybear-pricklypear) |
| Yucca harrimaniae | Harriman's Yucca | Cactus or Succulent | 2-3' tall and wide | full sun | Very Low | 4 to 8 | YES | G07,GB | [462](https://conservationgardenpark.jvwcd.gov/plants/462/harrimans-yucca) |
| Yucca baileyi | Navajo Yucca | Cactus or Succulent | 3-4' tall and wide | full sun | Very Low | 6 to 10 | no | G07 | [758](https://conservationgardenpark.jvwcd.gov/plants/758/navajo-yucca) |
| Echinocereus triglochidiatus | Claret Cup Cactus | Cactus or Succulent | 12" tall x 6" wide | full sun, part sun/shade | Very Low | 5 to 10 | no | - | [1012](https://conservationgardenpark.jvwcd.gov/plants/1012/claret-cup-cactus) |
| Opuntia basilaris | Beavertail Cactus | Cactus or Succulent | 2' tall x 4' wide | full sun | Very Low | 5 to 10 | no | - | [1055](https://conservationgardenpark.jvwcd.gov/plants/1055/beavertail-cactus) |
| Opuntia polyacantha | Plains Pricklypear | Cactus or Succulent | 6-12" tall and wide | full sun | Very Low | 4 to 10 | no | - | [1102](https://conservationgardenpark.jvwcd.gov/plants/1102/plains-pricklypear) |
| Agave utahensis | Utah Agave | Cactus or Succulent | 6-12" tall and wide | full sun | Very Low | 6 to 10 | no | - | [1421](https://conservationgardenpark.jvwcd.gov/plants/1421/utah-agave) |

#### Deciduous trees (6)

| Species (as CGP prints it) | Common name | Type | Mature size | Light | Irrigation | Zones | Park strip plant? | Other lists naming it | CGP page |
|---|---|---|---|---|---|---|---|---|---|
| Chilopsis linearis | Desert Willow | Deciduous Tree | 6-25' tall and wide | full sun | Very Low | 7 to 10 | no | G07,CU,WW,USUF | [265](https://conservationgardenpark.jvwcd.gov/plants/265/desert-willow) |
| Acer glabrum | Rocky Mountain Maple | Deciduous Tree | 10-30' tall and wide | full sun, part sun/shade, full shade | Low | 5 to 9 | no | G07,USUF | [353](https://conservationgardenpark.jvwcd.gov/plants/353/rocky-mountain-maple) |
| Cercis occidentalis | Western Redbud | Deciduous Tree | 15-25' tall and wide | full sun | Moderate | 6 to 9 | no | - | [530](https://conservationgardenpark.jvwcd.gov/plants/530/western-redbud) |
| Quercus x undulata | Wavyleaf Oak | Deciduous Tree | 10-20' tall x 10-15' wide | full sun, part sun/shade | Low | 5 to 8 | no | G07 | [540](https://conservationgardenpark.jvwcd.gov/plants/540/wavyleaf-oak) |
| Fraxinus anomala | Singleleaf Ash | Deciduous Tree | 8-12' tall and wide | full sun | Very Low | 5 to 9 | no | WW | [1109](https://conservationgardenpark.jvwcd.gov/plants/1109/singleleaf-ash) |
| Populus angustifolia | Narrowleaf Cottonwood | Deciduous Tree | 45-65' tall and wide | full sun | High | 3 to 8 | no | USUF | [1239](https://conservationgardenpark.jvwcd.gov/plants/1239/narrowleaf-cottonwood) |

#### Evergreen trees (8)

| Species (as CGP prints it) | Common name | Type | Mature size | Light | Irrigation | Zones | Park strip plant? | Other lists naming it | CGP page |
|---|---|---|---|---|---|---|---|---|---|
| Picea pungens | Colorado Spruce | Evergreen Tree | 30-60' tall x 15-20' wide | full sun | Low | 3 to 8 | no | G07,WW,USUF | [143](https://conservationgardenpark.jvwcd.gov/plants/143/colorado-spruce) |
| Juniperus scopulorum | Rocky Mountain Juniper | Evergreen Tree | 30-40' tall x 10-15' wide | full sun | Very Low | 4 to 9 | no | G07,UH,WW,USUF | [189](https://conservationgardenpark.jvwcd.gov/plants/189/rocky-mountain-juniper) |
| Pinus edulis | Pinyon Pine | Evergreen Tree | 20-35' tall x 10-15' wide | full sun | Very Low | 4 to 8 | no | G07,GB,UH,WW(genus),USUF | [199](https://conservationgardenpark.jvwcd.gov/plants/199/pinyon-pine) |
| Abies concolor | White Fir | Evergreen Tree | 40-50' tall x 20-30' wide | full sun, part sun/shade, full shade | Low | 3 to 7 | no | G07,GB,WW,USUF | [309](https://conservationgardenpark.jvwcd.gov/plants/309/white-fir) |
| Juniperus osteosperma | Utah Juniper | Evergreen Tree | 20' tall x 10' wide | full sun | Very Low | 3 to 7 | no | G07,WW,USUF | [538](https://conservationgardenpark.jvwcd.gov/plants/538/utah-juniper) |
| Pinus ponderosa | Ponderosa Pine | Evergreen Tree | 60-100' tall x 25-30' wide | full sun | Moderate | 3 to 7 | no | WW(genus),USUF | [1179](https://conservationgardenpark.jvwcd.gov/plants/1179/ponderosa-pine) |
| Pinus monophylla | Singleleaf Pinyon Pine | Evergreen Tree | 8-15' tall x 4-8' wide | full sun | Very Low | 5 to 10 | no | CU,WW(genus),USUF | [1346](https://conservationgardenpark.jvwcd.gov/plants/1346/singleleaf-pinyon-pine) |
| Pinus contorta | Poodled Shore Pine | Evergreen Tree | 5-7' tall x 3-4' wide | full sun | Low | 5 to 8 | no | WW(genus),USUF | [3227](https://conservationgardenpark.jvwcd.gov/plants/3227/poodled-shore-pine) |

#### Climbing vine (1)

| Species (as CGP prints it) | Common name | Type | Mature size | Light | Irrigation | Zones | Park strip plant? | Other lists naming it | CGP page |
|---|---|---|---|---|---|---|---|---|---|
| Clematis ligusticifolia | Western White Clematis | Climbing Vine | 20' tall x 8' wide | full sun, part sun/shade, full shade | Low | 5 to 9 | no | G07 | [442](https://conservationgardenpark.jvwcd.gov/plants/442/western-white-clematis) |

#### CGP flags 'Utah Native: Yes' but the plant looks non-Utah (my judgment, not a source's)

| Species (as CGP prints it) | Common name | Type | Mature size | Light | Irrigation | Zones | Park strip plant? | Other lists naming it | CGP page |
|---|---|---|---|---|---|---|---|---|---|
| Salvia azurea | Blue Sage | Perennial | 3-5' tall x 2-4' wide | full sun | Low | 5 to 9 | no | G07,WW(genus) | [7](https://conservationgardenpark.jvwcd.gov/plants/7/blue-sage) |
| Salvia azurea var. grandiflora | Pitcher Sage | Perennial | 3-5' tall x 2-4' wide | full sun | Low | 4 to 9 | no | G07,WW(genus) | [715](https://conservationgardenpark.jvwcd.gov/plants/715/pitcher-sage) |
| Geranium sanguineum | Bloody Cranesbill | Perennial | 8-12" tall x 12-18" wide | full sun, part sun/shade | Low | 4 to 8 | no | - | [990](https://conservationgardenpark.jvwcd.gov/plants/990/bloody-cranesbill) |
| Symphyotrichum (syn Aster) novae-angliae | New England Aster | Perennial | 3-6' tall x 2-3' wide | full sun | Moderate | 3 to 7 | no | - | [3022](https://conservationgardenpark.jvwcd.gov/plants/3022/new-england-aster) |
| Eschscholzia californica | California Poppy | Perennial | 12-18" tall and wide | full sun | Moderate | 6 to 10 | no | USUF | [3115](https://conservationgardenpark.jvwcd.gov/plants/3115/california-poppy) |

**Cultivars / selections that CGP flags native "Yes" (list separately from species):** Cercocarpus ledifolius var. intricatus 'DoubleDown' (dwarf, 5-6 ft x 4-5 ft, very low water, [1706](https://conservationgardenpark.jvwcd.gov/plants/1706)); Bouteloua gracilis 'Hachita' ([3357](https://conservationgardenpark.jvwcd.gov/plants/3357)); Deschampsia cespitosa 'Goldtau' ([3218](https://conservationgardenpark.jvwcd.gov/plants/3218)); Penstemon barbatus subsp. coccineus 'Scarlet' ([1737](https://conservationgardenpark.jvwcd.gov/plants/1737/scarlet-penstemon)); Aquilegia canadensis 'Little Lanterns' (eastern species; [3211](https://conservationgardenpark.jvwcd.gov/plants/3211)); Oenothera (Gaura) lindheimeri 'Intermountain Beauty' ([1843](https://conservationgardenpark.jvwcd.gov/plants/1843)). Also "Utah Native: No" cultivars of natives: Eriogonum umbellatum 'Kannah Creek' (var. aureum 'Psdowns', [1514](https://conservationgardenpark.jvwcd.gov/plants/1514)), 'Whiskey Peak', 'Poncha Pass Red'; Acer grandidentatum 'Schmidt' (Rocky Mountain Glow; CGP page says avoid due to inferior performance in Utah, [1152](https://conservationgardenpark.jvwcd.gov/plants/1152)); Rhus trilobata 'Autumn Amber' ([1821](https://conservationgardenpark.jvwcd.gov/plants/1821)); Bouteloua gracilis 'Blonde Ambition' ([1223](https://conservationgardenpark.jvwcd.gov/plants/1223)); Prunus virginiana 'Schubert'.

**Facts I read in CGP page text worth passing on.** Bigtooth maple: "tends to stay relatively small when grown in the Salt Lake valley", needs occasional deep soaking, subject to winter sunscald and chlorosis ([257](https://conservationgardenpark.jvwcd.gov/plants/257)). Broadleaf cattail "is not waterwise" ([1412](https://conservationgardenpark.jvwcd.gov/plants/1412)). Pinyon, Utah juniper, Rocky Mountain juniper, curl-leaf mahogany, fernbush are very-low-water rows above. Colorado spruce page advises a dwarf cultivar for residential yards ([143](https://conservationgardenpark.jvwcd.gov/plants/143)).

### Inferences
- Park-strip-tagged natives new to your list (CGP "Park Strip Plant" = YES): Erigeron utahensis (6-8 in), Viguiera multiflora (6 in), Berlandiera lyrata (12-18 in), Epilobium (Zauschneria) californica (12-18 in), Kinnikinnick (4 in tall, 3-6 ft wide), Juniperus communis (12 in-2 ft tall, 8-10 ft wide), Yucca harrimaniae (2-3 ft), Tetraneuris acaulis var. ivesiana (6-12 in), Solidago multiradiata (6-12 in), Datura wrightii (4-5 ft, zones 7-11, flag doubtful). The pre-existing 33 add Linum, Penstemon eatonii, Eriogonum umbellatum, Oenothera caespitosa, Bouteloua gracilis, Achillea.
- Spiny or large-form natives (yuccas, Opuntia, Echinocereus, Agave utahensis, pines, junipers) matter for the owner's park-strip use; Zone 6-10 rows (Navajo yucca, desert willow zones 7-10, Utah agave, Mohave lotus zones 7-10, Datura 7-11, western redbud 6-9) are marginal for zone 5-6 Wasatch Front sites.
- Corrections to the first-pass report (from my reads of the lists named in this file):
  - Reject as "Utah Native: No" per CGP DB: Penstemon pinifolius, P. pseudospectabilis, Agastache rupestris, Callirhoe involucrata, Opuntia imbricata, Yucca glauca, Phlox subulata 'Emerald Blue', Muhlenbergia capillaris. (CUWCD lists P. pinifolius, Agastache rupestris, Callirhoe and the Utah House lists them in water-wise zones; they are water-wise but not marked native.)
  - Confirmed at CGP as native=Yes with facts: Erigeron utahensis, Phlox longifolia, Eriogonum corymbosum, Sphaeralcea munroana, Mirabilis multiflora, Aquilegia formosa, Geranium viscosissimum, Opuntia polyacantha, O. erinacea (as O. polyacantha var. erinacea), Yucca harrimaniae/baccata/baileyi, Echinocereus triglochidiatus, Iliamna rivularis, Chamaebatiaria millefolium, Ephedra viridis, Philadelphus microphyllus, Physocarpus malvaceus, Cercocarpus ledifolius, Juniperus scopulorum, Sporobolus airoides, Dalea purpurea (new), Zauschneria/Epilobium californica (as "Fire Chalice").
  - Not in CGP's database or G07 PDF, so the first pass's CGP attribution is wrong or unsupported: Heuchera rubescens (no list I read names it), Koeleria macrantha (only a cultivar 'BarKoel' = No; species is in USU Finder), Muhlenbergia montana/porteri/wrightii (not in either PDF or DB), Dalea ornata (not found in any list I read), Lewisia rediviva, Townsendia exscapa, Penstemon xylus, P. uintahensis, P. utahensis (the last is on the CUWCD list).
  - Corrected facts: Plains pricklypear (CGP id 1102) is 6-12 in tall and wide, very low water, zones 4-10; the first pass said about 2 ft x 4 ft. Purshia mexicana is marked No at CGP though USU Finder lists it.
- Lists copy one another (CGP, USU WW and CUWCD share members: Utah Water-Wise program), so counts of lists are weak independent evidence.

### Gaps
- 3 CGP pages (ids 3347-3349) returned no readable plant page; unknown content.
- G07 species with no CGP database entry (so no CGP size/light/water facts): Penstemon cyananthus, P. whippleanus, P. comarrhenus, P. angustifolius var. dulcis, Stanleya pinnata, Delphinium occidentale, Astragalus utahensis, Hedysarum boreale, Gutierrezia sarothrae, Artemisia nova, A. frigida, Eriogonum ovalifolium, Aquilegia scopulorum, Calylophus spp., Yucca utahensis. Verified by searching all 1,468 database botanical names; the database may have dropped them since the 2007 list.
- CGP "Utah Native" flag is not a botanical range statement; no county-level native status was available there.


## Key question 2: Which natives are on Central Utah Water's plant list?

### Takeaway
CUWCD's 2020 Plant List (6 pages) is a general "water-efficient" list of about 450 entries (trees, shrubs, perennials, grasses, groundcovers, bulbs, vines) giving only common name, scientific name and hardiness zone. It does not mark native status, size, light, irrigation or park strip suitability. By my identification (partly cross-checked against CGP's flag, the USU Finder and the Utah House symbol), around 55 entries are Utah / Intermountain natives, about 40 of them not among your 33. Counts are approximate.

### Cited Findings
- The PDF states "The plants on this list are all considered to be water-efficient and do well here in Utah" and that most populated central and northern Utah is in zones 4-6. It is a plain list with check-boxes; no native column. — [CUWCD 2020 Plant List](https://cuwcd.gov/assets/documents/conservation/2020PlantList.pdf)
- Native species named (zones as printed), not on your 33: (Acer grandidentatum, Quercus gambelii, Fallugia, Ribes aureum, Salvia dorrii, Rhus trilobata, Purshia/Cowania aside, and others on your 33 are also present.) Others: Chilopsis linearis 6-10; Forestiera neomexicana 4-9; Pinus monophylla 5-10; Eriogonum corymbosum (lacy buckwheat) 3-7; Philadelphus microphyllus 5-9; Physocarpus malvaceus 5-9; Holodiscus dumosus (mountain spray) 2-7; Amelanchier alnifolia (serviceberry shrub) 3-8; Rhus glabra 3-9; Prunus besseyi 3-6; Cowania/Purshia mexicana (cliffrose) 5-9; Cercocarpus ledifolius 5-10; Chamaebatiaria millefolium 4-10; Arctostaphylos uva-ursi 2-6; Ephedra viridis 3-6; Mahonia haematocarpa 5-7; Penstemon rostriflorus 4-10; Asclepias tuberosa 3-9; Berlandiera lyrata 5-9; Eriogonum ovalifolium (cushion buckwheat) 3-8; Eriogonum jamesii 4-8; Eriogonum brevicaule (shortstem) 4-8; E. caespitosum (as 'Fiesta') 4-8; Mirabilis multiflora 4-8; Sphaeralcea grossulariifolia 3-8; S. munroana 3-8; Zauschneria garrettii 5-9; Z. latifolia (hummingbird flower) 5-9; Iliamna rivularis (maple mallow) 4-8; Hedysarum boreale (northern sweetvetch) 3-9; Astragalus utahensis 5-8; Penstemon utahensis 4-9; P. sepalulus 4-8; P. procerus 4-8; P. fruticosus 4-8; P. leonardii 4-9; Castilleja chromosa 4-7; Arenaria macradenia 2-6; Hymenoxys acaulis 5-10; Calylophus lavandulifolius 5-9; Oenothera missouriensis 4-8; Geranium viscosissimum 3-9; Dalea purpurea 3-9; Geum triflorum 3-9; Monardella odoratissima 5-9; Salvia pachyphylla (Mojave sage) 5-7; Schizachyrium scoparium 5-9; Deschampsia cespitosa 5-9; Achnatherum hymenoides 3-7; Sporobolus heterolepis (prairie dropseed) 3-8, a Great Plains species, not Utah native (my judgment). Grasses on your list: Bouteloua gracilis 4-8. Page numbers: trees/shrubs p.3-4, perennials p.4-5, grasses p.6. — [CUWCD 2020 Plant List](https://cuwcd.gov/assets/documents/conservation/2020PlantList.pdf)
- Cultivars of natives named: Rhus trilobata 'Autumn Amber' (4-8), Ericameria nauseosa ssp. nauseosa 'Dwarf Rubber Rabbitbrush' (4-9), Pinus longaeva 'Joe's Bess' (4-7), Gaillardia aristata 'Amber Wheels', 'Burgundy', 'Goblin' (as printed), Aquilegia cultivars 'Blue Jay', 'Cardinal', 'Dove', Achillea millefolium 'Terracotta', 'Paprika', 'Moonshine'. — [CUWCD 2020 Plant List](https://cuwcd.gov/assets/documents/conservation/2020PlantList.pdf)
- Also on CUWCD but not Utah native at CGP/by common knowledge: Quercus macrocarpa (bur oak), Penstemon pinifolius, Agastache rupestris, Callirhoe involucrata, Centranthus ruber, Sporobolus heterolepis. — same PDF; CGP flags [here](https://conservationgardenpark.jvwcd.gov/plants/getPlantsByLetter?letter=All)

### Inferences
- CUWCD adds Utah-appropriate natives with no CGP flag or fewer facts: Holodiscus dumosus, Penstemon utahensis, P. fruticosus, P. procerus, Astragalus utahensis, Castilleja chromosa, Eriogonum brevicaule, E. caespitosum, E. ovalifolium, Arenaria macradenia, Monardella odoratissima, Salvia pachyphylla, Zauschneria garrettii. None of them is in the USU Finder's tri-county results, and CGP's database lacks them. Treat as "named on CUWCD, native status not verified here".
- Because CUWCD lists no size, it can only support "named on list".

### Gaps
- The PDF's text layer is garbled; I read it as images, so a few zone numbers could be misread by one digit. I have not double-checked each against a second source.
- CUWCD does not publish native flag/size/light/irrigation/park strip data in this file.
- The 2020 list is general water-efficient, not a "native" list; I found no separate CUWCD native list.


## Key question 3: Which natives are on USU Extension / CWEL water-wise and native plant lists?

### Takeaway
USU has four usable sources: the Water-Wise Plants list (species names only, no native flag), the Utah House list (marks "Utah native plant" with a symbol, gives water zone and exposure), the Native Plant Species Finder (237 native species with height, elevation and Utah counties, but built for restoration), and single-species fact sheets with sizes. The Finder lists about 118 natives for Salt Lake/Utah/Davis/Weber counties that are not in CGP's native set or your 33.

### Cited Findings
- USU Water-Wise Plants page is a pointer page: it links CGP, Lady Bird Johnson Utah collection, Plant Select, Red Butte, Red Hills, Weber Basin and others, and warns that "this does not necessarily mean that water-wise landscapes are composed entirely of native plants"; aspen is called out as poor at garden altitudes and water levels. It names fact sheets for Apache plume, curl-leaf mountain mahogany, firecracker penstemon, little bluestem, Mexican cliffrose, mountain beebalm, Prince's plume. — [USU water-wise-plants](https://extension.usu.edu/cwel/water-wise-plants)
- USU "Water-Wise Plants for Utah Landscapes" list (2003 program by USU, Utah Native Plant Society, Jordan Valley Water, Red Butte and others; plants "only need to be watered approximately once every two weeks after establishment"). Lists scientific + common names only; no native flag, size or zone. Native-species entries (species-level): Acer grandidentatum, Quercus gambelii, Chilopsis linearis, Fraxinus anomala (single-leaf ash), Crataegus douglasii, Robinia neomexicana, Abies concolor, Cupressus arizonica, Juniperus osteosperma, J. scopulorum, Picea pungens, Amorpha canescens (leadplant, Great Plains), Atriplex confertifolia, Ceratoides (Krascheninnikovia) lanata, Chamaebatiaria millefolium, Cowania mexicana, Ephedra viridis, Forestiera neomexicana, Mahonia fremontii, Peraphyllum ramosissimum (squaw apple), Prunus besseyi, Prunus virginiana, Quercus turbinella, Rosa woodsii, Salvia dorrii, Shepherdia argentea, Holodiscus dumosus, Astragalus utahensis, Asclepias tuberosa, Baileya multiradiata, Berlandiera lyrata, Mirabilis multiflora, Psilostrophe tagetina, Ratibida columnifera, Viguiera multiflora, Andropogon gerardii, Aristida purpurea, Bouteloua curtipendula, B. gracilis, Elymus cinereus, Oryzopsis hymenoides, Schizachyrium scoparium, Sorghastrum nutans, Stipa comata, Arctostaphylos uva-ursi, Buchloe dactyloides, Mahonia repens; plus genus-level "species" entries (Amelanchier, Artemisia, Cercocarpus, Penstemon, Eriogonum, Sphaeralcea, Gaillardia, Erigeron, Linum, Aquilegia, Antennaria, Philadelphus, Physocarpus, Rhus, Symphoricarpos, Heuchera, Zauschneria, Calylophus, Hymenoxys, Pinus). Correction to the first pass: it credited this list with Artemisia frigida and Cercocarpus ledifolius; the list names only "Artemisia species" and "Cercocarpus species" (Juniperus scopulorum is named). A. frigida is named on the Utah House list. — [USU WW list](https://extension.usu.edu/cwel/research/water-wise-plants-for-utah-landscapes.php)
- Utah House (USU Botanical Center, Kaysville, Davis County) list marks Utah natives with a symbol. Natives marked: Very Low zone: Celtis reticulata, Juniperus scopulorum, Pinus edulis, Quercus gambelii, Artemisia frigida, A. tridentata, Cercocarpus ledifolius, Chrysothamnus nauseosus, C. viscidiflorus, Rhus glabra, R. trilobata, Linum lewisii. Low zone: Acer grandidentatum, Prunus virginiana, Cercocarpus montanus, Chamaebatiaria millefolium, Forestiera neomexicana, Shepherdia argentea, Rosa woodsii, Arctostaphylos uva-ursi, Mahonia repens. Very Low zone perennials/grass: Bouteloua gracilis, Asclepias tuberosa, Mirabilis multiflora, Penstemon eatonii, Penstemon strictus. Unmarked though native elsewhere: Eriogonum umbellatum, Berlandiera lyrata, Gaillardia aristata (cultivars), Artemisia ludoviciana 'Silver King'. Zones in the list: Very Low = no added water once established; Low = 1/2 in once or twice a month; Moderate = 3/4 in weekly. Exposure icons (sun/part/shade) are per plant in the image. — [Utah House list](https://extension.usu.edu/cwel/files/Utah_House_Plant_List_v2_4p.pdf)
- USU Native Plant Species Finder (EcoRestore Utah; 237 results) prints per species: type, max height (ft), elevation range, Utah counties, soils, bloom, and commercial availability. It is for restoration, not landscaping, and it includes wetland plants and annuals. Example: alkali sacaton max 3 ft, 2,625-7,710 ft, includes Salt Lake, Utah, Weber counties. Table of its species not already in the CGP native table or your 33 follows. Key checks relevant to the first pass: Penstemon cyananthus (Wasatch beardtongue) max 2.5 ft, 2,000-12,000 ft, SL/UT/DV/WB, commercially available; Hedysarum boreale 2 ft, 4,000-8,000 ft; Delphinium occidentale 8 ft; Lupinus argenteus 1.5 ft, 6,000-10,500 ft; Chamerion angustifolium 9 ft; Zauschneria garrettii appears as "Garretts firechalice, Epilobium canum" 2 ft, up to 10,000 ft. — [USU Finder list](https://extension.usu.edu/ecorestore/assessment-tool?submit-plant-chars=&view=list), per-plant e.g. [alkali sacaton](https://extension.usu.edu/ecorestore/assessment-tool?plant=61)
- USU fact sheets with sizes: Mexican cliffrose: 6 ft in a landscape, zones 4-7, drought tolerance high ("can become unruly when overwatered"), full sun, salt tolerance low, evergreen, slow, Utah's Choice selection ([page](https://extension.usu.edu/yardandgarden/research/mexican-cliffrose-in-the-landscape.php)). Prince's plume (Stanleya pinnata): to 5 ft, zones 4-8, full sun, drought tolerance high, salt moderate, native valleys and foothills 3,000-9,000 ft ([page](https://extension.usu.edu/cwel/research/princes-plume-in-the-landscape.php)). Mountain beebalm (Monardella odoratissima): 1 ft x 2 ft, zones 3-8, full sun to part shade, medium drought tolerance, water about once a month, native 6,000-11,000 ft, Utah's Choice ([page](https://extension.usu.edu/yardandgarden/research/mountain-beebalm-in-the-landscape.php)). Creeping Oregon grape: native evergreen groundcover to about 2 ft tall and wide, zone 4, listed among 15 dry-shade plants ([page](https://extension.usu.edu/cwel/research/landscaping-in-dry-shade.php)). Eagle Mountain sheet: park strips are often restricted for tall or prickly plants; natives may be limited in nurseries; Eagle Mountain is about 13.5 in rain, alkaline soils ([page](https://extension.usu.edu/cwel/research/landscape-plants-for-eagle-mountain-utah.php)).

**USU Native Plant Species Finder: species for Salt Lake / Utah / Davis / Weber counties not in CGP's native table and not among your 33** (counties: SL=Salt Lake, UT=Utah, DV=Davis, WB=Weber; "?" = no value given; "Also on" = my tags from other lists above). Only landscape-sensible ones deserve follow up; wetland and annual entries are included because the tool lists them. All rows are from [USU Finder](https://extension.usu.edu/ecorestore/assessment-tool?submit-plant-chars=&view=list) (per-plant pages `?plant=<id>`).

| Scientific name | Common name | Type | Max height (ft) | Elevation (ft) | Wasatch Front counties listed | Commercial availability | Also on (my tag) |
|---|---|---|---|---|---|---|---|
| Bolboschoenus Maritimus | Alkali Bulrush | Grass | 5 | ?-8202 | SL,UT,DV,WB | Yes | - |
| Spartina Gracilis | Alkali Cordgrass | Grass | 3 | 4000-6500 | SL,UT | Yes | - |
| Phleum Alpinum | Alpine Timothy | Grass | 1.4 | 4000-12500 | SL,UT | Yes | - |
| Vicia Americana | American Vetch | Forb, Herb | 2 | ?-10000 | SL,UT,DV,WB | Yes | - |
| Helianthus Annuus | Annual Sunflower | Forb, Herb | 9 | 3900-8000 | SL,UT,DV,WB | Yes | - |
| Balsamorhiza Sagittata | Arrowleaf Balsamroot | Forb, Herb | 2 | 1000-9000 | SL,UT,DV,WB | Yes | - |
| Erigeron Speciosus | Aspen Fleabane | Forb, Herb | 3 | 5770-11220 | SL,UT,DV,WB | Yes | G07,WW(genus) |
| Juncus Balticus | Baltic Rush | Grass | 4 | 2790-10200 | SL,UT,DV,WB | Yes | - |
| Lomatium Nudicaule | Barestem Biscuitroot | Forb, Herb | 1.5 | 5200-8300 | WB | Yes | - |
| Beckmannia Syzigachne | Beckmanns Sloughgrass | Grass | 3 | ?-9000 | SL,UT,WB | Yes | - |
| Sarcobatus Vermiculatus | Black Greasewood | Shrub | 10 | 500-8000 | SL,UT,DV,WB | Yes | - |
| Crataegus Douglasii | Black Hawthorn | Shrub, Tree | 15 | 2200-5400 | SL,UT,DV,WB | Yes | WW |
| Artemisia Nova | Black Sagebrush | Shrub | 2 | 4600-8500 | UT,WB | Yes | G07,WW(genus) |
| Rudbeckia Hirta | Blackeyed Susan | Forb, Herb | 3 | ?-9500 | SL,UT | Yes | - |
| Sambucus Nigra Subsp Cerulea | Blue Elderberry | Shrub, Tree | 23 | ?-10000 | SL,UT,DV,WB | Yes | - |
| Elymus Glaucus | Blue Wildrye | Grass | 5 | 4297-10496 | SL,UT,DV,WB | Yes | - |
| Calamagrostis Canadensis | Bluejoint Reedgrass | Grass | 4 | 6300-11000 | SL,UT | Yes | - |
| Elymus Elymoides | Bottlebrush Squirreltail | Grass | 1.5 | 3510-11400 | SL,UT,DV,WB | Yes | - |
| Lupinus Latifolius | Broadleaf Lupine | Forb, Herb | 4 | ?-11500 | SL | Yes | - |
| Gutierrezia Sarothrae | Broom Snakeweed | Shrub | 1.5 | 4300-9500 | SL,UT,DV,WB | Contracting Only | G07 |
| Elymus Canadensis | Canada Wildrye | Grass | 5 | ?-? | SL,UT,WB | Yes | G07 |
| Schoenoplectus Americanus | Chairmakers Bulrush | Grass | 5 | ?-7200 | SL,DV,WB | Yes | - |
| Aquilegia Coerulea | Colorado Blue Columbine | Forb, Herb | 2 | 6000-10000 | SL,UT,DV,WB | Yes | WW(genus) |
| Juncus Confusus | Colorado Rush | Grass | 1.5 | 2200-11500 | SL,UT | Yes | - |
| Achnatherum Nelsonii | Columbia Needlegrass | Grass | 6 | 5000-12500 | SL,UT,DV,WB | No | - |
| Eleocharis Palustris | Common Spikerush | Grass | 5 | 3700-10500 | SL,UT,DV,WB | Yes | - |
| Schoenoplectus Pungens | Common Threesquare | Grass | 6 | ?-6500 | SL,UT,DV,WB | Yes | - |
| Symphoricarpos Doorenbosii | Coralberry | Shrub | 2 | ?-? | UT | Yes | WW(genus) |
| Leymus Triticoides | Creeping Wildrye | Grass | 3 | ?-9000 | SL,UT,DV,WB | Yes | - |
| Pseudotsuga Menziesii | Douglas Fir | Tree | 160 | 5000-10000 | SL,UT,DV,WB | Yes | WW |
| Carex Douglasii | Douglas Sedge | Grass | 1.5 | ?-? | SL,UT,WB | Not Commonly Available | - |
| Salix Drummondiana | Drummonds Willow | Shrub | 12 | 7000-10790 | SL,UT,DV | Yes | - |
| Picea Engelmannii | Engelmann Spruce | Tree | 120 | 8000-11500 | SL,UT,DV,WB | Yes | - |
| Eucephalus Engelmannii | Engelmanns Aster | Forb, Herb | 6 | 1700-9800 | SL,UT,DV,WB | Yes | - |
| Lomatium Dissectum | Fernleaf Biscuitroot | Forb, Herb | 5 | 4200-10660 | SL,UT,DV,WB | Yes | - |
| Chamerion Angustifolium | Fireweed | Forb, Herb | 9 | ?-? | SL,UT,DV,WB | Yes | - |
| Nemophila Maculata | Fivespot | Forb, Herb | 0.5 | ?-7500 | SL | Contracting Only | - |
| Poa Palustris | Fowl Bluegrass | Grass | 4 | ?-? | SL,UT,DV,WB | Yes | - |
| Hordeum Jubatum | Foxtail Barley | Grass | 2 | 2500-8800 | SL,UT,DV,WB | Yes | - |
| Epilobium Canum | Garretts Firechalice | Shrub | 2 | ?-10000 | SL,UT,DV,WB | Yes | - |
| Sporobolus Giganteus | Giant Dropseed | Grass | 6 | 300-6000 | UT | Yes | - |
| Nassella Viridula | Green Needlegrass | Grass | 3 | ?-10000 | SL | Yes | - |
| Schoenoplectus Acutus | Hardstem Bulrush | Grass | 10 | 3620-8800 | SL,UT,DV,WB | Yes | - |
| Festuca Idahoensis | Idaho Fescue | Grass | 2 | 990-13200 | SL,UT,DV,WB | Yes | - |
| Distichlis Spicata | Inland Saltgrass | Grass | 1.5 | 3500-7515 | SL,UT,DV,WB | Yes | - |
| Populus Acuminata | Lanceleaf Cottonwood | Tree | 60 | 4500-8500 | SL,UT | Yes | - |
| Achnatherum Lettermanii | Letterman Needlegrass | Grass | 5 | 4918-11705 | SL,UT,DV,WB | Yes | - |
| Linum Lewisii | Lewis Flax | Forb, Herb | 2.5 | 4500-9500 | SL,UT,DV,WB | Yes | CU,UH,WW(genus) |
| Pinus Flexilis | Limber Pine | Tree | 50 | 6000-11600 | SL,UT,DV,WB | Yes | WW(genus) |
| Artemisia Arbuscula | Little Sagebrush | Shrub | 2 | 3000-9000 | SL | Yes | WW(genus) |
| Chrysothamnus Viscidiflorus | Low Rabbitbrush | Shrub | 3 | 2600-11000 | SL,UT,DV,WB | Yes | UH |
| Salix Prolixa | MacKenzies Willow | Shrub, Tree | 68 | ?-? | SL | Yes | - |
| Hordeum Brachyantherum | Meadow Barley | Grass | 2 | ?-12000 | SL,UT,DV,WB | Yes | - |
| Carex Praegracilis | Meadow Sedge | Grass | 2 | ?-? | SL,UT,DV,WB | Yes | - |
| Bromus Marginatus | Mountain Brome | Grass | 5 | 5000-10500 | SL,UT,DV,WB | Yes | - |
| Thermopsis Montana | Mountain Goldenbanner | Forb, Herb | 2.5 | 2500-11400 | UT,WB | Yes | - |
| Ribes Montigenum | Mountain Gooseberry | Shrub | 3 | 7460-12070 | SL,UT,WB | Yes | - |
| Wyethia Amplexicaulis | Mules Ear | Forb, Herb | 2.5 | 4500-11000 | SL,UT,DV,WB | Yes | - |
| Poa Fendleriana | Muttongrass | Grass | 2.5 | 3000-12000 | SL,UT,DV,WB | Yes | G07 |
| Salix Exigua | Narrowleaf Willow | Shrub | 20 | 2707-8497 | SL,UT,DV,WB | Yes | - |
| Hesperostipa Comata | Needle And Thread | Grass | 4 | 3498-10065 | SL,UT,DV | Yes | - |
| Rosa Nutkana | Nootka Rose | Shrub | 10 | ?-11400 | SL,UT | Yes | - |
| Castilleja Angustifolia | Northwestern Indian Paintbrush | Forb, Herb | 2.5 | 3000-10000 | SL,UT,DV,WB | Yes | - |
| Puccinellia Nuttalliana | Nuttall's Alkaligrass | Grass | 3 | ?-10000 | SL,UT,DV,WB | Yes | - |
| Oenothera Pallida | Pale Evening Primerose | Forb, Herb | 2 | 3500-8000 | SL,UT,DV,WB | Yes | - |
| Oenothera Speciosa | Pinkladies | Forb, Herb | 1.5 | ?-? | UT | Yes | - |
| Ligusticum Porteri | Porters Licorice Root | Forb, Herb | 6 | 4900-11500 | SL,UT | Yes | - |
| Machaeranthera Tanacetifolia | Prairie Aster | Forb, Herb | 2 | 1000-8000 | UT | Yes | - |
| Koeleria Macrantha | Prairie Junegrass | Grass | 1.5 | 4000-12000 | SL,UT,DV,WB | Yes | - |
| Artemisia Frigida | Prairie Sagewort | Shrub | 2 | 2953-11417 | UT | Yes | G07,UH,WW(genus) |
| Quercus Undulata | Pungent Oak | Shrub, Tree | 26 | 3500-6000 | SL,UT,WB | Yes | - |
| Aristida Purpurea | Purple Threeawn | Grass | 3 | 2700-7655 | SL,UT,DV,WB | Yes | WW |
| Populus Tremuloides | Quaking Aspen | Tree | 65 | 6500-11000 | SL,UT,DV,WB | Yes | - |
| Sambucus Racemosa | Red Elderberry | Shrub, Tree | 20 | 4460-10025 | SL,UT,WB | Yes | - |
| Phalaris Arundinacea | Reed Canary Grass | Grass | 5 | 4200-9000 | SL,UT,DV,WB | Yes | - |
| Cleome Serrulata | Rocky Mountain Beeplant | Forb, Herb | 3 | 2625-9006 | SL,UT,DV,WB | Yes | - |
| Festuca Saximontana | Rocky Mountain Fescue | Grass | 2 | ?-11800 | SL,UT,DV,WB | Yes | - |
| Shepherdia Canadensis | Russet Buffaloberry | Shrub | 6 | 4950-8200 | SL,UT,WB | Yes | - |
| Leymus Salina | Salina Wildrye | Grass | 3 | 4990-10000 | UT | Yes | - |
| Sporobolus Cryptandrus | Sand Dropseed | Grass | 3 | ?-7000 | SL,UT,DV,WB | Yes | - |
| Poa Secunda | Sandberg Bluegrass | Grass | 2 | 4500-9000 | SL,UT,DV,WB | Yes | - |
| Ipomopsis Aggregata | Scarlet Gilia | Forb, Herb | 3 | 3600-10800 | SL,UT,DV,WB | Yes | - |
| Muhlenbergia Asperifolia | Scratchgrass | Grass | 2 | ?-9840 | SL,UT,WB | Yes | - |
| Triglochin Maritima | Seaside Arrowgrass | Grass | 3 | 4200-8800 | SL,UT,DV,WB | Yes | - |
| Heliomeris Multiflora | Showy Goldeneye | Forb, Herb | 4 | 4400-9400 | SL,UT,DV,WB | Yes | - |
| Dasiphora Fruticosa | Shrubby Cinquefoil | Shrub | 6.5 | 6000-10000 | SL,UT,WB | Yes | - |
| Lupinus Sericeus | Silky Lupine | Forb, Herb | 6 | 820-10000 | SL,UT,DV,WB | Yes | - |
| Lupinus Argenteus | Silvery Lupine | Forb, Herb | 1.5 | 6000-10500 | SL,UT,DV,WB | Yes | - |
| Vulpia Octoflora | Six Weeks Fescue | Grass | 2 | 2490-5510 | SL,UT,DV,WB | Yes | - |
| Elymus Trachycaulus | Slender Wheatgrass | Grass | 3 | 4500-12200 | SL,UT,DV,WB | Yes | - |
| Ceanothus Velutinus | Snowbrush Ceanothus | Shrub, Tree | 10 | 4900-13000 | SL,UT,DV,WB | Yes | - |
| Schoenoplectus Tabernaemontani | Softstem Bulrush | Grass | 9 | ?-6700 | UT | Yes | - |
| Grayia Spinosa | Spiny Hopsage | Shrub | 3 | 2000-5500 | UT,DV,WB | Yes | - |
| Purshia Mexicana | Stansbury Cliffrose | Shrub, Tree | 25 | 2525-8235 | SL,UT | Yes | CU |
| Abies Lasiocarpa | Subalpine Fir | Gymnosperm | 90 | 8000-11500 | SL,UT,WB | Yes | - |
| Asclepias Incarnata | Swamp Milkweek | Forb, Herb | 6 | ?-? | SL,UT,DV,WB | Yes | - |
| Verbena Hastata | Swamp Verbena | Forb, Herb | 5 | ?-7000 | SL,UT,DV,WB | Yes | - |
| Osmorhiza Occidentalis | Sweetanise | Forb, Herb | 4 | ?-14000 | SL,UT,DV,WB | Yes | - |
| Panicum Virgatum | Switchgrass | Grass | 5 | ?-? | UT | Yes | WW |
| Lupinus Caudatus | Tailcup Lupine | Forb, Herb | 5 | ?-10400 | SL,UT,DV,WB | Yes | - |
| Delphinium Occidentale | Tall Larkspur | Forb, Herb | 8 | 6000-10000 | SL,UT,WB | Yes | G07 |
| Penstemon Pachyphylus | Thickleaf Penstemon | Forb, Herb | 2 | 4500-10500 | UT | Yes | WW(genus) |
| Festuca Thurberi | Thurbur Fescue | Grass | 4 | 7000-11000 | UT | Contracting Only | - |
| Juncus Torreyi | Torreys Rush | Grass | 3 | ?-9000 | SL,UT,DV,WB | Yes | - |
| Lonicera Utahensis | Utah Honeysuckle | Shrub | 5 | 2240-11000 | SL | Yes | - |
| Hedysarum Boreale | Utah Sweetvetch | Forb, Herb | 2 | 4000-8000 | SL,UT,DV,WB | Yes | G07,GB,CU |
| Penstemon Cyananthus | Wasatch Beardtongue | Forb, Herb | 2.5 | 2000-12000 | SL,UT,DV,WB | Yes | G07,WW(genus) |
| Betula Occidentalis | Water Birch | Shrub, Tree | 25 | 4000-8810 | SL,UT,DV,WB | Yes | - |
| Carex Aquatilis | Water Sedge | Grass | 3 | 4500-11400 | SL,UT | Yes | - |
| Ribes Cereum | Wax Currant | Shrub | 3 | 4950-13200 | SL,UT,WB | Yes | - |
| Symphyotrichum Ascendens | Western Aster | Forb, Herb | 2 | 2790-10500 | SL,UT,DV,WB | Yes | - |
| Rudbeckia Occidentalis | Western Coneflower | Forb, Herb | 7 | 7000-10000 | SL,UT,DV,WB | Yes | - |
| Pascopyrum Smithii | Western Wheatgrass | Grass | 2 | 4200-7500 | SL,UT,DV,WB | Yes | - |
| Artemisia Ludoviciana | White Sagebrush | Shrub | 3 | 2460-11500 | SL,UT,DV,WB | Yes | WW(genus) |
| Krascheninnikovia Lanata | Winterfat | Shrub | 2 | 2400-9300 | SL,UT | Yes | - |
| Rosa Woodsii | Woods Rose | Subshrub | 5 | 2800-11000 | SL,UT,DV,WB | Yes | UH,WW |
| Cleome Lutea | Yellow Beeplant | Forb, Herb | 3 | 3000-7810 | SL,UT,WB | Yes | - |
| Anemopsis Californica | Yerba Mansa | Forb, Herb | 1.5 | 1000-6000 | UT | Yes | - |

### Inferences
- The Finder confirms as Utah natives with Wasatch-county records several first-pass candidates: Penstemon cyananthus, Hedysarum boreale, Lupinus argenteus, Chamerion angustifolium, Delphinium occidentale, Koeleria macrantha, Sporobolus cryptandrus, Pascopyrum smithii, Poa fendleriana, Juniperus scopulorum, Zauschneria garrettii (as Epilobium canum). Artemisia frigida and Cercocarpus intricatus appear only with Utah County.
- The Finder does not list Penstemon rostriflorus, P. xylus, P. pseudospectabilis, P. utahensis, P. uintahensis, Agastache urticifolia, Callirhoe involucrata, Iliamna rivularis, so it gives them no support (absence is weak evidence; the tool has only 237 species).
- Several Finder heights are rangeland maxima (sagebrush 15 ft, rabbitbrush 8 ft) and do not describe garden behavior.

### Gaps
- Digitalcommons.usu.edu PDFs were unreachable, so "10 Low-Water Perennials/Shrubs/Grasses/Trees Ideal for Eagle Mountain" lists were not read.
- The Utah House list gives exposure and water zone only as icons; I did not transcribe exposure per plant.
- The Finder has no water-wise or park-strip tags and its heights are maxima.
- No USU park-strip plant fact sheet was found.

## Key question 4: Which species appear on several lists?

### Takeaway
Species named on 4 or more of the independent-ish sources (CGP DB native=Yes, plus CUWCD, Utah House, USU WW, USU Finder, with G07/GB PDFs as extra CGP-family sources) are listed below; the strongest new ones are fernbush, curl-leaf mountain mahogany, desert four o'clock, smooth sumac, orange butterflyweed (butterfly weed) and kinnikinnick. CGP-family lists (DB, G07, GB) and the Utah Water-Wise program lists share authors, so multi-list counts overstate independence.

### Cited Findings
Count = number of the five sources (CGP DB is always yes) in which the species is named species-level, excluding G07/GB. "WW(g)" = USU WW names only the genus.

| Species | Common | CGP DB size / irrigation / park strip | G07 | GB | CUWCD | Utah House native symbol | USU WW | USU Finder (tri-county) |
|---|---|---|---|---|---|---|---|---|
| Chamaebatiaria millefolium | Fernbush | 4-6 ft / very low / no | yes | yes | yes (4-10) | yes (low) | yes | no |
| Cercocarpus ledifolius | Curl-leaf mountain mahogany | 5-15 ft x 5-15 ft / very low / no | yes | yes | yes (5-10) | yes (very low) | WW(g) | yes (35 ft, SL/UT/DV/WB) |
| Mirabilis multiflora | Desert four o'clock | 12 in-2 ft x 5-8 ft / very low / no | yes | yes | yes (4-8) | yes (low) | yes | no |
| Rhus glabra | Smooth sumac | 9-15 ft / low / no | yes | no | yes (3-9) | yes (very low) | WW(g) | yes (12 ft, SL/UT/DV) |
| Asclepias tuberosa | Butterfly weed | 12 in-2.5 ft / low / no | yes | no | yes (3-9) | yes (very low) | yes | no |
| Arctostaphylos uva-ursi | Kinnikinnick | 4 in x 3-6 ft / low / YES | yes | no | yes (2-6) | yes (low, groundcover) | yes | yes (0.5 ft, 7,021-11,516 ft, Salt Lake only) |
| Sphaeralcea grossulariifolia | Gooseberryleaf globemallow | 12-36 in / very low / no | yes | yes | yes (3-8) | no | WW(g) | yes (2 ft, SL/UT) |
| Sphaeralcea munroana | Munro's globemallow | 2-3 ft / very low / no | yes | no | yes (3-8) | no | WW(g) | yes (2.5 ft, SL/UT/WB) |
| Shepherdia argentea | Silver buffaloberry | 6-12 ft / low / no | yes | no | no | yes (low) | yes | yes (20 ft, SL/UT) |
| Schizachyrium scoparium | Little bluestem | 1-3 ft x 1 ft / low / no | yes | yes | yes (5-9) | no | yes | no |
| Prunus besseyi | Western sand cherry | 6 ft / moderate / no | yes | no | yes (3-6) | no | yes | yes (9 ft, UT only) |
| Forestiera neomexicana | New Mexico privet | 12-18 ft / very low / no | yes | no | yes (4-9) | yes (low) | yes | no |
| Juniperus scopulorum | Rocky Mountain juniper | 30-40 ft / very low / no | yes | no | no | yes (very low) | yes | yes (50 ft, SL/UT/DV/WB) |
| Pinus edulis | Pinyon pine | 20-35 ft / very low / no | yes | yes | no | yes (very low) | WW(g) | yes (UT only) |
| Ephedra viridis | Mormon tea | 2-5 ft / very low / no | yes | yes | yes (3-6) | no | yes | yes (3 ft, UT only) |
| Physocarpus malvaceus | Mallow ninebark | 3-6 ft / low / no | no | no | yes (5-9) | no | WW(g) | yes (15 ft, SL/UT/DV/WB) |
| Chilopsis linearis | Desert willow | 6-25 ft / very low / no (zones 7-10) | yes | no | yes (6-10) | no | yes | no |
| Amelanchier alnifolia | Saskatoon serviceberry | 12 ft / low / no | yes | no | yes (3-8) | no (cultivar 'Saskatoon' low) | WW(g) | yes (26 ft, SL/UT/DV/WB) |
| Pinus monophylla | Singleleaf pinyon | 8-15 ft / very low / no | no | no | yes (5-10) | no | WW(g) | yes (SL/UT; contracting only) |
| Epilobium (Zauschneria) californica | Fire chalice / hummingbird flower | 12-18 in / very low / YES | yes (as Zauschneria californica subsp. latifolia) | yes | yes (garrettii, latifolia) | no | WW(g) | yes (as Epilobium canum 'Garretts firechalice', 2 ft) |

Sources: the CGP table above; [G07](https://conservationgardenpark.jvwcd.gov/file/b8e0dd60-3a91-4e51-9a0f-267757f61cc1/Plant-List---Utah-Natives.pdf); [GB](https://conservationgardenpark.jvwcd.gov/file/5654c035-b037-4528-99e9-87e4b1ba1dda/Utah-Natives.pdf); [CUWCD](https://cuwcd.gov/assets/documents/conservation/2020PlantList.pdf); [Utah House](https://extension.usu.edu/cwel/files/Utah_House_Plant_List_v2_4p.pdf); [USU WW](https://extension.usu.edu/cwel/research/water-wise-plants-for-utah-landscapes.php); [USU Finder](https://extension.usu.edu/ecorestore/assessment-tool?submit-plant-chars=&view=list).

Native species that are on two or more lists but NOT in CGP's native=Yes set: Penstemon cyananthus (G07 + USU Finder), Hedysarum boreale (G07, GB, CUWCD, Finder), Astragalus utahensis (G07, GB, CUWCD, USU WW), Stanleya pinnata (G07; USU fact sheet), Purshia mexicana (CUWCD, USU WW as Cowania, USU Finder, GB "cliffrose", USU fact sheet; CGP DB says No), Artemisia frigida (G07, Utah House, Finder UT only), Delphinium occidentale (G07, Finder), Eriogonum ovalifolium (G07, CUWCD), Holodiscus dumosus (CUWCD, USU WW), Zauschneria garrettii (CUWCD, Utah House cultivar, Finder), Chrysothamnus viscidiflorus (Utah House, Finder), Rosa woodsii (Utah House, USU WW, Finder), Celtis reticulata (Utah House only).

### Inferences
- Strongest cross-list candidates to add (all not in your 33): Chamaebatiaria millefolium, Cercocarpus ledifolius, Mirabilis multiflora, Rhus glabra, Asclepias tuberosa, Arctostaphylos uva-ursi, Sphaeralcea grossulariifolia and S. munroana, Shepherdia argentea, Schizachyrium scoparium, Ephedra viridis, Forestiera neomexicana, Prunus besseyi, Physocarpus malvaceus, Juniperus scopulorum, Pinus edulis, Rosa woodsii.
- Park-strip-appropriate subset (CGP YES tag, size under ~2.5 ft): Erigeron utahensis, Viguiera multiflora, Berlandiera lyrata, Epilobium californica, Kinnikinnick, Yucca harrimaniae (spiny), Tetraneuris acaulis var. ivesiana, Solidago multiradiata. Flag Yucca harrimaniae as sharp-leaved (CGP "Cactus or Succulent"; USU notes tall or prickly plants are often restricted in park strips).
- A multi-list count says "commonly recommended", not "grows well on the Wasatch Front"; lists share authors and none gives failure data.

### Gaps
- Rows "yes?" or "no" in USU Finder only reflect the tri-county list I filtered; I did not search the Finder for Davis-only records of species flagged "No".
- CGP size/irrigation for Berberis haematocarpa etc. is in the main table; not repeated.
- Lists I could not read (digitalcommons PDFs, USU Tree Browser, Weber Basin DB, Red Butte, Plant Select) may add support.
