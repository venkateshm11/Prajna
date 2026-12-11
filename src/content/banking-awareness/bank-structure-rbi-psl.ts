import type { StudyTopic } from '../../types/content';

export const bankStructureRbiPsl: StudyTopic = {
  id: 'bank-structure-rbi-psl',
  subjectId: 'banking-awareness',
  unitId: 'bank-u1',
  unitTitle: 'Banking History, Structure, Law & Terminology',
  chapterId: 'bank-c2',
  chapterTitle: 'Types of Banks, Priority Sector Lending & Financial Inclusion',
  title: 'Structure of Indian Banking, Priority Sector Lending (PSL) & Financial Inclusion',
  description:
    'Exhaustive guide to Scheduled vs Non-Scheduled banks, Public/Private/Foreign banks, RRBs, Small Finance Banks, Payments Banks, Co-operative Banks (2020 BR Amendment), RBI PSL Master Directions (targets, sub-targets, PSLCs, RIDF), and Financial Inclusion (PMJDY, FI-Index).',
  syllabusMapping: [
    'rbi-p1-ga-banking',
    'rbi-fin-banking-reg',
    'sbi-po-banking-structure',
    'sbi-clerk-payments',
    'ibps-clerk-markets',
    'ibps-rrb-po-psl',
    'ibps-rrb-clerk-payments',
  ],
  examTags: [
    'RBI Grade B Phase I',
    'RBI Grade B Finance',
    'SBI PO',
    'SBI Clerk',
    'IBPS PO',
    'IBPS Clerk',
    'IBPS RRB PO',
    'IBPS RRB Clerk',
  ],
  difficulty: 'foundation',
  estimatedMinutes: 36,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'Scheduled Banks are included in the Second Schedule of the RBI Act, 1934 under Section 42(6)(a); they must maintain CRR with RBI and enjoy access to RBI’s LAF/refinance windows.',
    'Regional Rural Banks (RRBs), governed by the RRB Act, 1976, follow a statutory shareholding ratio of 50% Central Government, 15% State Government, and 35% Sponsor Bank, with a 75% ANBC Priority Sector Lending mandate.',
    'Payments Banks (recommended by the Nachiket Mor Committee) require ₹100 crore minimum paid-up capital, can accept demand deposits up to ₹2 lakh per individual customer, and are strictly PROHIBITED from lending or issuing credit cards.',
    'Small Finance Banks (recommended by the Usha Thorat Committee; ₹300 crore capital under 2019 On-Tap Guidelines) must meet a 75% ANBC PSL target and ensure at least 50% of their loan portfolio comprises loans up to ₹25 lakh.',
    'Domestic commercial banks must allocate 40% of ANBC (or CEOBE, whichever is higher) to PSL—including sub-targets of 18% Agriculture (10% Small & Marginal Farmers), 7.5% Micro Enterprises, and 12% Weaker Sections.',
    'Banks falling short of PSL targets can bridge deficits by purchasing Priority Sector Lending Certificates (PSLCs) on RBI’s e-Kuber portal or by depositing shortfalls into RIDF (managed by NABARD) and analogous funds with SIDBI, NHB, or MUDRA.',
  ],
  sections: [
    {
      id: 'bstr-scheduled-vs-non',
      heading: '1. Scheduled vs Non-Scheduled Banks & Tiered Banking Architecture',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bstr-p1',
          text: 'Under Section 2(e) of the Reserve Bank of India Act, 1934, a "Scheduled Bank" is a bank listed in the Second Schedule of the Act. To qualify for inclusion under Section 42(6)(a), an institution must have paid-up capital and reserves of an aggregate value of not less than ₹5 lakh (the statutory floor, though modern RBI licensing requires ₹100 crore to ₹500+ crore), satisfy the RBI that its affairs are not conducted in a manner detrimental to depositors’ interests, and be a company under the Companies Act, a statutory corporation, or a state/multi-state co-operative bank.',
          keyPoint: true,
        },
        {
          id: 'bstr-p2',
          text: 'Scheduled Banks are obliged to maintain Cash Reserve Ratio (CRR) balances with the RBI under Section 42 and submit statutory weekly/fortnightly returns; in exchange, they gain membership in clearing houses and access to RBI’s Liquidity Adjustment Facility (Repo/SDF/MSF) and Lender of Last Resort windows. Non-Scheduled Banks (such as very small Local Area Banks or excluded entities) maintain CRR with themselves (or specified banks) under Section 18 of the BR Act, 1949 and lack routine RBI refinance access.',
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'indian-banking-hierarchy',
          title: 'Institutional Architecture of the Indian Banking System',
          root: {
            label: 'Reserve Bank of India (Apex Regulator & Central Bank)',
            children: [
              {
                label: 'Scheduled Commercial Banks (SCBs)',
                children: [
                  { label: 'Public Sector Banks (12)', note: 'SBI + 11 Nationalized Banks' },
                  { label: 'Private Sector Banks', note: 'Old & New Universal Private Banks' },
                  { label: 'Foreign Banks', note: 'Branch Mode & Wholly Owned Subsidiary (WOS)' },
                  { label: 'Regional Rural Banks (RRBs)', note: 'RRB Act, 1976 (50:15:35 equity)' },
                  { label: 'Small Finance Banks (SFBs)', note: 'Universal lending, 75% PSL, ≥50% ≤₹25L' },
                  { label: 'Payments Banks (PBs)', note: 'Deposits ≤₹2L; NO lending/credit cards' },
                ],
              },
              {
                label: 'Scheduled & Non-Scheduled Co-operative Banks',
                children: [
                  { label: 'Urban Co-operative Banks (UCBs)', note: '4-Tier RBI Regulatory Framework (2022)' },
                  { label: 'Rural Co-operative Credit (3-Tier Short-Term)', note: 'StCB (State) → DCCB (District) → PACS (Village)' },
                  { label: 'Rural Long-Term Co-operatives', note: 'SCARDBs & PCARDBs' },
                ],
              },
              {
                label: 'Non-Scheduled Local Area Banks (LABs)',
                note: '3-district contiguous area mandate (legacy 1996 scheme)',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'bstr-commercial-banks',
      heading: '2. Commercial Banks: PSBs, Private Banks, Foreign Banks & LABs',
      kind: 'types',
      paragraphs: [
        {
          id: 'bstr-p3',
          text: 'Public Sector Banks (PSBs) are entities in which the Central Government holds at least 51% equity (SBI under the SBI Act, 1955 and 11 Nationalized Banks under the 1970/1980 Acquisition Acts). Private Sector Banks operate as public limited companies under the Companies Act and Banking Regulation Act, 1949; RBI’s 2016 "On-Tap" Universal Bank licensing guidelines prescribe a minimum initial paid-up voting equity capital of ₹500 crore (with promoter stake capped at 15% over a 15-year glide path, later raised to 26% cap after 15 years per the 2021 Internal Working Group acceptance) and a mandatory Non-Operative Financial Holding Company (NOFHC) structure where applicable.',
        },
        {
          id: 'bstr-p4',
          text: 'Foreign Banks operate in India either through branches or through a locally incorporated Wholly Owned Subsidiary (WOS) incentivized by RBI (2013 framework) with near-national treatment on branch expansion—mandatory for systemically important foreign banks or those from jurisdictions lacking adequate reciprocity/home-country supervision. Local Area Banks (LABs), introduced in 1996 with ₹5 crore minimum capital across three contiguous districts, are non-scheduled banks largely superseded in policy focus by Small Finance Banks.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'bank-categories-matrix',
            caption: 'Comparative Regulatory Matrix of Bank Categories in India',
            headers: ['Bank Category', 'Minimum Capital / Equity Structure', 'Permitted Lending & Deposit Scope', 'PSL Target (% ANBC)'],
            rows: [
              ['Public Sector Banks (12)', '≥51% Central Government shareholding', 'Full universal commercial & retail banking', '40%'],
              ['Private Universal Banks', '₹500 cr initial capital (On-Tap 2016)', 'Full universal commercial & retail banking', '40%'],
              ['Foreign Banks (≥20 / <20 branches)', 'Branch capital / WOS ≥₹500 cr', 'Universal banking; WOS gets parity on branch roll-out', '40% (≥20 br: same sub-targets; <20 br: up to 32% export credit)'],
              ['Regional Rural Banks (RRBs)', '50% GoI : 15% State Govt : 35% Sponsor Bank', 'Rural/semi-urban deposits & credit; NABARD supervision', '75%'],
              ['Small Finance Banks (SFBs)', '₹300 cr (On-Tap 2019; ₹200 cr for UCB conversion)', 'Full deposit & lending; ≥50% loans ≤₹25 lakh; 25% unbanked rural branches', '75%'],
              ['Payments Banks (PBs)', '₹100 cr minimum paid-up equity', 'Demand deposits ≤₹2 lakh/customer; NO lending, NO credit cards', 'Not applicable (no loan book)'],
            ],
          },
        },
      ],
    },
    {
      id: 'bstr-rrbs',
      heading: '3. Regional Rural Banks (RRBs): Ownership, Consolidation & Mandate',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bstr-p5',
          text: 'Conceived by the Narasimham Working Group (1975) to combine the local familiarity of co-operatives with the professional discipline of commercial banks, the first five RRBs (led by Prathama Bank in Moradabad, Uttar Pradesh, sponsored by Syndicate Bank) were set up on 2 October 1975 and formalized under the Regional Rural Banks Act, 1976. Capital is statutorily shared in the ratio 50% Central Government, 15% State Government, and 35% Sponsor Bank. Under the RRB (Amendment) Act, 2015, authorized capital was raised to ₹2,000 crore, and RRBs were permitted to raise external capital provided combined GoI and Sponsor Bank holding stays at least 51%.',
          keyPoint: true,
        },
        {
          id: 'bstr-p6',
          text: 'To address viability and scale, the Dr. Vyas Committee triggered state-level amalgamations from 2005 onward, consolidating 196 RRBs into 43 RRBs across multiple states/UTs. While RBI regulates RRBs, NABARD exercises direct statutory supervision and conducts periodic inspections under Section 35(6) of the BR Act, 1949. RRBs must direct 75% of their ANBC to Priority Sector Lending.',
        },
      ],
    },
    {
      id: 'bstr-differentiated-banks',
      heading: '4. Differentiated Banking: Small Finance Banks & Payments Banks',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'bstr-p7',
          text: 'Differentiated banking tailors licensing scope to financial inclusion gaps rather than issuing one-size-fits-all universal licenses. Small Finance Banks (SFBs), piloted in 2014–15 based on the Usha Thorat panel and opened to "On-Tap" licensing in December 2019, accept all deposits and extend credit without ticket-size caps—subject to two strict inclusion rules: a 75% ANBC Priority Sector Lending target and at least 50% of their loan portfolio consisting of loans and advances up to ₹25 lakh. Under the 2019 On-Tap norms, minimum paid-up equity is ₹300 crore (₹200 crore for Urban Co-operative Banks voluntarily transiting to SFBs).',
        },
        {
          id: 'bstr-p8',
          text: 'Payments Banks (PBs), recommended by the Nachiket Mor Committee (2014) with ₹100 crore minimum capital, act as "narrow" transaction and deposit banks. They can accept savings and current deposits up to ₹2 lakh per individual customer (enhanced from ₹1 lakh in April 2021), issue ATM/debit cards, offer UPI/IMPS/NEFT, distribute third-party mutual funds/insurance, and act as Business Correspondents for other banks. However, PBs cannot advance loans, issue credit cards, or accept NRI deposits, and must invest at least 75% of their demand deposit balances in SLR-eligible Government securities/T-Bills up to 1-year maturity (with the remaining ≤25% placed in current/fixed deposits with other Scheduled Commercial Banks).',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'bstr-cooperative-banks',
      heading: '5. Co-operative Banks & the Banking Regulation (Amendment) Act, 2020',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bstr-p9',
          text: 'Co-operative banks operate on "one-member, one-vote" democratic principles and historically faced dual control—registered under State Co-operative Societies Acts (or the Multi-State Co-operative Societies Act, 2002) for management/elections while regulated by RBI for banking functions. Rural co-operatives follow a three-tier short-term structure: State Co-operative Banks (StCBs) at apex state level, District Central Co-operative Banks (DCCBs) at district level, and Primary Agricultural Credit Societies (PACS) at village level (supervised by NABARD), alongside long-term SCARDBs and PCARDBs.',
        },
        {
          id: 'bstr-p10',
          text: 'Following the PMC Bank crisis (2019), Parliament enacted the Banking Regulation (Amendment) Act, 2020, empowering RBI to supersede boards of Urban Co-operative Banks (UCBs) and multi-state co-operative banks, vet CEO/MD appointments, mandate statutory audits, and formulate restructuring/amalgamation schemes without first imposing a moratorium (PACS and non-banking co-ops remain outside BR Act scope). In July 2022, following the N.S. Vishwanathan Committee, RBI introduced a four-tier regulatory framework for UCBs based on deposit size: Tier 1 (≤ ₹100 cr), Tier 2 (> ₹100 cr to ₹1,000 cr), Tier 3 (> ₹1,000 cr to ₹10,000 cr), and Tier 4 (> ₹10,000 cr), linking capital adequacy (9%–12% CRAR) and net-worth floors to systemic footprint.',
        },
      ],
    },
    {
      id: 'bstr-psl-framework',
      heading: '6. Priority Sector Lending (PSL): Targets, Sub-Targets & Eligible Categories',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'bstr-p11',
          text: 'Priority Sector Lending directs institutional credit to vital employment-generating and underserved segments. Under RBI’s Master Directions (Priority Sector Lending – Targets and Classification), targets are benchmarked against Adjusted Net Bank Credit (ANBC) or Credit Equivalent of Off-Balance Sheet Exposure (CEOBE), whichever is higher, computed on the preceding year’s figures. Eight broad categories qualify: (1) Agriculture, (2) MSMEs, (3) Export Credit, (4) Education, (5) Housing, (6) Social Infrastructure, (7) Renewable Energy, and (8) Others (including Weaker Sections).',
          keyPoint: true,
        },
        {
          id: 'bstr-p12',
          text: 'To address regional credit disparities, RBI introduced an incentive-weighted framework (effective FY 2021–22): incremental priority sector credit in districts with low per-capita PSL credit (< ₹9,000) receives a higher weight of 125%, whereas incremental PSL credit in high-credit districts (> ₹42,000) carries a 90% weight (100% elsewhere).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'psl-targets-table',
            caption: 'RBI Priority Sector Lending (PSL) Targets & Sub-Targets (% of ANBC or CEOBE)',
            headers: ['Category / Sub-Target', 'Domestic SCBs & Foreign Banks (≥20 br)', 'Foreign Banks (<20 br)', 'RRBs', 'Small Finance Banks (SFBs)'],
            rows: [
              ['Total PSL Target', '40%', '40% (up to 32% Export Credit; ≥8% other PSL)', '75%', '75%'],
              ['Agriculture (Total)', '18%', 'Not applicable separately', '18%', '18%'],
              ['Small & Marginal Farmers (SMF)', '10% (within 18% Agri)', 'Not applicable', '10% (within 18% Agri)', '10% (within 18% Agri)'],
              ['Non-Corporate Farmers (NCF)', 'System-wide average benchmark (13.78%+)', 'Not applicable', 'Applicable as prescribed', 'Applicable as prescribed'],
              ['Micro Enterprises', '7.5%', 'Not applicable', '7.5%', '7.5%'],
              ['Advances to Weaker Sections', '12%', 'Not applicable', '15%', '12%'],
            ],
          },
        },
      ],
      bulletPoints: [
        'Urban Co-operative Banks (UCBs): Following RBI’s revised glide path, UCB PSL targets are calibrated upward to 60% of ANBC/CEOBE (with 7.5% Micro Enterprises and 12% Weaker Sections) by 31 March 2026.',
        'Education & Housing Caps: Education loans up to ₹20 lakh (irrespective of sanctioned amount) qualify under PSL; Housing loans qualify up to ₹35 lakh in metros (≥10 lakh population, dwelling cost ≤₹45 lakh) and ₹25 lakh in other centres (cost ≤₹30 lakh).',
        'Social Infrastructure & Renewable Energy: Bank loans up to ₹5 crore per borrower for social infra (schools, healthcare, sanitation, drinking water; ₹10 crore for affordable rental housing) and up to ₹30 crore for renewable energy projects (₹10 lakh for individual households) qualify.',
        'Weaker Sections encompass Small & Marginal Farmers, artisans/village industries (limits ≤₹1 lakh), NRLM/NULM/SRMS beneficiaries, SCs/STs, SHGs, distressed persons indebted to non-institutional lenders, minority communities notified by GoI, and women (up to ₹1 lakh per borrower).',
      ],
    },
    {
      id: 'bstr-pslc-ridf',
      heading: '7. Bridging PSL Shortfalls: PSLCs & RIDF Mechanism',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'bstr-p13',
          text: 'Banks that overshoot their PSL targets can monetize surplus performance by selling Priority Sector Lending Certificates (PSLCs) via RBI’s e-Kuber platform to deficit banks. Four PSLC instruments exist—PSLC Agriculture, PSLC Small & Marginal Farmers (SF/MF), PSLC Micro Enterprises, and PSLC General—each trading only the PSL achievement obligation without transferring underlying loan risk or balance-sheet assets (valid until 31 March of that fiscal year).',
        },
        {
          id: 'bstr-p14',
          text: 'If a bank still exhibits a PSL shortfall at fiscal year-end after PSLC netting, RBI allocates the shortfall to low-yielding statutory funds: the Rural Infrastructure Development Fund (RIDF, instituted 1995–96 and administered by NABARD) for rural roads, irrigation, and storage; and analogous funds maintained with SIDBI, National Housing Bank (NHB — including the Urban Infrastructure Development Fund), and MUDRA Ltd. Interest earned on RIDF deposits is inversely tied to the severity of the bank’s shortfall (often Bank Rate minus 2% to 4%), penalizing non-compliance.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'bstr-financial-inclusion',
      heading: '8. Financial Inclusion Architecture: PMJDY, BC Model & FI-Index',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'bstr-p15',
          text: 'India’s financial inclusion strategy combines zero-frills banking access, Aadhaar biometric authentication, and last-mile human agents. Launched on 28 August 2014, Pradhan Mantri Jan Dhan Yojana (PMJDY) universalized household access to Basic Savings Bank Deposit (BSBD) accounts with zero minimum balance, a RuPay debit card carrying ₹2 lakh accidental death/disability insurance (for accounts opened after 28 August 2018; ₹1 lakh earlier), and an overdraft facility up to ₹10,000 (age limit 18–65, zero conditions on first ₹2,000) after six months of satisfactory operation.',
        },
        {
          id: 'bstr-p16',
          text: 'Last-mile delivery relies on the Lead Bank Scheme (1969, Gadgil/Nariman Committees assigning each district a Lead Bank for District Credit Plans) and Business Correspondents (BCs / Bank Mitras) deployed under the 2006 RBI framework to perform biometric cash-in/cash-out via micro-ATMs. To track progress objectively, RBI publishes an annual Financial Inclusion Index (FI-Index, scale 0–100) weighted across three dimensions: Access (35%), Usage (45%), and Quality (20%), aligned with the National Strategy for Financial Inclusion (NSFI).',
        },
      ],
    },
    {
      id: 'bstr-challenges-summary',
      heading: '9. Structural Challenges & Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bstr-p17',
          text: 'Key structural challenges include managing elevated credit risk in small-ticket unsecured SFB/MFI portfolios, ensuring sustainable profitability for Payments Banks barred from lending, curbing political interference and dual governance friction in rural co-operatives, and preventing PSL targets from driving mere "year-end window dressing" rather than genuine rural capital formation.',
        },
        {
          id: 'bstr-p18',
          text: 'Revision Checklist: Memorize Scheduled Bank Section 42(6)(a) vs Non-Scheduled; RRB 50:15:35 equity & 75% PSL; PB ₹2 lakh cap & lending ban vs SFB ₹300 cr capital, 75% PSL & ≥50% loans ≤₹25 lakh; SCB PSL 40% (18% Agri / 10% SMF / 7.5% Micro / 12% Weaker); 4 PSLCs on e-Kuber; RIDF with NABARD; and FI-Index weights (35/45/20).',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-bstr-psl-md',
      title: 'Master Directions – Reserve Bank of India (Priority Sector Lending – Targets and Classification)',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'PSL Targets, Sub-targets, District Weightages, PSLCs & RIDF Shortfall Norms',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bstr-diff-banks',
      title: 'Guidelines for Licensing of Small Finance Banks & Payments Banks / Revised Regulatory Framework for UCBs',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Differentiated Banking & Co-operative Banking Supervision Circulars',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bstr-pmjdy',
      title: 'Pradhan Mantri Jan Dhan Yojana (PMJDY) & National Strategy for Financial Inclusion',
      institution: 'Department of Financial Services, Ministry of Finance & RBI',
      chapterOrDocument: 'PMJDY Account Features, Overdraft & FI-Index Methodology',
      url: 'https://pmjdy.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-bank-psl-1',
      topicId: 'bank-structure-rbi-psl',
      subjectId: 'banking-awareness',
      question: 'What is the statutory shareholding pattern of Regional Rural Banks (RRBs) in India under the RRB Act, 1976?',
      options: [
        '51% RBI, 25% State Government, 24% Sponsor Bank',
        '50% Central Government, 15% State Government, 35% Sponsor Bank',
        '35% Central Government, 50% State Government, 15% NABARD',
        '100% owned by NABARD',
      ],
      correctIndex: 1,
      explanation:
        'Under the Regional Rural Banks Act, 1976, RRBs are jointly owned in the statutory proportion of 50% Central Government, 15% State Government, and 35% Sponsor Bank.',
      incorrectOptionExplanations: {
        0: 'RBI does not hold equity in RRBs; the 50% share is held by the Central Government.',
        2: 'State Governments hold 15%, not 50%, and NABARD is supervisor/refinancer rather than an equity shareholder.',
        3: 'NABARD supervises RRBs under Sec 35(6) BR Act, 1949 but does not own them.',
      },
      difficulty: 'foundation',
      examRelevance: ['IBPS RRB PO', 'IBPS RRB Clerk', 'SBI PO', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-psl-2',
      topicId: 'bank-structure-rbi-psl',
      subjectId: 'banking-awareness',
      question:
        'Which banking activity is strictly PROHIBITED for Payments Banks licensed by the Reserve Bank of India?',
      options: [
        'Accepting savings and current account demand deposits up to ₹2 lakh per customer',
        'Issuing ATM/Debit cards and providing UPI/remittance services',
        'Undertaking lending activities and issuing credit cards',
        'Distributing third-party mutual funds and insurance products',
      ],
      correctIndex: 2,
      explanation:
        'Payments Banks are narrow transaction banks restricted to demand deposits (up to ₹2 lakh per customer) and payments/remittances; they cannot advance loans, issue credit cards, or accept NRI deposits.',
      incorrectOptionExplanations: {
        0: 'RBI enhanced the maximum end-of-day customer balance limit for Payments Banks from ₹1 lakh to ₹2 lakh in April 2021.',
        1: 'Payments Banks are specifically licensed to issue debit/ATM cards and operate digital payment channels.',
        3: 'Payments Banks are permitted to distribute simple non-risk-sharing third-party financial products like mutual funds and insurance.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI Clerk', 'IBPS Clerk', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-psl-3',
      topicId: 'bank-structure-rbi-psl',
      subjectId: 'banking-awareness',
      question:
        'Which pair of requirements accurately applies to Small Finance Banks (SFBs) under RBI licensing norms?',
      options: [
        '40% PSL target and no small-ticket loan portfolio requirement',
        '75% PSL target and at least 50% of loan portfolio comprising loans up to ₹25 lakh',
        '50% PSL target and prohibition on accepting term deposits',
        '75% PSL target and complete ban on agricultural lending',
      ],
      correctIndex: 1,
      explanation:
        'SFBs must extend 75% of ANBC to Priority Sector Lending and maintain at least 50% of their loan portfolio in loans and advances of up to ₹25 lakh to preserve their inclusion mandate.',
      incorrectOptionExplanations: {
        0: '40% PSL applies to domestic universal commercial banks, whereas SFBs carry a 75% PSL mandate.',
        2: 'Unlike Payments Banks, SFBs can accept all types of deposits including fixed/recurring deposits.',
        3: 'SFBs have an 18% Agriculture PSL sub-target (including 10% for Small & Marginal Farmers).',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-psl-4',
      topicId: 'bank-structure-rbi-psl',
      subjectId: 'banking-awareness',
      question:
        'Under RBI’s Priority Sector Lending (PSL) Master Directions, what are the mandatory sub-targets for Small & Marginal Farmers (SMF) and Weaker Sections for Domestic Commercial Banks?',
      options: [
        '8% for SMF and 10% for Weaker Sections',
        '10% for SMF and 12% for Weaker Sections',
        '12% for SMF and 18% for Weaker Sections',
        '7.5% for SMF and 15% for Weaker Sections',
      ],
      correctIndex: 1,
      explanation:
        'Domestic commercial banks must allocate 10% of ANBC to Small & Marginal Farmers (within the 18% Agriculture target) and 12% of ANBC to Weaker Sections (alongside 7.5% to Micro Enterprises).',
      incorrectOptionExplanations: {
        0: 'The earlier 8% SMF and 10% Weaker Sections limits were phased upward by RBI to 10% and 12% respectively.',
        2: '18% is the overall Agriculture target, not the Weaker Sections target.',
        3: '7.5% is the sub-target for Micro Enterprises, while 15% Weaker Sections applies to RRBs.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO', 'IBPS RRB PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-psl-5',
      topicId: 'bank-structure-rbi-psl',
      subjectId: 'banking-awareness',
      question:
        'When a domestic commercial bank fails to achieve its annual Priority Sector Lending target and does not bridge the gap via PSLCs, where is it directed to deploy the shortfall?',
      options: [
        'Consolidated Fund of India',
        'Rural Infrastructure Development Fund (RIDF) with NABARD or designated funds with SIDBI, NHB, or MUDRA',
        'Securities Appellate Tribunal Escrow Account',
        'IMF Special Drawing Rights Pool',
      ],
      correctIndex: 1,
      explanation:
        'Banks falling short of PSL targets must contribute to RIDF administered by NABARD or specified funds with SIDBI, NHB, or MUDRA Ltd at reduced interest rates.',
      incorrectOptionExplanations: {
        0: 'PSL shortfalls are not tax revenues and do not go to the Consolidated Fund of India.',
        2: 'SAT is an appellate tribunal for SEBI/PFRDA/IRDAI orders and holds no PSL shortfall funds.',
        3: 'IMF SDRs are international reserve assets unrelated to domestic PSL compliance.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI PO', 'IBPS PO', 'IBPS RRB PO', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default bankStructureRbiPsl;
