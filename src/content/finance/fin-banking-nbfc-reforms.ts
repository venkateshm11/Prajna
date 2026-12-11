import type { StudyTopic } from '../../types/content';

export const finBankingNbfcReforms: StudyTopic = {
  id: 'fin-banking-nbfc-reforms',
  subjectId: 'finance',
  unitId: 'fin-u2',
  unitTitle: 'Regulation, Risk, Reforms & Governance',
  chapterId: 'fin-c4',
  chapterTitle: 'NBFCs, Microfinance, FinTech & Financial Reforms',
  title: 'NBFC Regulation (Scale-Based), Microfinance, FinTech & Banking Sector Reforms',
  description:
    'Exhaustive study of Non-Banking Financial Companies (Chapter IIIB of RBI Act, Scale-Based Regulation 4-tier architecture), Microfinance 2022 framework, FinTech & Digital Lending rules, CBDC, PSB consolidation, Prompt Corrective Action (PCA), IBC 2016, and NARCL.',
  syllabusMapping: ['rbi-fin-markets'],
  examTags: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO', 'IBPS PO', 'UPSC Prelims'],
  difficulty: 'intermediate',
  estimatedMinutes: 42,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'banking-awareness',
      rationale: 'NPA recognition, Basel III CRAR/LCR norms, and IBC resolution connect commercial banking prudential rules with NBFC oversight.',
    },
    {
      subjectId: 'economics',
      rationale: 'NBFCs and FinTechs expand credit transmission to MSMEs and informal households outside traditional bank branches.',
    },
  ],
  importantFacts: [
    'NBFCs are incorporated under the Companies Act and registered with RBI under Section 45-IA of the RBI Act, 1934 (principal business test: >50% financial assets AND >50% financial income, the 50–50 test).',
    'Unlike commercial banks, NBFCs cannot accept demand deposits (payable on demand), cannot issue cheques drawn on themselves, and do NOT enjoy DICGC deposit insurance.',
    'Effective October 2022, RBI’s Scale-Based Regulation (SBR) stratifies NBFCs into four layers by size, activity, and systemic risk: Base Layer (NBFC-BL), Middle Layer (NBFC-ML), Upper Layer (NBFC-UL), and Top Layer (NBFC-TL).',
    'RBI’s 2022 Microfinance Master Directions harmonize rules across banks, SFBs, and NBFC-MFIs: collateral-free loans for households earning up to ₹3 lakh annually, with total debt-service outflow capped at 50% of monthly household income (FOIR).',
    'Housing Finance Companies (HFCs) were transferred from NHB to RBI’s direct regulatory jurisdiction in August 2019 and sit in the Middle Layer (or Upper Layer if eligible) under SBR.',
    'RBI’s Digital Lending Directions (2022) mandate that all loan disbursals and repayments flow directly between the borrower’s bank account and the Regulated Entity (RE), barring unregulated Lending Service Providers (LSPs) from holding pool funds.',
    'The National Asset Reconstruction Company Ltd (NARCL, majority PSB-owned) and India Debt Resolution Company Ltd (IDRCL) were set up in 2021 to resolve legacy large-ticket NPAs (>₹500 crore) via a 15% cash / 85% Security Receipts structure.',
  ],
  sections: [
    {
      id: 'bnr-nbfc-basics',
      heading: '1. NBFCs vs Commercial Banks: Legal Basis & Principal Business Criteria',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'bnr-p1',
          text: 'A Non-Banking Financial Company (NBFC) is a company registered under the Companies Act, 1956/2013 engaged in loans and advances, acquisition of shares/bonds, leasing, hire-purchase, or chit business—excluding agriculture, industrial activity, or real estate trading. Under Section 45-IA of the RBI Act, 1934, an entity requires RBI Certificate of Registration if it satisfies the "50–50 Principal Business Test": financial assets constitute more than 50% of total assets AND income from financial assets exceeds 50% of gross income.',
          keyPoint: true,
        },
        {
          id: 'bnr-p2',
          text: 'NBFCs complement banks through last-mile credit origination, niche underwriting (commercial vehicles, gold loans, consumer durables, equipment leasing), and faster turnaround. However, three hard statutory boundaries separate NBFCs from banks: (1) NBFCs cannot accept demand deposits (only select legacy NBFC-Ds can accept public fixed deposits); (2) NBFCs are not part of the payment and settlement system and cannot issue self-drawn cheques; and (3) DICGC deposit insurance does not cover NBFC deposits.',
        },
      ],
    },
    {
      id: 'bnr-sbr',
      heading: '2. Scale-Based Regulation (SBR) Framework for NBFCs',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bnr-p3',
          text: 'Following the 2018 IL&FS and 2019 DHFL collapses—which exposed how large systemically interconnected NBFCs operated with lighter rules than banks—RBI replaced the old "Systemically Important vs Non-Systemically Important" binary with a four-tiered Scale-Based Regulation (SBR) framework effective 1 October 2022. Under SBR, regulatory intensity rises progressively with asset size, leverage, and interconnectedness.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'bnr-sbr-table',
            caption: 'RBI Four-Layered Scale-Based Regulation (SBR) Architecture for NBFCs',
            headers: ['SBR Layer', 'Covered Entities & Asset Threshold', 'Key Prudential & Governance Requirements'],
            rows: [
              [
                'Base Layer (NBFC-BL)',
                'Non-deposit taking NBFCs <₹1,000 crore; plus NBFC-P2P, NBFC-AA, NOFHC, and Type-I NBFCs without public funds/customer interface',
                '90-day NPA transition phased in (moving from 180 to 90 days by March 2026); Risk Management Committee; Net Owned Fund (NOF) glide path to ₹10 crore.',
              ],
              [
                'Middle Layer (NBFC-ML)',
                'All deposit-taking NBFCs (NBFC-D), non-deposit NBFCs ≥₹1,000 crore, HFCs, IFCs, IDFs, SPDs, and Core Investment Companies (CICs)',
                'Bank-like capital & exposure concentration norms; Internal Capital Adequacy Assessment Process (ICAAP); sensitive sector exposure ceilings; Chief Compliance Officer.',
              ],
              [
                'Upper Layer (NBFC-UL)',
                'Specifically identified NBFCs warranting enhanced prudential regulation (top 10 eligible NBFCs by asset size always included via parametric scoring)',
                'Common Equity Tier 1 (CET1) ≥9%; Leverage cap; Differential standard asset provisioning; mandatory stock exchange listing within 3 years of identification.',
              ],
              [
                'Top Layer (NBFC-TL)',
                'Ideally remains empty; populated only if RBI perceives extreme systemic risk surge from specific Upper Layer NBFCs',
                'Bespoke higher capital charges, intensive supervisory review, and strictest risk containment.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'bnr-specialized',
      heading: '3. Specialized NBFC Categories & Regulatory Consolidation',
      kind: 'types',
      paragraphs: [
        {
          id: 'bnr-p4',
          text: 'Within SBR, RBI categorizes functional NBFCs by business model: Investment and Credit Companies (NBFC-ICC, formed by merging Asset Finance, Loan, and Investment Companies in 2019); Infrastructure Finance Companies (NBFC-IFC) and Infrastructure Debt Funds (NBFC-IDF) funding long-gestation projects; Core Investment Companies (CICs) holding ≥90% net assets in group securities; Housing Finance Companies (HFCs, brought under RBI regulation from NHB in 2019); Account Aggregators (NBFC-AA); and Peer-to-Peer Lending Platforms (NBFC-P2P, restricted to intermediary matchmaking with aggregate borrower/lender caps).',
        },
      ],
      callout: {
        title: 'Exam Distinction: NBFC-P2P & NBFC-AA',
        body: 'Both NBFC-P2P and NBFC-AA are banned from taking balance-sheet credit/deposit risk: NBFC-P2Ps cannot lend from their own balance sheet or guarantee returns (aggregate lender exposure across all P2P platforms capped at ₹50 lakh; ₹10 lakh borrower cap), while NBFC-AAs are pure consent-based encrypted data fiduciaries forbidden from storing or reading user financial data.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'bnr-microfinance',
      heading: '4. Microfinance Regulation (2022) & Responsible Lending',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bnr-p5',
          text: 'Following the 2010 Andhra Pradesh microfinance crisis and the Y.H. Malegam Committee (2011) report, RBI created the NBFC-MFI category with strict margin caps and qualifying-asset norms. However, because banks, SFBs, and non-MFI NBFCs also lent to micro-borrowers without identical caps, regulatory arbitrage emerged.',
        },
        {
          id: 'bnr-p6',
          text: 'In March 2022, RBI issued the harmonized "Regulatory Framework for Microfinance Loans" applicable uniformly across ALL Regulated Entities (SCBs, RRBs, SFBs, Co-ops, and all NBFCs). Key provisions include: (1) A microfinance loan is a collateral-free loan given to a household having annual household income up to ₹3,00,000; (2) Fixed Obligation to Income Ratio (FOIR) — total monthly loan repayments (principal + interest across all lenders) cannot exceed 50% of monthly household income; (3) Removal of hard interest-rate/margin ceilings (replaced by board-approved pricing disclosure and RBI supervision against usury); and (4) Minimum 75% of total assets in microfinance loans for NBFC-MFIs.',
        },
      ],
    },
    {
      id: 'bnr-banking-reforms',
      heading: '5. Banking & Financial Sector Reforms: From 1991 to IBC & NARCL',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'bnr-p7',
          text: 'India’s banking reform trajectory unfolded in distinct waves. Phase I (Narasimham Committee I, 1991) dismantled high CRR/SLR pre-emption, liberalized branch licensing, and admitted new private banks. Phase II (Narasimham Committee II, 1998) pushed capital adequacy toward Basel standards, tightened NPA definitions (90-day overdue norm adopted from 2004), and enabled legal recovery via the SARFAESI Act, 2002.',
        },
        {
          id: 'bnr-p8',
          text: 'Following the 2008–14 infrastructure lending boom, India suffered the "Twin Balance Sheet" crisis (over-leveraged corporates and rising bank NPAs). Starting with the 2015 Asset Quality Review (AQR), RBI forced transparent NPA recognition, tightened Prompt Corrective Action (PCA) frameworks (extending PCA to NBFCs from October 2022), consolidated 10 Public Sector Banks into 4 larger PSBs (reducing total PSBs to 12 in 2020), operationalized the Insolvency and Bankruptcy Code (IBC), 2016 for time-bound creditor resolution via NCLT/IBBI, and established the NARCL–IDRCL bad-bank structure in 2021 to aggregate fragmented multi-bank stressed assets ≥₹500 crore.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'bnr-reform-timeline',
          title: 'Key Milestones in Indian Banking & NBFC Reforms',
          items: [
            {
              yearOrPeriod: '1991 & 1998',
              event: 'Narasimham Committees I & II',
              significance: 'Lowered CRR/SLR, introduced IRAC NPA norms, CRAR, and paved way for new private banks & SARFAESI Act (2002).',
            },
            {
              yearOrPeriod: '2015–2016',
              event: 'RBI Asset Quality Review (AQR) & Insolvency and Bankruptcy Code (IBC, 2016)',
              significance: 'Ended evergreening of loans and shifted stressed-asset resolution from debtor-in-possession to creditor-in-control.',
            },
            {
              yearOrPeriod: '2019–2020',
              event: 'HFC regulation shifted to RBI (2019); Mega PSB Consolidation (2020)',
              significance: 'Merged 10 PSBs into 4 anchors (12 PSBs total) and unified housing finance supervision under RBI.',
            },
            {
              yearOrPeriod: '2021–2022',
              event: 'NARCL–IDRCL Bad Bank; Scale-Based NBFC Regulation & PCA for NBFCs; Harmonized Microfinance Rules',
              significance: 'Closed bank–NBFC regulatory arbitrage, standardized microfinance borrower protection, and created asset-aggregation mechanism.',
            },
          ],
        },
      ],
    },
    {
      id: 'bnr-formulas',
      heading: '6. Prudential Ratios & Reform Metrics',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'bnr-p9',
          text: 'Both commercial bank PCA triggers and NBFC SBR monitoring rely on rigorous balance-sheet solvency, asset quality, and liquidity ratios.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'bnr-prudential-formulas',
          title: 'Prudential Banking & NBFC Reform Ratios',
          formulas: [
            {
              name: 'Capital to Risk-Weighted Assets Ratio (CRAR)',
              expression: 'CRAR = (Tier 1 Capital + Tier 2 Capital) / Risk-Weighted Assets (RWA)',
              variables: 'Indian SCBs min 9% (+2.5% CCB = 11.5%); NBFCs min 15% (Tier 1 ≥10%; Upper Layer CET1 ≥9%)',
              interpretation: 'Measures loss-absorbing equity/sub-debt cushion against credit, market, and operational RWAs.',
            },
            {
              name: 'Provisioning Coverage Ratio (PCR)',
              expression: 'PCR = Total Provisions Held for NPAs / Gross NPAs × 100',
              variables: 'Higher PCR (>70%) lowers Net NPA ratio and shields future earnings',
              interpretation: 'Indicates the share of stressed loans already written down on the P&L.',
            },
            {
              name: 'Net NPA Ratio',
              expression: 'Net NPA % = (Gross NPAs − Provisions) / (Gross Advances − Provisions) × 100',
              variables: 'Key PCA trigger metric alongside CRAR and Leverage Ratio',
              interpretation: 'Captures unprovided residual credit risk remaining on bank/NBFC equity.',
            },
            {
              name: 'Microfinance FOIR Cap',
              expression: 'FOIR = Total Monthly Debt Obligations (All Lenders) / Monthly Household Income ≤ 50%',
              variables: 'Mandatory under RBI 2022 Microfinance Directions for households earning ≤₹3 lakh/yr',
              interpretation: 'Prevents borrower over-indebtedness and multiple-lending spirals.',
            },
          ],
        },
      ],
    },
    {
      id: 'bnr-fintech-cbdc',
      heading: '7. FinTech Regulation, Digital Lending, Regulatory Sandbox & CBDC',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'bnr-p10',
          text: 'Rapid proliferation of digital lending apps brought predatory interest rates, unauthorized data harvesting, and coercive recovery. In response, RBI’s 2022 Digital Lending Directions enforced strict guardrails: loans must be disbursed and repaid directly between borrower and Regulated Entity (bank/NBFC) without pass-through LSP pool accounts; borrowers must receive a standardized Key Fact Statement (KFS) showing the all-in Annual Percentage Rate (APR); cooling-off/look-up periods are mandatory; and data collection must be need-based with explicit consent.',
        },
        {
          id: 'bnr-p11',
          text: 'Concurrently, RBI fosters responsible innovation through its Regulatory Sandbox (cohorts on retail payments, cross-border remittances, MSME lending, financial fraud prevention, and Neutral/Theme-Neutral testing), the Reserve Bank Innovation Hub (RBIH, Bengaluru), and the Central Bank Digital Currency (CBDC — e₹-Wholesale launched Nov 2022 for interbank G-Sec settlement and e₹-Retail launched Dec 2022 as token-based sovereign legal tender with offline/programmability pilots).',
        },
      ],
    },
    {
      id: 'bnr-challenges',
      heading: '8. Structural Challenges: ALM, Contagion & Unsecured Credit',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'bnr-p12',
          text: 'NBFCs remain structurally dependent on wholesale market funding (bank term loans, commercial paper, NCDs) rather than sticky CASA deposits, creating rollover and Asset-Liability Mismatch (ALM) risk during tight liquidity episodes. In November 2023, RBI raised risk weights on consumer credit and bank exposures to higher-rated NBFCs by 25 percentage points to pre-emptively cool rapid unsecured personal loan growth.',
        },
        {
          id: 'bnr-p13',
          text: 'On the resolution side, while IBC improved credit discipline and recovery rates compared to Lok Adalats/DRTs, judicial delays at NCLT benches, steep haircuts in legacy cases, and operational bottlenecks in First Loss Default Guarantee (FLDG, capped by RBI at 5% in 2023) arrangements between FinTechs and banks/NBFCs remain active supervisory priorities.',
        },
      ],
    },
    {
      id: 'bnr-summary',
      heading: '9. Exam Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bnr-p14',
          text: 'Consolidate these core regulatory anchors: NBFC 50–50 Principal Business Test (Sec 45-IA RBI Act); SBR four tiers (Base <₹1,000 cr, Middle ≥₹1,000 cr/HFCs/CICs/NBFC-D, Upper CET1 ≥9% & mandatory listing, Top empty); Microfinance 2022 ₹3 lakh income + 50% FOIR cap across all REs; Digital Lending direct RE cashflows + KFS/APR + 5% FLDG cap; and banking reforms spanning Narasimham I/II, AQR, PCA, PSB consolidation, IBC 2016, and NARCL.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-bnr-sbr',
      title: 'Master Direction – Reserve Bank of India (Non-Banking Financial Company – Scale Based Regulation) Directions, 2023',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Department of Regulation (DoR) Master Directions',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bnr-mfi-dl',
      title: 'Master Direction – Reserve Bank of India (Regulatory Framework for Microfinance Loans), 2022 & Guidelines on Digital Lending',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Microfinance Harmonization & Digital Lending Directions',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bnr-ibbi',
      title: 'The Insolvency and Bankruptcy Code, 2016 — Institutional Framework & Resolution Statistics',
      institution: 'Insolvency and Bankruptcy Board of India (IBBI)',
      chapterOrDocument: 'Corporate Insolvency Resolution Process (CIRP)',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-fin-bnr-1',
      topicId: 'fin-banking-nbfc-reforms',
      subjectId: 'finance',
      question:
        'Under RBI’s Scale-Based Regulation (SBR) framework, which layer do Housing Finance Companies (HFCs) and deposit-taking NBFCs (NBFC-D) fall into at a minimum, regardless of whether their asset size is below ₹1,000 crore?',
      options: [
        'Base Layer (NBFC-BL)',
        'Middle Layer (NBFC-ML)',
        'Top Layer (NBFC-TL)',
        'Exempted Layer outside RBI purview',
      ],
      correctIndex: 1,
      explanation:
        'Under SBR, all deposit-taking NBFCs (NBFC-D), HFCs, CICs, IFCs, IDFs, and SPDs are placed in at least the Middle Layer (NBFC-ML) irrespective of asset size, and may move to Upper Layer if selected.',
      incorrectOptionExplanations: {
        0: 'Base Layer covers non-deposit NBFCs below ₹1,000 crore (alongside P2P, AA, NOFHC), not NBFC-Ds or HFCs.',
        2: 'Top Layer is ideally empty and reserved for extreme bespoke systemic risk.',
        3: 'HFC regulation shifted from NHB to RBI in August 2019.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-bnr-2',
      topicId: 'fin-banking-nbfc-reforms',
      subjectId: 'finance',
      question:
        'According to RBI’s harmonized Regulatory Framework for Microfinance Loans (2022), what are the household annual income threshold and maximum debt-repayment FOIR ceiling?',
      options: [
        'Annual income up to ₹1.25 lakh; FOIR capped at 30%',
        'Annual income up to ₹3.00 lakh; FOIR capped at 50% of monthly household income',
        'Annual income up to ₹5.00 lakh; FOIR capped at 75%',
        'No income ceiling; fixed 24% statutory interest rate cap',
      ],
      correctIndex: 1,
      explanation:
        'The 2022 framework defines a microfinance loan as a collateral-free loan to a household with annual income up to ₹3,00,000 and caps total monthly debt servicing (FOIR) across all lenders at 50% of monthly household income.',
      incorrectOptionExplanations: {
        0: '₹1.25 lakh (rural) / ₹2 lakh (urban) were pre-2022 legacy limits replaced by a uniform ₹3 lakh cap.',
        2: '₹5 lakh and 75% do not match RBI’s microfinance norms.',
        3: 'RBI removed hard interest-rate caps in 2022 in favour of board-approved transparent pricing and 50% FOIR.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-bnr-3',
      topicId: 'fin-banking-nbfc-reforms',
      subjectId: 'finance',
      question:
        'Which criterion defines the "50–50 Principal Business Test" used by RBI to determine whether a company requires registration as an NBFC under Section 45-IA of the RBI Act, 1934?',
      options: [
        '50% of equity held by commercial banks and 50% by retail investors',
        'Financial assets > 50% of total assets AND income from financial assets > 50% of gross income',
        '50% of loans given to agriculture and 50% to infrastructure',
        'CRR and SLR combined equal 50% of Net Demand and Time Liabilities',
      ],
      correctIndex: 1,
      explanation:
        'A company is treated as an NBFC when both conditions hold: its financial assets exceed 50% of total assets (netted of intangible assets) and income from financial assets exceeds 50% of gross income.',
      incorrectOptionExplanations: {
        0: 'Ownership split does not determine NBFC classification.',
        2: 'Sectoral lending allocation relates to PSL, not the principal business test.',
        3: 'NBFCs do not maintain CRR/SLR on NDTL in the commercial banking sense.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Finance', 'IBPS PO', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-bnr-4',
      topicId: 'fin-banking-nbfc-reforms',
      subjectId: 'finance',
      question:
        'Under RBI’s Digital Lending Directions, what is the rule regarding flow of loan funds and Default Loss Guarantee (DLG / FLDG)?',
      options: [
        'Lending Service Providers (LSPs) may freely pool loan disbursements in third-party wallets and offer unlimited 100% FLDG.',
        'All loan disbursals and repayments must flow directly between borrower and Regulated Entity bank accounts, and DLG cover is capped at 5% of the loan portfolio.',
        'Borrowers are barred from receiving a Key Fact Statement (KFS) prior to sanction.',
        'Digital lenders are exempt from reporting loans to Credit Information Companies (CICs).',
      ],
      correctIndex: 1,
      explanation:
        'RBI mandates direct RE-to-borrower fund flows (no LSP pass-through/pool accounts), mandatory upfront KFS with APR, full CIC reporting, and capped Default Loss Guarantee (DLG) at 5% of the disbursed loan portfolio (2023 Guidelines).',
      incorrectOptionExplanations: {
        0: 'Third-party LSP pool accounts are prohibited and DLG is capped at 5%.',
        2: 'Upfront KFS disclosure is mandatory before loan contract execution.',
        3: 'All digital loans sourced via apps/LSPs must be reported to CICs.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-bnr-5',
      topicId: 'fin-banking-nbfc-reforms',
      subjectId: 'finance',
      question:
        'Which of the following is NOT permitted for a Non-Banking Financial Company (NBFC) in India compared to a Scheduled Commercial Bank?',
      options: [
        'Providing equipment leasing and hire-purchase financing',
        'Accepting demand deposits withdrawable by cheque and enjoying DICGC deposit insurance',
        'Raising funds via Non-Convertible Debentures (NCDs) and bank term loans',
        'Undertaking microfinance lending to low-income households',
      ],
      correctIndex: 1,
      explanation:
        'NBFCs are prohibited from accepting demand deposits, cannot issue cheques drawn on themselves, and deposits with NBFC-Ds are NOT insured by DICGC.',
      incorrectOptionExplanations: {
        0: 'Leasing and hire-purchase are core traditional NBFC activities.',
        2: 'NBFCs regularly mobilize wholesale funding through NCDs, CPs, and bank lines.',
        3: 'NBFC-MFIs and NBFC-ICCs actively conduct microfinance lending under RBI norms.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'UPSC Prelims', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
