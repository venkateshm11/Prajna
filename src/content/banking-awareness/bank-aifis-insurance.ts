import type { StudyTopic } from '../../types/content';

export const bankAifisInsurance: StudyTopic = {
  id: 'bank-aifis-insurance',
  subjectId: 'banking-awareness',
  unitId: 'bank-u2',
  unitTitle: 'Prudential Norms, Payments & Institutions',
  chapterId: 'bank-c7',
  chapterTitle: 'NABARD, SIDBI, NHB, EXIM & Insurance Awareness',
  title: 'All-India Financial Institutions (NABARD, SIDBI, NHB, EXIM, NaBFID) & Insurance Awareness',
  description:
    'Comprehensive institutional and statutory study of the 5 RBI-regulated AIFIs (NABARD, SIDBI & MUDRA, NHB, EXIM Bank, NaBFID), IRDAI regulatory architecture, seven core insurance principles, and flagship schemes (PMJJBY, PMSBY, APY, PMFBY, DICGC).',
  syllabusMapping: [
    'rbi-p1-ga-banking',
    'rbi-fin-banking-reg',
    'sbi-po-banking-structure',
    'sbi-clerk-payments',
    'ibps-rrb-po-psl',
  ],
  examTags: [
    'RBI Grade B Phase I',
    'RBI Grade B Finance',
    'SBI PO',
    'SBI Clerk',
    'IBPS PO',
    'IBPS RRB PO',
    'IBPS RRB Clerk',
  ],
  difficulty: 'intermediate',
  estimatedMinutes: 36,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'Five All-India Financial Institutions (AIFIs) are directly regulated and supervised by RBI under Basel III AIFI Capital Directions (effective April 2024): EXIM Bank, NABARD, NHB, SIDBI, and NaBFID.',
    'NABARD was established on 12 July 1982 under the NABARD Act, 1981 on the recommendations of the B. Sivaraman Committee (CRAFICARD, 1979); it administers RIDF and supervises RRBs and State/District Co-operative Banks.',
    'SIDBI (HQ: Lucknow, operational 2 April 1990 under the SIDBI Act, 1989) is the apex MSME refinance and ecosystem institution, housing MUDRA Ltd (Shishu ≤₹50,000; Kishore ₹50,001–₹5L; Tarun ₹5L–₹10L; Tarun Plus ₹10L–₹20L) and CGTMSE.',
    'NHB (HQ: New Delhi, established 9 July 1988 under the NHB Act, 1987) is 100% Government-owned since 2019; regulatory powers over Housing Finance Companies (HFCs) shifted from NHB to RBI under the Finance Act, 2019 while NHB retains refinance and UIDF management.',
    'EXIM Bank (HQ: Mumbai, established 1 January 1982 under the EXIM Bank Act, 1981) finances India’s international trade; NaBFID (HQ: Mumbai, NaBFID Act, 2021) is the specialized Development Finance Institution (DFI) for long-term infrastructure.',
    'IRDAI (HQ: Hyderabad) was constituted under the IRDA Act, 1999 on the Malhotra Committee (1993) recommendations; flagship Jan Suraksha schemes cover PMJJBY (₹436/yr, age 18–50, ₹2L life cover) and PMSBY (₹20/yr, age 18–70, ₹2L accident cover).',
  ],
  sections: [
    {
      id: 'bai-aifi-overview',
      heading: '1. All-India Financial Institutions (AIFIs): Role & RBI Basel III Regulation',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bai-p1',
          text: 'While Scheduled Commercial Banks focus primarily on short-to-medium-term working capital and retail deposits, All-India Financial Institutions (AIFIs) serve as specialized apex Development Finance Institutions (DFIs) and refinance agencies bridging structural credit gaps in agriculture, MSMEs, housing, foreign trade, and long-gestation infrastructure. Unlike commercial banks, AIFIs generally do not accept retail demand deposits; instead, they raise wholesale funds through bonds, commercial paper, certificates of deposit (1–3 years), external commercial borrowings, and RBI/Government-allocated shortfall funds (such as RIDF and UIDF).',
          keyPoint: true,
        },
        {
          id: 'bai-p2',
          text: 'Five AIFIs operate under direct RBI regulation and supervision: Export-Import Bank of India (EXIM Bank), National Bank for Agriculture and Rural Development (NABARD), National Housing Bank (NHB), Small Industries Development Bank of India (SIDBI), and National Bank for Financing Infrastructure and Development (NaBFID). Under RBI’s Master Direction – Prudential Regulations on Basel III for AIFIs (effective 1 April 2024), all five AIFIs must maintain a minimum Total CRAR of 9% (plus 2.5% CCB = 11.5% for EXIM, NABARD, NHB, SIDBI, with calibrated transitional norms for NaBFID).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'aifis-comparison-table',
            caption: 'Statutory & Operational Profile of the Five RBI-Regulated AIFIs',
            headers: ['Institution', 'Act & Establishment Date', 'Headquarters & Ownership', 'Core Mandate & Key Initiatives'],
            rows: [
              ['EXIM Bank', 'Export-Import Bank of India Act, 1981; est. 1 Jan 1982', 'Mumbai; 100% GoI', 'Export credit, Buyer’s Credit, Lines of Credit (LoCs), Overseas Investment Finance, Factoring'],
              ['NABARD', 'NABARD Act, 1981; est. 12 July 1982 (Sivaraman Committee)', 'Mumbai; 100% GoI (since 2018)', 'Agri/rural refinance, RIDF, LTIF, Supervision of RRBs/StCBs/DCCBs, SHG-Bank Linkage, KCC'],
              ['NHB', 'National Housing Bank Act, 1987; est. 9 July 1988', 'New Delhi; 100% GoI (since 2019)', 'Housing finance refinance, Urban Infrastructure Development Fund (UIDF), NHB RESIDEX index'],
              ['SIDBI', 'SIDBI Act, 1989; operational 2 April 1990', 'Lucknow; GoI, SBI, LIC, PSBs', 'MSME refinance, MUDRA Ltd (PMMY), CGTMSE, TReDS (RXIL), Stand-Up India portal'],
              ['NaBFID', 'NaBFID Act, 2021; est. 2021', 'Mumbai; 100% GoI initially (can reduce to 26%)', 'Long-term non-recourse infrastructure DFI, Credit Enhancement, Infra Debt Bond market deepening'],
            ],
          },
        },
      ],
    },
    {
      id: 'bai-nabard',
      heading: '2. NABARD: Rural Credit Apex, Refinance, RIDF & Supervisory Mandate',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bai-p3',
          text: 'Established on 12 July 1982 by merging RBI’s Agricultural Credit Department (ACD), Rural Planning and Credit Cell (RPCC), and the Agricultural Refinance and Development Corporation (ARDC), NABARD traces its genesis to the B. Sivaraman Committee (CRAFICARD — Committee to Review Arrangements for Institutional Credit for Agriculture and Rural Development, 1979). Originally co-owned by GoI and RBI, NABARD became 100% Government-owned in 2018 following the RBI stake transfer.',
          keyPoint: true,
        },
        {
          id: 'bai-p4',
          text: 'NABARD performs three interlocking roles: (1) Credit & Refinance — extending Short-Term Seasonal Agricultural Operations (ST-SAO) refinance and Long-Term investment refinance to StCBs, RRBs, and SCBs, and managing the Rural Infrastructure Development Fund (RIDF, created 1995–96 from bank PSL shortfalls) and Long Term Irrigation Fund (LTIF); (2) Supervision — inspecting RRBs, StCBs, and DCCBs under Section 35(6) of the BR Act, 1949; and (3) Developmental — pioneering the SHG-Bank Linkage Programme (1992), Kisan Credit Card (KCC, 1998, R.V. Gupta Committee), E-Shakti digitization of SHGs, Watershed Development Fund, and Tribal Development Fund (WADI).',
        },
      ],
    },
    {
      id: 'bai-sidbi-mudra',
      heading: '3. SIDBI, MUDRA (PMMY) & MSME Credit Guarantee Architecture',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bai-p5',
          text: 'Headquartered in Lucknow and established under the SIDBI Act, 1989 (operational 2 April 1990), the Small Industries Development Bank of India serves as the principal financial institution for promotion, financing, and development of Micro, Small, and Medium Enterprises (MSMEs). Originally a wholly owned subsidiary of IDBI, SIDBI’s equity is now held by the Government of India alongside SBI, LIC, NABARD, and Public Sector Banks.',
        },
        {
          id: 'bai-p6',
          text: 'SIDBI anchors India’s MSME ecosystem through: (a) MUDRA Ltd (Micro Units Development and Refinance Agency, incorporated April 2015 as a SIDBI subsidiary under Pradhan Mantri MUDRA Yojana — PMMY) offering collateral-free refinance for non-corporate, non-farm income-generating micro-enterprises across four tiers: Shishu (up to ₹50,000), Kishore (₹50,001 to ₹5 lakh), Tarun (₹5 lakh to ₹10 lakh), and Tarun Plus (₹10 lakh to ₹20 lakh for borrowers who previously availed and repaid Tarun loans); (b) CGTMSE (Credit Guarantee Fund Trust for Micro and Small Enterprises, jointly set up with Ministry of MSME) providing collateral-free credit guarantees up to ₹5 crore; and (c) TReDS (Trade Receivables Discounting System, e.g., RXIL JV with NSE) for invoice discounting of MSME receivables.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'bai-nhb-exim-nabfid',
      heading: '4. NHB, EXIM Bank & NaBFID: Housing, Trade & Infrastructure Finance',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'bai-p7',
          text: 'National Housing Bank (NHB), set up on 9 July 1988 under the NHB Act, 1987 (HQ: New Delhi), was formerly a 100% RBI subsidiary until GoI bought RBI’s entire stake in 2019. Under the Finance Act, 2019, regulatory and supervisory jurisdiction over Housing Finance Companies (HFCs) was transferred from NHB to the RBI (treating HFCs as a category of NBFCs), while NHB continues as the apex housing refinance body, publisher of the NHB RESIDEX housing price index, and manager of the Urban Infrastructure Development Fund (UIDF, funded by PSL shortfalls in Tier-2/3 cities).',
        },
        {
          id: 'bai-p8',
          text: 'Export-Import Bank of India (EXIM Bank, est. 1 January 1982 under EXIM Bank Act, 1981; HQ: Mumbai; 100% GoI) extends Pre-shipment/Post-shipment Export Credit, Buyer’s Credit, Overseas Investment Finance, and Government-backed concessional Lines of Credit (LoCs) to partner developing nations. National Bank for Financing Infrastructure and Development (NaBFID, est. under NaBFID Act, 2021; HQ: Mumbai) fills the long-term infrastructure DFI gap left after legacy DFIs (ICICI, IDBI) converted into commercial banks—equipped with an initial ₹20,000 crore equity infusion and ₹5,000 crore GoI grant to deliver long-tenor (15–25 year) non-recourse infrastructure loans, partial credit guarantees, and take-out financing.',
        },
      ],
    },
    {
      id: 'bai-irdai-principles',
      heading: '5. Insurance Regulatory Architecture (IRDAI) & Seven Core Principles',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'bai-p9',
          text: 'Following the R.N. Malhotra Committee (1993) report ending the monopoly of LIC (nationalized 1956) and GIC (nationalized 1972), Parliament enacted the Insurance Regulatory and Development Authority (IRDA) Act, 1999, establishing IRDAI (HQ: Hyderabad) as the statutory regulator for life, general, standalone health, and reinsurance (GIC Re) segments. Foreign Direct Investment (FDI) in Indian insurance companies was progressively raised from 26% to 49% (2015) and 74% (2021 Insurance Amendment Act), with further liberalization toward 100% proposed subject to domestic investment safeguards.',
        },
        {
          id: 'bai-p10',
          text: 'Every valid insurance contract is governed by seven foundational legal doctrines:',
        },
      ],
      bulletPoints: [
        'Utmost Good Faith (Uberrimae Fidei): Both insurer and insured must disclose all material facts truthfully; concealment voids the policy.',
        'Insurable Interest: The policyholder must suffer a genuine financial loss upon occurrence of the insured event (must exist at inception in life insurance, and at both inception and loss in general/property insurance).',
        'Principle of Indemnity: Restores the insured financially to the exact pre-loss position—prevents profiting from insurance (applies to general/fire/marine insurance, NOT life or personal accident contracts).',
        'Subrogation: Once the insurer indemnifies the insured, the insurer steps into the insured’s legal shoes to recover damages from responsible third parties.',
        'Contribution: When an asset is covered by multiple insurers (double insurance), insurers share the loss proportionately.',
        'Proximate Cause (Causa Proxima): Recovery depends on the nearest, dominant effective cause of loss being an insured peril.',
        'Loss Minimization: The insured must take reasonable steps during a peril to mitigate avoidable damage.',
      ],
    },
    {
      id: 'bai-govt-schemes',
      heading: '6. Flagship Financial Protection Schemes: PMJJBY, PMSBY, APY, PMFBY & ECGC',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'bai-p11',
          text: 'To expand affordable risk cover to unorganized workers, farmers, and depositors, the Government integrates bank accounts with micro-insurance, pension, and credit insurance schemes.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'govt-insurance-schemes-table',
            caption: 'Flagship Social Security, Crop Insurance & Deposit/Export Protection Schemes',
            headers: ['Scheme / Body', 'Eligible Age / Scope', 'Premium / Contribution', 'Benefit / Coverage & Administering Body'],
            rows: [
              ['PMJJBY (Pradhan Mantri Jeevan Jyoti Bima Yojana, 2015)', '18–50 years (cover up to 55 yrs) with bank/PO account', '₹436 per year (revised from ₹330 in June 2022)', '₹2 lakh life cover for death due to ANY reason; LIC & life insurers'],
              ['PMSBY (Pradhan Mantri Suraksha Bima Yojana, 2015)', '18–70 years with bank/PO account', '₹20 per year (revised from ₹12 in June 2022)', '₹2 lakh accidental death/permanent total disability; ₹1 lakh permanent partial disability'],
              ['Atal Pension Yojana (APY, 2015)', '18–40 years (non-income tax payers since Oct 2022)', 'Age- and pension-slab linked monthly contribution', 'Guaranteed ₹1,000–₹5,000 monthly pension at age 60 + spouse/nominee corpus; PFRDA'],
              ['PM Fasal Bima Yojana (PMFBY, 2016)', 'Loanee & non-loanee farmers (voluntary since 2020)', 'Farmer cap: 2% Kharif, 1.5% Rabi, 5% Commercial/Horticulture', 'Comprehensive crop yield/post-harvest loss cover; Centre & State share remaining actuarial premium'],
              ['ECGC Ltd (Export Credit Guarantee Corp.)', 'Indian exporters & export-financing banks', 'Risk-calibrated premium', 'Covers commercial and political/sovereign non-payment risks in exports (Dept of Commerce)'],
            ],
          },
        },
      ],
    },
    {
      id: 'bai-fsdc-architecture',
      heading: '7. Inter-Regulatory Architecture: RBI, SEBI, IRDAI, PFRDA, IFSCA & FSDC',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bai-p12',
          text: 'India follows a sector-specific financial regulatory model coordinated at the apex by the Financial Stability and Development Council (FSDC, set up 2010 on Raghuram Rajan Committee advice, chaired by the Union Finance Minister, with RBI Governor chairing the FSDC Sub-Committee). Banking and AIFIs fall under RBI; securities markets under SEBI; insurance under IRDAI; pensions (NPS/APY) under PFRDA; and GIFT City International Financial Services Centre (IFSC, Gandhinagar) under the unified International Financial Services Centres Authority (IFSCA, 2019).',
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'financial-regulators-hierarchy',
          title: 'Apex Financial Regulatory & AIFI Ecosystem in India',
          root: {
            label: 'Financial Stability and Development Council (FSDC — Chair: Union Finance Minister)',
            children: [
              {
                label: 'RBI (Banks, NBFCs, Payment Systems & 5 AIFIs)',
                children: [
                  { label: 'NABARD (Rural/Agri)', note: '1982 | Mumbai' },
                  { label: 'SIDBI & MUDRA (MSME)', note: '1990 | Lucknow' },
                  { label: 'NHB (Housing)', note: '1988 | New Delhi' },
                  { label: 'EXIM Bank (Trade)', note: '1982 | Mumbai' },
                  { label: 'NaBFID (Infrastructure)', note: '2021 | Mumbai' },
                ],
              },
              { label: 'SEBI (Capital Markets, MFs, Exchanges)', note: 'SEBI Act, 1992 | Mumbai' },
              { label: 'IRDAI (Life, General, Health, Reinsurance)', note: 'IRDA Act, 1999 | Hyderabad' },
              { label: 'PFRDA (NPS, Atal Pension Yojana)', note: 'PFRDA Act, 2013 | New Delhi' },
              { label: 'IFSCA (Unified IFSC Regulator)', note: 'IFSCA Act, 2019 | GIFT City' },
            ],
          },
        },
      ],
    },
    {
      id: 'bai-challenges',
      heading: '8. Structural Challenges & Policy Frontiers',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'bai-p13',
          text: 'Key policy challenges include low insurance penetration and density in non-life/health segments (prompting IRDAI’s "Insurance for All by 2047" Bima Trinity—Bima Sugam, Bima Vistaar, Bima Vahak), avoiding moral hazard and over-leveraging in collateral-free MUDRA/micro-credit segments, raising long-term municipal and green infrastructure bond capacity via NaBFID, and ensuring state-level timeliness in releasing PMFBY premium subsidies.',
        },
      ],
    },
    {
      id: 'bai-revision-summary',
      heading: '9. Revision Summary & Quick Facts Matrix',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bai-p14',
          text: 'Memorize exact dates, Acts, and headquarters: EXIM (1 Jan 1982, Mumbai), NABARD (12 July 1982, Mumbai, Sivaraman Committee), NHB (9 July 1988, New Delhi, HFC regulation moved to RBI in 2019), SIDBI (2 April 1990, Lucknow; MUDRA Shishu ≤₹50k, Kishore ≤₹5L, Tarun ≤₹10L, Tarun Plus ≤₹20L), NaBFID (2021, Mumbai), IRDAI (1999, Hyderabad, Malhotra Committee), PMJJBY (₹436, 18–50 yrs), PMSBY (₹20, 18–70 yrs), and PMFBY (2% Kharif / 1.5% Rabi / 5% Commercial).',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-bai-rbi-aifi',
      title: 'Master Direction – Prudential Regulations on Basel III Framework for All-India Financial Institutions (AIFIs)',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Supervision & Capital Regulations for EXIM, NABARD, NHB, SIDBI & NaBFID',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bai-nabard-sidbi',
      title: 'Mandate, Statutory Framework & Refinance Operations of NABARD, SIDBI, NHB & EXIM Bank',
      institution: 'NABARD / SIDBI / NHB',
      chapterOrDocument: 'RIDF, MUDRA (PMMY), UIDF & Export Finance Compendium',
      url: 'https://www.nabard.org/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bai-irdai',
      title: 'Insurance Regulatory and Development Authority Act, 1999 & Jan Suraksha Schemes Guidelines',
      institution: 'IRDAI / Department of Financial Services (Ministry of Finance)',
      chapterOrDocument: 'IRDAI Functions, Insurance Principles, PMJJBY, PMSBY & APY Norms',
      url: 'https://www.irdai.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-bank-aifi-1',
      topicId: 'bank-aifis-insurance',
      subjectId: 'banking-awareness',
      question:
        'Which committee recommended the establishment of NABARD (1982), and under which statutory provision does NABARD inspect Regional Rural Banks and Co-operative Banks?',
      options: [
        'Narasimham Committee; Section 22 of RBI Act, 1934',
        'B. Sivaraman Committee (CRAFICARD); Section 35(6) of Banking Regulation Act, 1949',
        'Malhotra Committee; Section 11 of SEBI Act, 1992',
        'Usha Thorat Committee; Section 42 of RBI Act, 1934',
      ],
      correctIndex: 1,
      explanation:
        'NABARD was established on 12 July 1982 based on the B. Sivaraman Committee (CRAFICARD, 1979) recommendations and conducts statutory inspections of RRBs, StCBs, and DCCBs under Section 35(6) of the Banking Regulation Act, 1949.',
      incorrectOptionExplanations: {
        0: 'Narasimham Working Group (1975) recommended RRBs, and Section 22 of the RBI Act relates to banknote issuance.',
        2: 'Malhotra Committee (1993) recommended insurance sector liberalization and IRDAI.',
        3: 'Usha Thorat Committee recommended Small Finance Banks and NBFC reforms.',
      },
      difficulty: 'foundation',
      examRelevance: ['IBPS RRB PO', 'SBI PO', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-aifi-2',
      topicId: 'bank-aifis-insurance',
      subjectId: 'banking-awareness',
      question:
        'Under the Finance Act, 2019, regulatory and supervisory powers over Housing Finance Companies (HFCs) were transferred from which institution to the Reserve Bank of India?',
      options: ['SIDBI', 'NABARD', 'National Housing Bank (NHB)', 'SEBI'],
      correctIndex: 2,
      explanation:
        'Under the Finance (No. 2) Act, 2019 amending the NHB Act, 1987, RBI took over regulation and supervision of HFCs (treating them as a class of NBFCs), while NHB continues to handle housing refinance, NHB RESIDEX, and UIDF.',
      incorrectOptionExplanations: {
        0: 'SIDBI deals with MSMEs, not Housing Finance Companies.',
        1: 'NABARD oversees rural co-operatives and RRBs, not HFCs.',
        3: 'SEBI regulates capital markets and REITs, not HFC lending regulation.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'RBI Grade B Phase I', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-aifi-3',
      topicId: 'bank-aifis-insurance',
      subjectId: 'banking-awareness',
      question:
        'Which of the following correctly lists the loan size categories under Pradhan Mantri MUDRA Yojana (PMMY)?',
      options: [
        'Shishu: up to ₹1 lakh; Kishore: ₹1–5 lakh; Tarun: ₹5–15 lakh',
        'Shishu: up to ₹50,000; Kishore: ₹50,001–₹5 lakh; Tarun: ₹5 lakh–₹10 lakh; Tarun Plus: ₹10 lakh–₹20 lakh',
        'Shishu: up to ₹25,000; Kishore: ₹25,001–₹2 lakh; Tarun: ₹2–5 lakh',
        'Shishu: up to ₹2 lakh; Kishore: ₹2–10 lakh; Tarun: ₹10–50 lakh',
      ],
      correctIndex: 1,
      explanation:
        'MUDRA classifies micro-enterprise loans into Shishu (≤₹50,000), Kishore (₹50,001–₹5 lakh), Tarun (₹5 lakh–₹10 lakh), and Tarun Plus (₹10 lakh–₹20 lakh for borrowers who successfully repaid earlier Tarun loans).',
      incorrectOptionExplanations: {
        0: 'Shishu starts at up to ₹50,000, not ₹1 lakh.',
        2: 'These thresholds understate all three MUDRA tiers.',
        3: 'MUDRA loans do not extend to ₹50 lakh.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI Clerk', 'IBPS RRB PO', 'IBPS RRB Clerk', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-aifi-4',
      topicId: 'bank-aifis-insurance',
      subjectId: 'banking-awareness',
      question:
        'Why does the legal "Principle of Indemnity" NOT apply to standard Life Insurance contracts?',
      options: [
        'Because human life cannot be valued objectively in monetary terms to restore pre-loss financial state',
        'Because life insurance policies are regulated by SEBI rather than IRDAI',
        'Because life insurance requires no insurable interest at inception',
        'Because life insurance premiums are tax-exempt',
      ],
      correctIndex: 0,
      explanation:
        'Indemnity compensates exact measurable financial loss (as in fire, motor, or marine insurance) so the insured does not profit; since human life has no exact monetary replacement value, life insurance pays a pre-agreed sum assured.',
      incorrectOptionExplanations: {
        1: 'Both life and general insurance are regulated by IRDAI.',
        2: 'Insurable interest is strictly required at policy inception in life insurance.',
        3: 'Tax treatment has no bearing on the legal doctrine of indemnity.',
      },
      difficulty: 'intermediate',
      examRelevance: ['SBI PO', 'SBI Clerk', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-aifi-5',
      topicId: 'bank-aifis-insurance',
      subjectId: 'banking-awareness',
      question:
        'What are the annual subscriber premiums and age eligibility limits for Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) and Pradhan Mantri Suraksha Bima Yojana (PMSBY) respectively?',
      options: [
        'PMJJBY: ₹330 (18–60 yrs); PMSBY: ₹12 (18–65 yrs)',
        'PMJJBY: ₹436 (18–50 yrs); PMSBY: ₹20 (18–70 yrs)',
        'PMJJBY: ₹500 (21–55 yrs); PMSBY: ₹50 (18–60 yrs)',
        'PMJJBY: ₹20 (18–70 yrs); PMSBY: ₹436 (18–50 yrs)',
      ],
      correctIndex: 1,
      explanation:
        'Effective June 2022, PMJJBY costs ₹436/year (entry age 18–50, cover up to 55) for ₹2 lakh life insurance, and PMSBY costs ₹20/year (age 18–70) for ₹2 lakh accidental death/disability cover.',
      incorrectOptionExplanations: {
        0: '₹330 and ₹12 were the pre-June 2022 premiums, and the age limits here are inaccurate.',
        2: 'Neither premium nor age bands match official Jan Suraksha rules.',
        3: 'The two schemes’ premiums and age bands are swapped here.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI Clerk', 'IBPS RRB Clerk', 'IBPS RRB PO'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default bankAifisInsurance;
