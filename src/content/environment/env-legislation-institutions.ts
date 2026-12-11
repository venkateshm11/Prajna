import type { StudyTopic } from '../../types/content';

export const envLegislationInstitutions: StudyTopic = {
  id: 'env-legislation-institutions',
  subjectId: 'environment',
  unitId: 'env-u2',
  unitTitle: 'Climate Change & Environmental Governance',
  chapterId: 'env-c5',
  chapterTitle: 'Environmental Legislation, NGT & International Conventions',
  title: 'Indian Environmental Laws, National Green Tribunal & Global Conventions',
  description:
    'Comprehensive guide to constitutional mandates (Arts. 21, 48A, 51A(g)), EPA 1986, Water & Air Acts, Forest Conservation (Amendment) Act 2023, FRA 2006, Biological Diversity (Amendment) Act 2023, National Green Tribunal Act 2010, CAMPA, and key multilateral conventions (CBD/Kunming-Montreal, Ramsar, CITES, CMS, Basel-Rotterdam-Stockholm, UNCCD).',
  syllabusMapping: ['upsc-gs3-env-climate', 'rbi-esi-sustainable'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B ESI'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale:
        '42nd Constitutional Amendment (Arts. 48A, 51A(g), List III Forests/Wildlife), Article 253 treaty implementation, Article 21 judicial expansion, and NGT statutory appellate powers anchor environmental law in constitutional polity.',
    },
    {
      subjectId: 'international-relations',
      rationale:
        'Multilateral Environmental Agreements (MEAs)—CBD, CITES, Ramsar, BRS, Minamata, and UNCCD—operate as binding/non-binding treaty regimes shaping global environmental governance.',
    },
  ],
  importantFacts: [
    'The 42nd Constitutional Amendment Act, 1976 inserted Article 48A (DPSP: State duty to protect environment, forests, and wildlife) and Article 51A(g) (Fundamental Duty of citizens), and shifted "Forests" and "Protection of wild animals and birds" from the State List to the Concurrent List (Entries 17A and 17B).',
    'The Environment (Protection) Act, 1986 (enacted under Article 253 post-Bhopal Gas Tragedy and Stockholm 1972) is India’s umbrella legislation empowering the Central Government to notify EIA rules, Coastal Regulation Zones (CRZ), Eco-Sensitive Zones (ESZ), Waste Rules, and GEAC.',
    'The National Green Tribunal (NGT, 2010) exercises jurisdiction over 7 scheduled statutes—NOTably EXCLUDING the Wild Life (Protection) Act, 1972 and the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006.',
    'The Biological Diversity (Amendment) Act, 2023 decriminalized offences (replacing imprisonment with monetary penalties), exempted codified AYUSH practitioners from prior NBA/SBB approval for domestic bio-resources, and facilitated access-and-benefit-sharing (ABS) compliance.',
    'The Forest (Conservation) Amendment Act, 2023 (renamed Van (Sanrakshan Evam Samvardhan) Adhiniyam) clarified applicability to notified/recorded forest lands post-1980 and exempted strategic linear projects within 100 km of international borders/LAC/LoC.',
    'The Kunming–Montreal Global Biodiversity Framework (CBD COP15, 2022) adopted the landmark "30×30" target (conserving at least 30% of terrestrial, inland water, coastal, and marine areas by 2030).',
    'The Basel (hazardous waste transboundary movement), Rotterdam (PIC for hazardous chemicals), and Stockholm (Persistent Organic Pollutants—POPs) Conventions form the synergistic "BRS" chemical-waste cluster.',
  ],
  sections: [
    {
      id: 'leg-constitutional',
      heading: '1. Constitutional Framework & Judicial Doctrines',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'leg-p1',
          text: 'Although the original 1950 Constitution lacked explicit environmental clauses, the 42nd Amendment Act (1976) and judicial interpretation under Article 21 transformed India’s constitutional ecology. In Subhash Kumar v. State of Bihar (1991) and M.C. Mehta v. Kamal Nath (1997), the Supreme Court held that the right to pollution-free water and air is an integral facet of the Right to Life under Article 21.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Article 48A (DPSP): "The State shall endeavour to protect and improve the environment and to safeguard the forests and wildlife of the country."',
        'Article 51A(g) (Fundamental Duty): Duty of every citizen to protect and improve the natural environment including forests, lakes, rivers, and wildlife, and to have compassion for living creatures.',
        'Article 253: Empowers Parliament to legislate for the whole or any part of India to implement international treaties/conventions (basis for Air Act 1981 and EPA 1986).',
        'Concurrent List (42nd Amendment): Entry 17A (Forests) and Entry 17B (Protection of wild animals and birds).',
        'Key Judicial Doctrines: Polluter Pays Principle & Precautionary Principle (Vellore Citizens Welfare Forum 1996); Public Trust Doctrine (M.C. Mehta v. Kamal Nath 1997); Absolute Liability for hazardous enterprises (M.C. Mehta v. Union of India / Oleum Gas Leak 1986); Intergenerational Equity.',
      ],
    },
    {
      id: 'leg-pollution-epa',
      heading: '2. Core Pollution Control Statutes: Water Act, Air Act & EPA 1986',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'leg-p2',
          text: 'India’s pollution control architecture rests on three foundational Acts. The Water (Prevention and Control of Pollution) Act, 1974 (enacted under Article 252; amended in 2024 to decriminalize minor violations and harmonize SPCB chair appointments) created the Central Pollution Control Board (CPCB) and State Pollution Control Boards (SPCBs). The Air (Prevention and Control of Pollution) Act, 1981 (under Article 253) vested air-quality enforcement in the same CPCB/SPCB structure.',
        },
        {
          id: 'leg-p3',
          text: 'Enacted in the wake of the 1984 Bhopal Gas Tragedy, the Environment (Protection) Act, 1986 acts as an overarching "umbrella" law plugging gaps across water, air, soil, hazardous chemicals, and biotechnology. Under EPA 1986, the Central Government exercises sweeping delegated rulemaking powers—producing the EIA Notification, Coastal Regulation Zone (CRZ) Notifications, Eco-Sensitive Zones, Waste Rules, Noise Rules, and the Genetic Engineering Appraisal Committee (GEAC).',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'leg-forest-biodiv',
      heading: '3. Forest Laws, FRA 2006, CAMPA & Biological Diversity Act',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'leg-p4',
          text: 'Four statutes govern forests and biological resources in India, balancing conservation with indigenous rights and sustainable bio-economy use:',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'indian-forest-biodiv-laws',
            caption: 'Key Forest and Biodiversity Statutes in India',
            headers: ['Statute', 'Primary Objective & Institutions', 'Recent Amendments / Landmark Features'],
            rows: [
              [
                'Indian Forest Act, 1927',
                'Classifies forests into Reserved (strictest), Protected, and Village Forests; regulates timber transit',
                '2017 Amendment removed bamboo grown on non-forest areas from the definition of "tree" to boost farmer livelihoods',
              ],
              [
                'Van (Sanrakshan Evam Samvardhan) Adhiniyam, 1980 (Forest Conservation Act)',
                'Requires prior Central Govt approval before de-reserving forests or diverting forest land to non-forest uses',
                '2023 Amendment: applies to areas notified under IFA 1927 or recorded as forest in govt records on/after Oct 1980; exempts strategic border linear projects (<100 km from borders/LAC/LoC) and certain zoos/ecotourism',
              ],
              [
                'Forest Rights Act (FRA), 2006',
                'Recognizes Individual Forest Rights (IFR) and Community Forest Resource (CFR) rights of forest-dwelling STs & OTFDs',
                'Gram Sabha is the initiating authority; protects "Critical Wildlife Habitats" with consent-based relocation',
              ],
              [
                'Compensatory Afforestation Fund Act (CAMPA), 2016',
                'Manages Net Present Value (NPV) & compensatory afforestation funds collected from forest diversion',
                '90% flows to State CAMPA Funds and 10% to National Fund for afforestation, regeneration & wildlife protection',
              ],
              [
                'Biological Diversity Act, 2002 (Amended 2023)',
                'Implements CBD Nagoya ABS norms via 3-tier system: NBA (National), SBB (State), BMC (Local Biodiversity Management Committees)',
                'BMCs prepare People’s Biodiversity Registers (PBRs); 2023 Amendment decriminalized offences & exempted codified AYUSH users from prior domestic approval',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'leg-ngt',
      heading: '4. National Green Tribunal (NGT) Act, 2010: Jurisdiction & Powers',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'leg-p5',
          text: 'India became the third country globally (after Australia and New Zealand) to establish a specialized environmental court via the National Green Tribunal Act, 2010, operationalizing Article 21’s right to a healthy environment and reducing High Court pendency. NGT comprises a Chairperson (former SC Judge or HC Chief Justice), Judicial Members, and Technical/Expert Members, sitting at its Principal Bench (New Delhi) and four regional benches (Bhopal, Pune, Kolkata, Chennai).',
        },
        {
          id: 'leg-p6',
          text: 'NGT decides cases expeditiously (aiming for disposal within 6 months) guided by principles of natural justice (not strictly bound by the Civil Procedure Code, 1908) and explicitly applies Sustainable Development, Precautionary Principle, and Polluter Pays Principle. Appeals against NGT orders lie directly to the Supreme Court within 90 days.',
        },
      ],
      callout: {
        title: 'Crucial Prelims Trap: What NGT Covers — and What It Excludes!',
        body: 'NGT exercises civil jurisdiction ONLY over the 7 statutes in Schedule I: (1) Water Act 1974, (2) Water Cess Act 1977 (repealed via GST), (3) Forest Conservation Act 1980, (4) Air Act 1981, (5) Environment (Protection) Act 1986, (6) Public Liability Insurance Act 1991, and (7) Biological Diversity Act 2002. NGT has NO jurisdiction over the Wild Life (Protection) Act, 1972 or the Forest Rights Act, 2006.',
        variant: 'caution',
      },
    },
    {
      id: 'leg-intl-biodiv',
      heading: '5. Multilateral Environmental Conventions: Biodiversity & Wetlands',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'leg-p7',
          text: 'Global biodiversity and wetland conservation treaties create binding reporting, trade-permit, and site-protection obligations for India:',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'intl-conventions-table',
            caption: 'Major Multilateral Environmental Conventions & Protocols',
            headers: ['Convention / Treaty', 'Adoption / Core Mandate', 'Protocols, Targets & Indian Linkages'],
            rows: [
              [
                'Ramsar Convention on Wetlands',
                '1971 (Ramsar, Iran); "Wise Use" of wetlands of international importance',
                'Montreux Record tracks sites facing ecological degradation (India currently lists Keoladeo & Loktak; Chilika was removed). India holds Asia’s largest network of Ramsar sites (85+ sites).',
              ],
              [
                'CITES (Washington Convention)',
                '1973 (force 1975); regulates cross-border wildlife trade across Appendices I, II, III',
                'Appendix I bans commercial trade; Appendix II regulates via permits; WPA Amendment 2022 added Schedule IV & Chapter VB in India.',
              ],
              [
                'CMS (Bonn Convention)',
                '1979 (force 1983); conserves terrestrial, marine, and avian migratory species',
                'Appendix I (strictly protected endangered migrants); Appendix II (cooperative agreements). India hosted COP13 (Gandhinagar, 2020) and launched Central Asian Flyway initiatives.',
              ],
              [
                'Convention on Biological Diversity (CBD)',
                '1992 Rio Earth Summit; Conservation, Sustainable Use, and Fair Access & Benefit Sharing (ABS)',
                'Cartagena Protocol (2000) on Biosafety/LMOs; Nagoya Protocol (2010) on ABS; Kunming–Montreal GBF (2022) sets 23 targets including "30×30" conservation & halving invasive introductions.',
              ],
              [
                'UNCCD',
                '1994 (force 1996); sole legally binding treaty on desertification, land degradation & drought',
                'India hosted COP14 (New Delhi, 2019) and pledged to restore 26 million hectares of degraded land by 2030 toward Land Degradation Neutrality (LDN).',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'leg-chemicals-oceans',
      heading: '6. Hazardous Chemicals, Persistent Pollutants & Marine Treaties',
      kind: 'classification',
      paragraphs: [
        {
          id: 'leg-p8',
          text: 'Beyond biodiversity and climate, international chemical and marine regimes curtail toxic cross-border pollution:',
        },
      ],
      bulletPoints: [
        'Basel Convention (1989): Controls transboundary movements of hazardous wastes and their disposal; Basel Ban Amendment (in force 2019) prohibits OECD hazardous waste exports to developing nations.',
        'Rotterdam Convention (1998): Enforces Prior Informed Consent (PIC) procedure for international trade in certain hazardous industrial chemicals and pesticides.',
        'Stockholm Convention (2001): Aims to eliminate or restrict Persistent Organic Pollutants (POPs)—bioaccumulative, toxic, long-lived compounds (originally the "Dirty Dozen" such as DDT, PCBs, dioxins, furans, endrin).',
        'Minamata Convention on Mercury (2013; India ratified 2018): Legally binding treaty phasing out mercury-added products, artisanal gold mining emissions, and mercury-cell chlor-alkali processes.',
        'UNCLOS BBNJ ("High Seas") Treaty (2023): New legally binding agreement under UNCLOS for conservation and sustainable use of Marine Biological Diversity of Areas Beyond National Jurisdiction (establishing high-seas MPAs and marine genetic resource benefit-sharing).',
      ],
    },
    {
      id: 'leg-governance-evolution',
      heading: '7. Evolution of Environmental Governance: Stockholm 1972 to Present',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'leg-p9',
          text: 'Modern global and Indian environmental law evolved in direct response to international summits and domestic industrial crises:',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'env-law-timeline',
          title: 'Milestone Timeline of Global & Indian Environmental Law',
          items: [
            {
              yearOrPeriod: '1972',
              event: 'UN Conference on Human Environment (Stockholm) & WPA 1972',
              significance: 'Catalyzed UNEP creation and India’s Wild Life (Protection) Act, 1972.',
            },
            {
              yearOrPeriod: '1974–1981',
              event: 'Water Act (1974), 42nd Amendment (1976), FCA (1980), Air Act (1981)',
              significance: 'Established CPCB/SPCBs, constitutional environmental duties (48A/51A(g)), and central forest clearance.',
            },
            {
              yearOrPeriod: '1986–1992',
              event: 'EPA (1986) & Rio Earth Summit (1992)',
              significance: 'Post-Bhopal umbrella law enacted; Rio birthed UNFCCC, CBD, UNCCD & Agenda 21.',
            },
            {
              yearOrPeriod: '2002–2010',
              event: 'Biodiversity Act (2002), FRA (2006), EIA Notification (2006), NGT Act (2010)',
              significance: 'Built ABS governance, tribal forest rights, decentralized EIA, and specialized green adjudication.',
            },
            {
              yearOrPeriod: '2022–2023',
              event: 'WPA Amendment (2022), Kunming-Montreal GBF (2022), FCA & BDA Amendments (2023), BBNJ Treaty',
              significance: 'Aligned CITES & 30×30 global targets while decriminalizing certain domestic regulatory provisions.',
            },
          ],
        },
      ],
    },
    {
      id: 'leg-challenges',
      heading: '8. Regulatory Tensions & Institutional Bottlenecks',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'leg-p10',
          text: 'Key governance debates in India include whether the 2023 Forest Conservation Amendment narrows protection over unrecorded "deemed forests" (previously protected under the 1996 T.N. Godavarman judgment’s dictionary definition of forest, prompting interim Supreme Court directives in 2024); whether decriminalization under the Biodiversity, Water, and Jan Vishwas Amendments weakens deterrence; and chronic technical staffing shortages within SPCBs.',
        },
      ],
    },
    {
      id: 'leg-summary',
      heading: '9. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'leg-p11',
          text: 'Must-know statutory and treaty anchors for examination recall:',
        },
      ],
      bulletPoints: [
        '42nd Amendment (1976): Art 48A (DPSP), Art 51A(g) (Duty), Concurrent List Entries 17A & 17B.',
        'EPA 1986 (Art 253) = Umbrella law for EIA, CRZ, ESZ, GEAC, and all Waste Rules.',
        'NGT Act 2010 covers 7 laws; EXCLUDES Wild Life (Protection) Act 1972 and Forest Rights Act 2006; SC appeal within 90 days.',
        'Biological Diversity Act: 3-tier NBA → SBB → BMC (People’s Biodiversity Registers); implements CBD Nagoya ABS.',
        'BRS Cluster: Basel (Hazardous Waste) + Rotterdam (PIC Chemicals) + Stockholm (POPs). Kunming–Montreal GBF = 30×30 target by 2030.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-leg-moefcc',
      title: 'Environmental Acts, Rules & Notifications Compendium',
      institution: 'Ministry of Environment, Forest and Climate Change (MoEFCC)',
      chapterOrDocument: 'EPA 1986, FCA 1980 (2023 Amendment), BDA 2002 (2023 Amendment), NGT Act 2010',
      url: 'https://moef.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-leg-cbd',
      title: 'Kunming-Montreal Global Biodiversity Framework (CBD COP15)',
      institution: 'Secretariat of the Convention on Biological Diversity (UNEP)',
      chapterOrDocument: '2030 Targets (including Target 3: 30×30) & Protocols',
      url: 'https://www.cbd.int/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-leg-ngt',
      title: 'The National Green Tribunal Act, 2010',
      institution: 'National Green Tribunal / Legislative Department, Government of India',
      chapterOrDocument: 'Schedule I Enactments & Sections 14–22',
      url: 'https://greentribunal.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-env-leg-1',
      topicId: 'env-legislation-institutions',
      subjectId: 'environment',
      question:
        'The National Green Tribunal (NGT) exercises civil jurisdiction over disputes arising under which of the following Acts?\n1. The Environment (Protection) Act, 1986\n2. The Wild Life (Protection) Act, 1972\n3. The Biological Diversity Act, 2002\n4. The Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006\nSelect the correct answer:',
      options: ['1 and 2 only', '1 and 3 only', '2 and 4 only', '1, 3 and 4 only'],
      correctIndex: 1,
      explanation:
        'Schedule I of the NGT Act, 2010 lists 7 enactments including EPA 1986 and Biological Diversity Act 2002, but explicitly excludes both the Wild Life (Protection) Act, 1972 and the Forest Rights Act, 2006.',
      incorrectOptionExplanations: {
        0: 'Wild Life (Protection) Act, 1972 is excluded from NGT’s Schedule I jurisdiction.',
        2: 'Both WPA 1972 and FRA 2006 are outside NGT’s statutory schedule.',
        3: 'Forest Rights Act, 2006 is excluded from NGT jurisdiction.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-leg-2',
      topicId: 'env-legislation-institutions',
      subjectId: 'environment',
      question:
        'Which Constitutional Amendment inserted Article 48A and Article 51A(g) and moved "Forests" and "Protection of wild animals and birds" to the Concurrent List?',
      options: [
        '24th Constitutional Amendment Act, 1971',
        '42nd Constitutional Amendment Act, 1976',
        '44th Constitutional Amendment Act, 1978',
        '73rd Constitutional Amendment Act, 1992',
      ],
      correctIndex: 1,
      explanation:
        'The 42nd Amendment Act, 1976 added environmental protection to both DPSPs (Art 48A) and Fundamental Duties (Art 51A(g)), while transferring Forests (Entry 17A) and Wildlife protection (Entry 17B) to the Concurrent List.',
      incorrectOptionExplanations: {
        0: 'The 24th Amendment affirmed Parliament’s power to amend Fundamental Rights under Art 368.',
        2: 'The 44th Amendment modified emergency safeguards and moved Right to Property to Art 300A.',
        3: 'The 73rd Amendment institutionalized Panchayati Raj Institutions (Part IX).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-leg-3',
      topicId: 'env-legislation-institutions',
      subjectId: 'environment',
      question:
        'Under the Biological Diversity Act, 2002, which local body is mandated to prepare People’s Biodiversity Registers (PBRs) documenting local biological resources and traditional knowledge?',
      options: [
        'State Pollution Control Board (SPCB)',
        'Biodiversity Management Committee (BMC)',
        'Central Zoo Authority (CZA)',
        'Genetic Engineering Appraisal Committee (GEAC)',
      ],
      correctIndex: 1,
      explanation:
        'Section 41 of the Biological Diversity Act, 2002 requires every local body (Panchayat/Municipality) to constitute a Biodiversity Management Committee (BMC), whose primary function is preparing the People’s Biodiversity Register (PBR).',
      incorrectOptionExplanations: {
        0: 'SPCBs enforce the Water and Air Acts, not Biodiversity Registers.',
        2: 'CZA oversees zoos under the Wild Life (Protection) Act, 1972.',
        3: 'GEAC appraises GMOs under EPA 1986.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-leg-4',
      topicId: 'env-legislation-institutions',
      subjectId: 'environment',
      question:
        'Consider the following international treaties and their core mandates:\n1. Stockholm Convention — Persistent Organic Pollutants (POPs)\n2. Rotterdam Convention — Prior Informed Consent (PIC) for hazardous chemicals\n3. Basel Convention — Transboundary movement of hazardous wastes\nWhich of the above pairs are correctly matched?',
      options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
      correctIndex: 3,
      explanation:
        'All three treaties of the BRS cluster are correctly matched: Stockholm targets POPs, Rotterdam establishes Prior Informed Consent for hazardous chemicals/pesticides, and Basel governs transboundary hazardous waste movements.',
      incorrectOptionExplanations: {
        0: 'Basel Convention is also correctly matched.',
        1: 'Stockholm Convention is also correctly matched.',
        2: 'Rotterdam Convention is also correctly matched.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-leg-5',
      topicId: 'env-legislation-institutions',
      subjectId: 'environment',
      question:
        'What does the "30×30" target adopted under the Kunming–Montreal Global Biodiversity Framework (CBD COP15, 2022) stipulate?',
      options: [
        'Reducing global CO₂ emissions by 30% over 30 years from 2020 levels',
        'Conserving and managing at least 30% of terrestrial, inland water, coastal, and marine areas effectively by 2030',
        'Funding 30 billion USD annually to 30 least-developed countries',
        'Eliminating 30% of synthetic nitrogen fertilizers by 2030',
      ],
      correctIndex: 1,
      explanation:
        'Target 3 of the Kunming–Montreal Global Biodiversity Framework (2022) commits Parties to ensure at least 30% of terrestrial, inland water, coastal, and marine areas are effectively conserved and managed by 2030.',
      incorrectOptionExplanations: {
        0: '30×30 is a biodiversity spatial conservation target under CBD, not a CO₂ percentage formula.',
        2: 'The framework includes a USD 200 billion/year overall biodiversity finance target (including USD 20B/yr by 2025 and USD 30B/yr by 2030 from developed to developing nations), not "30 billion to 30 countries".',
        3: 'While Target 7 aims to reduce excess nutrients lost to the environment by at least half, 30×30 specifically refers to 30% area conservation by 2030.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
