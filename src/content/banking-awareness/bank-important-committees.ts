import type { StudyTopic } from '../../types/content';

export const bankImportantCommittees: StudyTopic = {
  id: 'bank-important-committees',
  subjectId: 'banking-awareness',
  unitId: 'bank-u2',
  unitTitle: 'Prudential Norms, Payments & Institutions',
  chapterId: 'bank-c8',
  chapterTitle: 'Landmark Banking & Financial Sector Committees',
  title: 'Landmark Banking & Financial Sector Committees in India (1926–Present)',
  description:
    'Exhaustive chronological and thematic compendium of 30+ landmark Indian banking, monetary policy, financial inclusion, stressed asset, NBFC, co-operative, and corporate governance committees—linking every chairperson to statutory reforms and institutions.',
  syllabusMapping: ['rbi-p1-ga-banking', 'sbi-po-banking-structure', 'ibps-po-npa-basel'],
  examTags: [
    'RBI Grade B Phase I',
    'RBI Grade B Finance',
    'SBI PO',
    'IBPS PO',
    'IBPS RRB PO',
  ],
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'Hilton Young Commission (1926) led to the RBI Act, 1934; A.D. Gorwala Committee (1951–54) led to the State Bank of India (1955); M. Narasimham Working Group (1975) led to RRBs; B. Sivaraman Committee (1979) led to NABARD (1982).',
    'Narasimham Committee I (1991) catalyzed post-liberalization banking reforms (SLR/CRR cuts, interest deregulation, 8% CRAR, IRAC NPA norms, new private banks), while Narasimham Committee II (1998) proposed PSB consolidation, Narrow Banking, and ARCs.',
    'Urjit Patel Committee (2014) recommended adopting CPI-based Flexible Inflation Targeting (4% ± 2%) and establishing the Monetary Policy Committee (MPC, enacted 2016).',
    'Nachiket Mor Committee (2014) conceptualized Payments Banks and differentiated banking, while the Usha Thorat Committee (2014) designed licensing guidelines for Small Finance Banks.',
    'P.J. Nayak Committee (2014) recommended creating the Bank Boards Bureau (now Financial Services Institutions Bureau — FSIB) and overhauling PSB governance; Sunil Mehta Committee (2018) formulated the 5-pronged "Project Sashakt" NPA resolution framework.',
    'Bimal Jalan Committee (2019) redesigned RBI’s Economic Capital Framework (CRB 5.5%–6.5% of balance sheet), while N.S. Vishwanathan Committee (2021) shaped RBI’s four-tier regulatory framework for Urban Co-operative Banks.',
  ],
  sections: [
    {
      id: 'bic-pre-1991',
      heading: '1. Foundational & Pre-1991 Institutional Committees (1926–1990)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'bic-p1',
          text: 'Every major pillar of India’s pre-liberalization banking architecture originated in an expert committee or royal commission. The Hilton Young Commission (Royal Commission on Indian Currency and Finance, 1926) separated monetary management from fiscal authority by proposing the Reserve Bank of India (1935). Post-Independence, the All-India Rural Credit Survey Committee chaired by A.D. Gorwala (1951–54) advocated transforming the Imperial Bank into a state-sponsored rural-oriented bank—yielding the State Bank of India Act, 1955.',
          keyPoint: true,
        },
        {
          id: 'bic-p2',
          text: 'Social banking and specialized credit followed through the Gadgil Study Group (1968) and F.K.F. Nariman Committee (1969), which conceived the Lead Bank Scheme assigning district-level credit coordination to designated banks; the M. Narasimham Working Group (1975), which created Regional Rural Banks; the B. Sivaraman Committee / CRAFICARD (1979), which birthed NABARD (1982); the Sukhamoy Chakravarty Committee (1985), which introduced monetary targeting with feedback and 182-day Treasury Bills; and the N. Vaghul Working Group (1987), which established the Discount and Finance House of India (DFHI) to deepen money markets.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'committees-evolution-timeline',
          title: 'Chronological Evolution of Banking Reforms via Expert Committees',
          items: [
            {
              yearOrPeriod: '1926 & 1954',
              event: 'Hilton Young Commission & A.D. Gorwala Committee',
              significance: 'Laid statutory foundations for RBI (1935) and State Bank of India (1955).',
            },
            {
              yearOrPeriod: '1969–1987',
              event: 'Gadgil/Nariman, Narasimham WG, Sivaraman, Chakravarty, Vaghul',
              significance: 'Built Lead Bank Scheme (1969), RRBs (1975), NABARD (1982), and money market institutions (DFHI).',
            },
            {
              yearOrPeriod: '1991 & 1998',
              event: 'Narasimham Committees I & II',
              significance: 'Deregulated interest rates, introduced Basel CRAR & IRAC NPA norms, permitted new private banks, and spurred ARCs/PSB mergers.',
            },
            {
              yearOrPeriod: '2013–2015',
              event: 'Nachiket Mor, Urjit Patel, P.J. Nayak & BLRC (Viswanathan)',
              significance: 'Pioneered Payments Banks/SFBs, Inflation Targeting MPC (4%±2%), Bank Boards Bureau, and IBC 2016.',
            },
            {
              yearOrPeriod: '2018–2021',
              event: 'Sunil Mehta, Bimal Jalan, Nilekani, P.K. Mohanty & N.S. Vishwanathan',
              significance: 'Project Sashakt, RBI Economic Capital Framework, Digital Payments Deepening, Private Bank Ownership, and 4-Tier UCB norms.',
            },
          ],
        },
      ],
    },
    {
      id: 'bic-narasimham',
      heading: '2. Post-1991 Liberalization: Narasimham Committee I (1991) & II (1998)',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'bic-p3',
          text: 'Chaired by former RBI Governor M. Narasimham, the Committee on the Financial System (Narasimham I, 1991) transformed Indian banking from repressed, directed credit into a market-oriented, prudential regime. Its core recommendations included phased reduction of SLR (from 38.5% toward 25%) and CRR (toward 3%–5%), deregulation of lending and deposit interest rates, adoption of objective Income Recognition and Asset Classification (IRAC) NPA rules, attainment of 8% Basel I CRAR, abolition of branch licensing barriers, entry of new private sector and foreign banks, and a four-tier banking structure (international banks, national banks, local banks, rural banks).',
          keyPoint: true,
        },
        {
          id: 'bic-p4',
          text: 'The Committee on Banking Sector Reforms (Narasimham II, 1998) addressed emerging asset-quality and capital vulnerabilities following the 1997 Asian Financial Crisis. It recommended raising CRAR from 8% to 10% (RBI adopted 9%), creating Asset Reconstruction Companies (ARCs) to hive off bad loans, strengthening PSB board autonomy, consolidating weak/overlapping PSBs into strong mega-banks, adopting "Narrow Banking" (parking deposits strictly in risk-free G-Secs) for chronically weak banks, and divesting RBI equity in SBI/NHB/NABARD to end conflict of interest.',
        },
      ],
    },
    {
      id: 'bic-monetary-fx',
      heading: '3. Monetary Policy, Capital Account & Central Bank Balance Sheet Committees',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'bic-p5',
          text: 'Monetary and external-sector governance evolved through four landmark committees: the S.S. Tarapore Committees I (1997) and II (2006) mapped preconditions for Fuller Capital Account Convertibility (fiscal deficit <3.5%, low inflation, strong bank NPAs <5%, and adequate forex reserves); the Y.V. Reddy Working Group (1998) laid the groundwork for RBI’s Liquidity Adjustment Facility (LAF) corridor; the Urjit Patel Committee (2014) recommended shifting RBI’s monetary anchor from multiple indicators to CPI-Combined Flexible Inflation Targeting (4% ± 2%) governed by an independent Monetary Policy Committee (enacted 2016); and the Bimal Jalan Committee (2019) established RBI’s Economic Capital Framework mandating a Contingent Risk Buffer (CRB) of 5.5%–6.5% of balance sheet size.',
        },
      ],
    },
    {
      id: 'bic-inclusion-payments',
      heading: '4. Financial Inclusion, Differentiated Banking & Digital Payment Panels',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'bic-p6',
          text: 'Expanding access to formal finance was guided by the C. Rangarajan Committee on Financial Inclusion (2008—which recommended National Financial Inclusion Funds and Business Correspondents), the Nachiket Mor Committee (2013–14—which proposed Payments Banks, Wholesale/Investment Banks, and Universal Electronic Bank Accounts for every Indian adult), the Usha Thorat Committee (2014—evaluating Small Finance Bank applications), and the Deepak Mohanty Committee (2015—drafting the Medium-Term Path on Financial Inclusion).',
        },
        {
          id: 'bic-p7',
          text: 'On digital payments, the Ratan P. Watal Committee (2016) recommended an independent payments regulatory architecture and open interoperability, while the Nandan Nilekani Committee on Deepening of Digital Payments (2019) catalyzed 24×7 NEFT/RTGS, zero/low-cost digital acceptance infrastructure (leading to RBI’s PIDF), and offline/feature-phone payment rails.',
        },
      ],
    },
    {
      id: 'bic-governance-npa',
      heading: '5. Stressed Assets, PSB Governance & Regulatory Architecture Committees',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'bic-p8',
          text: 'Addressing the "Twin Balance Sheet" crisis and PSB governance deficits engaged several high-impact panels: the P.J. Nayak Committee (2014) diagnosed dual ministry–RBI control over PSBs, proposing an autonomous Bank Boards Bureau (subsequently established in 2016 and upgraded to the Financial Services Institutions Bureau — FSIB in 2022) to professionalize top PSB/PSU insurer appointments and eventually transfer government shares to a Bank Investment Company (BIC).',
        },
        {
          id: 'bic-p9',
          text: 'The Bankruptcy Law Reforms Committee (BLRC, chaired by T.K. Viswanathan, 2015) drafted the Insolvency and Bankruptcy Code, 2016; the Sunil Mehta Committee (2018) designed the five-pronged "Project Sashakt" for large stressed loans (>₹500 cr via AMC/AIFs and ICA); the Sudarshan Sen Committee (2021) reviewed Asset Reconstruction Companies (leading to higher ₹300 cr net owned fund norms); and the B.N. Srikrishna Financial Sector Legislative Reforms Commission (FSLRC, 2013) proposed the Indian Financial Code and Unified Financial Agency.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'bic-nbfc-coop-niche',
      heading: '6. NBFCs, Microfinance, MSMEs, Co-operatives, Fraud & Consumer Service',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'bic-p10',
          text: 'Sectoral regulation across NBFCs, co-operatives, MSMEs, and consumer protection reflects targeted committee interventions: Y.H. Malegam Committee (2011) created the NBFC-MFI regulatory category after the Andhra Pradesh microfinance crisis (and a second Y.H. Malegam Committee in 2018 examined NPA divergence and bank frauds); Usha Thorat Committee (2011) tightened NBFC provisioning and Tier-1 capital norms; U.K. Sinha Committee (2019) recommended distressed-asset funds, TReDS expansion, and higher collateral-free limits for MSMEs.',
        },
        {
          id: 'bic-p11',
          text: 'In co-operative banking, the A. Vaidyanathan Committee (2004) designed the revival package for short-term rural co-operative societies (PACS/DCCBs), the R. Gandhi Committee (2015) proposed converting large UCBs into commercial banks, and the N.S. Vishwanathan Committee (2021) created the four-tier UCB regulatory framework (implemented 2022). Additionally, the M. Damodaran Committee (2011) reshaped bank customer service standards, the A. Ghosh (1991) and Jilani (1995) Committees strengthened bank fraud/internal control systems, the R.N. Malhotra Committee (1993) created IRDAI, the Uday Kotak Committee (2017) upgraded SEBI LODR corporate governance, and the P.K. Mohanty Internal Working Group (2020) reviewed private bank ownership caps.',
        },
      ],
    },
    {
      id: 'bic-master-compendium',
      heading: '7. Master Compendium Table: 24 Highest-Yield Committees & Outcomes',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bic-p12',
          text: 'Use the structured compendium below to link each Chairperson directly to their domain and resulting institutional or regulatory outcome.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'committees-compendium-table',
            caption: 'Master Compendium of Landmark Indian Banking & Financial Committees',
            headers: ['Committee / Commission', 'Year', 'Core Domain', 'Key Institutional / Policy Outcome'],
            rows: [
              ['Hilton Young Commission', '1926', 'Central Banking', 'Establishment of RBI (1935) under RBI Act, 1934'],
              ['A.D. Gorwala Committee', '1951–54', 'Rural Credit & SBI', 'Creation of State Bank of India (1955) from Imperial Bank'],
              ['Gadgil / Nariman Committees', '1968–69', 'District Credit', 'Lead Bank Scheme (1969) for district credit planning'],
              ['M. Narasimham Working Group', '1975', 'Rural Banking', 'Regional Rural Banks (RRBs, 1975 / RRB Act 1976)'],
              ['B. Sivaraman (CRAFICARD)', '1979', 'Agri Development', 'Establishment of NABARD (12 July 1982)'],
              ['Sukhamoy Chakravarty', '1985', 'Monetary Policy', 'Monetary targeting with feedback & 182-day T-Bills'],
              ['N. Vaghul Working Group', '1987', 'Money Markets', 'Creation of DFHI (1988), Commercial Paper & CDs'],
              ['M. Narasimham I & II', '1991, 1998', 'Banking Reforms', 'SLR/CRR cuts, IRAC NPAs, Basel CRAR, Private banks, ARCs'],
              ['R.N. Malhotra Committee', '1993', 'Insurance Sector', 'Private sector entry & establishment of IRDAI (1999)'],
              ['S.S. Tarapore I & II', '1997, 2006', 'External Sector', 'Roadmap for Fuller Capital Account Convertibility (CAC)'],
              ['A. Vaidyanathan Committee', '2004', 'Rural Co-ops', 'Revival package & governance reform for PACS/DCCBs/StCBs'],
              ['C. Rangarajan Committee', '2008', 'Financial Inclusion', 'Financial Inclusion Funds & BC expansion'],
              ['Y.H. Malegam Committee', '2011, 2018', 'MFIs & Frauds', 'NBFC-MFI framework (2011); NPA divergence & fraud audit (2018)'],
              ['M. Damodaran Committee', '2011', 'Customer Service', 'No-frills accounts, grievance redressal & zero-liability push'],
              ['Nachiket Mor Committee', '2014', 'Differentiated Banks', 'Payments Banks, Universal Electronic Bank Accounts & inclusion'],
              ['Urjit Patel Committee', '2014', 'Monetary Framework', 'CPI 4% ± 2% Flexible Inflation Targeting & MPC (2016)'],
              ['P.J. Nayak Committee', '2014', 'PSB Governance', 'Bank Boards Bureau (now FSIB) & PSB board professionalization'],
              ['Usha Thorat Committee', '2011, 2014', 'NBFCs & SFBs', 'Tightened NBFC norms (2011); Small Finance Bank licensing (2014)'],
              ['T.K. Viswanathan (BLRC)', '2015', 'Insolvency Law', 'Enactment of Insolvency and Bankruptcy Code (IBC), 2016'],
              ['Sunil Mehta Committee', '2018', 'Stressed Assets', 'Project Sashakt 5-pronged resolution & ICA framework'],
              ['Bimal Jalan Committee', '2019', 'RBI Capital', 'Economic Capital Framework (CRB 5.5%–6.5% of balance sheet)'],
              ['Nandan Nilekani Committee', '2019', 'Digital Payments', '24×7 NEFT/RTGS, PIDF & deepening of digital payments'],
              ['U.K. Sinha Committee', '2019', 'MSME Sector', 'Collateral-free credit, TReDS & distressed MSME fund'],
              ['N.S. Vishwanathan Committee', '2021', 'Urban Co-ops', 'Four-tier regulatory framework for UCBs based on deposit size'],
            ],
          },
        },
      ],
    },
    {
      id: 'bic-institution-mapping',
      heading: '8. Quick-Memory Matrix: Institution Created vs Committee',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'bic-p13',
          text: 'Banking exams frequently test direct pairs between an apex institution or regulatory body and the committee that recommended it. Note particularly that several chairpersons headed multiple committees (e.g., M. Narasimham chaired the 1975 RRB panel as well as the 1991 and 1998 reform committees; Usha Thorat chaired both the 2011 NBFC panel and the 2014 SFB licensing panel; Y.H. Malegam chaired both the 2011 MFI panel and the 2018 fraud/NPA divergence panel).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'committee-institution-map',
            caption: 'Direct Institution-to-Committee Mapping for Rapid Prelims Recall',
            headers: ['Institution / Framework', 'Recommending Committee', 'Landmark Year'],
            rows: [
              ['Reserve Bank of India (RBI)', 'Hilton Young Commission', '1926 (RBI est. 1935)'],
              ['State Bank of India (SBI)', 'A.D. Gorwala Committee', '1954 (SBI est. 1955)'],
              ['Lead Bank Scheme', 'Gadgil Study Group / Nariman Committee', '1968–1969'],
              ['Regional Rural Banks (RRBs)', 'M. Narasimham Working Group', '1975'],
              ['NABARD', 'B. Sivaraman Committee (CRAFICARD)', '1979 (NABARD est. 1982)'],
              ['IRDAI', 'R.N. Malhotra Committee', '1993 (IRDAI est. 1999)'],
              ['Monetary Policy Committee (MPC)', 'Urjit Patel Committee', '2014 (enacted 2016)'],
              ['Payments Banks', 'Nachiket Mor Committee', '2014'],
              ['Small Finance Banks (SFBs)', 'Usha Thorat Committee', '2014'],
              ['Bank Boards Bureau (now FSIB)', 'P.J. Nayak Committee', '2014 (BBB est. 2016)'],
              ['Insolvency & Bankruptcy Code (IBC)', 'BLRC (T.K. Viswanathan)', '2015 (IBC 2016)'],
            ],
          },
        },
      ],
    },
    {
      id: 'bic-revision-summary',
      heading: '9. Revision Summary & Exam Elimination Strategy',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bic-p14',
          text: 'For multiple-choice elimination, group committees chronologically and by domain: Pre-1991 institutional architects (Hilton Young → Gorwala → Narasimham 1975 → Sivaraman 1979); 1990s structural liberalization (Narasimham I & II, Malhotra for Insurance, Tarapore for Capital Account Convertibility); 2010s monetary & governance overhaul (Urjit Patel for MPC, Nayak for BBB/FSIB, BLRC for IBC, Nachiket Mor for Payments Banks, Thorat for SFBs); and 2018–21 fine-tuning (Sunil Mehta for Sashakt, Bimal Jalan for RBI ECF, Nilekani for Digital Payments, Vishwanathan for 4-tier UCBs).',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-bic-rbi-reports',
      title: 'Reports of Committees & Working Groups on Indian Banking, Monetary Policy & Financial Markets',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Archive of Narasimham, Tarapore, Nachiket Mor, Urjit Patel, Nayak, Jalan & Vishwanathan Reports',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bic-history',
      title: 'History of the Reserve Bank of India & Evolution of Financial Sector Reforms',
      institution: 'Reserve Bank of India / Ministry of Finance',
      chapterOrDocument: 'Hilton Young Commission (1926), Gorwala (1954), CRAFICARD (1979) & BLRC (2015)',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-bank-comm-1',
      topicId: 'bank-important-committees',
      subjectId: 'banking-awareness',
      question:
        'Which committee recommended the creation of the Bank Boards Bureau (now Financial Services Institutions Bureau — FSIB) to overhaul governance and top leadership selection in Public Sector Banks?',
      options: [
        'Urjit Patel Committee',
        'P.J. Nayak Committee',
        'Nandan Nilekani Committee',
        'B.N. Srikrishna Committee',
      ],
      correctIndex: 1,
      explanation:
        'The P.J. Nayak Committee (2014) on Governance of Boards of Banks in India recommended setting up an autonomous Bank Boards Bureau (BBB, later upgraded to FSIB in 2022) and professionalizing PSB boards.',
      incorrectOptionExplanations: {
        0: 'Urjit Patel Committee (2014) recommended CPI-based Flexible Inflation Targeting and the Monetary Policy Committee.',
        2: 'Nandan Nilekani Committee (2019) focused on deepening digital payments.',
        3: 'B.N. Srikrishna chaired the Financial Sector Legislative Reforms Commission (FSLRC, 2013).',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI PO', 'IBPS PO', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-comm-2',
      topicId: 'bank-important-committees',
      subjectId: 'banking-awareness',
      question:
        'Match the following committees with their respective primary institutional/policy outcomes:\n1. Bimal Jalan Committee (2019)\n2. N.S. Vishwanathan Committee (2021)\n3. Sunil Mehta Committee (2018)\n4. R.N. Malhotra Committee (1993)',
      options: [
        '1-RBI Economic Capital Framework; 2-Four-tier UCB regulation; 3-Project Sashakt; 4-IRDAI & insurance reforms',
        '1-Project Sashakt; 2-IRDAI; 3-Four-tier UCB regulation; 4-RBI Economic Capital Framework',
        '1-Payments Banks; 2-MSME TReDS; 3-IBC 2016; 4-NABARD',
        '1-Capital Account Convertibility; 2-Lead Bank Scheme; 3-RRBs; 4-SBI',
      ],
      correctIndex: 0,
      explanation:
        'Bimal Jalan (2019) set RBI’s Economic Capital Framework (CRB 5.5%–6.5%); N.S. Vishwanathan (2021) crafted the 4-tier UCB framework; Sunil Mehta (2018) authored Project Sashakt for NPA resolution; R.N. Malhotra (1993) recommended IRDAI.',
      incorrectOptionExplanations: {
        1: 'All four committee-to-outcome pairs are mismatched.',
        2: 'Those correspond to Nachiket Mor, U.K. Sinha, BLRC, and B. Sivaraman respectively.',
        3: 'Those correspond to Tarapore, Gadgil/Nariman, Narasimham (1975), and Gorwala respectively.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-comm-3',
      topicId: 'bank-important-committees',
      subjectId: 'banking-awareness',
      question:
        'Which committee’s 2014 report led to the adoption of Consumer Price Index (CPI) headline inflation as India’s nominal monetary anchor and the creation of the Monetary Policy Committee (MPC)?',
      options: [
        'S.S. Tarapore Committee',
        'Urjit Patel Committee',
        'Sukhamoy Chakravarty Committee',
        'C. Rangarajan Committee',
      ],
      correctIndex: 1,
      explanation:
        'The Expert Committee to Revise and Strengthen the Monetary Policy Framework chaired by Dr. Urjit Patel (2014) recommended CPI-based Flexible Inflation Targeting (4% ± 2%) and a statutory MPC.',
      incorrectOptionExplanations: {
        0: 'Tarapore Committees I & II (1997, 2006) addressed Capital Account Convertibility.',
        2: 'Chakravarty Committee (1985) introduced monetary targeting with feedback (M3 growth).',
        3: 'Rangarajan Committee (2008) focused on financial inclusion.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI PO', 'IBPS PO', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-comm-4',
      topicId: 'bank-important-committees',
      subjectId: 'banking-awareness',
      question:
        'Which pair of committees was specifically responsible for recommending the licensing frameworks for Payments Banks and Small Finance Banks respectively?',
      options: [
        'Nachiket Mor Committee (Payments Banks) and Usha Thorat Committee (Small Finance Banks)',
        'Deepak Mohanty Committee (Payments Banks) and P.K. Mohanty Committee (Small Finance Banks)',
        'U.K. Sinha Committee (Payments Banks) and Y.H. Malegam Committee (Small Finance Banks)',
        'M. Damodaran Committee (Payments Banks) and A. Ghosh Committee (Small Finance Banks)',
      ],
      correctIndex: 0,
      explanation:
        'The Nachiket Mor Committee (2014) conceptualized Payments Banks, while the External Advisory Committee chaired by Usha Thorat (2014) evaluated and shaped Small Finance Bank licensing.',
      incorrectOptionExplanations: {
        1: 'Deepak Mohanty chaired the 2015 Financial Inclusion committee; P.K. Mohanty chaired the 2020 Private Bank Ownership Working Group.',
        2: 'U.K. Sinha chaired the 2019 MSME committee; Y.H. Malegam chaired the 2011 NBFC-MFI and 2018 NPA/fraud panels.',
        3: 'Damodaran focused on customer service and Ghosh on bank frauds.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI PO', 'IBPS RRB PO', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-comm-5',
      topicId: 'bank-important-committees',
      subjectId: 'banking-awareness',
      question:
        'Which of the following recommendations was made by the Narasimham Committee II (1998) on Banking Sector Reforms?',
      options: [
        'Nationalization of 14 major private commercial banks',
        'Raising SLR to 40% to fund fiscal deficits',
        'Creation of Asset Reconstruction Companies (ARCs), Narrow Banking for weak banks, and consolidation of PSBs',
        'Abolition of the Reserve Bank of India’s currency-issuing monopoly',
      ],
      correctIndex: 2,
      explanation:
        'Narasimham Committee II (1998) recommended establishing ARCs to absorb legacy NPAs, applying "Narrow Banking" to weak banks, raising CRAR toward 10%, and consolidating Public Sector Banks into globally competitive banks.',
      incorrectOptionExplanations: {
        0: 'Bank nationalization occurred in 1969 and 1980, well before Narasimham II (1998).',
        1: 'Both Narasimham I and II advocated reducing—not raising—SLR and CRR.',
        3: 'Narasimham II never proposed abolishing RBI’s currency monopoly; it advised divesting RBI’s equity stakes in commercial/refinance entities to eliminate regulatory conflict.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default bankImportantCommittees;
