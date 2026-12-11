import type { StudyTopic } from '../../types/content';

export const secBorderCoastalManagement: StudyTopic = {
  id: 'sec-border-coastal-management',
  subjectId: 'internal-security',
  unitId: 'sec-u1',
  unitTitle: 'Internal Threats, Borders & Security Apparatus',
  chapterId: 'sec-c3',
  chapterTitle: 'Border Management & Coastal Security Architecture',
  title: 'Border Management, Smart Fencing (CIBMS) & Coastal Security Architecture',
  description:
    'Exhaustive study of India’s 15,106.7 km land borders and 7,516.6 km coastline: border-wise threat profiles and "One Border, One Force" guarding assignments, CIBMS and BOLD-QIT smart fencing, Integrated Check Posts (LPAI), Vibrant Villages Programme, and the post-26/11 three-tier coastal security grid.',
  syllabusMapping: ['upsc-gs3-sec-cyber'],
  examTags: ['UPSC Mains GS III'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'geography',
      rationale: 'Himalayan terrain, Thar desert, Rann of Kutch, riverine Brahmaputra/Ganga floodplains, and island territories.',
    },
    {
      subjectId: 'international-relations',
      rationale: 'LAC standoff dynamics, India–Bangladesh Land Boundary Agreement (2015), Free Movement Regime with Myanmar, and Indo-Pacific maritime domain awareness.',
    },
    {
      subjectId: 'governance',
      rationale: 'Border Area Development Programme (BADP), Vibrant Villages Programme, and Land Ports Authority of India (LPAI) trade facilitation.',
    },
  ],
  importantFacts: [
    'India shares approximately 15,106.7 km of land borders with seven countries (Bangladesh, China, Pakistan, Nepal, Myanmar, Bhutan, and Afghanistan via PoK) and has a coastline of 7,516.6 km spanning 9 coastal States and 4 coastal Union Territories.',
    'Following the Kargil Review Committee and the Group of Ministers (GoM) Report on Reforming the National Security System (2001), India adopted the "One Border, One Force" principle, and created the dedicated Department of Border Management within MHA (2004).',
    'India’s land borders are guarded by BSF (Pakistan and Bangladesh), ITBP (China/LAC), SSB (Nepal and Bhutan), and Assam Rifles (Myanmar, under MoD operational control and MHA administrative control).',
    'The Comprehensive Integrated Border Management System (CIBMS) deploys laser walls, thermal imagers, ground sensors, radars, and optical fibre networks ("smart fencing") along vulnerable riverine and unfenced stretches, including Project BOLD-QIT in Dhubri, Assam.',
    'Following the 2008 Mumbai (26/11) terror attacks, India instituted a three-tier coastal security architecture: State Marine Police (up to 12 nautical miles), Indian Coast Guard (territorial waters to 200 nm EEZ), and Indian Navy (overall maritime security beyond territorial waters and high seas).',
    'The Land Ports Authority of India (LPAI), established under the LPAI Act, 2010, develops and manages Integrated Check Posts (ICPs) to balance seamless cross-border trade with customs, immigration, and biometric security screening.',
  ],
  sections: [
    {
      id: 'sec-border-intro',
      heading: '1. Geostrategic Profile of India’s Land & Maritime Frontiers',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'sec-border-p1',
          text: 'Effective border management requires reconciling two competing imperatives: preventing hostile infiltration, arms/narcotics smuggling, fake currency, and demographic distortion, while facilitating legitimate cross-border trade, connectivity, and livelihood security for frontier communities. India’s 15,106.7 km land border traverses extreme physiographic diversity—glaciated high-altitude passes along the Line of Actual Control (LAC), shifting sand dunes in Rajasthan, tidal creeks in Gujarat’s Sir Creek, shifting riverine chars in Assam and West Bengal, and dense tropical forests along the Indo-Myanmar ridge.',
          keyPoint: true,
        },
        {
          id: 'sec-border-p2',
          text: 'Similarly, India’s 7,516.6 km coastline (5,422.6 km mainland plus 2,094 km island territories of Andaman & Nicobar and Lakshadweep) sits astride vital sea lanes of communication (SLOCs) in the Indian Ocean Region, exposed to maritime terrorism, smuggling, Illegal, Unreported and Unregulated (IUU) fishing, and piracy.',
        },
      ],
    },
    {
      id: 'sec-border-matrix',
      heading: '2. Border-Wise Threat Taxonomy & "One Border, One Force" Deployment',
      kind: 'classification',
      paragraphs: [
        {
          id: 'sec-border-p3',
          text: 'Implementing the 2001 Group of Ministers (GoM) recommendations on border management, the Ministry of Home Affairs institutionalized the "One Border, One Force" doctrine to eliminate fragmented command and fix single-point accountability for each international border.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'india-land-borders-table',
            caption: 'India’s Land Borders: Length, Guarding Force & Threat Profile (MHA)',
            headers: ['Border', 'Approx. Length (km)', 'Primary Guarding Force', 'Key Security & Terrain Challenges'],
            rows: [
              [
                'India – Bangladesh',
                '4,096.7',
                'Border Security Force (BSF)',
                'Porous riverine/char stretches, cattle/narcotics smuggling, FICN, illegal migration; resolved enclaves via 2015 Land Boundary Agreement',
              ],
              [
                'India – China (LAC)',
                '3,488',
                'Indo-Tibetan Border Police (ITBP) + Indian Army',
                'Undemarcated Line of Actual Control, high-altitude logistics, infrastructure asymmetry, dual-use border villages',
              ],
              [
                'India – Pakistan (IB & LoC)',
                '3,323',
                'BSF (IB) + Indian Army (LoC)',
                'Cross-border terror infiltration, underground tunnels, drone-dropped weapons/heroin in Punjab & Jammu, marshy Sir Creek/Rann',
              ],
              [
                'India – Nepal',
                '1,751',
                'Sashastra Seema Bal (SSB)',
                'Open visa-free border (1950 Treaty), third-country exploitation, FICN, human trafficking, wildlife smuggling',
              ],
              [
                'India – Myanmar',
                '1,643',
                'Assam Rifles (AR)',
                'Dense jungle terrain, cross-border insurgent sanctuaries, Golden Triangle narcotics, arms trafficking, FMR recalibration & fencing',
              ],
              [
                'India – Bhutan',
                '699',
                'Sashastra Seema Bal (SSB)',
                'Open border, forested foothills prone to historical NE insurgent transit (e.g., Operation All Clear), wildlife contraband',
              ],
              [
                'India – Afghanistan (Wakhan)',
                '106',
                '— (Currently in PoK)',
                'Geostrategic relevance via Gilgit-Baltistan / PoK transit corridors',
              ],
            ],
          },
        },
      ],
      callout: {
        title: 'Dual Control Nuance: Assam Rifles & LoC',
        body: 'While BSF, ITBP, and SSB fall under full administrative and operational control of MHA, Assam Rifles has administrative control under MHA but operational control under the Indian Army (MoD). Similarly, along the Jammu & Kashmir LoC, the Indian Army holds primary operational responsibility with BSF units placed under Army operational command.',
        variant: 'concept',
      },
    },
    {
      id: 'sec-border-cibms',
      heading: '3. Technological Modernization: CIBMS, BOLD-QIT & Anti-Drone Grids',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'sec-border-p4',
          text: 'Physical barbed-wire fencing and floodlighting are impossible or repeatedly washed away across shifting riverine deltas (such as the Brahmaputra in Dhubri or Sundarbans creeks) and high-altitude glaciers. To plug these physical gaps without exhausting manpower through static sentry duty, MHA launched the Comprehensive Integrated Border Management System (CIBMS).',
        },
        {
          id: 'sec-border-p5',
          text: 'CIBMS creates an electronic "virtual fence" integrating multi-spectral sensors—thermal imagers, night-vision devices, unattended ground sensors (UGS), foliage-penetrating radars, laser walls, and aerostats—linked via optical fibre cables to a central Command and Control Centre that dispatches Quick Reaction Teams (QRTs) only when verified intrusion alerts trigger.',
        },
      ],
      bulletPoints: [
        'Project BOLD-QIT (Border Electronically Dominated QRT Interception Technique): Operationalized by BSF along a 61-km riverine stretch of the Brahmaputra in Dhubri (Assam) on the Indo-Bangladesh border using microwave links, OFC, radars, and day/night cameras.',
        'Anti-Tunnel & Anti-Drone Measures: Ground Penetrating Radars (GPR) and seismic sensors along Jammu/Punjab IB to detect cross-border tunnels; RF/radar-based anti-drone jammers and kinetic interceptors deployed against rogue UAVs.',
        'Smart Border Management in Ladakh/Arunachal: Border Roads Organisation (BRO) high-altitude tunnels (Atal Tunnel, Sela Tunnel) and all-weather roads dramatically cut troop mobilization timelines to the LAC.',
      ],
    },
    {
      id: 'sec-border-development',
      heading: '4. Border Infrastructure, Trade Gateways & Community Integration',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'sec-border-p6',
          text: 'Border security is sustainable only when frontier populations are economically integrated with the national mainstream rather than forced into illicit smuggling economies. Moreover, border trade infrastructure must combine speed with customs/immigration rigor.',
        },
      ],
      subtopics: [
        {
          id: 'sec-border-sub1',
          heading: 'A. Land Ports Authority of India (LPAI) & Integrated Check Posts (ICPs)',
          paragraphs: [
            {
              id: 'sec-border-p7',
              text: 'Established under the LPAI Act, 2010 as a statutory body under MHA, LPAI builds and operates state-of-the-art Integrated Check Posts (e.g., Attari, Petrapole, Agartala, Jogbani, Raxaul, Moreh) that co-locate immigration, customs, quarantine, cargo scanners, and passenger terminals under one roof—reducing dwell times while screening contraband.',
            },
          ],
        },
        {
          id: 'sec-border-sub2',
          heading: 'B. BADP & Vibrant Villages Programme (VVP)',
          paragraphs: [
            {
              id: 'sec-border-p8',
              text: 'The Border Area Development Programme (BADP) historically funded critical social and connectivity gaps within 0–10/50 km of international borders. Complementing it, the Centrally Sponsored Vibrant Villages Programme (launched 2023) targets comprehensive development of northern border villages in Himachal Pradesh, Uttarakhand, Arunachal Pradesh, Sikkim, and Ladakh—upgrading all-weather roads, 4G telecom, solar grids, healthcare, and eco-tourism to curb out-migration ("first villages" of India, countering China’s dual-use Xiaokang border settlements).',
            },
          ],
        },
      ],
    },
    {
      id: 'sec-border-coastal',
      heading: '5. Coastal Security Architecture: Post-26/11 Reforms & Three-Tier Grid',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'sec-border-p9',
          text: 'Prior to 2008, maritime security suffered from fragmented jurisdiction between customs, port trusts, State police, Coast Guard, and the Navy. The November 2008 Mumbai terror attacks—where attackers hijacked an Indian fishing trawler (MV Kuber) off Gujarat and landed unchallenged in Mumbai—catalyzed a comprehensive overhaul of India’s coastal security.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'coastal-security-tiers',
          title: 'Post-26/11 Three-Tier Coastal Security Architecture & Domain Awareness',
          root: {
            label: 'National Committee for Strengthening Maritime and Coastal Security (NCSMCS)',
            note: 'Chaired by Cabinet Secretary; apex inter-ministerial coordination across MHA, MoD, Ports, Fisheries & Coastal States',
            children: [
              {
                label: 'Tier 1: State Marine Police (Shoreline to 12 Nautical Miles)',
                note: 'Coastal Security Scheme (Phases I & II): Coastal Police Stations, interceptor boats, jetties, Sagar Kavach exercises',
              },
              {
                label: 'Tier 2: Indian Coast Guard (Territorial Waters to 200 nm EEZ)',
                note: 'Designated lead authority for coastal security in territorial waters; Coastal Surveillance Network (static radar chain), ICG stations',
              },
              {
                label: 'Tier 3: Indian Navy (Overall Maritime Security & High Seas)',
                note: 'Sagar Prahari Bal (force protection of naval bases), Joint Operations Centres (JOCs), IMAC & IFC-IOR at Gurugram',
              },
            ],
          },
        },
      ],
      bulletPoints: [
        'Information Management and Analysis Centre (IMAC), Gurugram: Nodal fusion hub linking Navy, Coast Guard, port authorities, and radar chains into a unified National Command Control Communication and Intelligence (NC3I) network, alongside the Information Fusion Centre – Indian Ocean Region (IFC-IOR) for multilateral MDA.',
        'Coastal Surveillance Network (CSN): Chain of static coastal radars, electro-optic sensors, and Automatic Identification System (AIS) receivers operated by the Coast Guard along mainland and island coasts.',
        'Vessel Tracking & Fisherman Biometrics: Mandatory AIS transponders for vessels >20 metres and ReALCraft / distress alert transponders (ISRO-assisted) for sub-20m fishing boats; biometric Fisherman ID cards linked to the National Population Register (NPR) to distinguish legitimate fishers from intruders.',
        'Port Security & CISF: Implementation of the International Ship and Port Facility Security (ISPS) Code and CISF deployment at major ports (under Major Port Authorities Act, 2021).',
      ],
    },
    {
      id: 'sec-border-myanmar-fmr',
      heading: '6. Emerging Frontier Debates: India–Myanmar Border & Open Border Governance',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'sec-border-p10',
          text: 'The 1,643-km India–Myanmar border cuts across shared Naga, Kuki-Chin-Mizo, and Meitei ethnic communities. Historically governed by the Free Movement Regime (FMR)—allowing hill tribes residing within 16 km on either side to cross without visas for up to 14 days—this open regime came under intense security scrutiny following the 2021 Myanmar military coup, refugee inflows into Mizoram and Manipur, escalated Golden Triangle synthetic drug trafficking, and cross-border militant movement.',
        },
        {
          id: 'sec-border-p11',
          text: 'The Union Government announced plans to fence the entire India–Myanmar border and curtail/regulate the FMR through biometric border passes. Balancing legitimate trans-border kinship ties and Act East connectivity (Kaladan Multi-Modal Transit Transport Project, India–Myanmar–Thailand Trilateral Highway) with border integrity exemplifies the nuanced trade-offs of modern frontier governance.',
        },
      ],
    },
    {
      id: 'sec-border-challenges',
      heading: '7. Operational Gaps, Vulnerabilities & Way Forward',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'sec-border-p12',
          text: 'Despite heavy investments in fencing, radars, and ICPs, structural vulnerabilities persist across both land and maritime boundaries.',
        },
      ],
      bulletPoints: [
        'Low-Altitude Drone & Subterranean Threats: Commercial micro-drones fly below conventional radar horizons and evade physical fences; deep tunnels exploit soft alluvial soils along the western IB.',
        'Sub-20 Metre Fishing Boat Blind Spot: Nearly 2.5+ lakh small fishing craft operate along India’s coast; uneven transponder coverage and reluctance among coastal fishers create gaps in Tier-1 situational awareness.',
        'State Marine Police Capacity Deficit: Marine police stations often face shortages of trained seafaring personnel, boat maintenance funds, and fuel allocations compared to regular land police.',
        'Community Alienation Along Borders: Rigid fencing or aggressive frisking without local livelihoods, compensation for land falling ahead of the fence (zero-line farmers), or alternative transit gates can alienate the very populations needed as human intelligence ("eyes and ears").',
        'Way Forward: Expand indigenous counter-UAS grids and satellite-based coastal monitoring; incentivize affordable indigenous transponders for all mechanized fishing vessels; empower local fishermen through "Sagar Rakshak" community watch groups; and establish a dedicated cadre/maritime wing within State police forces.',
      ],
    },
    {
      id: 'sec-border-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'sec-border-p13',
          text: 'India manages 15,106.7 km of land borders via "One Border, One Force" (BSF, ITBP, SSB, Assam Rifles), technological virtual fencing (CIBMS, BOLD-QIT), trade-security integration (LPAI ICPs), and frontier development (Vibrant Villages Programme). Maritime security across 7,516.6 km of coastline relies on the post-26/11 three-tier grid (State Marine Police, Coast Guard, Indian Navy) fused through IMAC/NC3I, coastal radar chains, and biometric fisher identification.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-sec-border-mha',
      title: 'Annual Report — Department of Border Management',
      institution: 'Ministry of Home Affairs (MHA), Government of India',
      chapterOrDocument: 'Border Guarding Forces, CIBMS, ICPs, BADP & Coastal Security Scheme',
      url: 'https://www.mha.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sec-lpai',
      title: 'Land Ports Authority of India Act, 2010 & Integrated Check Posts Framework',
      institution: 'Land Ports Authority of India (LPAI), MHA',
      chapterOrDocument: 'Statutory Mandate & ICP Infrastructure',
      url: 'https://lpai.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sec-coastguard',
      title: 'Indian Coastal Security Architecture & Coastal Surveillance Network',
      institution: 'Indian Coast Guard / Ministry of Defence',
      chapterOrDocument: 'Three-Tier Coastal Security & NC3I / IMAC Coordination',
      url: 'https://indiancoastguard.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sec-border-1',
      topicId: 'sec-border-coastal-management',
      subjectId: 'internal-security',
      question:
        'Under India’s "One Border, One Force" policy, which Central Armed Police Force (CAPF) is mandated to guard the Indo-Nepal and Indo-Bhutan borders?',
      options: [
        'Indo-Tibetan Border Police (ITBP)',
        'Border Security Force (BSF)',
        'Sashastra Seema Bal (SSB)',
        'Assam Rifles',
      ],
      correctIndex: 2,
      explanation:
        'Sashastra Seema Bal (SSB) is designated as the border guarding force for both the India–Nepal (1,751 km) and India–Bhutan (699 km) borders.',
      incorrectOptionExplanations: {
        0: 'ITBP guards the 3,488 km India–China border (Line of Actual Control).',
        1: 'BSF guards the India–Pakistan and India–Bangladesh borders.',
        3: 'Assam Rifles guards the 1,643 km India–Myanmar border.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-border-2',
      topicId: 'sec-border-coastal-management',
      subjectId: 'internal-security',
      question:
        'What is Project BOLD-QIT (Border Electronically Dominated QRT Interception Technique), commissioned along the Brahmaputra in Dhubri, Assam?',
      options: [
        'A deep-sea submarine cable connecting Andaman & Nicobar to Chennai',
        'A virtual smart-fencing deployment under CIBMS combining radars, thermal cameras, and optical fibre sensors across unfenced riverine border stretches',
        'An orbital satellite constellation exclusively for Himalayan glacier monitoring',
        'A bilateral customs tariff portal between India and Nepal',
      ],
      correctIndex: 1,
      explanation:
        'BOLD-QIT is a flagship implementation of the Comprehensive Integrated Border Management System (CIBMS) by BSF along riverine stretches of the India–Bangladesh border in Dhubri, where physical barbed fencing cannot withstand seasonal floods.',
      incorrectOptionExplanations: {
        0: 'That describes the Chennai–Andaman & Nicobar Island (CANI) OFC telecom link, not BOLD-QIT.',
        2: 'BOLD-QIT is a terrestrial/riverine sensor grid, not a space constellation.',
        3: 'Trade facilitation is handled via LPAI ICPs, whereas BOLD-QIT is a BSF electronic surveillance project.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-border-3',
      topicId: 'sec-border-coastal-management',
      subjectId: 'internal-security',
      question:
        'In India’s post-26/11 three-tier coastal security architecture, which force holds primary statutory responsibility for coastal security in territorial waters and up to the Exclusive Economic Zone (EEZ)?',
      options: [
        'Border Security Force Marine Wing',
        'Indian Coast Guard',
        'Central Industrial Security Force (CISF)',
        'Sashastra Seema Bal',
      ],
      correctIndex: 1,
      explanation:
        'Under the post-26/11 framework, State Marine Police handle shorelines up to 12 nautical miles, the Indian Coast Guard is the lead agency for coastal security in territorial waters and across the 200 nm EEZ, and the Indian Navy oversees overall maritime security including the high seas.',
      incorrectOptionExplanations: {
        0: 'BSF Marine Wing operates specifically in riverine and creek border zones (e.g., Sir Creek, Sundarbans), not the national EEZ.',
        2: 'CISF secures major seaports on land, not open territorial waters/EEZ patrols.',
        3: 'SSB guards land borders with Nepal and Bhutan.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-border-4',
      topicId: 'sec-border-coastal-management',
      subjectId: 'internal-security',
      question:
        'Which body acts as the apex national maritime domain awareness fusion centre at Gurugram, integrating coastal radars, AIS feeds, and multi-agency maritime intelligence under the NC3I network?',
      options: [
        'Information Management and Analysis Centre (IMAC)',
        'Land Ports Authority of India (LPAI)',
        'National Crime Records Bureau (NCRB)',
        'Multi-Agency Centre for LWE',
      ],
      correctIndex: 0,
      explanation:
        'IMAC at Gurugram serves as the nodal hub of the National Command Control Communication and Intelligence (NC3I) network, jointly operated by the Indian Navy and Indian Coast Guard to fuse maritime situational awareness.',
      incorrectOptionExplanations: {
        1: 'LPAI builds and manages land Integrated Check Posts along land borders.',
        2: 'NCRB compiles crime statistics and maintains CCTNS under MHA.',
        3: 'MAC operates under the Intelligence Bureau for terrestrial counter-terror intelligence sharing.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-border-5',
      topicId: 'sec-border-coastal-management',
      subjectId: 'internal-security',
      question:
        'How does the operational and administrative command structure of Assam Rifles differ from that of BSF, ITBP, and SSB?',
      options: [
        'Assam Rifles is a State police force controlled entirely by the Assam Chief Minister.',
        'Assam Rifles has dual control: administrative control vests with the Ministry of Home Affairs, while operational control vests with the Indian Army (Ministry of Defence).',
        'Assam Rifles reports exclusively to the Ministry of External Affairs.',
        'Assam Rifles is an autonomous coastal militia under the Shipping Ministry.',
      ],
      correctIndex: 1,
      explanation:
        'Assam Rifles is unique among India’s CAPFs/paramilitary forces: its pay, infrastructure, and administration are overseen by MHA, while its operational deployment along the India–Myanmar border and North-East counter-insurgency theatres is directed by the Indian Army (MoD).',
      incorrectOptionExplanations: {
        0: 'Assam Rifles is a central force raised under the Assam Rifles Act, 2006, not a State police unit.',
        2: 'It does not report to the Ministry of External Affairs.',
        3: 'It operates in the North-East and Indo-Myanmar land border, not maritime shipping.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
