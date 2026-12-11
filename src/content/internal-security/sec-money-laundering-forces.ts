import type { StudyTopic } from '../../types/content';

export const secMoneyLaunderingForces: StudyTopic = {
  id: 'sec-money-laundering-forces',
  subjectId: 'internal-security',
  unitId: 'sec-u1',
  unitTitle: 'Internal Threats, Borders & Security Apparatus',
  chapterId: 'sec-c4',
  chapterTitle: 'Money Laundering (PMLA), Organized Crime & Security Forces',
  title: 'Money Laundering (PMLA), FATF Standards, Organized Crime & Security Forces Mandate',
  description:
    'Comprehensive study of illicit financial flows and India’s security apparatus: three stages of money laundering, PMLA 2002 (as amended) and Vijay Madanlal Choudhary (2022) jurisprudence, FIU-IND and ED mandates, FATF 40 Recommendations, organized crime–terror nexus, and structural mandates of CAPFs, NIA, NSG, and intelligence agencies.',
  syllabusMapping: ['upsc-gs3-sec-cyber'],
  examTags: ['UPSC Mains GS III'],
  difficulty: 'intermediate',
  estimatedMinutes: 45,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale: 'Illicit financial flows, black money, hawala distortions, and formalization of the economy.',
    },
    {
      subjectId: 'banking-awareness',
      rationale: 'KYC/AML compliance by banks, Cash Transaction Reports (CTRs), and Suspicious Transaction Reports (STRs) to FIU-IND.',
    },
    {
      subjectId: 'polity',
      rationale: 'Federal division of policing (List II Entry 2), NIA concurrent jurisdiction, and constitutional safeguards under Articles 20–22.',
    },
  ],
  importantFacts: [
    'Money laundering typically proceeds through three stages: Placement (introducing illicit proceeds into the financial system), Layering (obscuring audit trails via shell companies, trade misinvoicing, or crypto), and Integration (re-entering the legitimate economy as clean wealth).',
    'The Prevention of Money Laundering Act (PMLA), 2002 (effective 1 July 2005) criminalizes laundering of proceeds derived from "Scheduled Offences" (predicate offences) and empowers the Enforcement Directorate (ED) to attach, freeze, and confiscate tainted assets.',
    'In Vijay Madanlal Choudhary v. Union of India (2022), the Supreme Court upheld key PMLA provisions—including ED’s powers of arrest, attachment, summons under Section 50, and twin bail conditions under Section 45—while clarifying that an offence under PMLA depends on the existence of a scheduled offence.',
    'The Financial Intelligence Unit – India (FIU-IND), established in 2004 under the Ministry of Finance, receives Suspicious Transaction Reports (STRs) and Cash Transaction Reports (CTRs) from reporting entities (including banks, NBFCs, and Virtual Digital Asset service providers brought under PMLA in March 2023).',
    'India became a full member of the Financial Action Task Force (FATF) in 2010; FATF’s 40 Recommendations form the global AML/CFT/CPF standard, enforced via Mutual Evaluations and Grey/Black Lists.',
    'The National Investigation Agency (NIA), created under the NIA Act, 2008 after the 26/11 Mumbai attacks, can investigate scheduled offences nationwide without prior State consent and was empowered in 2019 to probe offences committed abroad affecting Indian citizens or interests.',
    'India’s Central Armed Police Forces (CAPFs) under MHA comprise seven forces: Assam Rifles, BSF, CISF, CRPF, ITBP, NSG, and SSB—each with specialized border guarding, internal security, critical asset protection, or counter-terror mandates.',
  ],
  sections: [
    {
      id: 'sec-ml-intro',
      heading: '1. Illicit Finance, Organized Crime & National Security',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'sec-ml-p1',
          text: 'Modern terrorism and transnational organized crime cannot sustain operational tempo without resilient financial lifelines. Narcotics syndicates, arms cartels, human traffickers, illegal mining mafias, and cyber-extortion rings routinely overlap with insurgent and terrorist groups—forming the crime–terror nexus. Money laundering serves as the transmission belt that converts dirty criminal revenue into apparently legitimate capital, corroding financial integrity, distorting real-estate and capital markets, and funding anti-state violence.',
          keyPoint: true,
        },
        {
          id: 'sec-ml-p2',
          text: 'Countering this threat requires a dual architecture: financial intelligence and anti-money laundering (AML/CFT) enforcement on the one hand, and specialized investigative, intelligence, and Central Armed Police Forces (CAPFs) on the other.',
        },
      ],
    },
    {
      id: 'sec-ml-stages',
      heading: '2. Mechanics & Three Stages of Money Laundering',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'sec-ml-p3',
          text: 'Whether executed through traditional hawala networks, trade-based money laundering (TBML via over- and under-invoicing), shell companies in tax havens, or decentralized Virtual Digital Assets (VDAs) and mixers, money laundering follows a canonical three-stage cycle.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'money-laundering-cycle',
          title: 'The Three-Stage Money Laundering Cycle & AML Interception Points',
          steps: [
            {
              step: 1,
              title: 'Stage 1: Placement',
              detail: 'Introducing illicit cash into the financial system via "smurfing" (structuring deposits below reporting thresholds), cash-intensive fronts, hawala brokers, or VDA on-ramps. Highest vulnerability to detection via KYC/CTR.',
            },
            {
              step: 2,
              title: 'Stage 2: Layering',
              detail: 'Severing the audit trail through rapid cross-border wire transfers, multi-tier shell companies, trade misinvoicing, round-tripping, and chain-hopping across crypto wallets.',
            },
            {
              step: 3,
              title: 'Stage 3: Integration',
              detail: 'Re-introducing laundered funds into the legitimate economy as clean equity, luxury real estate, hospitality ventures, or sovereign/corporate investments.',
            },
          ],
        },
      ],
      callout: {
        title: 'Hawala & Trade-Based Money Laundering (TBML)',
        body: 'Hawala transfers value across borders without physical or banking movement of funds, settling balances later through trade misinvoicing or gold smuggling—leaving minimal electronic footprint for conventional bank monitoring.',
        variant: 'concept',
      },
    },
    {
      id: 'sec-ml-pmla',
      heading: '3. Prevention of Money Laundering Act (PMLA), 2002 & Judicial Rulings',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'sec-ml-p4',
          text: 'Enacted to implement India’s international commitments under the UN Vienna Convention (1988) and FATF standards, PMLA 2002 (operational since July 2005) establishes a specialized civil-cum-criminal regime to prevent laundering and confiscate proceeds of crime.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Section 3 (Offence of Money Laundering): Covers any direct or indirect attempt to indulge in, assist, or be a party to any process connected with the "proceeds of crime"—including concealment, possession, acquisition, use, or projecting/claiming it as untainted property.',
        'Predicate / Scheduled Offences: Money laundering under PMLA is contingent upon proceeds generated from a scheduled offence listed in the Act’s Schedule (covering BNS/IPC offences, NDPS Act, UAPA, Prevention of Corruption Act, Wildlife Protection Act, SEBI Act, Customs Act, etc.).',
        'Section 5 & Section 8 (Attachment & Confiscation): Enforcement Directorate (ED) can provisionally attach tainted property for up to 180 days if there is reason to believe it may be concealed/transferred, subject to confirmation by the PMLA Adjudicating Authority and appeals before the PMLA Appellate Tribunal.',
        'Section 12 (Reporting Obligations): Banks, financial institutions, intermediaries, and designated non-financial businesses and professions (DNFBPs—including real estate agents, jewellers above thresholds, and since 2023, VDA/crypto exchanges, CAs/CSs acting in specified financial transactions) must verify KYC, maintain records for 5 years, and file CTRs/STRs with FIU-IND.',
        'Section 45 (Twin Bail Conditions) & Section 50 (Summons): Offences under PMLA are cognizable and non-bailable; Section 45 requires public prosecutor opportunity to oppose bail and judicial satisfaction that the accused is not guilty and unlikely to commit an offence while on bail. In Vijay Madanlal Choudhary v. Union of India (2022), a three-judge Supreme Court bench upheld Sections 3, 5, 19, 24 (reverse burden of proof), 45, and 50, while holding that if a person is acquitted/discharged in the predicate offence, PMLA proceedings cannot survive.',
      ],
    },
    {
      id: 'sec-ml-fiu-fatf',
      heading: '4. FIU-IND, Enforcement Directorate & Global FATF Architecture',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'sec-ml-p5',
          text: 'India’s AML/CFT framework divides financial intelligence gathering from criminal/asset-recovery enforcement while aligning with international peer-review standards.',
        },
      ],
      subtopics: [
        {
          id: 'sec-ml-sub1',
          heading: 'A. Financial Intelligence Unit – India (FIU-IND)',
          paragraphs: [
            {
              id: 'sec-ml-p6',
              text: 'Set up in 2004 under the Department of Revenue (Ministry of Finance), FIU-IND acts as the central national agency for receiving, processing, analyzing, and disseminating financial intelligence—Suspicious Transaction Reports (STRs), Cash Transaction Reports (CTRs for transactions above ₹10 lakh), Cross-Border Wire Transfer Reports (CBWTRs), and Non-Profit Organization Transaction Reports (NTRs)—to ED, CBI, Income Tax, SEBI, and foreign FIUs via the Egmont Group.',
            },
          ],
        },
        {
          id: 'sec-ml-sub2',
          heading: 'B. Directorate of Enforcement (ED)',
          paragraphs: [
            {
              id: 'sec-ml-p7',
              text: 'Also under the Department of Revenue (Ministry of Finance), ED enforces two primary economic statutes: the civil Foreign Exchange Management Act (FEMA), 1999 (handling hawala and forex violations) and the criminal PMLA, 2002, alongside the Fugitive Economic Offenders Act (FEOA), 2018 (enabling confiscation of domestic and foreign assets of economic fugitives evading Indian courts for claims ≥ ₹100 crore).',
            },
          ],
        },
        {
          id: 'sec-ml-sub3',
          heading: 'C. Financial Action Task Force (FATF)',
          paragraphs: [
            {
              id: 'sec-ml-p8',
              text: 'Established by the G7 in 1989 in Paris, FATF sets global standards against money laundering, terrorist financing (CFT), and proliferation financing (CPF) via its 40 Recommendations. Countries with strategic deficiencies are placed on the "Jurisdictions under Increased Monitoring" (Grey List) or "High-Risk Jurisdictions" (Black List — currently DPRK, Iran, Myanmar), triggering severe correspondent banking, FDI, and multilateral lending friction. India’s 2024 FATF Mutual Evaluation placed India in the "regular follow-up" category—acknowledging strong legal/technical compliance while flagging faster prosecution completion.',
            },
          ],
        },
      ],
    },
    {
      id: 'sec-ml-organized-crime',
      heading: '5. Organized Crime, Narco-Terrorism & Statutory Instruments',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'sec-ml-p9',
          text: 'Positioned geographically between the Golden Crescent (Afghanistan–Pakistan–Iran, major opiate/heroin source) to the west and the Golden Triangle (Myanmar–Laos–Thailand, synthetic methamphetamines and opium source) to the east, India faces severe transit and consumption risks from narcotics trafficking. Narcotics profits directly finance terror modules in J&K and Punjab and insurgent groups in the North-East.',
        },
      ],
      bulletPoints: [
        'NDPS Act, 1985 & PITNDPS Act, 1988: Stringent narcotics control regime enforced by the Narcotics Control Bureau (NCB) under MHA alongside State police and DRI; Narco Coordination Centre (NCORD) coordinates Centre–State anti-drug action.',
        'Bharatiya Nyaya Sanhita (BNS), 2023 (Section 111): For the first time in India’s general penal code, Section 111 formally defines and criminalizes "Organized Crime" (including syndicates involved in kidnapping, extortion, contract killing, cybercrime, and trafficking), complementing State laws like MCOCA (Maharashtra).',
        'Fugitive Economic Offenders Act, 2018 & Benami Transactions (Prohibition) Amendment Act, 2016: Close loopholes around shell property holdings and absconding defaulters.',
      ],
    },
    {
      id: 'sec-ml-forces',
      heading: '6. India’s Security Apparatus: CAPFs, NIA, NSG & Intelligence Agencies',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'sec-ml-p10',
          text: 'Because "Police" and "Public Order" are State subjects (Seventh Schedule, List II), the Union Government assists States under Article 355 ("duty of the Union to protect every State against external aggression and internal disturbance") through specialized investigative bodies, intelligence fusion centres, and seven Central Armed Police Forces (CAPFs) under MHA.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'capf-agencies-mandate-table',
            caption: 'Mandates of India’s Major Security Forces, Investigative & Intelligence Agencies',
            headers: ['Force / Agency', 'Parent Ministry / Statutory Basis', 'Primary Role & Operational Mandate'],
            rows: [
              [
                'CRPF (Central Reserve Police Force)',
                'MHA / CRPF Act, 1949',
                'Largest CAPF; internal security, counter-LWE (incl. CoBRA jungle warfare units), J&K counter-insurgency, RAF for riot control, VIP security',
              ],
              [
                'BSF (Border Security Force)',
                'MHA / BSF Act, 1968',
                'Peacetime guarding of India–Pakistan and India–Bangladesh borders; anti-infiltration, creek/riverine patrols, internal security reserve',
              ],
              [
                'ITBP (Indo-Tibetan Border Police)',
                'MHA / ITBP Act, 1992',
                'High-altitude guarding of the 3,488 km India–China border (LAC), mountain warfare, disaster relief (contributes battalions to NDRF)',
              ],
              [
                'SSB (Sashastra Seema Bal)',
                'MHA / SSB Act, 2007',
                'Guarding open India–Nepal and India–Bhutan borders; curbing human trafficking, FICN, and contraband',
              ],
              [
                'CISF (Central Industrial Security Force)',
                'MHA / CISF Act, 1968',
                'Protection of critical public/private infrastructure: airports, seaports, nuclear/space sites, Delhi Metro, Parliament complex security',
              ],
              [
                'Assam Rifles (AR)',
                'MHA (Admin) & MoD/Army (Ops) / AR Act, 2006',
                'Oldest paramilitary force ("Sentinels of the North-East"); guarding India–Myanmar border and NE counter-insurgency',
              ],
              [
                'NSG (National Security Guard)',
                'MHA / NSG Act, 1986',
                'Federal zero-error contingency force ("Black Cats") for counter-terrorism, anti-hijacking, and hostage rescue; regional hubs',
              ],
              [
                'NIA (National Investigation Agency)',
                'MHA / NIA Act, 2008',
                'Central counter-terrorism agency probing scheduled offences (UAPA, FICN, human trafficking, cyber-terrorism, blasts) nationwide & abroad (2019 Amendment)',
              ],
              [
                'IB / R&AW / MAC / NATGRID',
                'MHA (IB, MAC, NATGRID) / Cabinet Sectt (R&AW)',
                'IB handles domestic intelligence & Multi-Agency Centre (MAC) fusion; R&AW handles external strategic intelligence; NATGRID links 21+ databases for real-time query',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'sec-ml-challenges',
      heading: '7. Institutional Challenges, Civil Liberties & Way Forward',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'sec-ml-p11',
          text: 'Expanding financial surveillance and federal security powers introduces acute operational and constitutional tensions that demand institutional calibration.',
        },
      ],
      bulletPoints: [
        'Low Conviction & Trial Delays in PMLA: While asset attachment and arrests under PMLA have surged, completing trials in predicate and money-laundering cases remains slow—flagged in FATF assessments as an area for judicial capacity expansion.',
        'Due Process & Federal Friction: Concerns over prolonged pre-trial detention under stringent PMLA Section 45 bail norms and alleged selective targeting require strict adherence to objective, transparent prosecutorial standards and faster Special PMLA Courts.',
        'Crypto, DeFi & Privacy Coins: Pseudonymous peer-to-peer transfers, unhosted wallets, and cross-border decentralized exchanges challenge traditional intermediary-based KYC/STR reporting.',
        'CAPF Stress & Police Reforms: Over-deployment of CRPF/BSF in routine State law-and-order duties causes troop fatigue and weakens border readiness; implementing the Supreme Court’s Prakash Singh (2006) police reform directives and operationalizing NATGRID with privacy safeguards are critical.',
        'Way Forward: Expand dedicated Special PMLA/NIA Courts to accelerate trials; strengthen FATF-compliant Travel Rule enforcement for VDA providers; modernize State Special Branches; and deepen international asset-recovery and MLAT execution.',
      ],
    },
    {
      id: 'sec-ml-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'sec-ml-p12',
          text: 'Combating illicit finance and organized crime pairs PMLA 2002 (Placement–Layering–Integration interception, FIU-IND STRs/CTRs, ED attachment/prosecution, and FATF 40 Recommendations) with BNS Section 111 and NDPS enforcement. Operational security rests on federal investigative/intelligence bodies (NIA, IB/MAC, R&AW, NATGRID) and the seven CAPFs under MHA (CRPF, BSF, ITBP, SSB, CISF, Assam Rifles, NSG).',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-sec-pmla',
      title: 'The Prevention of Money Laundering Act, 2002 & Vijay Madanlal Choudhary Judgment (2022)',
      institution: 'Department of Revenue, Ministry of Finance / Supreme Court of India',
      chapterOrDocument: 'Sections 3, 5, 8, 12, 45 & 50 of PMLA, 2002',
      url: 'https://enforcementdirectorate.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sec-fiu-fatf',
      title: 'FIU-IND Annual Report & FATF 40 Recommendations / India Mutual Evaluation',
      institution: 'Financial Intelligence Unit – India / Financial Action Task Force',
      chapterOrDocument: 'AML/CFT Reporting Obligations & Global Standards',
      url: 'https://www.fatf-gafi.org/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sec-mha-capf-nia',
      title: 'Annual Report — Central Armed Police Forces & National Investigation Agency',
      institution: 'Ministry of Home Affairs (MHA), Government of India',
      chapterOrDocument: 'CAPF Mandates & NIA Act, 2008 (as amended in 2019)',
      url: 'https://www.mha.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sec-ml-1',
      topicId: 'sec-money-laundering-forces',
      subjectId: 'internal-security',
      question:
        'In the three-stage cycle of money laundering, what does the "Layering" stage primarily refer to?',
      options: [
        'Physically depositing illicit cash into bank branches in small amounts below reporting thresholds',
        'Executing complex financial transactions—such as shell-company transfers, trade misinvoicing, and cross-border wires—to obscure the audit trail from the illegal origin',
        'Purchasing legitimate luxury real estate and hotels with clean-looking equity',
        'Submitting Suspicious Transaction Reports to FIU-IND',
      ],
      correctIndex: 1,
      explanation:
        'Layering is the second stage of money laundering aimed at distancing illicit proceeds from their criminal source through multiple, complex, often cross-border transfers, shell firms, or trade misinvoicing.',
      incorrectOptionExplanations: {
        0: 'Structuring cash deposits ("smurfing") into the financial system describes the Placement stage (Stage 1).',
        2: 'Re-investing laundered wealth into legitimate assets describes the Integration stage (Stage 3).',
        3: 'Filing STRs is an AML compliance duty of reporting entities, not a stage of money laundering.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-ml-2',
      topicId: 'sec-money-laundering-forces',
      subjectId: 'internal-security',
      question:
        'Which key legal principle regarding the Prevention of Money Laundering Act (PMLA), 2002 was affirmed by the Supreme Court in Vijay Madanlal Choudhary v. Union of India (2022)?',
      options: [
        'ED can prosecute money laundering even after the accused is finally acquitted or discharged in the underlying scheduled (predicate) offence.',
        'An offence of money laundering under PMLA is contingent upon proceeds from a scheduled offence; if a person is finally discharged/acquitted in the scheduled offence, PMLA proceedings cannot continue against them.',
        'Section 45 twin bail conditions and Section 50 summons powers are unconstitutional.',
        'Banks are exempt from maintaining KYC and transaction records under PMLA.',
      ],
      correctIndex: 1,
      explanation:
        'While upholding ED’s core powers under Sections 3, 5, 19, 45, and 50 of PMLA, the Supreme Court held that if the accused is finally discharged or acquitted of the predicate/scheduled offence, or the criminal case is quashed, there can be no "proceeds of crime" sustaining PMLA prosecution.',
      incorrectOptionExplanations: {
        0: 'The Court held the exact opposite: PMLA liability depends on the existence of proceeds from a scheduled offence.',
        2: 'The Court upheld the constitutionality of Section 45 twin bail conditions and Section 50 summons powers.',
        3: 'Section 12 imposes strict KYC, record-keeping, and STR/CTR reporting obligations on banks and reporting entities.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-ml-3',
      topicId: 'sec-money-laundering-forces',
      subjectId: 'internal-security',
      question:
        'Which agency acts as India’s central national body for receiving, analyzing, and disseminating Suspicious Transaction Reports (STRs) and Cash Transaction Reports (CTRs) from banks and Virtual Digital Asset service providers?',
      options: [
        'Central Bureau of Investigation (CBI)',
        'Financial Intelligence Unit – India (FIU-IND)',
        'National Investigation Agency (NIA)',
        'Securities and Exchange Board of India (SEBI)',
      ],
      correctIndex: 1,
      explanation:
        'FIU-IND (under the Department of Revenue, Ministry of Finance) is India’s national financial intelligence clearinghouse receiving STRs and CTRs under Section 12 of PMLA and sharing actionable intelligence with enforcement agencies like ED and CBI.',
      incorrectOptionExplanations: {
        0: 'CBI is an investigative police agency, not the statutory AML reporting repository under PMLA.',
        2: 'NIA investigates scheduled terrorism and national security offences, receiving intelligence rather than acting as the central STR repository.',
        3: 'SEBI regulates capital markets and enforces PMLA compliance among market intermediaries, who report STRs to FIU-IND.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-ml-4',
      topicId: 'sec-money-laundering-forces',
      subjectId: 'internal-security',
      question:
        'Which power was specifically conferred upon the National Investigation Agency (NIA) by the NIA (Amendment) Act, 2019?',
      options: [
        'Power to investigate scheduled offences committed outside India against Indian citizens or affecting the interest of India, and expanded jurisdiction over cyber-terrorism and human trafficking',
        'Power to set repo rates and monetary policy during national emergencies',
        'Exclusive command over all State traffic police forces',
        'Power to override Supreme Court constitutional bench verdicts',
      ],
      correctIndex: 0,
      explanation:
        'The NIA (Amendment) Act, 2019 granted NIA extraterritorial jurisdiction over scheduled offences committed abroad affecting Indian citizens or interests, and added offences such as human trafficking, counterfeit currency, explosive substances, and cyber-terrorism (Sec 66F IT Act) to its Schedule.',
      incorrectOptionExplanations: {
        1: 'Monetary policy belongs solely to the RBI Monetary Policy Committee.',
        2: 'NIA is a specialized federal counter-terror agency, not a traffic policing authority.',
        3: 'NIA is subject to judicial review and Special Court oversight.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-ml-5',
      topicId: 'sec-money-laundering-forces',
      subjectId: 'internal-security',
      question:
        'Which Central Armed Police Force (CAPF) houses the specialized jungle-warfare Commando Battalion for Resolute Action (CoBRA) deployed extensively against Left-Wing Extremism?',
      options: [
        'Central Industrial Security Force (CISF)',
        'Central Reserve Police Force (CRPF)',
        'Sashastra Seema Bal (SSB)',
        'National Security Guard (NSG)',
      ],
      correctIndex: 1,
      explanation:
        'CoBRA (Commando Battalion for Resolute Action) is an elite guerrilla/jungle warfare wing raised within the Central Reserve Police Force (CRPF) specifically for counter-LWE and counter-insurgency operations.',
      incorrectOptionExplanations: {
        0: 'CISF specializes in industrial, airport, seaport, and critical asset security.',
        2: 'SSB guards the Indo-Nepal and Indo-Bhutan borders.',
        3: 'NSG is a federal contingency counter-terrorism and anti-hijacking force ("Black Cats"), distinct from CRPF’s CoBRA.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
