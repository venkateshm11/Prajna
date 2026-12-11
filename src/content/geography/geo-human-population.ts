import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'geo-human-population',
  subjectId: 'geography',
  unitId: 'geo-u2',
  unitTitle: 'Indian, Economic & World Geography',
  chapterId: 'geo-c7',
  chapterTitle: 'Human, Population & Settlement Geography',
  title: 'Human Geography Paradigms, Demographic Transition, Migration, HDI & Settlements',
  description:
    'Comprehensive synthesis of NCERT Fundamentals of Human Geography and India: People and Economy covering Determinism vs Possibilism, Demographic Transition, Population Pyramids, Census 2011 & NFHS-5 trends, migration theories, HDI, and rural–urban settlement morphology.',
  syllabusMapping: ['upsc-pre-geo-tectonics'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'foundation',
  estimatedMinutes: 38,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'indian-society',
      rationale:
        'Demographic dividend, regional fertility divergence, ageing, caste-segregated hamlets, and urban slum informality link spatial geography directly to Indian sociology.',
    },
    {
      subjectId: 'economics',
      rationale:
        'Labour force participation, dependency ratios, rural-to-urban structural transformation, and human capital (HDI) underpin growth dynamics.',
    },
  ],
  importantFacts: [
    'Human Geography has evolved across three philosophical paradigms: Environmental Determinism (nature dictates human action—Ratzel, Ellen Semple), Possibilism (nature offers options—Vidal de la Blache), and Neo-Determinism / "Stop-and-Go Determinism" (Griffith Taylor).',
    'Demographic Transition Theory tracks four/five stages from High Birth + High Death rates (Stage 1) through Falling Death rates (Stage 2, rapid explosion) and Falling Birth rates (Stage 3) to Low Stationary (Stage 4) and Sub-Replacement Decline (Stage 5).',
    'In India’s demographic history, 1921 is termed the "Year of the Great Divide" because population growth shifted from erratic stagnation/decline (1911–1921 negative growth due to influenza/famines) to uninterrupted expansion.',
    'As per Census 2011, India’s population stood at 121.08 crore, density at 382 persons/km² (Bihar highest state at 1,106; Arunachal lowest at 17), overall sex ratio at 943, child sex ratio (0–6) at 919, literacy at 74.04%, and urbanization at 31.16%.',
    'NFHS-5 (2019–21) recorded India’s Total Fertility Rate (TFR) falling to 2.0—below the 2.1 replacement threshold—with sharpest declines in urban and southern/western states.',
    'Census of India defines a "Census Town" via three quantitative criteria: minimum population 5,000, population density ≥400 persons/km², and ≥75% of male main working population engaged in non-agricultural pursuits.',
    'The Human Development Index (UNDP, pioneered by Mahbub ul Haq and Amartya Sen) aggregates three dimensions: Long & Healthy Life (life expectancy), Knowledge (mean & expected years of schooling), and Decent Standard of Living (GNI per capita PPP).',
  ],
  sections: [
    {
      id: 'hp-paradigms',
      heading: '1. Nature of Human Geography & Geographical Paradigms',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'hp-p1',
          text: 'Human Geography examines the spatial interrelationship between physical environments and human societies. Three classic schools of thought define this nexus: (1) Environmental Determinism (Friedrich Ratzel, Ellen Churchill Semple) viewed early humans as passive products ("naturalization of humans") shaped strictly by climate, terrain, and soil; (2) Possibilism (Paul Vidal de la Blache, Lucien Febvre) argued that nature presents possibilities rather than necessities, and culture/technology enables "humanization of nature".',
        },
        {
          id: 'hp-p2',
          text: 'Bridging both extremes, Australian geographer Griffith Taylor proposed Neo-Determinism ("Stop-and-Go Determinism"), likening nature to a traffic controller: technology can accelerate or slow development along routes nature permits, yet ignoring ecological limits invites environmental backlash (climate change, desertification, urban floods). Subsequent Welfare, Radical (Marxian), and Behavioural revolutions shifted focus toward spatial inequality and human well-being.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'hp-distribution-density',
      heading: '2. World Population Distribution & Density Metrics',
      kind: 'classification',
      paragraphs: [
        {
          id: 'hp-p3',
          text: 'Roughly 90% of humanity occupies just ~10% of Earth’s land area (the habitable Ecumene), concentrated in four primary clusters: East Asia, South Asia, Western/Central Europe, and Northeastern North America—reflecting fertile river plains, equable temperate/monsoon climates, coastal trade access, and industrial/mineral hubs. Deserts, high mountains, polar ice caps, and dense equatorial interiors remain sparsely peopled (Non-ecumene).',
        },
      ],
      bulletPoints: [
        'Arithmetic (Crude) Density = Total Population / Total Geographical Area (simple ratio; masks uninhabitable desert/mountain share).',
        'Physiological Density = Total Population / Net Cultivated (Arable) Area (measures true pressure of population on productive farmland—very high in Egypt, Japan, Bangladesh, India).',
        'Agricultural Density = Agricultural Population / Net Cultivated Area (isolates agrarian labour intensity and mechanization level).',
      ],
    },
    {
      id: 'hp-dtm-pyramids',
      heading: '3. Demographic Transition Model & Population Pyramids',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'hp-p4',
          text: 'Proposed by Warren Thompson and Frank Notestein, the Demographic Transition Model (DTM) explains how societies transition from high birth and high death rates to low birth and low death rates alongside urbanization, sanitation, education, and female empowerment. The shape of a country’s Age–Sex Pyramid mirrors its DTM stage and forecasts its Dependency Ratio [(Population <15 + Population ≥65) / Working-Age 15–64].',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'dtm-stages-table',
            caption: 'Demographic Transition Model (DTM) Stages & Age–Sex Pyramid Signatures',
            headers: ['Stage', 'Birth & Death Rates', 'Natural Growth & Drivers', 'Age–Sex Pyramid & Examples'],
            rows: [
              ['Stage 1: High Stationary', 'High CBR (~35–40+) & High fluctuating CDR', 'Near-zero slow growth; agrarian subsistence, epidemics, low literacy', 'Broad-based concave triangle (rapid tapering); isolated pre-industrial tribes'],
              ['Stage 2: Early Expanding', 'High CBR; CDR drops sharply', 'Population explosion; vaccines, clean water, sanitation & famine control', 'Broad-based expansive triangle (Sub-Saharan Africa; India ~1951–1981)'],
              ['Stage 3: Late Expanding', 'CBR declines steadily; CDR low', 'Decelerating growth; urbanization, female education, contraception, rising child-rearing costs', 'Bell-shaped bulge in working ages (Demographic Dividend window: India today, Brazil, Mexico)'],
              ['Stage 4: Low Stationary', 'Low CBR & Low CDR', 'Near-zero/stable population; high human development & delayed marriage', 'Nearly rectangular / tapered top (USA, France, Australia)'],
              ['Stage 5: Declining / Sub-Replacement', 'CBR falls below CDR (TFR < 2.1)', 'Natural population shrinkage & rapid ageing; high old-age dependency', 'Inverted / constrictive urn shape (Japan, Germany, Italy, South Korea, China)'],
            ],
          },
        },
      ],
    },
    {
      id: 'hp-india-census',
      heading: '4. India’s Demographic Evolution: Census 2011 & NFHS-5 Trends',
      kind: 'facts-figures',
      paragraphs: [
        {
          id: 'hp-p5',
          text: 'India’s decadal Census (first synchronous census in 1881 under W.C. Plowden) records four distinct demographic eras. Notably, 1921 stands as the "Year of the Great Divide" separating stagnant pre-1921 population from continuous expansion, while 1951–1981 marked the "Population Explosion" phase when mortality plummeted faster than fertility.',
        },
        {
          id: 'hp-p6',
          text: 'Crucially, National Family Health Survey-5 (NFHS-5, 2019–21) indicates India’s Total Fertility Rate (TFR) has reached 2.0 children per woman—crossing below the 2.1 replacement rate—though sharp regional divergence persists: southern and coastal states (Kerala, Tamil Nadu, Andhra Pradesh, Karnataka, Maharashtra, West Bengal, Punjab) are ageing rapidly with sub-replacement fertility (1.6–1.8), while Bihar (2.98), Meghalaya (2.91), and Uttar Pradesh (2.35) retain youthful momentum.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'india-demographic-phases-table',
            caption: 'Four Phases of India’s Demographic Growth & Key Census 2011 Benchmarks',
            headers: ['Phase / Benchmark', 'Period / Metric', 'Diagnostic Characteristics & Regional Outliers'],
            rows: [
              ['Phase I: Stagnant Growth', '1901–1921', 'High CBR & CDR; 1911–1921 recorded negative growth (−0.31%) due to 1918–19 influenza & famines; 1921 = Great Divide'],
              ['Phase II: Steady Growth', '1921–1951', 'Improved sanitation & transport cut famines/epidemics; mortality fell while birth rate stayed high (~1.2% annual growth)'],
              ['Phase III: Rapid High Growth', '1951–1981', '"Population Explosion": decadal growth peaked at +24.80% (1961–71) and +24.66% (1971–81) as CDR plunged'],
              ['Phase IV: Declining Growth', '1981–Present', 'Growth decelerating (+17.7% in 2001–11); delayed marriage, female literacy & family planning'],
              ['Census 2011 Highlights', '121.08 Cr; 382/km²; 943 Sex Ratio; 74.04% Literacy; 31.16% Urban', 'Top pop: UP; Lowest pop: Sikkim; Max density: Bihar (1,106); Min density: Arunachal (17); Max sex ratio: Kerala (1,084); Min: Haryana (879); Max literacy: Kerala (94.0%); Min: Bihar (61.8%)'],
            ],
          },
        },
      ],
    },
    {
      id: 'hp-migration',
      heading: '5. Migration Theories, Indian Streams & Spatial Impacts',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'hp-p7',
          text: 'Everett Lee’s Push–Pull Model conceptualizes migration as an interplay of Push factors at origin (unemployment, agrarian distress, landlessness, disasters, conflict), Pull factors at destination (wages, education, healthcare, urban amenities), Intervening Obstacles (distance, cost, borders), and Personal Factors. Earlier, E.G. Ravenstein’s Laws of Migration observed that most migrants travel short distances (step migration), long-distance migrants prefer major commercial hubs, and counter-streams always accompany primary flows.',
        },
        {
          id: 'hp-p8',
          text: 'In India (Census 2011 migration by Place of Last Residence), internal migration splits across four streams: Rural-to-Rural (largest overall stream, dominated by women due to patrilocal marriage), Rural-to-Urban (predominantly male economic migration from UP, Bihar, Odisha, Rajasthan toward Delhi–NCR, Mumbai, Surat, Bengaluru, Chennai), Urban-to-Urban (skilled/corporate mobility), and Urban-to-Rural (return/retirement/crisis reverse migration). Remittances lift origin household consumption, though source regions face "feminization of agriculture" and destination cities confront informal housing stress.',
        },
      ],
    },
    {
      id: 'hp-hdi',
      heading: '6. Human Development Index (HDI) & Capability Framework',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'hp-p9',
          text: 'Formulated in 1990 by Pakistani economist Mahbub ul Haq alongside Nobel laureate Amartya Sen’s Capability Approach, Human Development shifts the metric of progress from mere GDP growth to expanding human choices and freedoms. It rests on four pillars: Equity (equal access regardless of gender, caste, or income), Sustainability (intergenerational resource continuity), Productivity (investing in health/education to boost capability), and Empowerment (participatory agency).',
        },
        {
          id: 'hp-p10',
          text: 'UNDP’s Human Development Index (HDI) computes the geometric mean (0 to 1) of three normalized dimensions: (1) Health (Life Expectancy at Birth), (2) Education (Mean Years of Schooling + Expected Years of Schooling), and (3) Standard of Living (GNI per capita at Purchasing Power Parity). Complementary indices include Inequality-adjusted HDI (IHDI), Gender Inequality Index (GII), and Multidimensional Poverty Index (MPI).',
        },
      ],
    },
    {
      id: 'hp-rural-settlements',
      heading: '7. Rural Settlements: Site, Morphology & Functional Types',
      kind: 'classification',
      paragraphs: [
        {
          id: 'hp-p11',
          text: 'Rural settlements—closely tied to primary agriculture, forestry, and fishing—reflect physical relief, water availability, soil fertility, and social organization. Site denotes the exact physical ground (elevated dry-point levee above floods, wet-point near springs/wells, defence hilltop), whereas Situation denotes connectivity to surrounding regions.',
        },
      ],
      bulletPoints: [
        'Compact / Nucleated Settlements: Houses tightly clustered around common wells/fields with narrow lanes; characteristic of fertile alluvial Indo-Gangetic Plains and Malwa (driven by cooperative irrigation and historic security).',
        'Semi-Clustered / Fragmented Settlements: Result from clustering in restricted plains or social segregation where dominant landowning groups occupy the village core while marginalized communities live on outer margins (common in Gujarat and Rajasthan).',
        'Hamleted Settlements: Physically separated units sharing a common village name—known locally as Panna, Para, Palli, Nagla, or Dhani—widespread in middle/lower Ganga plains, Chhattisgarh, and lower Himalayan valleys.',
        'Dispersed / Isolated Settlements: Individual homesteads separated by hills, forests, or pastures in Meghalaya, Uttarakhand, Himachal Pradesh, and Kerala.',
        'Geometric Village Patterns: Linear (along roads, canals, levees), Rectangular/Chessboard (fertile plains), Circular (around lakes/tanks), Star-like (converging roads), and T/Y-shaped (road junctions).',
      ],
    },
    {
      id: 'hp-urbanization',
      heading: '8. Urbanization, Settlement Hierarchy & Urban Morphology',
      kind: 'classification',
      paragraphs: [
        {
          id: 'hp-p12',
          text: 'The Census of India distinguishes Statutory Towns (places with a municipality, corporation, cantonment board, or notified town area) from Census Towns (villages meeting three statistical criteria: population ≥5,000, density ≥400/km², and ≥75% of male main workers in non-agricultural jobs). Urbanization in India rose from 27.8% (2001) to 31.16% (2011), led in share by Goa (62.2%) and Tamil Nadu (48.4%) among larger states, though exhibiting "top-heavy" concentration in Class-I cities (>100,000) and Megacities (>10 million: Delhi, Mumbai, Kolkata, Bengaluru, Chennai, Hyderabad).',
          keyPoint: true,
        },
        {
          id: 'hp-p13',
          text: 'Spatially, Walter Christaller’s Central Place Theory (1933) explains why settlements form hexagonal market hinterlands arranged in a size-frequency hierarchy governed by Threshold (minimum market population needed to sustain a service) and Range (maximum distance consumers travel for a good). Internally, cities organize around classic urban land-use models: Burgess Concentric Zone (CBD surrounded by transition, working-class, and commuter rings), Hoyt Sector (wedge-shaped corridors along transport arteries), and Harris–Ullman Multiple Nuclei (polycentric hubs like IT parks and airports).',
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'settlement-hierarchy-tree',
          title: 'Functional Hierarchy of Human Settlements (Rural Hamlet to Megalopolis)',
          root: {
            label: 'Megalopolis (Polycentric Urban Corridor)',
            note: 'Coalesced metropolitan chains (>25–50M people; e.g., BosWash USA, Tokaido Japan, emerging Delhi–Mumbai / Bengaluru–Chennai corridors)',
            children: [
              {
                label: 'Conurbation & Megacity (>10 Million)',
                note: 'Merged contiguous towns/cities (Patrick Geddes) e.g., Greater Mumbai, Delhi–NCR, Tokyo',
                children: [
                  {
                    label: 'Metropolis / Million-Plus City (1–10 Million)',
                    note: 'High-order specialized finance, universities, aviation & corporate HQs',
                    children: [
                      {
                        label: 'City / Class-I Town (100,000–1 Million) & Market Town',
                        note: 'District administrative, wholesale mandi & hospital hubs',
                        children: [
                          {
                            label: 'Rural Village / Hamlet (Palli/Dhani)',
                            note: 'Low-order primary agricultural base & basic daily-need retail',
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'hp-challenges',
      heading: '9. Demographic & Urbanization Challenges in India',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'hp-p14',
          text: 'India’s demographic window of opportunity (low dependency ratio until ~2040s) risks turning into a "demographic burden" without quality schooling, vocational skilling, and higher Female Labour Force Participation (FLFPR). Regionally, southern states face shrinking local workforces and rising elderly care burdens, while high-fertility northern states require massive non-farm job creation—driving interstate labour migration that often lacks portable social security and urban housing.',
        },
        {
          id: 'hp-p15',
          text: 'Meanwhile, unplanned peri-urban sprawl generates "Census Towns" lacking municipal governance, piped water, sewerage, or stormwater drainage. Densification without green-blue infrastructure intensifies Urban Heat Islands (UHIs +2–5°C warmer than rural surroundings), urban flooding (encroached wetlands/lakes), and slum proliferation—highlighting the urgency of empowered 74th-Amendment urban local bodies and transit-oriented development.',
        },
      ],
      callout: {
        title: 'Prelims Distinction: Sex Ratio vs Child Sex Ratio',
        body: 'In India, Sex Ratio is defined as females per 1,000 males (unlike UN’s males per 100 females). While India’s overall Sex Ratio improved from 933 (2001) to 943 (2011), the Child Sex Ratio (0–6 years) deteriorated from 927 (2001) to 919 (2011), signaling persistent son preference and sex-selective bias—targeted by Beti Bachao Beti Padhao and the PCPNDT Act.',
        variant: 'caution',
      },
    },
    {
      id: 'hp-revision',
      heading: '10. Integrated Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'hp-p16',
          text: 'Synthesize theoretical and Indian empirical anchors: contrast Determinism, Possibilism, and Taylor’s Neo-Determinism; map the 5 DTM stages onto Pyramid shapes; memorize Census 2011 milestones (1921 Great Divide, 382/km², 943, 74.04%, 31.16%) alongside NFHS-5’s 2.0 TFR; distinguish the 3 Census Town criteria; and link Christaller’s Central Place hierarchy with India’s migration streams and urban planning challenges.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-hp-ncert-world',
      title: 'Fundamentals of Human Geography (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 1–4 & 9: Human Geography Nature; World Population; Human Development; Human Settlements',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-hp-ncert-india',
      title: 'India: People and Economy (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 1 & 2: Population Distribution, Density, Growth; Human Settlements',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-hp-census',
      title: 'Census of India 2011 Primary Census Abstract & NFHS-5 Compendium',
      institution: 'Office of the Registrar General & Census Commissioner / Ministry of Health & Family Welfare',
      chapterOrDocument: 'Population Density, Literacy, Sex Ratio, Urban Definitions & TFR Indicators',
      url: 'https://censusindia.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-geo-hp-1',
      topicId: 'geo-human-population',
      subjectId: 'geography',
      question:
        'Which geographical school of thought—coined by Griffith Taylor as "Stop-and-Go Determinism"—argues that humans can accelerate or redirect development only within limits permitted by nature?',
      options: [
        'Environmental Determinism',
        'Radical Geography',
        'Neo-Determinism',
        'Behavioural Geography',
      ],
      correctIndex: 2,
      explanation:
        'Griffith Taylor introduced Neo-Determinism ("Stop-and-Go Determinism") as a middle path between strict Environmental Determinism (Ratzel/Semple) and unrestricted Possibilism (Vidal de la Blache).',
      incorrectOptionExplanations: {
        0: 'Environmental Determinism treats physical environment as the absolute controller of human destiny.',
        1: 'Radical Geography applies Marxian critique to poverty, inequality, and spatial capitalism.',
        3: 'Behavioural Geography emphasizes subjective mental maps and lived perception of space.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-hp-2',
      topicId: 'geo-human-population',
      subjectId: 'geography',
      question:
        'Which three criteria are jointly required by the Census of India to classify a settlement as a "Census Town"?',
      options: [
        'Minimum population 5,000; density ≥400 persons/km²; ≥75% of male main workers in non-agricultural activities',
        'Minimum population 10,000; density ≥1,000 persons/km²; presence of a Municipal Corporation',
        'Minimum population 2,500; ≥50% female literacy; ≥50% workers in manufacturing',
        'Notified Cantonment Board status regardless of population size',
      ],
      correctIndex: 0,
      explanation:
        'A Census Town lacks statutory municipal status yet meets all three Census urban criteria: ≥5,000 population, ≥400/km² density, and ≥75% of male main working population engaged in non-agricultural pursuits.',
      incorrectOptionExplanations: {
        1: 'A settlement with a Municipal Corporation is a Statutory Town regardless of thresholds.',
        2: 'Literacy and 50% manufacturing share are not Census Town criteria.',
        3: 'Cantonment Boards are Statutory Towns, not Census Towns.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-hp-3',
      topicId: 'geo-human-population',
      subjectId: 'geography',
      question:
        'Why is the year 1921 designated as the "Year of the Great Divide" in India’s demographic history?',
      options: [
        'It marked the first synchronous census ever conducted in British India.',
        'The 1911–1921 decade recorded negative population growth (−0.31%), after which India entered sustained uninterrupted population expansion.',
        'India’s Total Fertility Rate fell below 2.1 for the first time in 1921.',
        'Urban population surpassed rural population in 1921.',
      ],
      correctIndex: 1,
      explanation:
        'Before 1921, famines and epidemics (especially the 1918–19 influenza pandemic) kept population growth erratic or negative; from 1921 onward, steady mortality decline initiated uninterrupted demographic growth.',
      incorrectOptionExplanations: {
        0: 'The first synchronous census took place in 1881.',
        2: 'India’s TFR dropped below 2.1 only recently (recorded at 2.0 in NFHS-5, 2019–21).',
        3: 'Even in Census 2011, India’s urban share was 31.16% (majority rural).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-hp-4',
      topicId: 'geo-human-population',
      subjectId: 'geography',
      question:
        'In Demographic Transition Theory, which stage is characterized by a rapidly falling death rate while the birth rate remains high—producing an expansive broad-based population pyramid and rapid population growth?',
      options: ['Stage 1', 'Stage 2', 'Stage 4', 'Stage 5'],
      correctIndex: 1,
      explanation:
        'In Stage 2 (Early Expanding), sanitation, clean water, and vaccines cut mortality sharply while cultural/agrarian norms keep birth rates high, generating a wide survival gap and rapid growth.',
      incorrectOptionExplanations: {
        0: 'In Stage 1, both birth and death rates remain high, keeping net growth near zero.',
        2: 'In Stage 4, both birth and death rates are low and stabilized.',
        3: 'In Stage 5, birth rates dip below death rates, leading to population contraction.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-hp-5',
      topicId: 'geo-human-population',
      subjectId: 'geography',
      question:
        'Which density metric divides a country’s total population specifically by its net arable/cultivated land area to gauge pressure on food-producing land?',
      options: [
        'Arithmetic Density',
        'Physiological Density',
        'Agricultural Density',
        'Urban Agglomeration Density',
      ],
      correctIndex: 1,
      explanation:
        'Physiological Density = Total Population / Net Cultivated Area, revealing true demographic load on arable land (whereas Arithmetic Density divides by total geographical area including deserts/mountains).',
      incorrectOptionExplanations: {
        0: 'Arithmetic Density uses total land area regardless of agricultural suitability.',
        2: 'Agricultural Density divides only the agricultural population (farmers/labourers) by net cultivated area.',
        3: 'Urban density applies strictly to municipal/metropolitan boundaries.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
