import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'soc-demographics-urbanization',
  subjectId: 'indian-society',
  unitId: 'soc-u1',
  unitTitle: 'Social Structure, Demographics & Empowerment',
  chapterId: 'soc-c2',
  chapterTitle: 'Demographic Transition, Dividend & Urbanization',
  title: 'Demographic Transition, Demographic Dividend & Urbanization Challenges in India',
  description:
    'Exhaustive analysis of Demographic Transition Theory, NFHS-5 fertility and sex-ratio milestones, regional divergence and premature ageing, Demographic Dividend vs liability, Census urbanization typology, and 74th Amendment urban governance bottlenecks.',
  syllabusMapping: ['upsc-gs1-soc-demographics', 'rbi-esi-demographics'],
  examTags: ['UPSC Mains GS I', 'RBI Grade B ESI'],
  difficulty: 'intermediate',
  estimatedMinutes: 38,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'Demographic dividend, female labour force participation (PLFS), formal job creation, and urban agglomeration economies directly drive GDP growth.',
    },
    {
      subjectId: 'polity',
      rationale:
        'The 74th Constitutional Amendment (Part IXA, 12th Schedule), State Finance Commissions, and Centre–State fiscal transfers govern urban bodies.',
    },
  ],
  importantFacts: [
    'According to NFHS-5 (2019–21), India’s Total Fertility Rate (TFR) fell to 2.0 (rural 2.1, urban 1.6), crossing below the demographic replacement level of 2.1.',
    'NFHS-5 recorded an overall Sex Ratio of the total population at 1,020 females per 1,000 males (though Sex Ratio at Birth remained skewed at 929 females per 1,000 males).',
    'India’s Demographic Dividend window (when the working-age population share 15–64 expands and dependency ratio falls) is projected by UNFPA and the Economic Survey to peak around 2036–2041.',
    'Per Census 2011, 31.16% of India’s population (37.7 crore) resided in urban areas; India added 2,774 new Census Towns between 2001 and 2011, accounting for nearly 30% of urban growth.',
    'The 74th Constitutional Amendment Act, 1992 inserted Part IXA (Articles 243P–243ZG) and the 12th Schedule (18 functional items) to empower Urban Local Bodies (ULBs).',
    'According to the Technical Group on Population Projections (MoHFW), India’s elderly population (60+) is projected to rise from ~10.1% in 2021 to ~15% by 2036, creating divergent regional ageing trajectories.',
  ],
  sections: [
    {
      id: 'soc-dem-intro',
      heading: '1. Demographic Transition Model & India’s Historical Trajectory',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'soc-dem-p1',
          text: 'Demographic Transition Theory (formulated by Warren Thompson and Frank Notestein) explains how modernization transforms population dynamics through four—and increasingly five—stages. Initially, high birth rates offset high death rates from famines and epidemics (Stage 1: High Stationary). Public health, vaccines, and food distribution cut mortality first while fertility remains high, triggering rapid natural growth (Stage 2: Early Expanding). Subsequent urbanization, female education, and child-survival assurance bring fertility down (Stage 3: Late Expanding), culminating in low stationary equilibrium (Stage 4) or sub-replacement ageing (Stage 5).',
          keyPoint: true,
        },
        {
          id: 'soc-dem-p2',
          text: 'Census history captures India’s exact passage across these phases: 1921 is termed the "Year of Great Divide" because prior to 1921 (1901–1921), famines and the 1918 influenza pandemic caused negative or stagnant growth (Stage 1). From 1921 to 1951, mortality declined steadily; 1951–1981 witnessed a population explosion (decadal growth peaking at 24.8% in 1961–71, Stage 2); and post-1981 growth decelerated as TFR dropped from 4.5 (1981) to 2.0 (NFHS-5, 2019–21), placing India firmly in Stage 3.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'demographic-stages-table',
            caption: 'Stages of Demographic Transition & Policy Implications for India',
            headers: ['Stage', 'Birth & Death Rate Profile', 'Indian Historical Phase / States', 'Core Policy Imperative'],
            rows: [
              ['Stage 1 (High Stationary)', 'High BR (~40+), High DR (~40+)', 'India pre-1921', 'Epidemic control, famine relief, sanitation, primary nutrition'],
              ['Stage 2 (Early Expanding)', 'High BR, Steeply falling DR', 'India 1921–1981 (peak growth 1961–71)', 'Maternal/child survival, universal immunization, voluntary family planning'],
              ['Stage 3 (Late Expanding)', 'Falling BR, Low DR', 'India overall (1981–present); Bihar, UP, Jharkhand trailing', 'Vocational skilling, manufacturing/service jobs, female LFPR expansion'],
              ['Stage 4 / 5 (Low / Sub-replacement)', 'Low BR (<15), Low DR; TFR <2.1', 'Kerala, Tamil Nadu, Goa, Delhi, West Bengal, HP', 'Universal pensions, geriatric care, silver economy, inter-state labour integration'],
            ],
          },
        },
      ],
    },
    {
      id: 'soc-dem-nfhs',
      heading: '2. Key Demographic Indicators: NFHS-5 & Regional Divergence',
      kind: 'facts-figures',
      paragraphs: [
        {
          id: 'soc-dem-p3',
          text: 'A defining feature of Indian demography is sharp sub-national asymmetry. While southern and western states reached sub-replacement fertility in the 1990s–2000s (Kerala 1.8, Tamil Nadu 1.8, West Bengal 1.6, Sikkim 1.1), a handful of northern and eastern states remained above 2.1 in NFHS-5—notably Bihar (3.0), Meghalaya (2.9), Uttar Pradesh (2.4), Jharkhand (2.3), and Manipur (2.2).',
        },
        {
          id: 'soc-dem-p4',
          text: 'This two-speed transition carries profound federal consequences: future labour force additions will originate disproportionately from northern/eastern states, whereas southern/western states will require migrant workers and face rising elderly dependency ratios earlier—raising political tensions over parliamentary delimitation and Fifteenth Finance Commission weightages (which shifted from 1971 Census to 2011 Census while introducing a 12.5% "Demographic Performance" reward).',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Infant Mortality Rate (IMR) & Under-5 Mortality Rate (U5MR): Dropped in NFHS-5 to 35.2 and 41.9 per 1,000 live births respectively, though neonatal mortality remains concentrated in poorer quintiles.',
        'Sex Ratio Dynamics: Overall population sex ratio rose to 1,020 in NFHS-5, yet Sex Ratio at Birth (SRB) was 929—reflecting persistent son preference and prenatal sex selection despite the PCPNDT Act, 1994.',
        'Youth Bulge vs Rapid Ageing: Median age rose from ~24 years in 2011 to ~28–29 years in the mid-2020s; India’s transition from an "ageing" to an "aged" society will occur far faster than in Western Europe.',
      ],
    },
    {
      id: 'soc-dem-dividend',
      heading: '3. Demographic Dividend: Window of Opportunity vs Demographic Liability',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'soc-dem-p5',
          text: 'The Demographic Dividend arises when falling fertility lowers the youth dependency ratio (ages 0–14) before old-age dependency (65+) rises sharply, expanding the working-age cohort (15–64). Economists distinguish a First Demographic Dividend (higher labour supply per capita and higher household savings) and a Second Demographic Dividend (older cohorts accumulating capital and human-capital investments per child).',
        },
        {
          id: 'soc-dem-p6',
          text: 'Crucially, as RBI and Economic Survey analyses emphasize, demography is potential, not destiny. Turning a youth bulge into growth requires human capital (stunting reduction, foundational literacy/numeracy, TVET skilling), formal non-farm job creation, and raising India’s Female Labour Force Participation Rate (FLFPR). Without jobs and skills, a large youth cohort risks underemployment, social unrest, and a permanent "middle-income trap" before the population ages.',
        },
      ],
      callout: {
        title: 'Dependency Ratio Formula',
        body: 'Total Dependency Ratio = [(Population aged 0–14 + Population aged 65+) / Population aged 15–64] × 100. A falling ratio signals the demographic dividend phase, provided the 15–64 cohort is productively employed.',
        variant: 'concept',
      },
    },
    {
      id: 'soc-dem-population-policy',
      heading: '4. Evolution of India’s Population Policy (1952–Present)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'soc-dem-p7',
          text: 'India became the first country globally to launch an official National Family Planning Programme in 1952. Policy shifted over decades from clinical clinic-based targets, through coercive Emergency-era sterilization campaigns (1975–77) that triggered lasting political backlash, to the target-free, reproductive-rights approach of the National Population Policy (NPP) 2000.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'population-policy-timeline',
          title: 'Milestones in India’s Population & Demographic Policy',
          items: [
            {
              yearOrPeriod: '1952',
              event: 'First National Family Planning Programme',
              significance: 'World’s first state-sponsored population stabilization initiative during the First Five-Year Plan.',
            },
            {
              yearOrPeriod: '1976',
              event: 'First National Population Policy & 42nd Amendment Freeze',
              significance: 'Raised minimum marriage age (18 for women, 21 for men) and froze Lok Sabha seat allocation at 1971 Census levels (later extended to post-2026 by the 84th Amendment, 2001).',
            },
            {
              yearOrPeriod: '2000',
              event: 'National Population Policy (NPP 2000)',
              significance: 'Adopted a voluntary, informed-choice, reproductive-and-child-health framework targeting replacement TFR (2.1) by 2010 and stable population by 2045.',
            },
            {
              yearOrPeriod: '2019–2021',
              event: 'NFHS-5 Replacement Milestone',
              significance: 'Achieved national TFR of 2.0 via rising female literacy, contraceptive access, and delayed age at marriage—without coercive two-child mandates.',
            },
          ],
        },
      ],
    },
    {
      id: 'soc-dem-urban-typology',
      heading: '5. Urbanization Trends & Census Classification',
      kind: 'classification',
      paragraphs: [
        {
          id: 'soc-dem-p8',
          text: 'Urbanization in India exhibits a dual paradox: comparatively modest headline share (31.16% in Census 2011, though estimated higher by UN/satellite built-up indices) combined with massive absolute scale (nearly 400+ million urban residents) and rapid spatial expansion along peri-urban corridors. Growth is concentrated in Class I cities (100,000+ population, holding ~70% of urban dwellers) and 53 Million-Plus Urban Agglomerations.',
        },
      ],
      bulletPoints: [
        'Statutory Towns: Settlements with an urban local body notified by State law (Municipal Corporation, Municipality, Cantonment Board, Notified Town Area).',
        'Census Towns (3,892 in 2011 vs 1,362 in 2001): Meet all three Census demographic–economic criteria—(1) minimum population 5,000, (2) density ≥400 persons/sq km, and (3) ≥75% of male main workers in non-agricultural pursuits—yet remain governed as rural Gram Panchayats.',
        'Urban Agglomeration (UA): A continuous urban spread comprising a core statutory town and contiguous outgrowths.',
      ],
    },
    {
      id: 'soc-dem-urban-challenges',
      heading: '6. Structural Challenges of Indian Urbanization',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'soc-dem-p9',
          text: 'Indian cities generate over 60% of national GDP, yet suffer from "messy and hidden urbanization" (World Bank). Weak spatial planning, speculative land markets, fragmented governance across parastatal agencies (development authorities, water boards, metro corporations), and severe municipal fiscal deficits cripple liveability and climate resilience.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'soc-dem-sub-governance',
          heading: 'Governance, Fiscal & Ecological Bottlenecks',
          paragraphs: [
            {
              id: 'soc-dem-p10',
              text: 'Although the 74th Constitutional Amendment Act, 1992 mandated elected Urban Local Bodies (ULBs), Metropolitan Planning Committees (Article 243ZE), and State Finance Commissions, implementation lags: mayors rarely hold executive authority over Municipal Commissioners, and ULB own-source revenues (property tax) remain under 0.2% of GDP compared to ~1–2% in peer economies.',
            },
          ],
          bulletPoints: [
            'Housing & Slums: ~65 million slum dwellers (Census 2011) concentrated in informal settlements lacking secure tenure, piped water, and sewerage.',
            'Urban Mobility & Air Quality: Rising private motorization, inadequate last-mile transit, and construction/vehicular PM2.5 pollution.',
            'Climate & Hydrological Vulnerability: Concretization of lakes/wetlands, storm-drain encroachment, urban heat islands, and recurring pluvial floods (Chennai, Bengaluru, Mumbai, Gurugram).',
            'Census Town Governance Vacuum: Rural Panchayats managing dense urbanizing settlements lack municipal bylaws, solid-waste engineering, and urban property tax bases.',
          ],
        },
      ],
    },
    {
      id: 'soc-dem-missions',
      heading: '7. Policy Architecture & Urban Flagship Missions',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'soc-dem-p11',
          text: 'Union and State initiatives over the last decade target basic infrastructure deficits, affordable housing, digital urban management, and municipal bond financing, though long-term effectiveness depends on empowering ULBs rather than bypassing them via Special Purpose Vehicles (SPVs).',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'urban-reform-flowchart',
          title: 'Pathway from Unplanned Sprawl to Resilient Urban Governance',
          steps: [
            {
              step: 1,
              title: 'Statutory Notification & Spatial Planning',
              detail: 'Notify eligible Census Towns as ULBs; prepare GIS-enabled Master Plans integrating Transit-Oriented Development (TOD) and blue-green flood buffers.',
            },
            {
              step: 2,
              title: '74th Amendment Functional Devolution',
              detail: 'Transfer 18 Twelfth Schedule functions (urban planning, water, sanitation, land use) from state parastatals to elected ULBs and empower Mayors.',
            },
            {
              step: 3,
              title: 'Municipal Fiscal Autonomy',
              detail: 'Modernize GIS-based property tax valuation, rationalize user charges, operationalize State Finance Commission awards, and deepen municipal bond markets.',
            },
            {
              step: 4,
              title: 'Inclusive Service & Housing Delivery',
              detail: 'Expand rental housing for migrants (ARHC), PMAY-Urban, AMRUT 2.0 water/septage networks, Swachh Bharat 2.0 waste circularity, and electric public buses.',
            },
          ],
        },
      ],
    },
    {
      id: 'soc-dem-migration',
      heading: '8. Internal Migration & Feminization of Urban Space',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'soc-dem-p12',
          text: 'The Economic Survey and Census 2011 highlight high internal mobility—predominantly circular and seasonal labour migration from eastern and central states to western and southern growth poles—alongside marriage-related female migration. Because social protection and voter registration historically tied benefits to native addresses, circular migrants faced acute vulnerability (exposed vividly during the 2020 COVID-19 lockdown), prompting reforms such as One Nation One Ration Card (ONORC) and the e-Shram portal.',
        },
      ],
    },
    {
      id: 'soc-dem-cross',
      heading: '9. Cross-Subject Linkages & Exam Relevance',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'soc-dem-p13',
          text: 'This topic sits squarely at the intersection of UPSC GS I (Society & Geography), UPSC GS II (Urban Local Governance), UPSC GS III (Employment, Infrastructure), and RBI Grade B ESI (Demographics & Social Sector). In RBI Grade B ESI and UPSC Mains, always cite exact NFHS-5 figures (TFR 2.0, SRB 929) and Census 2011 thresholds (31.16% urban, Census Town 5,000 / 400 / 75% criteria).',
        },
      ],
    },
    {
      id: 'soc-dem-revision',
      heading: '10. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'soc-dem-p14',
          text: 'India stands at a decisive demographic and spatial crossroads: below-replacement fertility nationally masks sharp regional contrasts, while rapid peri-urban expansion demands fiscal and institutional empowerment of cities.',
        },
      ],
      bulletPoints: [
        'TFR: 2.0 (NFHS-5, below 2.1 replacement); Bihar 3.0 vs Southern states ~1.6–1.8.',
        'Demographic Dividend: Requires health + education + formal jobs + female LFPR.',
        'Census Town: ≥5,000 pop, ≥400/sq km density, ≥75% male main non-agri workers, no statutory ULB.',
        '74th Amendment (1992): Part IXA, 12th Schedule (18 items), MPC (Art 243ZE), SFCs.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-soc-dem-nfhs5',
      title: 'National Family Health Survey (NFHS-5), 2019–21: India Report',
      institution: 'Ministry of Health and Family Welfare (MoHFW) & IIPS',
      chapterOrDocument: 'Key Indicators: Fertility, Sex Ratio & Mortality Trends',
      url: 'https://main.mohfw.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-soc-dem-ncert',
      title: 'Indian Society (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 2: The Demographic Structure of the Indian Society',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-soc-dem-census',
      title: 'Census of India 2011 — Rural-Urban Distribution & Town Directory',
      institution: 'Office of the Registrar General & Census Commissioner, India',
      chapterOrDocument: 'Provisional & Primary Census Abstracts (Statutory vs Census Towns)',
      url: 'https://censusindia.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-soc-dem-1',
      topicId: 'soc-demographics-urbanization',
      subjectId: 'indian-society',
      question:
        'What does a Total Fertility Rate (TFR) of 2.1 conventionally signify in demographic analysis?',
      options: [
        'Zero infant mortality rate',
        'Replacement-level fertility where a generation replaces itself without migration',
        'The biological upper limit of human childbearing',
        'An annual population growth rate of 2.1%',
      ],
      correctIndex: 1,
      explanation:
        'A TFR of approximately 2.1 children per woman represents replacement-level fertility (accounting for mortality before reproductive age and sex ratio at birth) at which population size stabilizes over the long term.',
      incorrectOptionExplanations: {
        0: 'TFR measures average births per woman, not infant mortality.',
        2: 'Biological maximum fertility is far higher than 2.1.',
        3: 'TFR is children per woman across her reproductive span, not an annual percentage growth rate.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-dem-2',
      topicId: 'soc-demographics-urbanization',
      subjectId: 'indian-society',
      question:
        'In Census of India classification, what distinguishes a "Census Town" from a "Statutory Town"?',
      options: [
        'A Census Town has an elected Municipal Corporation, whereas a Statutory Town is governed by a Gram Panchayat.',
        'A Census Town meets demographic/economic urban thresholds (≥5,000 population, ≥400/sq km density, ≥75% male main workers in non-agricultural work) but lacks a statutory urban local body notified by State law.',
        'Census Towns are located exclusively in Union Territories.',
        'Statutory Towns must have a population exceeding 1 million.',
      ],
      correctIndex: 1,
      explanation:
        'Census Towns satisfy the three Census urban thresholds yet remain administratively classified and governed as rural Gram Panchayats because the State Government has not notified a municipality.',
      incorrectOptionExplanations: {
        0: 'The reverse is true regarding municipal governance: Statutory Towns have notified urban local bodies.',
        2: 'Census Towns exist across Indian states (surging notably in West Bengal, Kerala, Tamil Nadu, and Uttar Pradesh).',
        3: 'Even small settlements with a notified Nagar Panchayat or Municipality qualify as Statutory Towns regardless of reaching 1 million.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-dem-3',
      topicId: 'soc-demographics-urbanization',
      subjectId: 'indian-society',
      question:
        'Which Constitutional Amendment inserted Part IXA and the Twelfth Schedule to provide constitutional status to Urban Local Bodies?',
      options: [
        '42nd Amendment Act, 1976',
        '73rd Amendment Act, 1992',
        '74th Amendment Act, 1992',
        '86th Amendment Act, 2002',
      ],
      correctIndex: 2,
      explanation:
        'The 74th Constitutional Amendment Act, 1992 inserted Part IXA (Articles 243P–243ZG) and the 12th Schedule containing 18 municipal functions.',
      incorrectOptionExplanations: {
        0: 'The 42nd Amendment reshaped Fundamental Duties, Preamble terms, and emergency/parliamentary provisions.',
        1: 'The 73rd Amendment inserted Part IX and the 11th Schedule for rural Panchayati Raj Institutions.',
        3: 'The 86th Amendment introduced Article 21A (Right to Education).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-dem-4',
      topicId: 'soc-demographics-urbanization',
      subjectId: 'indian-society',
      question:
        'According to NFHS-5 (2019–21), India’s national Total Fertility Rate (TFR) stood at:',
      options: ['3.2', '2.7', '2.0', '1.4'],
      correctIndex: 2,
      explanation:
        'NFHS-5 recorded India’s national TFR at 2.0 (down from 2.2 in NFHS-4), marking India’s crossover below the 2.1 replacement threshold.',
      incorrectOptionExplanations: {
        0: '3.2 reflects historical fertility levels from the 1990s.',
        1: '2.7 corresponds roughly to NFHS-3 (2005–06).',
        3: '1.4 is far below India’s national TFR (closer to ultra-low fertility economies in East Asia/Southern Europe).',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B ESI', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-dem-5',
      topicId: 'soc-demographics-urbanization',
      subjectId: 'indian-society',
      question:
        'Why is 1921 termed the "Year of Great Divide" in India’s demographic history?',
      options: [
        'It marked the passage of India’s first National Population Policy.',
        'Prior to 1921 population growth was erratic or negative due to famines and epidemics, whereas after 1921 India entered sustained, uninterrupted population growth.',
        'Urban population surpassed rural population in 1921.',
        'Total Fertility Rate dropped below 2.1 in 1921.',
      ],
      correctIndex: 1,
      explanation:
        'Between 1911 and 1921, the 1918–19 influenza pandemic and famines caused India’s population to decline slightly; after 1921, declining mortality initiated continuous demographic expansion.',
      incorrectOptionExplanations: {
        0: 'India’s first official family planning programme began in 1952, and the first NPP was announced in 1976.',
        2: 'Even in Census 2011, rural population (68.84%) remained larger than urban population (31.16%).',
        3: 'National TFR fell below 2.1 only in NFHS-5 (2019–21).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
