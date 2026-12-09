# Wasatch Front native plants: availability and public-garden showcase (verified pass)

Overwrites the blocked earlier attempt. Rules used: natives only; cultivars listed separately; every claim has a URL.

## Pages read in full (fetch.sh succeeded) vs failed

READ IN FULL (text returned):
- Plant Select, 25+ straight species natives: https://plantselect.org/straight-species-natives/
- Plant Select plant pages, 24 species, read for Height / Zone / Water / "Native Origins" fields (URL pattern https://plantselect.org/plant/<genus-species>/, e.g. https://plantselect.org/plant/penstemon-rostriflorus/). Kannah Creek page: https://plantselect.org/plant/eriogonum-umbellatum-var-aureum-psdowns/
- Conservation Garden Park (CGP) "Plant List: Utah Natives" PDF (dated 3/16/2007): https://conservationgardenpark.jvwcd.gov/file/b8e0dd60-3a91-4e51-9a0f-267757f61cc1/Plant-List---Utah-Natives.pdf
- CGP "Utah Natives" landscape design brochure PDF: https://conservationgardenpark.jvwcd.gov/file/5654c035-b037-4528-99e9-87e4b1ba1dda/Utah-Natives.pdf
- CGP blog "Dry Shade Gardening": https://conservationgardenpark.jvwcd.gov/blog/351/dry-shade-gardening
- CGP plant pages (only the "Utah Native / zone / irrigation" lines read): Utah daisy /plants/794, Kannah Creek buckwheat /plants/1514, Dwarf blue rabbitbrush /plants/1228, Plains pricklypear /plants/1102 (all under https://conservationgardenpark.jvwcd.gov). Harriman yucca /plants/462 returned no matching lines.
- USU CWEL Water-Wise Plants page: https://extension.usu.edu/cwel/water-wise-plants (page text read; the linked fact sheets were NOT opened, only their titles and teaser lines)
- USU Native Plant Nurseries (forestry): https://extension.usu.edu/forestry/rural-forests/native-plant-nurseries
- USU Eagle Mountain fact sheet web page: https://extension.usu.edu/cwel/research/landscape-plants-for-eagle-mountain-utah.php (HTML had no plant list; the list is in a separate PDF I did not open)
- Plant Select native origins page: https://plantselect.org/plant-select-plant-native-origins/ (lists load by script; contained no plant names)
- KSL event listing, Red Butte Fall Plant Sale 2026: https://www.ksl.com/events/details/589769

FAILED / EMPTY / NOT USEFUL:
- Red Butte "Utah natives for your garden" https://redbuttegarden.github.io/utah-natives-for-your-garden/ : HTTP 000, empty body.
- redbuttegarden.org/utah-natives-for-your-garden/, /plant-sale/, /plants/search/ : HTTP 404 pages. https://www.redbuttegarden.org/events/spring-plant-sale/ : HTTP 000.
- Red Butte sale PDFs (/media/documents/Native_Plants_*.pdf): not fetched (stated as 403 by the assignment). Their contents below come ONLY from WebSearch snippets.
- Plant Select pages for Penstemon strictus / eatonii and one Kannah Creek URL guess: HTTP 500 (WordPress error).
- Plant Select 'Baby Blue' species-page variant /plant/ericameria-nauseosa/ : HTTP 500.
- wyoextension.org growers page (Utah growers): HTTP 000, empty. High Mountain Nursery list not obtained.
- CUWCD 2020 plant list PDF: fetched but text is garbled/mostly cultivars and non-natives; nothing usable extracted.
- Eagle Mountain PDF, Axios 2026 "Where to buy Utah native plants", unps.org, utahschoice.org, Deseret 2006 article body (only title read), CGP plant database listing pages: not read.
- Not attempted: Weber Basin plant database, Red Hills, swbiodiversity.org, individual USU fact sheets.

## 1. Red Butte Garden: natives featured

### Takeaway
I could not read any Red Butte list. Search snippets show native sale lists are dominated by penstemons, plus blue grama, winecups and harebell; native lists are separate from "waterwise" lists that carry non-native cultivars.

### Cited Findings
- (SNIPPET ONLY) Spring 2025 native sale list includes six penstemons: desert, beaked, Rocky Mountain, Uintah, Utah, Venus; list says plants are native to Utah and the region, most low water, availability varies. — [Red Butte spring 2025 native PDF](https://redbuttegarden.org/media/documents/Native_Plants_Spring_Plant_Sale_2025.pdf) via WebSearch summary
- (SNIPPET ONLY) Fall 2023 list tagged Natives includes Penstemon: taper leaf, southwestern, mat, cardinal, prairie, yellow, Wasatch, Davidson's, firecracker, large flower, bluemat, Palmer. — [Fall 2023 list](https://redbuttegarden.org/media/documents/Fall_Plant_Sale_2023-plant_list.pdf) via WebSearch summary
- (SNIPPET ONLY) Fall 2025 native list fragment shows blue grama, winecups, harebell. — [Fall 2025 native PDF](https://redbuttegarden.org/media/documents/Native_Plants_2025_Fall_Plant_Sale.pdf) via WebSearch summary
- (SNIPPET ONLY) Fall 2025 waterwise list shows penstemon cultivars 'Coral Baby', 'SteppeSuns Sunset Glow', 'Red Rocks' (not labeled Utah natives; P. barbatus, P. x mexicali). — [Waterwise fall 2025 PDF](https://redbuttegarden.org/media/documents/Waterwise_plants_2025_Fall_Plant_Sale.pdf)
- Fall 2026 sale (Sep 26 2026 per KSL; search summary said Sep 25) offers "native and waterwise plants, ornamental grasses, perennials, trees, and shrubs." No 2026 native list found. — [KSL](https://www.ksl.com/events/details/589769)
- Red Butte site shows a "Local Retail Partners" link (not opened). — [redbuttegarden.org 404 page footer](https://redbuttegarden.org/plants/search/)
- CGP page for Utah daisy lists garden areas "Neighborhood Landscapes" and "A Desert with Altitude"; Utah daisy zone 4-8, full sun, very low water, blooms May-Jun. — [CGP](https://conservationgardenpark.jvwcd.gov/plants/794/utah-daisy) (Utah Native / park-strip lines not captured in my read)

### Inferences
- Penstemons are Red Butte's native sale anchor; species not otherwise found elsewhere (P. utahensis, P. uintahensis, P. venustus, P. pseudospectabilis) are available there as plants, but I could not confirm any from the actual PDF.

### Gaps
- Red Butte "Utah natives for your garden" page and water-conservation garden pages unreadable; sale PDFs unreadable; no plants-vs-seed info for Red Butte (sales are plants).

## 2. Plant Select: natives and native cultivars (zones 5-7)

### Takeaway
Plant Select says its straight-species natives are sold as seed or young plants. Using Plant Select's own "Native Origins" field, ten of its straight species list UT and span zones 5-7. Several others it calls "western natives" do not list Utah.

### Cited Findings
- Plant Select states straight species natives "may be found for purchase as seeds or young plants" and urges buying by botanical name. — [Plant Select](https://plantselect.org/straight-species-natives/)
- Plant Select lists 85+ North American natives; ask at independent garden centers, online retailers, wholesalers. — [Native origins](https://plantselect.org/plant-select-plant-native-origins/); [straight species](https://plantselect.org/straight-species-natives/)
- Straight species with UT in "Native Origins" (height; zones; water): 
  - Penstemon rostriflorus, Bridges' penstemon (24-36 in; 4b-8; moderate to xeric; AZ CA CO NM NV UT) — [PS](https://plantselect.org/plant/penstemon-rostriflorus/)
  - Penstemon xylus, Tushar bluemat (3-6 in; 5a-8b; UT only) — [PS](https://plantselect.org/plant/penstemon-xylus/)
  - Penstemon pseudospectabilis, desert beardtongue (32-36 in; 5-9; AZ CA NM UT) — [PS](https://plantselect.org/plant/penstemon-pseudospectabilis/)
  - Amsonia jonesii, Colorado desert bluestar (10-14 in; 4-9; AZ CO NM UT) — [PS](https://plantselect.org/plant/amsonia-jonesii/)
  - Solidago multiradiata, Rocky Mountain goldenrod (6-12 in; 4-9; UT among 11 states) — [PS](https://plantselect.org/plant/solidago-multiradiata/)
  - Aquilegia chrysantha, golden columbine, sold as DENVER GOLD (30-36 in; 3-8; moderate to moist; AZ CO NM TX UT); PS says it is a straight species despite the brand — [PS](https://plantselect.org/plant/aquilegia-chrysantha/)
  - Sporobolus wrightii, giant sacaton (60-84 in; 5-8; AZ CA NM OK SC TX UT) — [PS](https://plantselect.org/plant/sporobolus-wrightii/) (too large for park strips)
  - Chamaebatiaria millefolium, fernbush (5-6 ft; 4b-8; dry to xeric; AZ CA ID NV OR UT) — [PS](https://plantselect.org/plant/chamaebatiaria-millefolium/)
  - Cercocarpus intricatus, littleleaf mountain mahogany (4-5 ft; 3-9; UT among 7 states) — [PS](https://plantselect.org/plant/cercocarpus-intricatus/)
  - Fallugia paradoxa, canyon plume/Apache plume (4-6 ft; 4-8; on the 33-list) — [PS](https://plantselect.org/plant/fallugia-paradoxa/)
- Straight species Plant Select sells that do NOT list UT in its Native Origins field: Salvia pachyphylla (AZ CA NV), Scrophularia macrantha (NM), Agastache rupestris (AZ NM), Penstemon mensarum (CO), Heuchera pulchella (NM), Rhamnus smithii (CO NM), Jamesia americana (AZ CA CO NM NV WY), Amorpha nana (CO and Plains states), Callirhoe involucrata (list of 19 states has no UT), Berlandiera lyrata, Engelmannia, Liatris ligulistylis, Hesperaloe, Paxistima canbyi (eastern US), Echinacea tennesseensis (TN). — Plant Select pages as in the URL pattern above, e.g. [Agastache](https://plantselect.org/plant/agastache-rupestris/), [Callirhoe](https://plantselect.org/plant/callirhoe-involucrata/), [Jamesia](https://plantselect.org/plant/jamesia-americana/)
  - Caveat: Callirhoe involucrata and Jamesia americana are widely described as occurring in Utah elsewhere, but I did not source that; Plant Select's field omits UT. Red Butte snippets list winecups on its native sale list (fall 2025, snippet only).
- Dwarf/Baby Blue rabbitbrush, Ericameria nauseosa var. nauseosa: Plant Select Native Origins lists CO KS MT ND NE NM OK SD TX WY (no UT) — [PS](https://plantselect.org/plant/ericameria-nauseosa-var-nauseosa/); but CGP marks "Dwarf Blue Rabbitbrush" Utah Native: Yes, zone 4-9, very low water — [CGP](https://conservationgardenpark.jvwcd.gov/plants/1228/dwarf-blue-rabbitbrush). CONFLICT, flag.

### Cultivars (kept separate)
- KANNAH CREEK(R) buckwheat, Eriogonum umbellatum var. aureum 'Psdowns' (12-16 in; zones 3-8; species-level origins CO ID MT NV OR UT WY) — [PS](https://plantselect.org/plant/eriogonum-umbellatum-var-aureum-psdowns/); CGP marks it Utah Native: No, zone 3-8, low water, "Park Strip #3" — [CGP](https://conservationgardenpark.jvwcd.gov/plants/1514/kannah-creek-buckwheat)
- 'Baby Blue' rabbitbrush (selection of E. nauseosa var. nauseosa; Plant Select page above; origin Colorado Front Range per search summary, not read).
- DENVER GOLD columbine and SUNSET hyssop are brand names on straight species (not true cultivars) — [PS](https://plantselect.org/straight-species-natives/)
- 'Blade of Sun' and 'Amethyst' snowberry (cultivars of snowberry, CGP blog names the species "Symphoricampos utahensis"; likely a spelling/taxonomy issue, check) — [CGP blog](https://conservationgardenpark.jvwcd.gov/blog/351/dry-shade-gardening)

### Inferences
- For zones 5-7 on the Wasatch Front, ranges above fit except Amorpha nana (3-6) and Penstemon xylus' need for perfect drainage (unsourced).

### Gaps
- Plant Select "Native Origins" list for all 85+ plants not rendered; native selections (Plant Select's wild-collected selections) not enumerated. Plant Select Utah retailers not opened (https://plantselect.org/where-to-buy/retailers/ exists).

## 3. Conservation Garden Park (West Jordan): natives recommended for homes

### Takeaway
CGP's "Utah Natives" lists are the richest source read in full, but the 2007 list mixes in non-natives and must be filtered. CGP tells homeowners to look for "Utah's Choice" tagged natives at participating nurseries.

### Cited Findings
- Garden plant list "Utah Natives" (planted in the garden; updated 3/16/2007) — [CGP PDF](https://conservationgardenpark.jvwcd.gov/file/b8e0dd60-3a91-4e51-9a0f-267757f61cc1/Plant-List---Utah-Natives.pdf):
  - Trees: Acer grandidentatum, A. glabrum, Quercus gambelii, Q. x pauciloba, Prunus virginiana, Juniperus scopulorum, J. osteosperma, Pinus edulis, P. aristata, Abies concolor, Picea pungens, Robinia neomexicana, Chilopsis linearis, Cupressus arizonica.
  - Shrubs: Cercocarpus montanus, C. ledifolius, C. intricatus, Fallugia, Salvia dorrii, Purshia tridentata, Rhus trilobata, R. glabra, Artemisia tridentata, A. nova, Ephedra viridis, Chamaebatiaria, Philadelphus microphyllus, Mahonia repens, M. fremontii, M. haematocarpa, Amelanchier utahensis, A. alnifolia (and var. pumila), Ribes aureum, Shepherdia argentea, Atriplex canescens, A. confertifolia, Gutierrezia sarothrae, Symphoricarpos albus, Forestiera neomexicana, Amorpha fruticosa, Juniperus communis, Ericameria nauseosa (subsp. consimilis, var. hololeuca), Yucca baccata, Y. baileyi, Y. harrimaniae, Y. utahensis, Nolina microcarpa, Pachystima myrsinites.
  - Perennials: Penstemon strictus, eatonii, palmeri, comarrhenus, cyananthus, rostriflorus, angustifolius var. dulcis, whippleanus; Aquilegia caerulea, A. scopulorum, A. formosa; Linum lewisii; Eriogonum umbellatum, ovalifolium, jamesii, corymbosum; Sphaeralcea munroana, caespitosa, grossulariifolia; Oenothera caespitosa; Ratibida columnifera; Gaillardia pinnatifida; Tetraneuris acaulis; Mirabilis multiflora; Geranium viscosissimum; Hedysarum boreale; Stanleya pinnata; Argemone munita; Iris missouriensis; Erigeron speciosus, E. flagellaris; Phlox longifolia; Cryptantha flava; Psilostrophe sparsiflora; Calylophus hartwegii, C. lavandulifolius; Asclepias tuberosa; Salvia azurea; Astragalus utahensis; Delphinium occidentale; Lotus rigidus; Artemisia frigida; Zauschneria (Epilobium) latifolia; Viguiera multiflora.
  - Grasses: Sporobolus airoides, Bouteloua gracilis, B. curtipendula, Schizachyrium scoparium, Andropogon gerardii, Elymus cinereus, E. canadensis, Poa fendleriana, Buchloe dactyloides.
  - Groundcovers/other: Arctostaphylos uva-ursi, Antennaria parvifolia, Opuntia erinacea, Clematis ligusticifolia.
  - NOT Utah natives despite being on the list: Marrubium vulgare, Centranthus ruber, Aurinia saxatilis, Cerastium tomentosum, Salvia officinalis, Artemisia dracunculus, Caragana arborescens, Prunus tomentosa, Saccharum ravennae. Treat the list as unreliable on native status; Salvia azurea, Andropogon, Buchloe, Asclepias tuberosa and Robinia neomexicana are not Utah-wide natives to my knowledge (not sourced).
- CGP brochure "favorite Utah natives": grasses alkali sacaton, blue grama, Great Basin wildrye, Indian ricegrass, little bluestem; shrubs shadscale, Dorr sage, Harriman's yucca, cliffrose, Apache plume, oakleaf sumac, Utah serviceberry, Mormon tea, littleleaf mockorange, mountain big sagebrush, creeping Oregon grape, golden currant, fernbush; trees bigtooth maple, white fir, Gambel oak, curl-leaf mountain mahogany, pinyon pine; perennials desert four o'clock, greenstem paperflower, gooseberryleaf globemallow, hummingbird flower, Indian paintbrush, little beebalm, penstemons, showy sandwort, silver sage, sticky geranium, sulfur-flower buckwheat, sundancer daisy, tufted evening primrose, Utah ladyfinger, Utah sweetvetch. — [CGP brochure](https://conservationgardenpark.jvwcd.gov/file/5654c035-b037-4528-99e9-87e4b1ba1dda/Utah-Natives.pdf)
- Brochure: "Certain native plants have been propagated and marketed by the Intermountain Native Plant Growers Association, which are available at participating nurseries and labeled 'Utah's Choice'"; points to utahschoice.org. — same brochure
- CGP dry-shade blog recommends mountain snowberry (with cultivars above) and mallow-leaf ninebark (Physocarpus malvaceus, "dry shade native shrub"; exfoliating bark, small, red fall color); the other three picks (Phlomis cashmeriana, Epimedium, Symphytum) are non-native. — [CGP blog](https://conservationgardenpark.jvwcd.gov/blog/351/dry-shade-gardening)
- CGP plant pages carry a "Utah Native" flag: Plains pricklypear (Opuntia polyacantha) Yes, zone 4-10, very low water — [CGP](https://conservationgardenpark.jvwcd.gov/plants/1102/plains-pricklypear)
- CGP site: advanced search filters include irrigation, light, garden area; I did not read the database listing. — [CGP plants](https://conservationgardenpark.jvwcd.gov/plants)

### Inferences
- The brochure (landscape design #2) is the best "recommended for homes" list; the PDF list is "what is planted".

### Gaps
- No CGP blog post or class page beyond the dry-shade post was read; no CGP plant-sale page found. CGP does not itself sell plants per what I read.

## 4. USU Extension: natives sold in nurseries / Utah growers

### Takeaway
USU pages I could read do not name Utah retail nurseries stocking natives. The USU nursery list is a restoration/revegetation list (mostly out-of-state), and the water-wise page points to public garden databases.

### Cited Findings
- USU native nursery list (for restoration, erosion control, habitat; "many provide custom growing") includes Utah entries High Mountain Nursery (3645 S Hwy 189, Charleston UT; mailing Park City) and Spring Creek Landscape LLC (Heber City); the rest are ID, MT, WY, CO, OR. — [USU](https://extension.usu.edu/forestry/rural-forests/native-plant-nurseries)
- USU water-wise page links plant lists: CGP database, Lady Bird Johnson Utah collection, Native Plants for the Intermountain West (WERA-1013), Plant Select, Red Butte, Red Hills Desert Garden, Tree Browser, Utah House, SLC Public Utilities, Weber Basin "Plants in the Garden". — [USU](https://extension.usu.edu/cwel/water-wise-plants)
- USU says native plants may be limited in availability and not all natives suit gardens; aspen does poorly at low altitude and low water. — [USU water-wise](https://extension.usu.edu/cwel/water-wise-plants); [USU Eagle Mountain](https://extension.usu.edu/cwel/research/landscape-plants-for-eagle-mountain-utah.php)
- USU fact sheets titled (not opened): apache plume, curl-leaf mountain mahogany, firecracker penstemon, little bluestem, Mexican cliffrose (Purshia mexicana, southern range), mountain beebalm, prince's plume (Stanleya pinnata, to 5 ft). Apache plume: evergreen shrub to 5 ft. — [USU water-wise](https://extension.usu.edu/cwel/water-wise-plants)
- (SNIPPET ONLY) Intermountain Native Plant Growers Association, founded 2003, Utah's Choice tagging program covers 40 key species; a 2005 article reported 90 members incl. 65 nurseries. — [INPGA article](https://npn.rngr.net/npn/journal/articles/intermountain-native-plant-growers-association-a-non-profit-trade-organization-promoting-landscape-use-of-native-plants/at_download/file) via WebSearch summary; current nursery list not found.
- (SNIPPET ONLY) Axios 2026 guide: many go-to Utah nurseries left the industry in ~15 years; High Country Gardens takes online orders only; many local nurseries sell some natives. — [Axios](https://www.axios.com/local/salt-lake-city/2026/04/30/where-to-buy-utah-native-plants)

### Gaps
- No USU page naming Wasatch Front retail nurseries; WERA growers page and utahschoice.org unreachable; High Mountain Nursery list not seen.

## 5. Species across several sources (this pass, read sources only)

- Fernbush (Chamaebatiaria millefolium): CGP list, CGP brochure, Plant Select (UT native). Plant Select; CGP.
- Apache/canyon plume (Fallugia paradoxa): CGP x2, Plant Select, USU fact-sheet title.
- Curl-leaf mountain mahogany (Cercocarpus ledifolius): CGP x2, USU fact sheet title. Large; USU calls it large shrub to small tree.
- Penstemon rostriflorus: CGP list, Plant Select (UT).
- Penstemon eatonii / strictus / palmeri / cyananthus: CGP; eatonii also USU title; Palmer, Wasatch and firecracker also in Red Butte fall 2023 snippet.
- Blue grama: CGP x2, Red Butte fall 2025 (snippet).
- Winecups (Callirhoe involucrata): Plant Select (UT not in its origin list), Red Butte fall 2025 (snippet). Not on CGP list.
- Penstemon xylus (bluemat): Plant Select (UT only); Red Butte fall 2023 "bluemat" (snippet; likely same, unconfirmed).
- Penstemon pseudospectabilis: Plant Select (UT), Red Butte spring 2025 (snippet).
- Eriogonum umbellatum: CGP list and brochure, Plant Select 'Kannah Creek'.
- Dwarf rabbitbrush: Plant Select, CGP (conflict on UT status).
- Aquilegia: CGP (caerulea, scopulorum, formosa), Plant Select (chrysantha, UT).

## 6. New species (beyond the 33), with source, form of sale, cultivars

Sale form: "plants/seed" known only where stated. Plant Select species: seed or young plants. CGP list species: planted in garden; sale form not stated. Red Butte: plants at sales.

| Species | Source(s) | Sold as | Notes |
|---|---|---|---|
| Penstemon rostriflorus | PS, CGP list | plants/seed (PS) | 24-36 in; 4b-8 |
| Penstemon xylus | PS; RB fall 2023 snippet | plants/seed | 3-6 in mat; 5a-8b |
| Penstemon pseudospectabilis | PS; RB spring 2025 snippet | plants/seed | 32-36 in |
| Penstemon cyananthus | CGP list; RB 2023 snippet | plants (RB) | |
| Penstemon comarrhenus, angustifolius var. dulcis, whippleanus | CGP list only | unknown | native status of P. angustifolius in Utah unconfirmed |
| Penstemon utahensis, uintahensis, venustus, caespitosus ("mat") | RB snippets only | plants (RB) | unverified |
| Amsonia jonesii | PS | plants/seed | 10-14 in; zones 4-9 |
| Solidago multiradiata | PS | plants/seed | 6-12 in; keystone per PS |
| Aquilegia chrysantha (DENVER GOLD) | PS | seed/plants | brand on species |
| Aquilegia scopulorum, A. formosa | CGP list | unknown | |
| Sporobolus wrightii | PS | | 5-7 ft, large |
| Sporobolus airoides | CGP list, brochure | unknown | |
| Chamaebatiaria millefolium | CGP, PS | plants/seed | 5-6 ft |
| Cercocarpus intricatus | PS, CGP | plants/seed | 4-5 ft |
| Cercocarpus ledifolius | CGP, USU | unknown | large |
| Ericameria nauseosa var. nauseosa / subsp. consimilis / var. hololeuca | PS, CGP | plants/seed | cultivar 'Baby Blue' |
| Eriogonum corymbosum, ovalifolium, jamesii | CGP list | unknown | |
| Sphaeralcea munroana, caespitosa, grossulariifolia | CGP list/brochure | unknown | |
| Tetraneuris acaulis, Mirabilis multiflora, Geranium viscosissimum, Hedysarum boreale, Stanleya pinnata, Astragalus utahensis, Argemone munita, Psilostrophe sparsiflora, Calylophus spp., Cryptantha flava, Iris missouriensis, Zauschneria | CGP list/brochure | unknown | prince's plume to 5 ft (USU) |
| Phlox longifolia, Erigeron flagellaris/speciosus, Antennaria parvifolia, Arctostaphylos uva-ursi | CGP list | unknown | groundcovers |
| Bouteloua curtipendula, Elymus cinereus, Poa fendleriana, Schizachyrium scoparium, Achnatherum hymenoides (brochure) | CGP | unknown | |
| Ephedra viridis, Philadelphus microphyllus, Mahonia fremontii/haematocarpa, Atriplex canescens/confertifolia, Shepherdia argentea, Gutierrezia sarothrae, Artemisia nova, A. frigida, Rhus glabra, Amelanchier alnifolia, Forestiera neomexicana, Physocarpus malvaceus, Yucca harrimaniae/baccata/baileyi/utahensis, Opuntia erinacea/polyacantha | CGP list/blog/pages | unknown | |
| Trees: Acer glabrum, Juniperus scopulorum/osteosperma, Pinus edulis/aristata, Abies concolor, Picea pungens, Chilopsis linearis | CGP list | unknown | Chilopsis and Cupressus arizonica are southwestern, hardiness unverified |
| Callirhoe involucrata | PS, RB snippet | plants | UT status unsourced |
| Campanula rotundifolia | RB fall 2025 snippet | plants (RB) | |
| Penstemon strictus/eatonii cultivars | none found | | |

## 7. One-line availability notes for the 33 listed species

(CGP = on the CGP garden's Utah-natives list, i.e. showcased, not necessarily sold; PS = Plant Select.)
- Penstemon strictus: CGP list and brochure showcase it; no sale source found. [CGP](https://conservationgardenpark.jvwcd.gov/file/b8e0dd60-3a91-4e51-9a0f-267757f61cc1/Plant-List---Utah-Natives.pdf)
- P. palmeri: CGP list; Red Butte fall 2023 snippet (Palmer penstemon). [RB 2023](https://redbuttegarden.org/media/documents/Fall_Plant_Sale_2023-plant_list.pdf)
- P. eatonii: CGP list/brochure, USU fact sheet; Red Butte fall 2023 snippet (firecracker). [USU](https://extension.usu.edu/cwel/water-wise-plants)
- Linum lewisii: CGP list (as Linum perenne subsp. lewisii); no sale source. [CGP](https://conservationgardenpark.jvwcd.gov/file/b8e0dd60-3a91-4e51-9a0f-267757f61cc1/Plant-List---Utah-Natives.pdf)
- Gaillardia aristata: not on any list I read (CGP has G. pinnatifida only); no availability found.
- Achillea millefolium: not found in any source read.
- Aquilegia caerulea: CGP list; no sale source. [CGP](https://conservationgardenpark.jvwcd.gov/file/b8e0dd60-3a91-4e51-9a0f-267757f61cc1/Plant-List---Utah-Natives.pdf)
- Eriogonum umbellatum: CGP list/brochure; Plant Select cultivar 'Kannah Creek' sold. [PS](https://plantselect.org/plant/eriogonum-umbellatum-var-aureum-psdowns/)
- Sphaeralcea coccinea: not found (CGP lists other globemallows only).
- Asclepias speciosa: not found (CGP lists A. tuberosa only).
- Monarda fistulosa: USU "Mountain Beebalm" fact-sheet title only (species not confirmed); CGP brochure lists "little beebalm". [USU](https://extension.usu.edu/cwel/water-wise-plants)
- Oenothera caespitosa: CGP list and brochure. [CGP brochure](https://conservationgardenpark.jvwcd.gov/file/5654c035-b037-4528-99e9-87e4b1ba1dda/Utah-Natives.pdf)
- Ratibida columnifera: CGP list ("Mexican hat"); no sale source.
- Heuchera parvifolia: not found (PS sells H. pulchella, a NM species).
- Salvia dorrii: CGP list and brochure; no sale source.
- Artemisia tridentata: CGP list, brochure (mountain big sagebrush); no sale source.
- Ericameria nauseosa: PS sells var. nauseosa ('Baby Blue'); CGP lists subspecies/varieties. [PS](https://plantselect.org/plant/ericameria-nauseosa-var-nauseosa/)
- Cercocarpus montanus: CGP list; no sale source.
- Fallugia paradoxa: PS (canyon plume), CGP, USU fact sheet. [PS](https://plantselect.org/plant/fallugia-paradoxa/)
- Purshia tridentata: CGP list ("bitterbrush"); no sale source.
- Rhus trilobata: CGP list and brochure (oakleaf sumac).
- Cornus sericea: not found in sources read.
- Symphoricarpos oreophilus: CGP list has S. albus; CGP blog sells/recommends "mountain snowberry" with cultivars 'Blade of Sun', 'Amethyst' (name given as S. utahensis). [CGP blog](https://conservationgardenpark.jvwcd.gov/blog/351/dry-shade-gardening)
- Mahonia repens: CGP list and brochure (creeping Oregon grape).
- Amelanchier utahensis: CGP list and brochure.
- Prunus virginiana: CGP list (chokecherry).
- Sambucus cerulea: not found.
- Ribes aureum: CGP list, brochure (golden currant).
- Acer grandidentatum: CGP list, brochure (bigtooth maple).
- Quercus gambelii: CGP list, brochure.
- Bouteloua gracilis: CGP list and brochure; Red Butte fall 2025 snippet (blue grama). [RB fall 2025](https://redbuttegarden.org/media/documents/Native_Plants_2025_Fall_Plant_Sale.pdf)
- Achnatherum hymenoides: CGP brochure ("Indian rice grass").
- Pseudoroegneria spicata: not found.

## Corrections to the earlier report (reports/Wasatch Front native landscape plants.md)
- Confirmed present on CGP lists: Eriogonum corymbosum, Mirabilis multiflora, Geranium viscosissimum, Hedysarum boreale, Aquilegia formosa, Phlox longifolia, Antennaria parvifolia, Erigeron flagellaris, Sphaeralcea munroana, Penstemon cyananthus, Chamaebatiaria, Ephedra viridis, Philadelphus microphyllus, Artemisia frigida, Cercocarpus ledifolius, Juniperus scopulorum, Sporobolus airoides, Opuntia erinacea, Yucca harrimaniae/baccata/baileyi. Heuchera rubescens, Koeleria, Muhlenbergia and Pinifolius were NOT on the lists read.
- Rejected/corrected: the CGP "Utah natives" PDF is not a clean native list (see non-natives above). Penstemon rostriflorus and P. xylus are Utah natives per Plant Select, not just "Utah range unchecked". Agastache rupestris: Plant Select origins AZ, NM (no UT), consistent with earlier doubt. Kannah Creek is confirmed a cultivar. Tushar bluemat is UT-endemic per Plant Select ("UT" only).
- Not re-checked: all Axios, Lawn Love, Moab, Park City, SLCC and other snippet-based items from the earlier report remain unverified.
