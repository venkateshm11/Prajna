import type { StudyTopic } from '../../types/content';

export const finIndianFinancialSystem: StudyTopic = {
  id: 'fin-indian-financial-system',
  subjectId: 'finance',
  unitId: 'fin-u1',
  unitTitle: 'Financial System, Markets & Instruments',
  chapterId: 'fin-c1',
  chapterTitle: 'Indian Financial System & Regulatory Architecture',
  title: 'Indian Financial System: Architecture, Regulators & Macro-Financial Intermediation',
  description:
    'Exhaustive analysis of India’s financial system architecture—institutions, markets, instruments, and services—covering direct vs indirect finance, statutory mandates of RBI, SEBI, IRDAI, PFRDA, and IFSCA, FSDC coordination, AIFIs, financial depth ratios, and structural reforms.',
  syllabusMapping: ['rbi-fin-markets'],
  examTags: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO', 'IBPS PO', 'UPSC Prelims'],
  difficulty: 'foundation',
  estimatedMinutes: 38,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale: 'Monetary policy transmission, savings–investment mobilization, and credit-to-GDP dynamics operate directly through financial intermediaries.',
    },
    {
      subjectId: 'banking-awareness',
      rationale: 'Commercial banks, co-operative banks, and All-India Financial Institutions form the institutional backbone of indirect finance in India.',
    },
  ],
  importantFacts: [
    'A financial system bridges Surplus Spending Units (households) and Deficit Spending Units (corporates and governments) via two routes: Indirect Finance (through intermediaries like banks) and Direct Finance (through securities markets).',
    'India’s regulatory architecture follows a hybrid sectoral–unified model: RBI (banks, NBFCs, money/forex/G-Sec markets, payments), SEBI (capital and commodity derivatives markets), IRDAI (insurance), PFRDA (pension funds), and IFSCA (unified regulator for GIFT City IFSC).',
    'The Financial Stability and Development Council (FSDC), established in December 2010 on the Raghuram Rajan Committee’s recommendation and chaired by the Union Finance Minister, coordinates macroprudential supervision without diluting statutory autonomy of individual regulators.',
    'The International Financial Services Centres Authority (IFSCA), established under the IFSCA Act, 2019 (headquartered at GIFT City, Gandhinagar), unifies powers of RBI, SEBI, IRDAI, and PFRDA for cross-border financial activities inside IFSCs.',
    'The National Bank for Financing Infrastructure and Development (NaBFID), enacted under the NaBFID Act, 2021, operates as India’s fifth All-India Financial Institution (AIFI) alongside EXIM Bank, NABARD, NHB, and SIDBI.',
    'Financial Interrelation Ratio (FIR = Total Financial Assets / Physical Wealth or GDP) measures financial deepening; India’s financial system remains bank-centric relative to market-centric Anglo-Saxon economies.',
  ],
  sections: [
    {
      id: 'ifs-intro',
      heading: '1. Economic Logic & Theoretical Foundations of a Financial System',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'ifs-p1',
          text: 'A financial system is the institutional network of intermediaries, markets, instruments, rules, and payment infrastructures that channels financial surpluses from savers (Surplus Spending Units, primarily households) to productive investors (Deficit Spending Units, primarily non-financial corporations and governments). Without an efficient financial system, capital allocation relies exclusively on internal retained earnings, severely constraining economic growth and technological innovation.',
          keyPoint: true,
        },
        {
          id: 'ifs-p2',
          text: 'At the microeconomic level, financial intermediation exists because direct contracting between individual savers and borrowers faces prohibitive transaction costs and information asymmetries. Asymmetric information produces two classical market failures: Adverse Selection (before the transaction, where high-risk borrowers are most eager to borrow) and Moral Hazard (after the transaction, where borrowers divert funds to riskier ventures). Banks and rating agencies mitigate these frictions through delegated monitoring, credit screening, collateral covenants, and maturity transformation.',
        },
        {
          id: 'ifs-p3',
          text: 'Financially, resource transfer occurs through two complementary channels: (1) Indirect Finance, where intermediaries such as Scheduled Commercial Banks (SCBs) and NBFCs issue their own liabilities (deposits, debentures) to savers and acquire claims (loans) against borrowers; and (2) Direct Finance, where borrowers sell primary securities (equity shares, corporate bonds, commercial paper) directly to investors in primary and secondary markets.',
        },
      ],
      bulletPoints: [
        'Liquidity & Maturity Transformation: Converting short-term, withdrawable household deposits into long-term capital expenditure loans.',
        'Risk Transformation & Pooling: Spreading idiosyncratic default risk across diversified loan portfolios and pooled vehicles like mutual funds.',
        'Price Discovery & Information Aggregation: Continuous trading in equity, bond, and FX markets reveals cost of capital and forward macroeconomic expectations.',
        'Payment & Settlement Mechanism: Providing safe, low-cost clearing and finality of settlement (RTGS, NEFT, UPI, CCIL) essential for commerce.',
      ],
      callout: {
        title: 'RBI Grade B Conceptual Anchor: Bank-Based vs Market-Based Systems',
        body: 'Continental Europe, Japan, and India have historically exhibited bank-dominated financial systems (strong relationship lending, long-term bank credit), whereas the US and UK are market-dominated (deep corporate bond and equity markets). Modern Indian policy actively promotes corporate bond deepening to reduce single-channel concentration risk on bank balance sheets.',
        variant: 'concept',
      },
    },
    {
      id: 'ifs-pillars',
      heading: '2. Four Structural Pillars of the Indian Financial System',
      kind: 'classification',
      paragraphs: [
        {
          id: 'ifs-p4',
          text: 'Standard financial literature—and the RBI Grade B syllabus—decomposes the Indian financial system into four interlocking pillars: Financial Institutions (Intermediaries), Financial Markets, Financial Instruments, and Financial Services. Each pillar performs a distinct functional role while remaining operationally interdependent.',
        },
      ],
      subtopics: [
        {
          id: 'ifs-sub-inst',
          heading: 'A. Financial Institutions (Banking & Non-Banking Intermediaries)',
          paragraphs: [
            {
              id: 'ifs-p5',
              text: 'Banking institutions—comprising Public Sector Banks (PSBs), Private Sector Banks, Foreign Banks, Regional Rural Banks (RRBs), Small Finance Banks (SFBs), Payments Banks, and Urban/Rural Co-operative Banks—create credit and accept demand deposits payable by cheque or electronic transfer. Non-banking intermediaries include NBFCs, Housing Finance Companies (HFCs), All-India Financial Institutions (AIFIs), Insurance Companies, Mutual Funds, and Pension Funds, which mobilize contractual or market savings without operating core demand-deposit payment accounts.',
            },
          ],
        },
        {
          id: 'ifs-sub-mkt',
          heading: 'B. Financial Markets, Instruments & Services',
          paragraphs: [
            {
              id: 'ifs-p6',
              text: 'Financial markets segment by maturity into Money Markets (≤1 year: Call/Notice/Term Money, T-Bills, CP, CD, Repo/TREPS) and Capital Markets (>1 year: Primary IPOs/FPOs/Bond issuances and Secondary equity/debt exchanges), alongside Foreign Exchange and Commodity/Interest Rate Derivative markets. Financial Services—credit rating, merchant banking, custodial services, factoring, leasing, venture capital, and fintech aggregation—lubricate issuance, compliance, and risk assessment.',
            },
          ],
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'ifs-architecture-hierarchy',
          title: 'Structural Taxonomy of the Indian Financial System',
          root: {
            label: 'Indian Financial System',
            note: 'Oversight coordinated via FSDC (Chaired by Union Finance Minister)',
            children: [
              {
                label: 'Financial Institutions',
                children: [
                  { label: 'Banking Sector (RBI)', note: 'PSBs, Pvt Banks, Foreign Banks, SFBs, PBs, RRBs, Co-ops' },
                  { label: 'AIFIs (RBI)', note: 'NABARD, SIDBI, NHB, EXIM Bank, NaBFID' },
                  { label: 'NBFCs & HFCs (RBI)', note: 'Scale-Based Layers: Base, Middle, Upper, Top' },
                  { label: 'Contractual & Pooled (SEBI/IRDAI/PFRDA)', note: 'Mutual Funds, AIFs, Insurers, NPS Pension Funds' },
                ],
              },
              {
                label: 'Financial Markets',
                children: [
                  { label: 'Money Market (RBI)', note: 'Call/Notice/Term, T-Bills, CP, CD, TREPS' },
                  { label: 'Capital Market (SEBI)', note: 'Primary (IPO/FPO/QIP) & Secondary (NSE/BSE)' },
                  { label: 'G-Sec & Forex Markets (RBI)', note: 'NDS-OM, CCIL FX-Clear' },
                ],
              },
              {
                label: 'Financial Services & Infrastructure',
                children: [
                  { label: 'Market Infrastructure (MIIs)', note: 'CCIL, NSDL, CDSL, NSE Clearing, NPCI' },
                  { label: 'Advisory & Risk Services', note: 'CRAs (CRISIL/ICRA/CARE), Merchant Bankers, Account Aggregators' },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'ifs-evolution',
      heading: '3. Historical Evolution: From Financial Repression to Modern Architecture',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'ifs-p7',
          text: 'Between 1969 and 1991, India operated a regime of "financial repression" characterized by nationalized banking dominance, administered interest rates, statutory pre-emption of bank resources (CRR peaked at 15% and SLR at 38.5%), directed credit quotas, and closed capital accounts. While bank branch expansion surged into rural areas, profitability, asset quality, and price discovery deteriorated sharply.',
        },
        {
          id: 'ifs-p8',
          text: 'The 1991 Balance of Payments crisis catalyzed structural financial sector reforms guided by the Narasimham Committee I (1991) and II (1998). Statutory pre-emptions were phased down, interest rates were deregulated, private banks and foreign institutional investors (FIIs) were permitted, SEBI received statutory teeth (1992), electronic trading and dematerialization replaced open-outcry paper settlement, and prudential Income Recognition and Asset Classification (IRAC) norms aligned Indian banking with Basel standards.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'ifs-reform-timeline',
          title: 'Milestone Evolution of India’s Financial Regulatory Architecture',
          items: [
            {
              yearOrPeriod: '1935 / 1949',
              event: 'RBI Established (1935) & Nationalized; Banking Regulation Act enacted (1949)',
              significance: 'Created statutory central bank and legal framework for commercial bank licensing and supervision.',
            },
            {
              yearOrPeriod: '1991–1998',
              event: 'Narasimham Committees I & II; SEBI Act (1992); IRDA Act (1999)',
              significance: 'Ended financial repression, deregulated interest rates, created statutory capital and insurance regulators.',
            },
            {
              yearOrPeriod: '2003 / 2010',
              event: 'PFRDA established (2003, statutory 2013); FSDC constituted (2010)',
              significance: 'Institutionalized defined-contribution pension oversight (NPS) and macroprudential inter-regulatory coordination.',
            },
            {
              yearOrPeriod: '2016',
              event: 'Monetary Policy Committee (RBI Act Amendment) & Insolvency and Bankruptcy Code (IBC)',
              significance: 'Adopted Flexible Inflation Targeting (4% ± 2%) and creditor-driven time-bound insolvency resolution.',
            },
            {
              yearOrPeriod: '2019–2022',
              event: 'IFSCA Act (2019); NaBFID Act (2021); RBI Scale-Based NBFC Regulation (2021–22)',
              significance: 'Unified IFSC regulation at GIFT City, created dedicated DFI for infrastructure, and closed NBFC regulatory arbitrage.',
            },
          ],
        },
      ],
    },
    {
      id: 'ifs-regulators',
      heading: '4. Apex Financial Regulators & Statutory Mandates',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'ifs-p9',
          text: 'India’s domestic financial regulation is organized along institutional and functional lines across four principal statutory regulators—RBI, SEBI, IRDAI, and PFRDA—supplemented by IFSCA for the International Financial Services Centre (IFSC) jurisdiction and the Ministry of Corporate Affairs (MCA) for company law and corporate accounting standards.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'ifs-regulators-table',
            caption: 'Statutory Architecture of Principal Financial Regulators in India',
            headers: ['Regulator & HQ', 'Governing Statute', 'Regulated Entities & Markets', 'Core Statutory Mandate & Appellate Body'],
            rows: [
              [
                'RBI (Mumbai)',
                'RBI Act, 1934; Banking Regulation Act, 1949; FEMA, 1999; PSS Act, 2007',
                'Commercial & Co-op Banks, AIFIs, NBFCs, HFCs, Primary Dealers, Money/G-Sec/FX markets, Payment Systems (NPCI/PPIs)',
                'Price stability (FIT), financial stability, depositor protection, currency & FX management; Central Govt acts as statutory appellate authority for specific licensing/penalties.',
              ],
              [
                'SEBI (Mumbai)',
                'SEBI Act, 1992; SCRA, 1956; Depositories Act, 1996',
                'Stock exchanges (NSE, BSE), Depositories (NSDL, CDSL), Mutual Funds, AIFs, FPIs, Credit Rating Agencies, REITs/InvITs, Commodity Derivatives',
                'Investor protection, securities market development & regulation; appeals lie before Securities Appellate Tribunal (SAT) → Supreme Court.',
              ],
              [
                'IRDAI (Hyderabad)',
                'IRDA Act, 1999; Insurance Act, 1938',
                'Life, General, and Health Insurers, Reinsurers (GIC Re), Insurance Brokers, Web Aggregators, Corporate Agents',
                'Policyholder protection, solvency margin enforcement (150% regulatory minimum), orderly insurance growth; appeals lie before SAT.',
              ],
              [
                'PFRDA (New Delhi)',
                'PFRDA Act, 2013',
                'National Pension System (NPS), Atal Pension Yojana (APY), Pension Fund Managers, Points of Presence, Central Recordkeeping Agencies',
                'Old-age income security, subscriber protection, prudent pension asset management; appeals lie before SAT.',
              ],
              [
                'IFSCA (GIFT City, Gandhinagar)',
                'IFSCA Act, 2019',
                'IFSC Banking Units (IBUs), IFSC insurers, capital market intermediaries, bullion exchange (IIBX), aircraft/ship leasing & fintechs in IFSC',
                'Unified regulator exercising powers of RBI, SEBI, IRDAI & PFRDA within IFSCs to foster onshore-offshore global finance.',
              ],
            ],
          },
        },
      ],
      callout: {
        title: 'Exam Trap: Appellate Jurisdiction of SAT',
        body: 'The Securities Appellate Tribunal (SAT) hears appeals not only against SEBI orders (under SEBI Act, 1992), but also against orders passed by IRDAI (under the Insurance Act, 1938, amended in 2015) and PFRDA (under the PFRDA Act, 2013). RBI regulatory orders are NOT appealed to SAT.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'ifs-fsdc',
      heading: '5. Inter-Regulatory Coordination: FSDC & FSLRC Debates',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'ifs-p10',
          text: 'Sectoral regulation creates boundary disputes over hybrid financial products—most famously the 2010 jurisdictional conflict between SEBI and IRDA over Unit Linked Insurance Plans (ULIPs), resolved via an Ordinance clarifying ULIPs as insurance products. To prevent regulatory blind spots and oversee systemically important conglomerates, the government constituted the Financial Stability and Development Council (FSDC) in December 2010 as a non-statutory apex forum.',
        },
        {
          id: 'ifs-p11',
          text: 'The FSDC is chaired by the Union Finance Minister and comprises the heads of all financial regulators (RBI Governor, SEBI Chair, IRDAI Chair, PFRDA Chair, IFSCA Chair, IBBI Chair) alongside Finance Ministry Secretaries (DEA, Revenue, Financial Services, Corporate Affairs) and the Chief Economic Adviser. Crucially, the FSDC Sub-Committee—chaired by the RBI Governor—meets more frequently to monitor macroprudential risks, Financial Conglomerates (FinCons), and inter-connectedness across banks, NBFCs, and mutual funds.',
        },
        {
          id: 'ifs-p12',
          text: 'The Financial Sector Legislative Reforms Commission (FSLRC, chaired by Justice B.N. Srikrishna, 2013) proposed a principles-based Indian Financial Code consolidating financial laws under a "Twin Peaks" / Unified Financial Agency (UFA) structure (separating prudential micro-regulation by RBI from conduct/consumer protection across non-bank sectors under UFA). While the UFA merger was not implemented domestically, FSLRC principles strongly shaped the MPC (2016), IFSCA (2019), and consumer-protection grievance frameworks.',
        },
      ],
    },
    {
      id: 'ifs-metrics',
      heading: '6. Quantitative Indicators of Financial Depth & Intermediation Efficiency',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'ifs-p13',
          text: 'Central banks and multilateral agencies (IMF, BIS) evaluate financial system maturity across four dimensions: Depth (size relative to GDP), Access (branch/digital outreach), Efficiency (intermediation spread and operating costs), and Stability (capital buffers and leverage).',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'ifs-depth-formulas',
          title: 'Key Macro-Financial Depth & Bank Efficiency Ratios',
          formulas: [
            {
              name: 'Financial Interrelation Ratio (FIR)',
              expression: 'FIR = Total Financial Assets Issued / Physical Capital Stock (or Nominal GDP)',
              variables: 'Captures total financial claims relative to real economic base (Goldsmith, 1969)',
              interpretation: 'Higher FIR reflects deeper financialization and layering of intermediation.',
            },
            {
              name: 'Credit-to-GDP Ratio & Gap',
              expression: 'Credit-to-GDP Gap = Actual (Private Credit / GDP) − Long-Term Trend (HP-Filtered)',
              variables: 'BIS Basel III early warning indicator for Countercyclical Capital Buffer (CCyB)',
              interpretation: 'A gap persistently above +2% to +10% signals excessive credit boom risk.',
            },
            {
              name: 'Net Interest Margin (NIM)',
              expression: 'NIM = (Interest Earned − Interest Expended) / Average Earning Assets',
              variables: 'Measures core lending spread efficiency of banks',
              interpretation: 'Very wide NIM can signal high intermediation cost or elevated credit risk premia.',
            },
            {
              name: 'Money Multiplier (m)',
              expression: 'm = M3 / M0 = (1 + c) / (c + r)',
              variables: 'c = Currency-to-Deposit ratio; r = Reserve-to-Deposit ratio (CRR + excess reserves)',
              interpretation: 'Links RBI high-powered Reserve Money (M0) to Broad Money (M3) created by banking system.',
            },
          ],
        },
      ],
    },
    {
      id: 'ifs-aifis-mii',
      heading: '7. Development Finance Institutions (AIFIs) & Financial Market Infrastructure',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ifs-p14',
          text: 'Because commercial banks rely primarily on short-term deposits, they face acute Asset-Liability Mismatch (ALM) when financing 15–25 year infrastructure or rural capital projects. All-India Financial Institutions (AIFIs) fill these long-term and sectoral credit gaps through refinance, direct project lending, and bond guarantees.',
        },
        {
          id: 'ifs-p15',
          text: 'India currently has five RBI-regulated AIFIs: EXIM Bank (1982, export-import credit), NABARD (1982, rural/agriculture refinance and RRB/rural co-op supervision), NHB (1988, housing finance refinance and promotion), SIDBI (1990, MSME refinance and credit guarantee ecosystem), and NaBFID (2021, dedicated long-term non-recourse infrastructure development finance institution seeded with ₹20,000 crore government capital).',
        },
        {
          id: 'ifs-p16',
          text: 'Complementing intermediaries is India’s Digital Public Infrastructure (DPI) and Market Infrastructure Institutions (MIIs): Clearing Corporation of India Ltd (CCIL) acts as central counterparty for G-Sec, TREPS, and FX settlement; NSDL and CDSL hold dematerialized securities; NPCI powers UPI, RuPay, IMPS, and NACH; and the RBI-licensed Account Aggregator (AA) framework enables consent-based, encrypted sharing of financial data across banks, GST, insurers, and mutual funds to underwrite cash-flow-based credit for MSMEs.',
        },
      ],
      bulletPoints: [
        'Credit Information Companies (CICs): TransUnion CIBIL, Equifax, Experian, and CRIF High Mark aggregate borrower repayment histories under the Credit Information Companies (Regulation) Act, 2005.',
        'Deposit Insurance and Credit Guarantee Corporation (DICGC): Wholly owned RBI subsidiary insuring bank deposits up to ₹5 lakh per depositor per bank (raised from ₹1 lakh in February 2020), including accrued interest.',
        'Deposit Education and Awareness (DEA) Fund: Maintained by RBI under Section 26A of the BR Act, 1949 for unclaimed bank deposits aged 10 years or more.',
      ],
    },
    {
      id: 'ifs-challenges',
      heading: '8. Structural Limitations & Emerging Systemic Risks',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'ifs-p17',
          text: 'Despite remarkable modernization, the Indian financial system faces persistent structural bottlenecks. First, the corporate bond market remains shallow below the AA rating tier: institutional investors (insurers, pension funds) face strict investment mandates favouring AAA/PSU paper, forcing lower-rated borrowers back onto bank balance sheets.',
        },
        {
          id: 'ifs-p18',
          text: 'Second, interconnectedness between banks, NBFCs, and debt mutual funds creates contagion channels—exemplified by the 2018 IL&FS crisis, where commercial paper defaults triggered liquidity freezes across NBFCs and money market funds. Third, rapid digitalization introduces cyber-operational risk, algorithmic herding, and Third-Party Service Provider (TPSP) concentration risk (cloud/FinTech outages), prompting RBI’s 2023–24 Digital Lending and IT Governance Master Directions.',
        },
      ],
    },
    {
      id: 'ifs-summary',
      heading: '9. Comprehensive Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'ifs-p19',
          text: 'Mastery of the Indian Financial System requires connecting economic theory (mitigating adverse selection and moral hazard via direct and indirect finance) with statutory institutional design (RBI, SEBI, IRDAI, PFRDA, IFSCA, and FSDC coordination). For RBI Grade B Phase II and UPSC Prelims, prioritize exact regulatory boundaries (e.g., SAT appellate scope over SEBI/IRDAI/PFRDA vs RBI; five AIFIs including NaBFID; DICGC ₹5 lakh cap) alongside macro-financial reforms bridging bank-led lending and market-led capital formation.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-ifs-rbi-fsr',
      title: 'Financial Stability Report (FSR) & Report on Trend and Progress of Banking in India',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Macrofinancial Risks, Financial Institutions & Regulatory Initiatives',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ifs-ifsca',
      title: 'The International Financial Services Centres Authority Act, 2019 & Regulatory Mandate',
      institution: 'IFSCA, Government of India',
      chapterOrDocument: 'Chapter II–III: Establishment, Powers and Functions of Authority',
      url: 'https://www.ifsca.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ifs-dea-fsdc',
      title: 'Financial Stability and Development Council (FSDC) & Report of the FSLRC',
      institution: 'Department of Economic Affairs, Ministry of Finance',
      chapterOrDocument: 'FSDC Mandate and Institutional Architecture',
      url: 'https://dea.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-fin-ifs-1',
      topicId: 'fin-indian-financial-system',
      subjectId: 'finance',
      question:
        'Which of the following regulators has its orders appealable directly to the Securities Appellate Tribunal (SAT), alongside SEBI?',
      options: [
        'Reserve Bank of India (RBI) and NABARD',
        'IRDAI and PFRDA',
        'RBI and IFSCA only',
        'Ministry of Corporate Affairs and CCI',
      ],
      correctIndex: 1,
      explanation:
        'The Securities Appellate Tribunal (SAT) serves as the statutory appellate tribunal for SEBI (SEBI Act, 1992), IRDAI (Insurance Act, 1938), and PFRDA (PFRDA Act, 2013).',
      incorrectOptionExplanations: {
        0: 'RBI regulatory orders and NABARD supervisory actions do not fall under SAT’s appellate jurisdiction.',
        2: 'RBI orders are not appealable to SAT; IFSCA operates under the IFSCA Act, 2019.',
        3: 'Appeals from MCA/NCLT and CCI lie with NCLAT, not SAT.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'RBI Grade B Phase I', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-ifs-2',
      topicId: 'fin-indian-financial-system',
      subjectId: 'finance',
      question:
        'With respect to the Financial Stability and Development Council (FSDC), which of the following statements is accurate?',
      options: [
        'It is a statutory body established under an amendment to the RBI Act, 1934, chaired by the RBI Governor.',
        'It is chaired by the Union Finance Minister, while its Sub-Committee is chaired by the RBI Governor.',
        'It exercises overriding powers to veto MPC repo rate decisions.',
        'It regulates equity IPOs and mutual funds directly.',
      ],
      correctIndex: 1,
      explanation:
        'FSDC is a non-statutory apex body set up in December 2010, chaired by the Union Finance Minister. Its Sub-Committee, responsible for operational macroprudential monitoring, is chaired by the RBI Governor.',
      incorrectOptionExplanations: {
        0: 'FSDC is a non-statutory council established by executive notification, and the Finance Minister—not the RBI Governor—chairs the main Council.',
        2: 'FSDC respects the statutory autonomy of each regulator and does not veto MPC decisions.',
        3: 'Direct regulation of IPOs and mutual funds rests with SEBI.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-ifs-3',
      topicId: 'fin-indian-financial-system',
      subjectId: 'finance',
      question:
        'Which institution was enacted in 2021 as India’s fifth All-India Financial Institution (AIFI) to address long-term non-recourse infrastructure financing gaps?',
      options: ['IDFC First', 'NaBFID', 'IFCI', 'NPCI'],
      correctIndex: 1,
      explanation:
        'The National Bank for Financing Infrastructure and Development (NaBFID), established under the NaBFID Act, 2021, is India’s fifth AIFI regulated by RBI alongside EXIM Bank, NABARD, NHB, and SIDBI.',
      incorrectOptionExplanations: {
        0: 'IDFC First is a private universal scheduled commercial bank, not an AIFI.',
        2: 'IFCI is a government-owned NBFC/company, not one of the five RBI-regulated AIFIs.',
        3: 'NPCI is a retail payment system operator, not an AIFI.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-ifs-4',
      topicId: 'fin-indian-financial-system',
      subjectId: 'finance',
      question:
        'In financial intermediation theory, why do banks require borrowers to post collateral and adhere to loan covenants after a loan is disbursed?',
      options: [
        'To eliminate systematic macroeconomic inflation risk',
        'To mitigate Moral Hazard arising from post-contractual information asymmetry',
        'To convert Capital Receipts into Revenue Receipts',
        'To bypass Statutory Liquidity Ratio (SLR) requirements',
      ],
      correctIndex: 1,
      explanation:
        'After funds are lent, borrowers may have an incentive to engage in riskier projects than agreed (Moral Hazard). Collateral and restrictive covenants align borrower incentives with lender safety.',
      incorrectOptionExplanations: {
        0: 'Individual loan collateral does not eliminate economy-wide inflation risk.',
        2: 'Capital and Revenue Receipts are government budgetary classifications unrelated to corporate loan covenants.',
        3: 'SLR depends on NDTL and eligible liquid assets, not borrower loan covenants.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-ifs-5',
      topicId: 'fin-indian-financial-system',
      subjectId: 'finance',
      question:
        'Which of the following entities acts as the unified regulator for banking, capital markets, insurance, and pension activities undertaken within GIFT City IFSC?',
      options: ['FSDC', 'SEBI', 'IFSCA', 'CCIL'],
      correctIndex: 2,
      explanation:
        'Under the IFSCA Act, 2019, the International Financial Services Centres Authority (IFSCA) exercises the unified regulatory powers of RBI, SEBI, IRDAI, and PFRDA inside IFSCs in India.',
      incorrectOptionExplanations: {
        0: 'FSDC is an inter-regulatory coordination council, not an operational unified regulator.',
        1: 'SEBI regulates domestic securities markets, not IFSC banking or insurance.',
        3: 'CCIL is a clearing and settlement market infrastructure institution, not a statutory regulator.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
