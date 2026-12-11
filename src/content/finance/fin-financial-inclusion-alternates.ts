import type { StudyTopic } from '../../types/content';

export const finFinancialInclusionAlternates: StudyTopic = {
  id: 'fin-financial-inclusion-alternates',
  subjectId: 'finance',
  unitId: 'fin-u2',
  unitTitle: 'Regulation, Risk, Reforms & Governance',
  chapterId: 'fin-c6',
  chapterTitle: 'Financial Inclusion, PPPs, Green Bonds & REITs/InvITs',
  title: 'Financial Inclusion, PPP Models, Green Bonds, Social Stock Exchange & REITs/InvITs',
  description:
    'Comprehensive textbook coverage of India’s financial inclusion architecture (PMJDY, JAM Trinity, RBI FI-Index, TReDS, BC model), Public–Private Partnership models (BOT, HAM, TOT, VGF), Sovereign Green Bonds & Greenwashing safeguards, Social Stock Exchange (SSE), and SEBI-regulated REITs/InvITs.',
  syllabusMapping: ['rbi-fin-markets'],
  examTags: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO', 'IBPS PO', 'UPSC Prelims'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale: 'Infrastructure PPP financing, Viability Gap Funding, and DBT welfare efficiency link fiscal policy with alternate capital markets.',
    },
    {
      subjectId: 'environment',
      rationale: 'Sovereign Green Bonds and sustainable finance taxonomies mobilize private capital toward India’s Panchamrit and 2070 Net Zero targets.',
    },
  ],
  importantFacts: [
    'RBI’s annual Financial Inclusion Index (FI-Index, 0–100 scale, launched 2021 with no base year) captures inclusion across three weighted dimensions: Access (35%), Usage (45%), and Quality (20%).',
    'Under Pradhan Mantri Jan Dhan Yojana (PMJDY, launched August 2014), accounts require zero minimum balance, provide a RuPay debit card with ₹2 lakh accidental insurance (for post-Aug 2018 accounts), and an overdraft up to ₹10,000.',
    'The Hybrid Annuity Model (HAM) in Indian highways blends EPC and BOT-Annuity: the Government funds 40% of project cost during construction in milestone tranches, while the private concessionaire finances 60% and recovers it via inflation-indexed semi-annual annuities.',
    'SEBI mandates that REITs invest ≥80% of asset value in completed, rent-generating real estate and distribute ≥90% of Net Distributable Cash Flows (NDCF) to unitholders; InvITs similarly distribute ≥90% of NDCF.',
    'Government of India issued its maiden Sovereign Green Bonds (SGrBs) in FY 2022–23 under the Sovereign Green Bond Framework, channeling proceeds strictly to eligible low-carbon projects excluding fossil-fuel and large-scale nuclear power.',
    'SEBI’s Social Stock Exchange (SSE, housed as a separate segment on NSE and BSE) allows Non-Profit Organizations (NPOs) to raise funds via Zero Coupon Zero Principal (ZCZP) instruments and For-Profit Social Enterprises via equity/debt.',
  ],
  sections: [
    {
      id: 'fia-intro',
      heading: '1. Conceptualizing Financial Inclusion & Alternate Capital Mobilization',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'fia-p1',
          text: 'The RBI Committee on Financial Inclusion (C. Rangarajan, 2008) defined Financial Inclusion as ensuring access to appropriate financial products and services needed by vulnerable groups—such as weaker sections and low-income households—at an affordable cost in a fair and transparent manner by mainstream institutional players. Modern policy extends inclusion beyond mere bank account ownership ("access") to active savings, credit, micro-insurance, pension, and digital payment ("usage") paired with financial literacy and consumer protection ("quality").',
          keyPoint: true,
        },
        {
          id: 'fia-p2',
          text: 'Simultaneously, traditional bank credit and budgetary outlays cannot single-handedly finance India’s multi-trillion-dollar infrastructure, urban, and green energy transition. Alternate financing vehicles—Public–Private Partnerships (PPPs), Infrastructure Investment Trusts (InvITs), Real Estate Investment Trusts (REITs), Sovereign Green Bonds, Municipal Bonds, and the Social Stock Exchange—recycle long-term institutional capital (pension funds, insurers, sovereign wealth funds) into productive real assets.',
        },
      ],
    },
    {
      id: 'fia-inclusion-pillars',
      heading: '2. Financial Inclusion Architecture: PMJDY, Jan Suraksha & RBI FI-Index',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'fia-p3',
          text: 'India’s National Strategy for Financial Inclusion (NSFI) rests on the JAM Trinity (Jan Dhan–Aadhaar–Mobile), Business Correspondents (BCs / Bank Mitras) providing biometric doorstep banking in unbanked villages, and universal social-security schemes: Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY: ₹2 lakh life cover for ages 18–50 at ₹436/yr), Pradhan Mantri Suraksha Bima Yojana (PMSBY: ₹2 lakh accidental death/disability cover for ages 18–70 at ₹20/yr), and Atal Pension Yojana (APY: guaranteed ₹1,000–₹5,000 monthly pension from age 60, regulated by PFRDA).',
        },
        {
          id: 'fia-p4',
          text: 'To track progress beyond simple account counts, RBI launched the composite Financial Inclusion Index (FI-Index) in 2021 across 97 indicators spanning banking, investments, insurance, postal, and pension sectors on a 0–100 scale, explicitly weighting Usage highest (45%) to emphasize active transaction behaviour.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'fia-inclusion-table',
            caption: 'Flagship Indian Financial Inclusion Schemes & Measurement Architecture',
            headers: ['Initiative / Metric', 'Target Group & Core Benefits', 'Key Institutional / Regulatory Anchor'],
            rows: [
              [
                'PMJDY (Aug 2014)',
                'Basic Savings Bank Deposit Account (BSBDA) with zero balance, RuPay card, ₹2 lakh accident cover, ₹10,000 OD',
                'Dept of Financial Services (DFS); >50% accounts held by women; DBT backbone.',
              ],
              [
                'PMJJBY / PMSBY / APY',
                'Affordable term life (₹436/yr), accidental insurance (₹20/yr), and guaranteed micro-pension (₹1k–₹5k/month)',
                'Administered through banks/insurers and PFRDA (APY excludes income-tax payers since Oct 2022).',
              ],
              [
                'PM SVANidhi & MUDRA',
                'Collateral-free working capital for street vendors (SVANidhi) and micro-enterprise loans up to ₹10 lakh / ₹20 lakh (Tarun Plus) under Shishu/Kishor/Tarun',
                'SIDBI (SVANidhi) and MUDRA Ltd refinance + CGFMU credit guarantee.',
              ],
              [
                'TReDS (Trade Receivables Discounting System)',
                'Electronic platform enabling MSMEs to auction trade receivables from large corporates/PSUs for instant liquidity',
                'Licensed by RBI under PSS Act (RXIL, M1xchange, Invoicemart, C2treds); non-recourse financing.',
              ],
              [
                'RBI FI-Index (0–100)',
                'Composite metric across Access (35%), Usage (45%), Quality (20%) with no fixed base year',
                'Published annually every July by RBI across banking, insurance, pension, postal & securities.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'fia-digital-stack',
      heading: '3. Digital Public Infrastructure & MSME Credit Rails',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'fia-p5',
          text: 'India’s digital inclusion engine combines Aadhaar e-KYC, AePS (Aadhaar Enabled Payment System for interoperable biometric micro-ATM withdrawals), UPI, UPI Lite (small-value offline-capable wallet), and UPI 123PAY (voice/IVR/feature-phone payments without internet). For small businesses, TReDS eliminates delayed corporate payments by converting invoices accepted by large buyers into competitively discounted cash within 48 hours without recourse to the MSME supplier.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'fia-treds-flow',
          title: 'TReDS Invoice Discounting Mechanism for MSME Liquidity',
          steps: [
            {
              step: 1,
              title: 'Goods Supplied & Invoice Uploaded',
              detail: 'MSME seller supplies goods/services to a corporate/PSU buyer and uploads invoice (Factoring Unit) on TReDS.',
            },
            {
              step: 2,
              title: 'Corporate Buyer Acceptance',
              detail: 'Buyer digitally accepts the Factoring Unit on the platform, locking an unconditional payment commitment.',
            },
            {
              step: 3,
              title: 'Competitive Financier Bidding',
              detail: 'Banks and NBFC-Factors bid discount rates competitively based on the strong corporate buyer’s credit rating.',
            },
            {
              step: 4,
              title: 'T+1 Payout to MSME (Without Recourse)',
              detail: 'MSME receives discounted cash immediately without credit recourse; buyer settles full face value to financier at due date.',
            },
          ],
        },
      ],
    },
    {
      id: 'fia-ppp-models',
      heading: '4. Public–Private Partnership (PPP) Financing Models',
      kind: 'types',
      paragraphs: [
        {
          id: 'fia-p6',
          text: 'PPPs harness private capital, operational efficiency, and lifecycle risk-sharing to build highways, ports, airports, and urban transit. Choosing the optimal PPP variant hinges on allocating construction, traffic/demand, and financing risks to the party best equipped to bear them.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'BOT (Toll): Private developer finances, builds, operates, and collects user tolls for a concession period before transferring the asset back; bears full construction AND traffic demand risk.',
        'BOT (Annuity): Developer builds and maintains the asset while the government pays fixed semi-annual annuities; government retains traffic risk, developer bears construction & O&M risk.',
        'HAM (Hybrid Annuity Model): Introduced in India (2016) to revive stalled highway PPPs—Government contributes 40% of project cost during construction in milestone grants, while private concessionaire funds 60% and receives inflation-adjusted annuities + O&M payments.',
        'EPC (Engineering, Procurement, Construction): Not a financing PPP; government funds 100% and owns traffic/revenue risk, paying private contractor purely for construction.',
        'TOT (Toll-Operate-Transfer) & InvIT Monetization: Brownfield asset recycling under the National Monetisation Pipeline (NMP)—private investors pay an upfront lump sum to operate existing operational highways for 15–30 years, freeing public capital for greenfield capex.',
        'Viability Gap Funding (VGF): Central/State capital grant (traditionally up to 20% + 20% under DEA VGF scheme, enhanced for social infrastructure) to make economically desirable but financially sub-threshold PPP projects bankable.',
      ],
    },
    {
      id: 'fia-green-social',
      heading: '5. Green Bonds, Sustainable Finance & Social Stock Exchange (SSE)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'fia-p7',
          text: 'To mobilize climate capital aligned with India’s 2070 Net Zero pledge, the Government of India issued Sovereign Green Bonds (SGrBs) starting FY 2022–23. Proceeds are ring-fenced into the Public Account and allocated strictly to Green Finance Working Committee (GFWC)-vetted sectors—renewable energy, clean transportation (metro/EVs), energy efficiency, climate adaptation, and sustainable water/waste management—explicitly excluding fossil-fuel extraction, nuclear power, and landfill projects. Sovereign Green Bonds frequently trade at a modest "Greenium" (lower yield than conventional G-Secs) due to dedicated ESG investor demand.',
        },
        {
          id: 'fia-p8',
          text: 'Under SEBI’s Operational Circular on Green Debt Securities (2023), corporate sustainable debt expands into Blue Bonds (ocean/marine conservation), Yellow Bonds (solar energy), and Transition Bonds (hard-to-abate sectors decarbonizing measurably), backed by mandatory third-party verification to curb Greenwashing. Parallelly, SEBI’s Social Stock Exchange (SSE) enables verified Non-Profit Organizations (NPOs) to issue Zero Coupon Zero Principal (ZCZP) instruments (minimum issue size ₹50 lakh; minimum application ₹10,000) where investors donate principal for measurable social impact rather than financial return.',
        },
      ],
    },
    {
      id: 'fia-reits-invits',
      heading: '6. REITs, InvITs & Municipal Bonds: Institutionalizing Real Assets',
      kind: 'classification',
      paragraphs: [
        {
          id: 'fia-p9',
          text: 'Introduced by SEBI in 2014 (with active market scaling from 2019), Real Estate Investment Trusts (REITs) and Infrastructure Investment Trusts (InvITs) operate as pooled pass-through investment trusts—similar to mutual funds for income-generating physical assets (Grade-A commercial offices, toll roads, power transmission lines, telecom towers, pipelines). They allow infrastructure developers to deleverage balance sheets by selling operational assets into the trust while offering retail and institutional investors liquid, dividend-yielding exposure.',
        },
      ],
      bulletPoints: [
        'Asset Mix Mandate: REITs must invest ≥80% of asset value in completed, rent/income-generating real estate (≤20% in under-construction/cash); Public InvITs similarly hold ≥80% in completed revenue-generating infrastructure assets.',
        'Mandatory Payout Rule: Both REITs and InvITs must distribute at least 90% of Net Distributable Cash Flows (NDCF) to unitholders at least semi-annually (quarterly for REITs/most InvITs).',
        'Leverage Limits: Aggregate consolidated borrowings of REITs and InvITs are capped at 49% of asset value (70% for InvITs with AAA credit rating and track record of 6 continuous distributions), subject to unitholder approval beyond 25%.',
        'SM REITs (Small & Medium REITs, 2024): SEBI created a regulated framework for fractional real estate platforms (asset size ₹50–₹500 crore) requiring 95% completed revenue-generating assets.',
        'Municipal Bonds: Regulated under SEBI (Issue and Listing of Municipal Debt Securities) Regulations, 2015 to help Urban Local Bodies (ULBs like Pune, Indore, Ahmedabad, Ghaziabad Green Muni Bond) raise capital backed by property tax/user-fee escrow mechanisms.',
      ],
    },
    {
      id: 'fia-formulas',
      heading: '7. Quantitative Frameworks: FI-Index, HAM Split & REIT/InvIT Yield',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'fia-p10',
          text: 'Evaluating alternate finance and inclusion requires tracking composite index weights, project-finance debt-equity structures, and trust distribution metrics.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'fia-formulas-sheet',
          title: 'Key Financial Inclusion & Alternate Finance Quantitative Identities',
          formulas: [
            {
              name: 'RBI Financial Inclusion Index (FI-Index)',
              expression: 'FI-Index = 0.35(Access) + 0.45(Usage) + 0.20(Quality)',
              variables: 'Scale: 0 to 100 across 97 indicators; no fixed base year',
              interpretation: 'Usage carries the highest weight (45%), reflecting active account & credit utilization.',
            },
            {
              name: 'REIT / InvIT Distribution Yield',
              expression: 'Distribution Yield = Annualized Distribution per Unit (DPU) / Current Market Price per Unit',
              variables: 'Minimum payout ≥ 90% of Net Distributable Cash Flow (NDCF)',
              interpretation: 'Combines dividend, interest, and tax-free capital amortization cash flows from underlying assets.',
            },
            {
              name: 'Greenium (Green Bond Spread)',
              expression: 'Greenium = Yield_GreenBond − Yield_ComparableConventionalBond',
              variables: 'Measured against matched-maturity, identical-issuer sovereign/corporate bond',
              interpretation: 'Negative Greenium (e.g., −2 to −5 bps) indicates cheaper borrowing cost for verified green projects.',
            },
            {
              name: 'HAM Public–Private Funding Ratio',
              expression: 'Project Cost = 40% Govt Construction Grant + 60% Concessionaire Capital (Debt + Equity)',
              variables: 'Government releases 40% in milestone tranches; 60% repaid via semi-annual annuities + interest',
              interpretation: 'Balances sovereign support with private execution incentives.',
            },
          ],
        },
      ],
    },
    {
      id: 'fia-challenges',
      heading: '8. Implementation Bottlenecks & Policy Risks',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'fia-p11',
          text: 'In financial inclusion, "access without usage" persists where accounts remain dormant or dependent on government DBT inflows, while the female credit gap, rural digital literacy deficits, and Business Correspondent viability (low commission margins) constrain deep inclusion. Similarly, MSMEs remain cautious about onboarding buyers onto TReDS unless mandated via the ₹250 crore turnover threshold rule.',
        },
        {
          id: 'fia-p12',
          text: 'In alternate infrastructure finance, PPP projects have historically suffered from aggressive traffic over-forecasting, delayed land acquisition and environmental clearances, and prolonged arbitration disputes. In green finance, the absence of a universally binding domestic green taxonomy risks "greenwashing", while Municipal Bonds remain scarce because most Indian Urban Local Bodies lack audited accrual accounting and autonomous creditworthy revenue streams.',
        },
      ],
    },
    {
      id: 'fia-summary',
      heading: '9. Exam Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'fia-p13',
          text: 'Remember the exact numbers and institutional distinctions: RBI FI-Index weights (35% Access, 45% Usage, 20% Quality); PMJDY (₹2 lakh accident cover, ₹10,000 OD); PMJJBY (₹436) vs PMSBY (₹20); TReDS (non-recourse MSME receivable discounting); HAM (40% govt / 60% private annuity); REITs/InvITs (≥80% completed assets, ≥90% NDCF distribution); SGrBs (no fossil/nuclear, GFWC oversight); and SSE ZCZP instruments for NPOs.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-fia-rbi-fi',
      title: 'National Strategy for Financial Inclusion (NSFI) & Composite Financial Inclusion Index (FI-Index)',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Financial Inclusion and Development Department (FIDD) Publications',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-fia-sebi-reit',
      title: 'SEBI (Real Estate Investment Trusts) Regulations, 2014, InvIT Regulations, 2014 & Operational Circular for Green Debt / SSE',
      institution: 'Securities and Exchange Board of India (SEBI)',
      chapterOrDocument: 'REIT/InvIT Investment & Distribution Rules and Social Stock Exchange Framework',
      url: 'https://www.sebi.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-fia-dea-sgb',
      title: 'Framework for Sovereign Green Bonds (SGrBs) & PPP Viability Gap Funding Guidelines',
      institution: 'Department of Economic Affairs, Ministry of Finance',
      chapterOrDocument: 'Infrastructure Finance & Sovereign Green Bond Framework',
      url: 'https://dea.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-fin-fia-1',
      topicId: 'fin-financial-inclusion-alternates',
      subjectId: 'finance',
      question:
        'In the Reserve Bank of India’s composite Financial Inclusion Index (FI-Index), which dimension carries the highest weightage?',
      options: [
        'Access (45%)',
        'Usage (45%)',
        'Quality (45%)',
        'All three dimensions carry equal 33.3% weights',
      ],
      correctIndex: 1,
      explanation:
        'RBI’s FI-Index assigns 35% weight to Access, 45% weight to Usage, and 20% weight to Quality—deliberately prioritizing active financial utilization over mere account opening.',
      incorrectOptionExplanations: {
        0: 'Access carries 35% weight, not 45%.',
        2: 'Quality carries 20% weight, capturing financial literacy, consumer protection, and inequality.',
        3: 'The three sub-indices have asymmetric weights (35:45:20).',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-fia-2',
      topicId: 'fin-financial-inclusion-alternates',
      subjectId: 'finance',
      question:
        'Under SEBI regulations governing Real Estate Investment Trusts (REITs) in India, what minimum percentage of Net Distributable Cash Flows (NDCF) must be distributed to unitholders, and what minimum share of assets must be completed and rent-generating?',
      options: [
        '50% of NDCF; 50% completed assets',
        '75% of NDCF; 60% completed assets',
        '90% of NDCF; 80% completed and rent/income-generating assets',
        '100% of NDCF; 100% under-construction properties',
      ],
      correctIndex: 2,
      explanation:
        'SEBI (REIT) Regulations, 2014 mandate that ≥80% of REIT asset value be invested in completed and rent/income-generating properties and ≥90% of NDCF be distributed to unitholders.',
      incorrectOptionExplanations: {
        0: '50% thresholds are far below SEBI’s pass-through requirement.',
        1: '75%/60% do not match SEBI’s statutory REIT thresholds.',
        3: 'Under-construction properties are capped at ≤20% alongside cash/liquid instruments.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-fia-3',
      topicId: 'fin-financial-inclusion-alternates',
      subjectId: 'finance',
      question:
        'How does the Hybrid Annuity Model (HAM) used in Indian highway PPPs share funding and traffic revenue risk between the Government and the private concessionaire?',
      options: [
        'Private developer funds 100% of capex and bears 100% of toll traffic risk.',
        'Government provides 40% of project cost during construction in tranches, private developer funds 60% recovered via fixed annuities, and Government retains toll traffic risk.',
        'Government funds 100% of capex upfront and pays zero annuity.',
        'Private developer operates the highway forever without transfer.',
      ],
      correctIndex: 1,
      explanation:
        'HAM combines EPC (40% milestone government construction support) and BOT-Annuity (60% private funding repaid via semi-annual annuities), removing traffic-volume risk from the private concessionaire.',
      incorrectOptionExplanations: {
        0: 'That describes the pure BOT-Toll model, not HAM.',
        2: '100% government upfront capex is the pure EPC contracting model.',
        3: 'HAM contracts carry a fixed concession period (typically 15 years post-construction).',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-fia-4',
      topicId: 'fin-financial-inclusion-alternates',
      subjectId: 'finance',
      question:
        'What is the defining institutional feature of the Trade Receivables Discounting System (TReDS) for MSMEs?',
      options: [
        'MSMEs must pledge residential real estate as collateral before uploading invoices.',
        'It provides "without recourse" financing to MSMEs based on the creditworthiness of the corporate buyer who accepted the invoice.',
        'It is operated solely by SEBI as a stock exchange equity segment.',
        'Only foreign institutional investors are allowed to discount invoices.',
      ],
      correctIndex: 1,
      explanation:
        'On RBI-licensed TReDS platforms, once a corporate/PSU buyer accepts an MSME’s invoice, banks/NBFC-Factors bid to discount it "without recourse" to the MSME seller—meaning default risk rests on the corporate buyer.',
      incorrectOptionExplanations: {
        0: 'TReDS is collateral-free invoice factoring.',
        2: 'TReDS platforms are regulated by RBI under the Payment and Settlement Systems Act, 2007.',
        3: 'Scheduled Commercial Banks and NBFC-Factors serve as financiers on TReDS.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-fia-5',
      topicId: 'fin-financial-inclusion-alternates',
      subjectId: 'finance',
      question:
        'Which instrument was specifically introduced on SEBI’s Social Stock Exchange (SSE) to allow Non-Profit Organizations (NPOs) to raise funds from philanthropic investors without promising financial principal repayment or interest?',
      options: [
        'Perpetual Additional Tier 1 (AT1) Bonds',
        'Zero Coupon Zero Principal (ZCZP) Instruments',
        'Treasury Bills (364-day)',
        'Commercial Paper (CP)',
      ],
      correctIndex: 1,
      explanation:
        'ZCZP instruments are listed on the Social Stock Exchange exclusively by registered NPOs; investors receive measurable social impact rather than coupon interest or principal return.',
      incorrectOptionExplanations: {
        0: 'AT1 bonds are loss-absorbing Basel III regulatory capital instruments issued by banks.',
        2: 'T-Bills are short-term sovereign debt issued by the Government of India.',
        3: 'Commercial Paper is an unsecured corporate money-market borrowing instrument.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Finance', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
