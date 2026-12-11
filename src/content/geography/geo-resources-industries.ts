import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'geo-resources-industries',
  subjectId: 'geography',
  unitId: 'geo-u2',
  unitTitle: 'Indian, Economic & World Geography',
  chapterId: 'geo-c6',
  chapterTitle: 'Natural Resources, Energy & Industrial Geography',
  title: 'Mineral & Energy Resources, Industrial Location Theory & Manufacturing Regions',
  description:
    'Exhaustive economic geography covering India’s mineral belts, metallic/critical minerals, coal vs petroleum/nuclear/renewable energy basins, Alfred Weber’s Industrial Location Theory, heavy/agro/footloose industrial clusters, freight corridors, and resource-curse challenges.',
  syllabusMapping: ['upsc-gs1-geo-monsoon'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 42,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'Mineral supply chains, energy transition (National Green Hydrogen Mission), logistics costs, and industrial corridors drive manufacturing GDP and infrastructure investment.',
    },
    {
      subjectId: 'environment',
      rationale:
        'Open-cast coal mining in Hasdeo Arand/Singrauli, fly-ash pollution, and forest clearances under FCA 1980 illustrate resource–ecology trade-offs.',
    },
  ],
  importantFacts: [
    'India’s metallic minerals cluster predominantly in ancient Precambrian Dharwar and Archaean crystalline rocks of the Peninsular Plateau, whereas >98% of coal occurs in Permo-Carboniferous Gondwana rift basins.',
    'Three macro-mineral belts anchor Indian industry: the North-Eastern Peninsular Belt (Chotanagpur–Odisha–Chhattisgarh–WB, "Mineral Heartland of India"), the South-Western Belt (Karnataka–Goa–Kerala), and the North-Western Belt (Aravalli–Rajasthan–Gujarat).',
    'Under Alfred Weber’s Least-Cost Location Theory, industries with Material Index (weight of localized raw materials / weight of finished product) > 1—like iron & steel, sugar, and cement—locate near raw materials; footloose industries (MI ≈ 1) locate freely near markets or skilled ecosystems.',
    'Odisha leads India in Haematite iron ore, Bauxite (Panchpatmali/Koraput), Chromite (Sukinda Valley >95% share), and Manganese reserves; Karnataka leads in Magnetite iron ore (Kudremukh, Bababudan) and Gold (Kolar/Hutti).',
    'India holds vast coastal Thorium reserves in Kerala, Tamil Nadu, and Odisha monazite placer sands, anchoring Stage-3 of India’s Three-Stage Nuclear Programme, while Jaduguda (Jharkhand) and Tummalapalle (AP) supply domestic Uranium.',
    'Sugarcane and Cotton textile industries have historically decoupled from raw material monopoly or single coastal hubs—cotton shifting to market/power hubs (Coimbatore, Tiruppur, Indore) and sugar migrating south for higher sucrose yield.',
    'India’s Dedicated Freight Corridors—Eastern (Ludhiana–Dankuni) and Western (Dadri–JNPT)—intersect major industrial regions to cut rail freight turnaround times.',
  ],
  sections: [
    {
      id: 'ri-mineral-belts',
      heading: '1. Geological Foundations & Mineral Belts of India',
      kind: 'classification',
      paragraphs: [
        {
          id: 'ri-p1',
          text: 'Mineral distribution mirrors geological stratigraphy. Precambrian igneous and metamorphic rocks of the Peninsular Shield (Dharwar and Cuddapah systems) host almost all metallic ores (iron, manganese, copper, chromite, gold, bauxite), whereas younger Permo-Carboniferous Gondwana sedimentary grabens (Damodar, Son, Mahanadi, Godavari valleys) trap coal, and Cenozoic marine/deltaic basins (Assam, Gujarat, Mumbai High, Krishna–Godavari, Cauvery, Rajasthan Barmer) hold petroleum and natural gas. The thick alluvial Indo-Gangetic Plains are virtually devoid of economic metallic minerals.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'indian-mineral-belts-table',
            caption: 'Major Mineral Belts of India: States, Geological Formations & Key Commodities',
            headers: ['Mineral Belt', 'Core States & Regions', 'Key Minerals & Major Mines'],
            rows: [
              ['North-Eastern Peninsular Belt ("Mineral Heartland")', 'Jharkhand (Chotanagpur), Odisha, West Bengal, Chhattisgarh', 'Coal (Jharia, Raniganj, Talcher, Korba), Iron Ore (Singhbhum, Keonjhar, Mayurbhanj, Bailadila), Manganese, Chromite (Sukinda), Bauxite (Lohardaga, Panchpatmali), Copper (Singhbhum), Mica (Koderma)'],
              ['South-Western Belt', 'Karnataka, Goa, Kerala, Tamil Nadu', 'Magnetite/Haematite Iron (Kudremukh, Bellary–Hospet, Goa), Gold (Kolar, Hutti), Monazite/Ilmenite beach sands (Kerala), Neyveli Lignite (TN), Magnesite (Salem)'],
              ['North-Western Belt', 'Rajasthan (Aravalli), Gujarat', 'Copper (Khetri), Lead–Zinc–Silver (Zawar, Rampura Agucha), Gypsum, Marble, Salt, Rock Phosphate, Onshore Oil/Gas (Barmer, Ankleshwar, Cambay)'],
              ['Central & Southern Belt', 'Madhya Pradesh, Maharashtra, Telangana, Andhra Pradesh', 'Diamond (Panna, MP), Copper (Malanjkhand, MP), Manganese (Balaghat–Nagpur–Bhandara), Coal (Singrauli, Singareni, Wardha), Uranium (Tummalapalle, AP), Mica (Nellore), Barytes (Mangampeta)'],
              ['Himalayan & Offshore Belts', 'J&K/Ladakh, Himachal, Assam, Offshore Arabian Sea & Bay of Bengal', 'Sapphire/Borax/Geothermal (Ladakh), Coal/Oil (Assam–Arakan), Offshore Oil/Gas (Mumbai High, Bassein, KG-D6), Polymetallic Nodules (CIOB)'],
            ],
          },
        },
      ],
    },
    {
      id: 'ri-metallic-critical',
      heading: '2. Metallic, Non-Metallic & Critical Minerals',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ri-p2',
          text: 'Iron Ore underpins heavy industrialization. India possesses abundant high-grade Haematite (~60–68% Fe—predominantly in Odisha’s Sundargarh–Mayurbhanj–Keonjhar, Jharkhand’s Noamundi–Gua, Chhattisgarh’s Bailadila/Dalli-Rajhara, and Karnataka’s Bellary–Hospet) alongside Magnetite (~70%+ Fe—Karnataka’s Kudremukh/Bababudan, Goa, and Kerala, largely exported or pelletized). Manganese—essential for ferro-alloys and steel—clusters in Odisha (Sundargarh/Kendujhar), MP (Balaghat), Maharashtra (Nagpur/Bhandara), and Karnataka.',
        },
        {
          id: 'ri-p3',
          text: 'Among non-ferrous metals, Bauxite (aluminium ore derived from lateritic weathering of basalts/khondalites) peaks in Odisha (Koraput Panchpatmali, Kalahandi), Gujarat, Jharkhand, and Chhattisgarh; Copper remains scarce domestically, mined mainly by Hindustan Copper at Malanjkhand (MP), Khetri (Rajasthan), and Ghatshila/Singhbhum (Jharkhand).',
        },
        {
          id: 'ri-p4',
          text: 'To secure clean-energy and semiconductor supply chains under the National Critical Mineral Mission (30 identified critical minerals), India is accelerating domestic exploration and overseas acquisitions (KABIL—Khanij Bidesh India Ltd) for Lithium (inferred deposits in Salal–Haimana, Reasi J&K and pegmatites/brines in Chhattisgarh/Rajasthan), Cobalt, Nickel, Graphite, and Rare Earth Elements (coastal monazite sands of Kerala, Tamil Nadu, and Odisha).',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'ri-energy-conventional',
      heading: '3. Conventional Energy: Coal, Hydrocarbons & Nuclear Minerals',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'ri-p5',
          text: 'Coal remains the backbone of India’s baseload thermal power (~70%+ of electricity generation). Nearly 98% of reserves are Gondwana bituminous coals concentrated in eastern river valleys, whereas Tertiary coals (~2%) are younger, high-sulphur deposits in Northeast India and Tamil Nadu lignite beds. Crucially, while India holds large non-coking thermal coal reserves, prime metallurgical Coking Coal remains scarce (~15% of reserves, mainly Jharia), necessitating heavy coking-coal imports from Australia and Russia.',
        },
        {
          id: 'ri-p6',
          text: 'Domestic crude oil production covers under 15% of demand, drawn from mature fields in Upper Assam (Digboi—Asia’s oldest refinery 1901, Naharkatiya, Moran), Gujarat (Ankleshwar, Kalol, Mehsana), Rajasthan (Barmer Mangala–Bhagyam–Aishwarya), and Offshore Western/Eastern basins (Mumbai High, Bassein, Krishna–Godavari KG-D6). For Nuclear Energy, Uranium is extracted at Jaduguda/Turamdih (Jharkhand), Tummalapalle (Andhra Pradesh), and Rohil (Rajasthan), while abundant coastal Monazite sands supply Thorium.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'coal-hydrocarbon-table',
            caption: 'Comparison of Gondwana vs Tertiary Coal & Major Indian Hydrocarbon Basins',
            headers: ['Resource Category', 'Geological Age & Quality', 'Major Fields / Basins', 'Key Industrial Notes'],
            rows: [
              ['Gondwana Coal (~98% reserves)', 'Permo-Carboniferous (~250 Ma); Bituminous, low sulphur, high ash', 'Jharia, Bokaro, Karanpura (Jharkhand); Raniganj (WB); Talcher & Ib Valley (Odisha); Korba (CG); Singrauli (MP/UP); Singareni (Telangana)', 'Jharia is prime coking-coal hub; high ash requires coal washing'],
              ['Tertiary Coal & Lignite (~2%)', 'Eocene–Miocene (~15–60 Ma); high moisture & high sulphur', 'Makum/Nazira (Assam), Namchik–Namphuk (Arunachal); Neyveli Lignite (Tamil Nadu), Palana (Rajasthan), Panandhro (Gujarat)', 'Neyveli lignite feeds pithead thermal power plants in Tamil Nadu'],
              ['Onshore Petroleum & Gas', 'Cenozoic sedimentary basins & foredeeps', 'Upper Assam (Digboi, Naharkatiya), Cambay–Ankleshwar (Gujarat), Barmer (Rajasthan), Tripura/Cauvery gas', 'Strategic Petroleum Reserves built in underground rock caverns at Visakhapatnam, Mangaluru, Padur'],
              ['Offshore Oil, Gas & Unconventionals', 'Continental shelf carbonate/deltaic traps & Gondwana coal seams', 'Mumbai High & Bassein (West Coast); KG-D6 & Mahanadi (East Coast); Coal Bed Methane (Raniganj/Sohagpur)', 'KG Basin & Andaman also host deep-sea Gas Hydrate prospects'],
            ],
          },
        },
      ],
    },
    {
      id: 'ri-renewables',
      heading: '4. Non-Conventional & Renewable Energy Geography',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ri-p7',
          text: 'Targeting 500 GW of non-fossil power capacity by 2030 and Net Zero by 2070, India’s renewable geography aligns with climatic endowments: (1) Solar Energy concentrates in high-insolation, low-cloud arid/semi-arid tracts of western Rajasthan (Bhadla), Gujarat (Khavda/Kutch), Karnataka (Pavagada), Madhya Pradesh (Rewa), and Ladakh; (2) Wind Energy concentrates in coastal and Western Ghats passes with funneled monsoon speeds—led by Tamil Nadu (Muppandal–Kanyakumari), Gujarat (Kutch/Saurashtra), Maharashtra, Karnataka, and Rajasthan, alongside 7.6+ GW offshore wind potential off Gujarat and Tamil Nadu coasts.',
        },
        {
          id: 'ri-p8',
          text: 'Hydropower divides between high-head Himalayan run-of-the-river schemes (Bhakra–Nangal, Tehri, Nathpa Jhakri, Subansiri) vulnerable to landslides/GLOFs, and Peninsular storage/pumped-storage projects (Koyna, Srisailam, Sharavati, Idukki) vital for grid balancing. Geothermal fields include Puga & Chhumathang (Ladakh), Manikaran (HP), Tattapani (Chhattisgarh), and Cambay Graben (Gujarat), while Tidal potential peaks in the Gulf of Khambhat and Gulf of Kachchh.',
        },
      ],
    },
    {
      id: 'ri-weber-theory',
      heading: '5. Industrial Location Theory (Alfred Weber) & Locational Factors',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'ri-p9',
          text: 'In 1909, German economist Alfred Weber formulated the Least-Cost Location Theory assuming uniform transport cost proportional to weight and distance. Using a "locational triangle" (two raw material sources and one market), Weber defined the Material Index (MI = Weight of localized raw materials / Weight of finished product).',
          keyPoint: true,
        },
        {
          id: 'ri-p10',
          text: 'When MI > 1 (weight-losing industries such as iron & steel, aluminium smelting, copper smelting, cement, and sugarcane crushing), plants locate near raw materials—or at intermediate break-of-bulk ports when importing ore/coal (e.g., Visakhapatnam Steel Plant). When MI < 1 or weight-gaining/perishable (baking, soft-drink bottling, furniture, dairy), industries cluster near Markets. When MI ≈ 1 ("pure" materials like cotton/wool/electronics/IT), plants become Footloose, gravitating toward skilled labour pools, agglomeration economies, cheap power, or policy incentives.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'weber-material-index',
          title: 'Weber’s Material Index & Industrial Orientation Rule',
          formulas: [
            {
              name: 'Material Index (MI)',
              expression: 'MI = Weight of Localized Raw Materials / Weight of Finished Product',
              variables: 'Excludes ubiquitous inputs (water, ambient air); considers transport weight loss during processing',
              interpretation: 'MI > 1 → Raw-material oriented (Steel, Sugar, Cement); MI < 1 → Market oriented (Beverages, Bakery); MI ≈ 1 → Footloose / Labour-oriented (Textiles, Electronics)',
            },
            {
              name: 'Agglomeration vs Deglomeration',
              expression: 'Net Location = Transport Optimum + Labour/Agglomeration Savings',
              variables: 'Isodapanes plot equal total transport-cost contours around the least-transport-cost point',
              interpretation: 'Firms deviate from transport minimum if cheaper labour or shared infrastructure savings exceed extra freight cost',
            },
          ],
        },
      ],
    },
    {
      id: 'ri-heavy-industries',
      heading: '6. Heavy & Resource-Oriented Industries: Steel, Aluminium & Petrochemicals',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'ri-p11',
          text: 'Producing 1 tonne of crude steel requires ~1.6–1.8 tonnes of iron ore, ~0.8–1 tonne of coking coal, and ~0.3–0.5 tonnes of limestone/dolomite. Consequently, India’s integrated steel plants cluster tightly in the Chotanagpur–Odisha–Chhattisgarh iron–coal quadrangle: Jamshedpur (TISCO, 1907—confluence of Subarnarekha & Kharkai between Noamundi iron and Jharia coal), Burnpur/Kulti (IISCO), Rourkela (Odisha, German collaboration), Bhilai (Chhattisgarh, Soviet collaboration using Dalli-Rajhara iron & Korba coal), Durgapur (WB, UK collaboration), and Bokaro (Jharkhand). Newer coastal/market plants—Visakhapatnam (shore-based imported coking coal) and Vijayanagar/Salem—reflect modern maritime logistics and electric-arc furnace flexibility.',
        },
        {
          id: 'ri-p12',
          text: 'Aluminium smelting requires ~4–5 tonnes of bauxite (→ ~2 tonnes alumina → 1 tonne aluminium) plus ~14,000–15,000 kWh of continuous electricity. Thus, smelters anchor at cheap power hubs near bauxite: Hirakud/Angul/Damanjodi (NALCO, Odisha), Korba (BALCO, Chhattisgarh), and Renukoot (HINDALCO, UP—powered by Rihand hydel/Singrauli coal). Petrochemical complexes locate either at crude oil refineries/ports (Jamnagar, Vadodara, Dahej, Haldia, Paradip) or along inland pipelines (Panipat, Mathura, Auraiya).',
        },
      ],
    },
    {
      id: 'ri-agro-footloose',
      heading: '7. Agro-Based, Textile & Knowledge/Footloose Clusters',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ri-p13',
          text: 'Cotton Textiles began in the 1850s in Mumbai (humid coastal climate preventing yarn snapping, black cotton hinterland, Parsi capital, port access) and Ahmedabad. Because raw cotton is a "pure" material (MI ≈ 1, little weight loss in spinning/weaving), railways and hydroelectricity allowed rapid decentralization to market/labour centres across Coimbatore ("Manchester of South India"), Tiruppur (knitwear export hub), Madurai, Surat, Indore, and Kanpur.',
        },
        {
          id: 'ri-p14',
          text: 'Jute mills remain tightly concentrated along a ~100 km ribbon on the Hooghly River (West Bengal) due to nearby Ganga–Brahmaputra jute cultivation, abundant soft water for retting/processing, Kolkata port access, and cheap Bihar/Odisha/Bengal labour. Conversely, Sugar mills must locate within 24 hours of cane fields because sucrose content drops rapidly post-harvest—explaining the structural southward shift toward Maharashtra and Tamil Nadu.',
        },
        {
          id: 'ri-p15',
          text: 'Footloose Knowledge & High-Tech Industries—IT/Software (Bengaluru, Hyderabad, Pune, Gurugram–Noida, Chennai), Pharmaceuticals (Hyderabad "Bulk Drug Capital", Ahmedabad–Vadodara, Baddi), Automobiles (Chennai "Detroit of India", Pune–Chakan, Gurugram–Manesar, Sanand), and emerging Semiconductor ATMP/Fab ecosystems (Dholera/Sanand, Morigaon)—depend on engineering universities, venture capital, expressways/airports, and agglomeration spillovers rather than bulky mineral proximity.',
        },
      ],
    },
    {
      id: 'ri-regions-corridors',
      heading: '8. Major Industrial Regions & Freight/Port Corridors',
      kind: 'classification',
      paragraphs: [
        {
          id: 'ri-p16',
          text: 'Geographers identify eight Major Industrial Regions in India: (1) Mumbai–Pune (textiles, autos, pharma, petrochemicals); (2) Hugli/Kolkata (jute, engineering, chemicals); (3) Bengaluru–Tamil Nadu (IT, electronics, aerospace, textiles, autos); (4) Gujarat (Ahmedabad–Vadodara–Surat–Jamnagar petrochemicals, diamonds, textiles, ceramics); (5) Chotanagpur (heavy metallurgy, coal, engineering); (6) Visakhapatnam–Guntur (shipbuilding, steel, pharma, coastal logistics); (7) Gurugram–Delhi–Meerut (autos, electronics, consumer goods); and (8) Kollam–Thiruvananthapuram (coir, cashews, agro-processing, IT/space).',
        },
        {
          id: 'ri-p17',
          text: 'To overcome historic hinterland congestion, India’s logistics geography is being rewired by the Western Dedicated Freight Corridor (Dadri to JNPT, boosting DMIC industrial nodes), Eastern DFC (Ludhiana to Dankuni, moving coal/steel), PM Gati Shakti multimodal terminals, Sagarmala port-led industrialization, and Inland National Waterways—notably NW-1 (Ganga: Prayagraj–Haldia), NW-2 (Brahmaputra: Sadiya–Dhubri), NW-3 (West Coast Canal, Kerala), and NW-4 (Krishna–Godavari).',
        },
      ],
    },
    {
      id: 'ri-challenges',
      heading: '9. Resource Curse, Environmental Trade-offs & Transition Risks',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'ri-p18',
          text: 'Mineral-rich districts in Jharkhand, Odisha, and Chhattisgarh frequently exhibit the "Resource Curse"—high poverty, tribal displacement, and forest fragmentation alongside mineral extraction—which District Mineral Foundations (DMFs) and Forest Rights Act (2006) gram sabha safeguards seek to redress. Simultaneously, India faces import dependence in coking coal, crude oil, solar wafers/polysilicon, and battery-grade lithium/cobalt, alongside industrial water stress in over-allocated river basins and high rail-freight cross-subsidies.',
        },
      ],
    },
    {
      id: 'ri-revision',
      heading: '10. Integrated Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'ri-p19',
          text: 'Pair geological logic with locational theory: Dharwar/Archaean cratons = metallic ores; Gondwana rifts = coal; Cenozoic basins = oil/gas. Apply Weber’s Material Index (MI > 1 raw-material lock-in for steel/aluminium/sugar vs MI ≈ 1 market/agglomeration pull for cotton/IT/autos), track industrial decentralization from Hooghly/Mumbai toward coastal ports and freight corridors, and link critical minerals + renewable geography to India’s decarbonization.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-ri-ncert',
      title: 'India: People and Economy (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 5, 6 & 7: Mineral and Energy Resources; Manufacturing Industries; Transport and Communication',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ri-ibm',
      title: 'Indian Minerals Yearbook & National Critical Minerals Overview',
      institution: 'Indian Bureau of Mines (IBM) / Ministry of Mines',
      chapterOrDocument: 'State-wise Reserves & Production of Metallic, Energy & Critical Minerals',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ri-gsi',
      title: 'Mineral Belts & Gondwana Coal Basins of India',
      institution: 'Geological Survey of India (GSI)',
      chapterOrDocument: 'Precambrian Metallogeny & Coal/Lignite Resource Inventory',
      url: 'https://www.gsi.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-geo-ri-1',
      topicId: 'geo-resources-industries',
      subjectId: 'geography',
      question:
        'According to Alfred Weber’s Industrial Location Theory, an industry with a Material Index significantly greater than 1 (weight-losing raw materials) will normally minimize costs by locating:',
      options: [
        'Near the consumer market',
        'Near the raw material source (or at a port break-of-bulk point for imported inputs)',
        'Strictly inside metropolitan financial centres',
        'Randomly as a footloose industry',
      ],
      correctIndex: 1,
      explanation:
        'When MI > 1 (e.g., iron & steel, cement, aluminium smelting, sugar), transporting bulky waste-laden raw materials costs far more than shipping the lighter finished product, pulling plants toward raw material sources.',
      incorrectOptionExplanations: {
        0: 'Market orientation occurs when MI < 1 (weight-gaining products like beverages) or when goods are fragile/perishable.',
        2: 'Metropolitan centres attract footloose/service/high-value market industries, not heavy weight-losing smelters.',
        3: 'Footloose industries have MI ≈ 1 ("pure" materials without significant weight loss).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-ri-2',
      topicId: 'geo-resources-industries',
      subjectId: 'geography',
      question:
        'Why do integrated Aluminium smelting plants (such as Hirakud, Renukoot, and Korba) cluster close to cheap hydroelectric or pithead thermal power stations?',
      options: [
        'Bauxite is weightless and travels free of cost.',
        'Electrolytic reduction of alumina into aluminium is intensely electricity-consuming (~14,000–15,000 kWh per tonne), making power cost a decisive locational pull alongside bauxite.',
        'Aluminium can only solidify in cold Himalayan river water.',
        'All Indian aluminium plants import bauxite from Antarctica.',
      ],
      correctIndex: 1,
      explanation:
        'Aluminium production proceeds in two stages: refining bauxite to alumina (near mines like Damanjodi) and Hall–Héroult electrolytic smelting (requiring enormous cheap electricity at Hirakud, Angul, Korba, Renukoot).',
      incorrectOptionExplanations: {
        0: 'Bauxite is bulky (4–5 tonnes per tonne of metal), so alumina refineries locate near mines.',
        2: 'Smelters operate across tropical Odisha, Chhattisgarh, and UP.',
        3: 'India is rich in domestic Odisha/Jharkhand/CG bauxite.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-ri-3',
      topicId: 'geo-resources-industries',
      subjectId: 'geography',
      question:
        'Which mineral–site pair in India is INCORRECTLY matched?',
      options: [
        'Sukinda Valley (Odisha) — Chromite',
        'Khetri (Rajasthan) — Copper',
        'Tummalapalle (Andhra Pradesh) — Uranium',
        'Bailadila (Chhattisgarh) — Lignite',
      ],
      correctIndex: 3,
      explanation:
        'Bailadila (Dantewada, Chhattisgarh) is famous for high-grade Haematite Iron Ore (exported via Visakhapatnam), NOT lignite. Major lignite reserves are at Neyveli (Tamil Nadu), Palana (Rajasthan), and Panandhro (Gujarat).',
      incorrectOptionExplanations: {
        0: 'Sukinda Valley in Odisha accounts for over 95% of India’s chromite reserves.',
        1: 'Khetri in Jhunjhunu, Rajasthan is a classic historic copper belt.',
        2: 'Tummalapalle in Kadapa district, AP hosts major carbonate-hosted uranium deposits.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-ri-4',
      topicId: 'geo-resources-industries',
      subjectId: 'geography',
      question:
        'Why could Cotton Textile mills decentralize far inland away from coastal Mumbai to centres like Coimbatore, Indore, and Kanpur, whereas Jute mills remained heavily concentrated along the Hooghly belt?',
      options: [
        'Raw cotton is a "pure" material (MI ≈ 1) losing minimal weight in spinning, whereas jute processing requires abundant soft river water for retting/washing and immediate proximity to deltaic jute fields and Kolkata port.',
        'Cotton cannot grow outside Tamil Nadu.',
        'Jute loses 99% of its weight when spun into sacking.',
        'Electricity is prohibited inside West Bengal textile mills.',
      ],
      correctIndex: 0,
      explanation:
        'Because baled cotton loses very little weight during spinning and artificial humidifiers removed Mumbai’s natural humidity monopoly, cotton mills spread to markets and hydro-power towns. Jute stayed anchored to Hooghly’s soft water, raw jute hinterland, and export port.',
      incorrectOptionExplanations: {
        1: 'Cotton grows widely across Gujarat, Maharashtra, Telangana, and Punjab.',
        2: 'Jute is not a 99%-weight-loss ore; water and raw-jute/port proximity drive Hooghly concentration.',
        3: 'West Bengal mills operate on grid power without restriction.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-ri-5',
      topicId: 'geo-resources-industries',
      subjectId: 'geography',
      question:
        'Which statement accurately distinguishes Gondwana Coal from Tertiary Coal in India?',
      options: [
        'Gondwana coal (~98% of India’s reserves) is Permo-Carboniferous bituminous coal with low sulphur, whereas Tertiary coal (~2%) is younger with higher moisture and higher sulphur.',
        'Tertiary coal accounts for 98% of India’s metallurgical coking coal.',
        'Gondwana coal is restricted exclusively to Kerala and Ladakh.',
        'Tertiary coal is older than Precambrian Dharwar rocks.',
      ],
      correctIndex: 0,
      explanation:
        'Gondwana coals (~250 Ma) occur in eastern Peninsular rift valleys (Damodar, Mahanadi, Son, Godavari) and supply ~98% of reserves; Tertiary coals (~15–60 Ma) occur in NE India, J&K, and Tamil Nadu (Neyveli lignite) with higher sulphur/moisture.',
      incorrectOptionExplanations: {
        1: 'Prime coking coal comes from Gondwana Jharia coalfields, not Tertiary seams.',
        2: 'Gondwana coal lies in Damodar–Son–Mahanadi–Godavari valleys.',
        3: 'Tertiary (Cenozoic) is far younger than Precambrian Dharwar formations.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
