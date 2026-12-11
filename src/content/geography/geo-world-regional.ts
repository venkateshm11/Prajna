import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'geo-world-regional',
  subjectId: 'geography',
  unitId: 'geo-u2',
  unitTitle: 'Indian, Economic & World Geography',
  chapterId: 'geo-c8',
  chapterTitle: 'World Physical & Regional Geography',
  title: 'World Climatic Biomes, Mountains, Deserts, Strategic Straits & Resource Regions',
  description:
    'Exhaustive world physical and regional atlas synthesis covering global Köppen climatic biomes, fold/block mountains, plateaus, deserts, temperate grasslands, strategic maritime chokepoints, transboundary river basins, and continental mineral–industrial hubs.',
  syllabusMapping: ['upsc-pre-geo-tectonics'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 44,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'international-relations',
      rationale:
        'Maritime chokepoints (Hormuz, Bab-el-Mandeb, Malacca, Suez, Bosporus), transboundary river politics (Nile, Mekong), and Arctic/critical-mineral routes directly shape global geopolitics.',
    },
    {
      subjectId: 'environment',
      rationale:
        'Global biomes (Amazon, Boreal Taiga, Mediterranean, Tundra), desertification, and Aral Sea ecological collapse anchor global conservation frameworks.',
    },
  ],
  importantFacts: [
    'Hot Tropical Deserts (Sahara, Atacama, Namib, Mojave, Arabian, Western Australian) cluster on the western margins of continents between 15° and 30° latitude due to subtropical high-pressure subsidence, offshore trade winds, and cold eastern-boundary ocean currents.',
    'Mediterranean Climate (Cs, 30°–45° western margins) is uniquely characterized by warm dry summers (offshore trades under shifted subtropical highs) and mild wet winters (onshore Westerlies), supporting sclerophyllous citrus/olive/vineyard agriculture.',
    'The "Lithium Triangle" (Salar de Uyuni in Bolivia, Salar de Atacama in Chile, Salar del Hombre Muerto in Argentina) holds over half of global lithium brine resources, while DRC’s Katanga belt dominates global cobalt supply.',
    'The Danube is the world’s most international river, flowing through or bordering 10 European countries before emptying into the Black Sea.',
    'Critical global maritime chokepoints link strategic basins: Strait of Hormuz (Persian Gulf ↔ Gulf of Oman), Bab-el-Mandeb (Red Sea ↔ Gulf of Aden), Bosporus (Black Sea ↔ Sea of Marmara), Strait of Malacca (Andaman Sea ↔ South China Sea), and Bering Strait (Arctic ↔ Pacific).',
    'Temperate Grasslands bear distinct regional names across continents: Steppes (Eurasia), Prairies (North America), Pampas (Argentina/Uruguay), Veld (South Africa), Downs (Australia), and Pustaz (Hungary).',
    'Lake Baikal (Siberia, a tectonic rift lake) is Earth’s deepest (~1,642 m) and largest-volume freshwater lake, while the Caspian Sea is Earth’s largest enclosed saline water body.',
  ],
  sections: [
    {
      id: 'wr-biomes',
      heading: '1. Major World Climatic Biomes (G.C. Leong & Köppen Synthesis)',
      kind: 'classification',
      paragraphs: [
        {
          id: 'wr-p1',
          text: 'Global climate zones follow latitudinal solar belts, planetary wind shifts (ITCZ, Trade Winds, Westerlies), ocean current asymmetry (warm western vs cold eastern margins), and continentality. Understanding each biome’s seasonal moisture trigger explains its natural flora, soil order, and agricultural specialization.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'world-biomes-table',
            caption: 'Comparative Synthesis of Major World Climatic Regions & Biomes',
            headers: ['Climatic Region (Köppen)', 'Latitudes & Key Regions', 'Rainfall & Thermal Regime', 'Natural Vegetation, Soil & Economy'],
            rows: [
              ['Hot, Wet Equatorial (Af)', '0°–10° N/S (Amazon, Congo, Indonesia/Malaysia)', '>200 cm convectional afternoon rain; ~27°C year-round; small annual range', 'Dense multi-tiered Selvas (mahogany, ebony, rubber); leached Latosols; shifting cultivation, oil palm, cocoa'],
              ['Savanna / Sudan (Aw)', '10°–20° N/S (Llanos, Campos, African Sahel–Savanna, N. Australia)', 'Distinct wet summer (ITCZ) & dry winter; 75–150 cm', 'Tall elephant grass + scattered umbrella acacias/baobabs; pastoralism & big-game biodiversity'],
              ['Hot Desert (BWh) & Mid-Lat Desert (BWk)', '15°–30° W. margins (Sahara, Atacama, Namib) & interior (Gobi, Taklamakan)', '<25 cm; extreme diurnal range; subtropical highs + cold currents / rain shadow', 'Xerophytic scrub/cacti; Aridisols; oasis date palms, petroleum & mining'],
              ['Mediterranean (Cs)', '30°–45° W. margins (Mediterranean basin, California, Central Chile, Cape Town, SW Australia)', 'Dry summer (subtropical high) + Wet winter (Westerlies); 35–90 cm', 'Sclerophyllous evergreens (cork oak, olive, laurel), Maquis/Chaparral; citrus, viticulture ("World’s Orchard")'],
              ['Temperate Steppe / Prairie (BSk)', '35°–55° continental interiors (Eurasian Steppe, N. American Prairies, Pampas, Veld, Downs)', '25–65 cm summer convection; continental extremes', 'Treeless nutritious grasses; ultra-fertile organic Chernozem (Mollisol); global "Granaries" (wheat/maize) & ranching'],
              ['British / Marine West Coast (Cfb)', '45°–60° W. margins (NW Europe/UK, British Columbia, S. Chile, New Zealand)', 'Year-round Westerlies cyclonic rain; mild winters via warm currents (North Atlantic Drift)', 'Deciduous hardwoods (oak, beech, birch); Brown Forest soils; mixed dairy farming & market gardening'],
              ['Laurentian / Cool Temperate E. Margin (Dfb)', '45°–60° E. margins (NE USA/SE Canada, Manchuria, N. Japan)', 'Warm wet summer + cold dry winter; cold/warm current convergence', 'Mixed deciduous–coniferous; rich offshore cod/salmon fisheries (Grand Banks, Hokkaido), lumbering'],
              ['Taiga / Boreal (Dfc) & Tundra (ET)', '55°–70°+ N (Siberia, Canada, Scandinavia) & Arctic rim', 'Long severe winters, short cool summers; low precip; permafrost in Tundra', 'Taiga: Evergreen conifers (spruce, pine, fir) on acidic Podzols (softwood pulp/timber); Tundra: mosses, lichens'],
            ],
          },
        },
      ],
    },
    {
      id: 'wr-mountains',
      heading: '2. Global Mountain Systems: Young Fold, Old Fold & Block Mountains',
      kind: 'classification',
      paragraphs: [
        {
          id: 'wr-p2',
          text: 'Earth’s major orogenic belts fall into three genetic categories: (1) Young Alpine–Himalayan & Circum-Pacific Fold Mountains (Tertiary compression—tall, jagged, seismically active): Andes (world’s longest continental range ~7,000 km; highest peak Mt Aconcagua 6,961 m; active volcanoes Cotopaxi & Ojos del Salado), Rockies (North America; Mt Elbert), Alps (Europe; Mont Blanc), Pyrenees (Spain–France border), Apennines (Italy), Carpathians, Caucasus (Mt Elbrus 5,642 m—Europe’s highest peak), Atlas (NW Africa), Zagros & Elburz (Iran), Himalayas, Hindu Kush, Tian Shan, and Kunlun.',
        },
        {
          id: 'wr-p3',
          text: '(2) Old Palaeozoic Residual Fold Mountains (denuded, rounded summits): Appalachians (eastern North America), Urals (natural physiographic boundary between Europe and Asia), Scandinavian Mountains, Aravallis (India), and Great Dividing Range (eastern Australia; Mt Kosciuszko). (3) Block Mountains (Horsts & Grabens formed by normal faulting): Vosges (France) and Black Forest (Germany) flanking the Rhine Rift Valley, Sierra Nevada (USA), and Harz Mountains.',
        },
      ],
    },
    {
      id: 'wr-plateaus-deserts',
      heading: '3. Major Plateaus, Deserts & Plains of the World',
      kind: 'facts-figures',
      paragraphs: [
        {
          id: 'wr-p4',
          text: 'Plateaus—elevated flat-topped tablelands—include Intermontane Plateaus enclosed by fold belts (Tibetan Plateau "Roof of the World", Bolivian Altiplano housing Lake Titicaca, Anatolian Plateau of Turkey, Iranian Plateau, Colorado Plateau cut by the Grand Canyon), Volcanic Lava Plateaus (Columbia–Snake Plateau, Deccan Traps, Ethiopian Highlands), and Continental Shield/Mineral Plateaus (Laurentian/Canadian Shield, Kimberley & Western Australian Plateau, Katanga Plateau in DRC, Brazilian Highlands, Patagonian Piedmont Desert Plateau).',
        },
        {
          id: 'wr-p5',
          text: 'Deserts split cleanly by origin: Subtropical High-Pressure + Cold Current Coastal Deserts (Sahara, Arabian Rub’ al Khali, Atacama—driest non-polar desert cooled by Humboldt Current, Namib cooled by Benguela Current, Kalahari, Sonoran/Mojave, Great Victoria/Gibson) versus Rain-Shadow & Interior Continental Mid-Latitude Deserts (Gobi in Mongolia/China, Taklamakan in Tarim Basin, Karakum & Kyzylkum in Central Asia, Patagonian desert in the Andean rain shadow of Westerlies).',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'wr-straits-canals',
      heading: '4. Strategic Straits, Canals & Maritime Chokepoints',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'wr-p6',
          text: 'Global energy, grain, and container commerce squeezes through narrow straits and inter-oceanic canals whose geography repeatedly shapes naval strategy and UPSC map questions.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'world-straits-table',
            caption: 'Key Strategic Straits & Maritime Canals of the World',
            headers: ['Strait / Canal', 'Water Bodies Connected', 'Landmasses Separated', 'Geopolitical & Economic Relevance'],
            rows: [
              ['Strait of Hormuz', 'Persian Gulf ↔ Gulf of Oman (Arabian Sea)', 'Iran (N) / Oman–UAE Musandam (S)', 'World’s foremost oil/LNG chokepoint (~20% of global petroleum trade)'],
              ['Bab-el-Mandeb', 'Red Sea ↔ Gulf of Aden (Indian Ocean)', 'Yemen (Arabia) / Djibouti–Eritrea (Africa)', 'Southern gate of Suez maritime corridor'],
              ['Suez Canal', 'Mediterranean Sea ↔ Red Sea (via Bitter Lakes)', 'Sinai Peninsula (Asia) / Mainland Egypt (Africa)', '193 km sea-level canal cutting Europe–Asia voyage by ~7,000 km'],
              ['Strait of Malacca', 'Andaman Sea ↔ South China Sea', 'Malay Peninsula / Sumatra (Indonesia)', 'Busiest East–West shipping lane linking Indian Ocean to East Asia'],
              ['Sunda & Lombok Straits', 'Indian Ocean ↔ Java Sea / Flores Sea', 'Java / Sumatra (Sunda); Bali / Lombok (Lombok)', 'Deep-draft alternate routes to Malacca for Cape-size vessels'],
              ['Strait of Gibraltar', 'Atlantic Ocean ↔ Mediterranean Sea', 'Spain (Europe) / Morocco (Africa)', 'Western maritime gateway to the Mediterranean'],
              ['Bosporus & Dardanelles', 'Black Sea ↔ Sea of Marmara ↔ Aegean Sea', 'European Turkey / Asian Anatolia', 'Turkish Straits governing Black Sea naval & grain exports (Montreux Convention)'],
              ['Bering Strait', 'Arctic Ocean (Chukchi Sea) ↔ Pacific (Bering Sea)', 'Russia (Chukotka) / USA (Alaska)', 'International Date Line corridor & Arctic shipping gate'],
              ['Panama Canal', 'Atlantic (Caribbean) ↔ Pacific (Gulf of Panama)', 'North America / South America (Isthmus of Panama)', 'Lock-based freshwater canal via Gatun Lake; vulnerable to El Niño droughts'],
              ['Strait of Dover & Torres Strait', 'English Channel ↔ North Sea (Dover); Coral Sea ↔ Arafura Sea (Torres)', 'UK / France (Dover); Australia / Papua New Guinea (Torres)', 'Key European & Indo-Pacific regional passages'],
            ],
          },
        },
      ],
    },
    {
      id: 'wr-rivers-lakes',
      heading: '5. Major Transboundary River Basins & Great Lakes',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'wr-p7',
          text: 'Across continents, major river systems anchor ancient civilizations, hydropower politics, and deltaic agriculture: Africa—Nile (White Nile from Lake Victoria + Blue Nile from Lake Tana meeting at Khartoum; Grand Ethiopian Renaissance Dam), Congo (crosses the Equator TWICE, second largest discharge), Niger, Zambezi (Victoria Falls, Kariba Dam); Americas—Amazon (largest drainage basin and discharge globally), Paraná–Paraguay, Orinoco, Mississippi–Missouri, St Lawrence (drains Great Lakes); Europe—Danube (flows through 10 countries into Black Sea), Rhine (busiest inland industrial waterway draining into North Sea at Rotterdam), Volga (longest European river, empties into endorheic Caspian Sea); Asia—Tigris–Euphrates (Shatt al-Arab), Amu Darya & Syr Darya (over-diverted for Soviet cotton, shrinking the Aral Sea), Mekong (originates in Tibet, sustains SE Asian rice deltas), Yangtze (longest Asian river, Three Gorges Dam), and Huang He/Yellow River (Loess Plateau silt).',
        },
        {
          id: 'wr-p8',
          text: 'Important Lakes & Inland Seas: North America’s Great Lakes (Superior—largest freshwater surface area, Michigan—wholly in USA, Huron, Erie, Ontario—Niagara Falls between Erie & Ontario), East African Rift Valley Lakes (Victoria—shallow tectonic sag; Tanganyika & Malawi—deep linear rift lakes), Lake Baikal (Siberia—oldest and deepest freshwater lake ~1,642 m), and Dead Sea (Israel–Jordan—lowest subaerial point on Earth inside the Dead Sea Transform rift).',
        },
      ],
    },
    {
      id: 'wr-west-resources',
      heading: '6. Regional Resource Geography: Americas, Europe & West Asia',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'wr-p9',
          text: 'In North America, iron ore from the Mesabi Range (Lake Superior) meets Appalachian coal (Pittsburgh) across the Great Lakes–St Lawrence Seaway, while the Canadian Shield supplies nickel/uranium/gold (Sudbury), Texas–Gulf Coast hosts refining/petrochemicals, and California’s Silicon Valley anchors tech agglomeration. In Europe, the Ruhr Valley (Germany) and Silesia (Poland) built heavy steel/engineering clusters on bituminous coal, complemented by North Sea oil/gas (Norway/UK) and Rotterdam’s Europort.',
        },
        {
          id: 'wr-p10',
          text: 'In Latin America, Chile and Peru lead global copper (Atacama/Chuquicamata), Brazil’s Carajás and Minas Gerais hold vast iron ore alongside São Paulo’s coffee/sugarcane/aviation hubs, Venezuela’s Orinoco Belt holds heavy oil, and the Argentina–Bolivia–Chile "Lithium Triangle" dominates lithium brines. In West Asia, the Persian Gulf sedimentary basin (Ghawar in Saudi Arabia, Burgan in Kuwait, South Pars/North Dome shared by Iran–Qatar) holds nearly half of proven conventional oil and huge natural gas reserves.',
        },
      ],
    },
    {
      id: 'wr-east-africa-oceania',
      heading: '7. Regional Resource Geography: Africa, East/SE Asia & Oceania',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'wr-p11',
          text: 'Africa holds extraordinary mineral wealth: Katanga (DRC) and Zambia form the Central African Copperbelt (with DRC producing >70% of global cobalt), South Africa’s Bushveld Complex leads in Platinum Group Metals and Chromium alongside Witwatersrand gold and Kimberley diamonds, Guinea holds world-leading Bauxite, and Nigeria/Angola/Libya anchor hydrocarbons. Yet export-oriented colonial rail corridors ("lines to the coast") often left weak intra-African value addition.',
        },
        {
          id: 'wr-p12',
          text: 'In East Asia, China’s coastal industrial belt spans Shenyang–Anshan (Manchuria heavy steel), Beijing–Tianjin–Tangshan, Yangtze Delta (Shanghai–Suzhou), and Pearl River Delta (Shenzhen–Guangzhou electronics), alongside dominance in rare-earth processing (Bayan Obo, Inner Mongolia). Resource-poor Japan pioneered coastal port-based industrialization (Keihin Tokyo–Yokohama, Hanshin Osaka–Kobe) importing Australian/Brazilian iron ore and coal. In Southeast Asia, the Kinta Valley (Malaysia) and Bangka–Belitung (Indonesia) form a major tin belt, Indonesia leads global nickel (Sulawesi) and palm oil, while Australia’s Pilbara (iron ore), Bowen Basin (coking coal), and Greenbushes (hard-rock spodumene lithium) feed Indo-Pacific manufacturing.',
        },
      ],
    },
    {
      id: 'wr-geopolitics-challenges',
      heading: '8. Contemporary Geopolitical & Environmental Shifts',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'wr-p13',
          text: 'Climate change and supply-chain politics are actively redrawing world regional geography: (1) Arctic Warming is opening Russia’s Northern Sea Route along Siberia while destabilizing permafrost pipelines and methane reservoirs; (2) Chokepoint Vulnerability—Houthi attacks near Bab-el-Mandeb forced Red Sea container traffic around Africa’s Cape of Good Hope, while Panama Canal El Niño droughts restricted daily ship transits; (3) Critical Mineral Concentration—heavy refining concentration in China for lithium, cobalt, graphite, and rare earths has triggered friend-shoring pacts (Minerals Security Partnership); and (4) Transboundary River Stress—upstream Tibetan/Chinese dams on the Mekong and Yarlung Tsangpo heighten downstream ecological and water-security anxieties.',
        },
      ],
      callout: {
        title: 'Prelims Map Tip: Bordering Seas & Enclosed Basins',
        body: 'UPSC frequently tests countries bordering strategic water bodies: Red Sea (Egypt, Sudan, Eritrea, Djibouti, Saudi Arabia, Yemen—NOT Jordan/Israel? Wait: Jordan & Israel touch the Gulf of Aqaba arm of the Red Sea!), Black Sea (Ukraine, Russia, Georgia, Turkey, Bulgaria, Romania), Caspian Sea (Russia, Kazakhstan, Turkmenistan, Iran, Azerbaijan—mnemonic TARIK), and Persian Gulf (Iran, Iraq, Kuwait, Saudi Arabia, Bahrain, Qatar, UAE, Oman).',
        variant: 'exam-tip',
      },
    },
    {
      id: 'wr-cross-links',
      heading: '9. Cross-Subject Links: International Relations & Ecology',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'wr-p14',
          text: 'World regional geography anchors GS II International Relations (India’s SAGAR Indo-Pacific maritime security around Malacca/Hormuz/Bab-el-Mandeb, Chabahar & INSTC corridors connecting to Central Asia, and IMEC corridor) as well as GS III Environment (Amazon tipping point, Sahara–Sahel Great Green Wall, and Boreal permafrost carbon feedbacks).',
        },
      ],
    },
    {
      id: 'wr-revision',
      heading: '10. Integrated Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'wr-p15',
          text: 'Review the world map in four structured layers: (1) Biomes & Climatic Triggers (Equatorial Af vs Mediterranean Cs winter rain vs Steppes/Chernozem vs Western-margin deserts); (2) Relief & Water (Andes/Alps/Caucasus/Urals/Vosges; Nile/Congo/Danube/Rhine/Mekong; Baikal/Rift Lakes/Great Lakes); (3) Strategic Straits & Canals (Hormuz, Bab-el-Mandeb, Suez, Malacca, Bosporus, Gibraltar, Bering, Panama); and (4) Continental Mineral/Industrial Hubs (Ruhr, Great Lakes, Pilbara, Katanga, Lithium Triangle, Bayan Obo).',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-wr-ncert',
      title: 'Fundamentals of Physical Geography (Class XI) & Fundamentals of Human Geography (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'World Climate Classification, Primary/Secondary Activities & International Transport',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-wr-leong',
      title: 'Certificate Physical and Human Geography',
      institution: 'Goh Cheng Leong / Oxford University Press',
      chapterOrDocument: 'Part II: Weather, Climate and Natural Vegetation Regions of the World',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-wr-usgs',
      title: 'Mineral Commodity Summaries & Global Critical Mineral Belts',
      institution: 'United States Geological Survey (USGS)',
      chapterOrDocument: 'Lithium, Cobalt, Copper, Rare Earths & Iron Ore Global Distribution',
      url: 'https://www.usgs.gov/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-geo-wr-1',
      topicId: 'geo-world-regional',
      subjectId: 'geography',
      question:
        'Why do major hot deserts of the world (such as the Sahara, Atacama, Namib, and Western Australian deserts) lie predominantly on the western margins of continents between 15° and 30° latitude?',
      options: [
        'Because subtropical high-pressure subsidence, offshore Trade Winds, and cold eastern-boundary ocean currents stabilize the lower atmosphere and suppress convection.',
        'Because warm western-boundary ocean currents evaporate all coastal rainfall.',
        'Because the ITCZ remains permanently anchored over 25° latitude throughout the year.',
        'Because high fold mountains block the Northeast Trade Winds from reaching eastern coasts.',
      ],
      correctIndex: 0,
      explanation:
        'At 15°–30° western margins, Trade Winds blow offshore (already dried after crossing eastern interiors), subtropical highs force dry air subsidence, and cold upwelling currents (Canaries, Humboldt, Benguela, West Australian) chill coastal air creating thermal inversions.',
      incorrectOptionExplanations: {
        1: 'Warm currents flow along eastern continental margins and enhance humidity/rainfall.',
        2: 'The ITCZ migrates near the Equator/tropics and brings heavy rain, not aridity.',
        3: 'Eastern margins receive moisture directly from onshore Trade Winds.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-wr-2',
      topicId: 'geo-world-regional',
      subjectId: 'geography',
      question:
        'Which climatic region is uniquely characterized by warm, dry summers and mild, rainy winters caused by the seasonal shift of Subtropical Highs and mid-latitude Westerlies?',
      options: [
        'British (Marine West Coast) Climate',
        'Laurentian Climate',
        'Mediterranean Climate (Cs)',
        'Tropical Savanna (Aw)',
      ],
      correctIndex: 2,
      explanation:
        'Between 30° and 45° on western continental margins, poleward-shifting Subtropical Highs bring dry offshore winds in summer, while equatorward-shifting Westerlies bring frontal cyclonic rain in winter.',
      incorrectOptionExplanations: {
        0: 'Marine West Coast (Cfb) receives Westerlies rainfall throughout the year.',
        1: 'Laurentian (Dfb) experiences wet summers and cold dry winters.',
        3: 'Savanna (Aw) receives summer monsoon/ITCZ rainfall and dry winters.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-wr-3',
      topicId: 'geo-world-regional',
      subjectId: 'geography',
      question:
        'Which pair of strategic maritime straits and the water bodies they connect is INCORRECTLY matched?',
      options: [
        'Strait of Hormuz — Persian Gulf and Gulf of Oman',
        'Bab-el-Mandeb — Red Sea and Gulf of Aden',
        'Bosporus Strait — Black Sea and Sea of Marmara',
        'Strait of Malacca — Red Sea and Mediterranean Sea',
      ],
      correctIndex: 3,
      explanation:
        'The Strait of Malacca connects the Andaman Sea (Indian Ocean) and the South China Sea (Pacific) between Malaysia and Sumatra; it is the Suez Canal that links the Red Sea and Mediterranean Sea.',
      incorrectOptionExplanations: {
        0: 'Hormuz connects the Persian Gulf to the Gulf of Oman.',
        1: 'Bab-el-Mandeb connects the Red Sea to the Gulf of Aden.',
        2: 'Bosporus links the Black Sea to the Sea of Marmara (with Dardanelles continuing to the Aegean).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-wr-4',
      topicId: 'geo-world-regional',
      subjectId: 'geography',
      question:
        'Which group of countries borders the Caspian Sea, the world’s largest enclosed inland water body?',
      options: [
        'Russia, Kazakhstan, Turkmenistan, Iran, and Azerbaijan',
        'Russia, Ukraine, Georgia, Turkey, and Romania',
        'Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan, and Iran',
        'Russia, Azerbaijan, Armenia, Georgia, and Iran',
      ],
      correctIndex: 0,
      explanation:
        'Five littoral states border the Caspian Sea: Turkmenistan, Azerbaijan, Russia, Iran, and Kazakhstan (TARIK).',
      incorrectOptionExplanations: {
        1: 'Ukraine, Georgia, Turkey, and Romania border the Black Sea, not the Caspian.',
        2: 'Uzbekistan, Kyrgyzstan, and Tajikistan are landlocked Central Asian states without Caspian coastlines (Uzbekistan borders the Aral Sea).',
        3: 'Armenia and Georgia have no Caspian coastline.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-wr-5',
      topicId: 'geo-world-regional',
      subjectId: 'geography',
      question:
        'With reference to global mineral belts and physical features, which pair is CORRECTLY matched?',
      options: [
        'Vosges and Black Forest — Young Alpine Fold Mountains flanking the Po Valley',
        'Katanga Plateau (DRC) — Major global hub for Copper and Cobalt',
        'Prairies (North America) — Acidic Podzol soils beneath Boreal Taiga conifers',
        'Lake Baikal — Shallow tectonic sag basin in East Africa',
      ],
      correctIndex: 1,
      explanation:
        'The Katanga Plateau in the Democratic Republic of Congo (extending into Zambia) forms the Central African Copperbelt and supplies the majority of the world’s cobalt.',
      incorrectOptionExplanations: {
        0: 'Vosges (France) and Black Forest (Germany) are Block Mountains (horsts) flanking the Rhine Rift Valley (graben), not Alpine folds around the Po Valley.',
        2: 'North American Prairies are temperate grasslands underlain by ultra-fertile organic Chernozem/Mollisol soils, not acidic Taiga Podzols.',
        3: 'Lake Baikal is Earth’s deepest rift lake in Siberia (Russia); Lake Victoria is the shallow sag basin in East Africa.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
