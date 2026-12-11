import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'geo-indian-soils-vegetation-agri',
  subjectId: 'geography',
  unitId: 'geo-u2',
  unitTitle: 'Indian, Economic & World Geography',
  chapterId: 'geo-c5',
  chapterTitle: 'Indian Soils, Natural Vegetation & Agriculture',
  title: 'Indian Soils, Natural Vegetation Biomes, Cropping Systems & Agrarian Challenges',
  description:
    'Comprehensive NCERT, ICAR (NBSS&LUP), and Forest Survey of India synthesis covering pedogenesis, all eight Indian soil groups, soil degradation, tropical/montane/mangrove biomes, cropping seasons, agro-climatic zones, irrigation, and Green Revolution trade-offs.',
  syllabusMapping: ['upsc-gs1-geo-monsoon'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 44,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'Cropping patterns, irrigation efficiency, MSP distortions, and fertilizer subsidies directly shape agricultural productivity and farm incomes.',
    },
    {
      subjectId: 'environment',
      rationale:
        'Forest Survey of India canopy classes, mangrove ecosystems, desertification, and agroforestry link land-use geography to biodiversity and carbon sinks.',
    },
  ],
  importantFacts: [
    'ICAR (National Bureau of Soil Survey & Land Use Planning) classifies Indian soils into eight major groups: Alluvial (~43%), Red & Yellow (~18.5%), Black/Regur (~15%), Laterite, Arid/Desert, Saline/Alkaline (Usara), Peaty/Marshy, and Forest/Mountain soils.',
    'Virtually ALL Indian soils are naturally deficient in Nitrogen and Organic Humus (except Forest and Peaty soils), making balanced fertilization critical.',
    'Black (Regur) soils owe their "self-ploughing" property to swelling-and-shrinking montmorillonite (smectite) clay derived from Cretaceous Deccan Trap basalts.',
    'Laterite soils develop under alternating wet and dry tropical seasons via intense leaching (desilication), concentrating iron and aluminium oxides while losing silica and lime.',
    'Tropical Deciduous (Monsoon) Forests—subdivided into Moist (100–200 cm: Teak, Sal) and Dry (70–100 cm: Tendu, Palas, Khair)—constitute India’s largest natural vegetation cover.',
    'Sugarcane cultivation has structurally shifted southward from Uttar Pradesh to Maharashtra, Karnataka, and Tamil Nadu because tropical maritime climates yield higher cane yield and sucrose recovery.',
    'The National Forest Policy (1988) targets 33% of India’s geographical area under forest and tree cover (60% in hilly/mountainous regions).',
  ],
  sections: [
    {
      id: 'sva-pedogenesis',
      heading: '1. Soil Genesis, Soil Profile & Pedogenic Regimes',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'sva-p1',
          text: 'Soil is a dynamic natural body of weathered mineral particles, decayed organic matter (humus), water, and air formed by five interacting factors (Hans Jenny’s equation): Parent Material (passive control over texture/minerals), Climate (active driver via temperature and precipitation), Biota/Organisms, Relief/Topography, and Time.',
        },
        {
          id: 'sva-p2',
          text: 'A mature vertical Soil Profile displays distinct Horizons: O Horizon (surface organic litter), A Horizon (topsoil rich in humus mixed with minerals, zone of eluviation/leaching), E Horizon (strongly leached pale mineral zone in humid/podzol soils), B Horizon (subsoil zone of illuviation/accumulation of clay, iron, aluminium oxides, or carbonates), C Horizon (partially weathered parent rock regolith), and R Horizon (unweathered bedrock).',
          keyPoint: true,
        },
        {
          id: 'sva-p3',
          text: 'Regional climate selects the dominant soil-forming regime: Laterization (hot humid tropics—intense leaching removes soluble bases and silica, leaving Fe/Al sesquioxides), Podzolization (cool humid boreal/montane forests—acidic humus leaches Fe/Al downward leaving silica-rich ash-grey topsoil), Calcification (semi-arid steppes where low rainfall leaves CaCO₃ nodules/kankar in B-horizon), Salinization (arid basins/over-irrigated plains where capillary rise leaves surface salts), and Gleization (waterlogged anaerobic depressions producing bluish-grey iron reduction).',
        },
      ],
    },
    {
      id: 'sva-indian-soils',
      heading: '2. ICAR Classification of Indian Soils',
      kind: 'classification',
      paragraphs: [
        {
          id: 'sva-p4',
          text: 'The Indian Council of Agricultural Research (ICAR) categorizes Indian soils into eight functional types (mapped onto USDA Soil Taxonomy orders—Inceptisols ~39.7%, Entisols ~28%, Alfisols ~13.5%, Vertisols ~8.5%, Aridisols ~4.3%). Across all major alluvial, red, and black belts, Nitrogen and Organic Matter are characteristically low, whereas Potash is generally adequate.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'indian-soils-table',
            caption: 'Comprehensive Comparison of the Eight ICAR Soil Groups of India',
            headers: ['Soil Type', 'Origin & Distribution', 'Chemical & Physical Properties', 'Deficiencies & Key Crops'],
            rows: [
              ['Alluvial Soil (~43%)', 'Depositional (Indus–Ganga–Brahmaputra plains, coastal deltas); Khadar (new) & Bhangar (old kankar)', 'Sandy loam to clay; rich in Potash & Lime; highly responsive to irrigation', 'Poor in Nitrogen, Phosphorus & Humus; Rice, Wheat, Sugarcane, Jute, Oilseeds'],
              ['Black / Regur Soil (~15%)', 'Weathered Deccan Trap basalts (Maharashtra, MP, Gujarat, Telangana, N. Karnataka)', 'Clayey (montmorillonite), high moisture retention, swells when wet & cracks deeply when dry ("self-ploughing"); rich in Lime, Fe, Mg, Al', 'Poor in Nitrogen, Phosphorus & Organic Matter; Cotton, Soybean, Sorghum, Citrus'],
              ['Red & Yellow Soil (~18.5%)', 'Weathered Archaean crystalline granites & gneisses (Tamil Nadu, Karnataka, Odisha, Chhattisgarh, Jharkhand)', 'Porous, friable, acidic to neutral; reddish due to ferric iron diffusion, yellow when hydrated', 'Poor in Nitrogen, Phosphorus & Humus; Millets, Groundnut, Pulses, Tobacco, Potato'],
              ['Laterite Soil (~3.7%)', 'High temp + >200 cm seasonal rain (Western Ghats, Eastern Ghats, Meghalaya, Kerala, Odisha hills)', 'Intense leaching removes silica & bases; rich in Iron & Aluminium oxides; hardens like brick on drying', 'Poor in N, P, K, Ca & organic matter; Tea, Coffee, Cashew, Rubber, Tapioca (with manuring)'],
              ['Arid / Desert Soil (~4.3%)', 'Aeolian sands & ancient alluvial fans (W. Rajasthan, Kachchh, S. Haryana/Punjab)', 'Sandy, alkaline, high soluble salts, calcium carbonate kankar pan below hindering root/water infiltration', 'Lacks moisture, Humus & Nitrogen; Guar, Bajra, Moth bean, Mustard (under Indira Gandhi Canal)'],
              ['Saline / Alkaline (Usara/Reh/Kallar)', 'Arid/semi-arid & over-irrigated canal tracts (Punjab, Haryana, W. UP, Rann of Kachchh, Sundarbans)', 'High Na, K, Mg salts from poor drainage, high water table & capillary evaporation; infertile without reclamation', 'Lacks Nitrogen & Calcium; reclaimed with Gypsum (CaSO₄) + leaching for Rice/Berseem'],
              ['Peaty / Marshy Soil', 'Waterlogged humid deltas & coastal basins (Kottayam/Alappuzha Kari soils, Sundarbans, coastal Odisha/Bihar)', 'Heavy black acidic soil with 10%–40% partially decomposed organic humus', 'Poor in Potash & Phosphate; Rice (pokkali/kharif), Jute'],
              ['Forest & Mountain Soil', 'Himalayan, Western/Eastern Ghats & NE slopes', 'Loamy/silty in valleys, coarse on upper slopes; acidic & humus-rich in snow/conifer zones', 'Low Potash, Phosphorus & Lime; Apples, Temperate fruits, Tea, Spices, Terrace Maize/Rice'],
            ],
          },
        },
      ],
    },
    {
      id: 'sva-soil-degradation',
      heading: '3. Soil Erosion, Salinity & Land Conservation Strategies',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'sva-p5',
          text: 'Nearly 30% of India’s geographical area suffers land degradation (ISRO/SAC Desertification Atlas). Water erosion progresses sequentially from Splash Erosion → Sheet Erosion (uniform removal of fertile topsoil) → Rill Erosion → Gully Erosion, culminating in deeply dissected "Badland Topography" such as the Chambal and Yamuna ravines across MP, Rajasthan, and UP.',
        },
        {
          id: 'sva-p6',
          text: 'Over-irrigation without subsurface drainage in semi-arid canal commands (Indira Gandhi Canal, Bhakra–Nangal command) raises saline groundwater into the root zone via capillary action, causing secondary salinization and alkalization. Effective conservation combines agronomic measures (contour ploughing, strip cropping, crop rotation, mulching, zero-tillage) with engineering/biological interventions (terrace farming on slopes, check dams in gullies, shelterbelts against wind erosion in Rajasthan, and gypsum application on sodic soils).',
        },
      ],
    },
    {
      id: 'sva-vegetation',
      heading: '4. Natural Vegetation Biomes of India',
      kind: 'classification',
      paragraphs: [
        {
          id: 'sva-p7',
          text: 'Natural vegetation mirrors India’s rainfall gradient (from >250 cm on the windward Western Ghats and Northeast to <25 cm in western Rajasthan) and Himalayan altitudinal temperature lapse. Champion & Seth’s classic ecological survey groups India’s forests into five principal biomes.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'indian-vegetation-table',
            caption: 'Five Major Natural Vegetation Types of India: Climate, Flora & Distribution',
            headers: ['Vegetation Biome', 'Rainfall / Altitude', 'Diagnostic Tree Species', 'Key Geographical Regions'],
            rows: [
              ['Tropical Evergreen & Semi-Evergreen', '>200 cm; warm (>22°C); no marked dry season', 'Rosewood, Mahogany, Ebony, Aini, Hollock, White Cedar; dense multi-storey canopy', 'Western slope of Western Ghats, Andaman & Nicobar Islands, Upper Assam & NE hills'],
              ['Tropical Moist Deciduous', '100–200 cm; sheds leaves 6–8 weeks in dry spring', 'Teak (Tectona), Sal (Shorea robusta), Shisham, Sandalwood, Mahua, Bamboo', 'Eastern slopes of Western Ghats, Himalayan foothills (Terai/Bhabar), Odisha, Jharkhand, Chhattisgarh'],
              ['Tropical Dry Deciduous', '70–100 cm; open parkland transition to savanna', 'Tendu, Palas, Amaltas, Bel, Khair, Axlewood', 'Rain-shadow Deccan interior (Maharashtra, Karnataka, Telangana, AP), UP, MP, E. Rajasthan'],
              ['Tropical Thorn Forest', '<50–70 cm; xerophytic adaptations (deep roots, spines, waxy leaves)', 'Babool (Acacia), Ber, Wild Date Palm, Khejri, Neem, Cacti', 'Semi-arid SW Punjab, Haryana, Rajasthan, Gujarat, interior Deccan dry core'],
              ['Montane Forests (Northern & Southern)', 'Altitudinal zonation: 1,000–4,000+ m', 'Himalayas: Wet Temperate (Oak, Chestnut) → Coniferous (Chir Pine, Deodar, Blue Pine, Spruce, Silver Fir) → Alpine (Birch, Rhododendron, Juniper); South India: Shola grasslands', 'Himalayan slopes; Nilgiris, Anaimalai & Palani hills (Sholas in sheltered valleys)'],
              ['Littoral & Swamp (Mangroves)', 'Intertidal brackish mudflats & deltas', 'Sundari (Heritiera), Rhizophora, Avicennia; breathing roots (pneumatophores) & viviparous germination', 'Sundarbans (WB — largest), Bhitarkanika (Odisha), Krishna–Godavari delta (AP), Pichavaram (TN), Andaman, Kachchh'],
            ],
          },
        },
      ],
    },
    {
      id: 'sva-fsi-forestry',
      heading: '5. Forest Cover Assessment (FSI), Social Forestry & Mangrove Policy',
      kind: 'facts-figures',
      paragraphs: [
        {
          id: 'sva-p8',
          text: 'The Forest Survey of India (FSI, Dehradun) publishes the biennial India State of Forest Report (ISFR) distinguishing "Recorded Forest Area" (legal status in government records regardless of trees) from satellite-mapped "Forest Cover" (all land ≥1 hectare with tree canopy density ≥10%): Very Dense Forest (≥70% canopy), Moderately Dense Forest (40%–70%), and Open Forest (10%–40%). Madhya Pradesh holds the largest forest cover by area, whereas Mizoram and Lakshadweep top percentage share.',
        },
        {
          id: 'sva-p9',
          text: 'Under the National Commission on Agriculture (1976) and National Forest Policy (1988), Social Forestry integrates Urban Forestry, Rural/Community Forestry on panchayat commons, and Farm/Agroforestry on bunds to ease fuelwood and fodder pressure on natural reserves. Coastal resilience is strengthened through the MISHTI initiative (Mangrove Initiative for Shoreline Habitats & Tangible Incomes).',
        },
      ],
    },
    {
      id: 'sva-cropping-seasons',
      heading: '6. Cropping Seasons, Farming Typologies & Shifting Cultivation',
      kind: 'classification',
      paragraphs: [
        {
          id: 'sva-p10',
          text: 'India’s subtropical-monsoon thermal regime permits year-round cropping across three distinct agricultural calendars: Kharif (June–September, sown with SW Monsoon onset—Paddy, Cotton, Jute, Maize, Jowar, Bajra, Tur/Arhar, Soybean, Groundnut), Rabi (October–March/April, aided by residual soil moisture, winter Western Disturbances & irrigation—Wheat, Barley, Gram/Chickpea, Mustard, Linseed, Pea), and Zaid (short summer March–June window—Watermelon, Muskmelon, Cucumber, Fodder, Moong).',
          keyPoint: true,
        },
        {
          id: 'sva-p11',
          text: 'In humid Northeast India and forested central hill tracts, traditional Slash-and-Burn Shifting Cultivation persists under distinct regional names: Jhum (Assam/NE states), Bewar or Dahiya (Madhya Pradesh), Podu or Penda (Andhra Pradesh/Telangana), Bringa/Koman (Odisha), Kumari (Western Ghats), Waltre (SE Rajasthan), and Khil (Himalayan belt). Shortened fallow cycles (<3–5 years instead of 15–20 years) due to population pressure now severely degrade hill soils.',
        },
      ],
    },
    {
      id: 'sva-major-crops',
      heading: '7. Major Food & Commercial Crops: Agro-Climatic Geography',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'sva-p12',
          text: 'Crop geography reflects thermal, moisture, and edaphic tolerances. Note two classic spatial paradoxes tested frequently in UPSC: (1) Rice thrives naturally in humid West Bengal (growing three crops—Aus, Aman, Boro), Assam, and deltas, yet Punjab–Haryana achieve top per-hectare yields using groundwater irrigation—creating severe aquifer stress; (2) Sugarcane is shifting from subtropical North India (UP) to Peninsular states (Maharashtra, Karnataka, Tamil Nadu) because maritime tropical warmth without frost yields thicker canes with higher sucrose content and longer crushing seasons.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'major-crops-india-table',
            caption: 'Agro-Climatic Requirements & Spatial Belts of Major Indian Crops',
            headers: ['Crop', 'Temperature & Rainfall', 'Preferred Soil', 'Leading Producing Belts & Features'],
            rows: [
              ['Rice (Kharif)', '22°–32°C; >100–150 cm (or assured irrigation)', 'Deep clayey/alluvial loam retaining standing water', 'West Bengal, UP, Punjab, Odisha, AP, Telangana; Aus/Aman/Boro in Bengal'],
              ['Wheat (Rabi)', '10°–15°C (sowing), 21°–26°C (ripening); 50–75 cm', 'Well-drained fertile loamy/alluvial soil', 'UP, MP, Punjab, Haryana, Rajasthan; aided by winter Western Disturbances'],
              ['Millets ("Shree Anna")', '25°–32°C; 40–80 cm; drought-hardy', 'Inferior sandy, shallow red or black soils', 'Jowar (Maharashtra, Karnataka), Bajra (Rajasthan, UP), Ragi (Karnataka — rich in Ca/Fe)'],
              ['Pulses (Tur, Gram, Moong)', '20°–30°C; 40–75 cm; rainfed tolerant', 'Light loamy/black soils; fixes atmospheric N₂ via Rhizobium', 'MP, Maharashtra, Rajasthan, UP, Karnataka; India is largest producer & consumer'],
              ['Cotton (Kharif)', '21°–30°C; 50–100 cm; ≥210 frost-free days & bright sun at boll burst', 'Deep Black (Regur) soil & Indo-Gangetic alluvial plains', 'Gujarat, Maharashtra, Telangana, Rajasthan, Punjab'],
              ['Jute ("Golden Fibre")', '24°–35°C; 150–200+ cm; high humidity', 'Flood-renewed deltaic Khadar alluvium', 'West Bengal (Hooghly basin), Bihar, Assam, Odisha'],
              ['Tea & Coffee', 'Tea: 20°–30°C, 150–300 cm; Coffee: 15°–28°C, 150–250 cm shade-grown', 'Well-drained acidic forest/laterite hill slopes (no waterlogging)', 'Tea: Assam Valley, Darjeeling, Nilgiris; Coffee: Karnataka (~70%), Kerala, TN (Arabica & Robusta)'],
            ],
          },
        },
      ],
    },
    {
      id: 'sva-agroclimatic-irrigation',
      heading: '8. Agro-Climatic Regions & Irrigation Architecture',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'sva-p13',
          text: 'To replace uniform top-down crop planning, the erstwhile Planning Commission delineated 15 Agro-Climatic Zones (e.g., Western Himalayan, Lower Gangetic, Eastern Plateau & Hills, Gujarat Plains, Island Region) based on physiography, soil, and climate, while ICAR–NBSS&LUP refined these into 20 Agro-Ecological Regions (AERs) incorporating Length of Growing Period (LGP).',
        },
        {
          id: 'sva-p14',
          text: 'India’s net irrigated area (~52% of net sown area) relies primarily on Groundwater Wells and Tubewells (~62%–64% share—dominant in Indo-Gangetic Plains and hard-rock Deccan), followed by Canals (~23%—Sutlej–Yamuna, Ganga, Mahanadi, Godavari–Krishna deltas), and Tanks (~3%—characteristic of undulating impervious granite terrain in Tamil Nadu, AP, Telangana, Karnataka). Micro-irrigation (drip and sprinkler under PMKSY—"Per Drop More Crop") raises water-use efficiency from ~35%–40% in flood irrigation to ~75%–90%.',
        },
      ],
    },
    {
      id: 'sva-challenges',
      heading: '9. Agrarian & Ecological Challenges of Indian Agriculture',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'sva-p15',
          text: 'Green Revolution (1960s) high-yielding varieties dramatically eliminated famine and delivered foodgrain self-sufficiency, yet left sharp regional, crop, and ecological imbalances: (1) Crop Skew—open-ended MSP + procurement locked Punjab–Haryana into water-guzzling paddy–wheat monoculture, displacing pulses, oilseeds, and millets; (2) Groundwater Over-Exploitation—over 70% of assessment units in Punjab, Haryana, Rajasthan, and Delhi are "Over-Exploited", driving fluoride/arsenic/uranium contamination and rising pumping power subsidies; (3) Nutrient Imbalance—heavily subsidized urea skewed N:P:K usage far beyond the ideal 4:2:1 ratio, degrading soil microbiome health and exacerbating nitrate runoff.',
        },
        {
          id: 'sva-p16',
          text: 'Simultaneously, marginal land fragmentation (average operational holding shrunk to ~1.08 ha per Agriculture Census) limits mechanization, while winter stubble (parali) burning in NW India triggers severe Indo-Gangetic air pollution spikes. Diversifying toward climate-resilient millets, pulses, oilseeds (NMEO-Oil Palm/Oilseeds), precision micro-irrigation, and natural/organic soil carbon restoration is central to sustainable Indian agriculture.',
        },
      ],
      callout: {
        title: 'Mains GS I & GS III Framework: Cropping Pattern Shifts',
        body: 'When answering Mains questions on cropping patterns, integrate physical determinants (soil, LGP, rainfall) with institutional drivers (MSP, free electricity, canal infrastructure, export policy). Contrast water-abundant eastern India (under-tapped for rice/pulses despite high rainfall) against water-stressed northwest India (over-extracting aquifers for paddy).',
        variant: 'exam-tip',
      },
    },
    {
      id: 'sva-revision',
      heading: '10. Integrated Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'sva-p17',
          text: 'Connect pedogenesis → biomes → cropping systems seamlessly: know the 8 ICAR soils (and universal N/humus deficiency), match rainfall slabs to India’s 5 forest types (<50 cm thorn, 70–100 dry deciduous, 100–200 moist deciduous, >200 evergreen, tidal mangroves), link Kharif/Rabi/Zaid crop tolerances to regional specializations (cotton on Regur, jute in Bengal delta, sugarcane moving south, tea/coffee on drained acidic hills), and frame groundwater/MSP/soil-health challenges cleanly.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-sva-ncert',
      title: 'India: Physical Environment (Class XI) & India: People and Economy (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Natural Vegetation, Soils (XI Ch. 5–6); Land Resources & Agriculture (XII Ch. 3)',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sva-icar',
      title: 'Soil Map & Agro-Ecological Regions of India',
      institution: 'ICAR – National Bureau of Soil Survey and Land Use Planning (NBSS&LUP)',
      chapterOrDocument: 'Major Soil Groups & 20 Agro-Ecological Regions of India',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sva-fsi',
      title: 'India State of Forest Report (ISFR)',
      institution: 'Forest Survey of India (FSI), Ministry of Environment, Forest and Climate Change',
      chapterOrDocument: 'Forest & Tree Cover Classification (VDF, MDF, OF) and Mangrove Assessment',
      url: 'https://fsi.nic.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-geo-sva-1',
      topicId: 'geo-indian-soils-vegetation-agri',
      subjectId: 'geography',
      question:
        'Which soil-forming process removes soluble silica and alkaline bases under alternating wet and dry tropical seasons, leaving iron and aluminium oxides concentrated near the surface?',
      options: ['Podzolization', 'Calcification', 'Laterization', 'Gleization'],
      correctIndex: 2,
      explanation:
        'Laterization (desilication) occurs in warm humid/monsoon hill belts (Western Ghats, Meghalaya, Eastern Ghats), leaching silica and bases downward while enriching sesquioxides of iron and aluminium.',
      incorrectOptionExplanations: {
        0: 'Podzolization dominates cool humid temperate/boreal conifer forests, leaching Fe/Al downward and leaving silica at the top.',
        1: 'Calcification retains calcium carbonate in semi-arid steppes where rainfall is insufficient for leaching.',
        3: 'Gleization occurs in cold or waterlogged anaerobic depressions.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-sva-2',
      topicId: 'geo-indian-soils-vegetation-agri',
      subjectId: 'geography',
      question:
        'With reference to Black (Regur) soils of India, consider the following statements:\n1. They are rich in lime, iron, magnesia, and alumina, but generally deficient in nitrogen, phosphorus, and organic matter.\n2. Their characteristic "self-ploughing" crack-and-swell behaviour is caused by montmorillonite clay minerals.\nWhich of the statements given above is/are correct?',
      options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
      correctIndex: 2,
      explanation:
        'Both statements are correct. Deccan Trap basalt weathering yields smectite/montmorillonite clays that swell when wet and shrink with deep cracks in summer ("self-ploughing" aeration), rich in mineral bases but poor in N, P, and humus.',
      incorrectOptionExplanations: {
        0: 'Statement 2 is also true—montmorillonite clay drives the shrink–swell cracking.',
        1: 'Statement 1 is also accurate regarding nutrient profile.',
        3: 'Both statements accurately describe Black (Regur) soils.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-sva-3',
      topicId: 'geo-indian-soils-vegetation-agri',
      subjectId: 'geography',
      question:
        'Which natural vegetation type covers the largest geographical area in India and features species such as Teak, Sal, Shisham, and Tendu?',
      options: [
        'Tropical Evergreen Forests',
        'Tropical Deciduous Forests',
        'Tropical Thorn Forests',
        'Littoral and Swamp Forests',
      ],
      correctIndex: 1,
      explanation:
        'Tropical Deciduous (Monsoon) Forests—spanning Moist Deciduous (100–200 cm: Teak, Sal, Shisham) and Dry Deciduous (70–100 cm: Tendu, Palas, Khair)—constitute India’s most widespread forest biome.',
      incorrectOptionExplanations: {
        0: 'Tropical Evergreen forests are restricted to >200 cm zones (Western Ghats, Andaman & Nicobar, NE India).',
        2: 'Thorn forests occur in <50–70 cm arid/semi-arid belts.',
        3: 'Mangroves/Swamp forests are localized to coastal deltas and tidal creeks.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-sva-4',
      topicId: 'geo-indian-soils-vegetation-agri',
      subjectId: 'geography',
      question:
        'Why has sugarcane cultivation progressively expanded in Peninsular India (Maharashtra, Karnataka, Tamil Nadu) relative to its traditional Indo-Gangetic belt?',
      options: [
        'Tropical maritime conditions provide higher per-hectare yield, higher sucrose recovery, and a longer crushing season free from frost.',
        'Peninsular rivers never experience seasonal water deficits.',
        'Alluvial soils in Uttar Pradesh cannot support sugarcane growth.',
        'Western Disturbances destroy standing sugarcane every December in Maharashtra.',
      ],
      correctIndex: 0,
      explanation:
        'Tropical southern India offers frost-free equable temperatures, longer sunshine hours, and cooperative sugar mills, resulting in higher cane tonnage and higher sugar recovery percentage than subtropical northern plains.',
      incorrectOptionExplanations: {
        1: 'Peninsular India actually faces severe water stress, making drip irrigation essential for sugarcane there.',
        2: 'UP remains a massive sugarcane producer on fertile alluvial plains.',
        3: 'Western Disturbances affect northern India, not Maharashtra.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-sva-5',
      topicId: 'geo-indian-soils-vegetation-agri',
      subjectId: 'geography',
      question:
        'In India’s irrigation landscape, which source accounts for the largest share of net irrigated area, and which soil amendment is standardly used to reclaim sodic/alkaline ("Usara") soils?',
      options: [
        'Canals; Urea',
        'Wells and Tubewells; Gypsum (Calcium Sulphate)',
        'Tanks; Ammonium Nitrate',
        'Check dams; Limestone',
      ],
      correctIndex: 1,
      explanation:
        'Groundwater wells and tubewells irrigate over 60% of India’s net irrigated area, while Gypsum (CaSO₄·2H₂O) replaces excess exchangeable sodium (Na⁺) on clay colloids with calcium (Ca²⁺) to reclaim alkaline/sodic soils.',
      incorrectOptionExplanations: {
        0: 'Canals rank second (~23%), and urea worsens soil nitrogen imbalance without fixing sodicity.',
        2: 'Tanks account for ~3% (mainly Peninsular India), and ammonium nitrate does not displace sodium.',
        3: 'Limestone raises pH and is used for acidic soils, whereas alkaline soils need gypsum/pyrites.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
