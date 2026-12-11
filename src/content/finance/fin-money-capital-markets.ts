import type { StudyTopic } from '../../types/content';

export const finMoneyCapitalMarkets: StudyTopic = {
  id: 'fin-money-capital-markets',
  subjectId: 'finance',
  unitId: 'fin-u1',
  unitTitle: 'Financial System, Markets & Instruments',
  chapterId: 'fin-c2',
  chapterTitle: 'Money Market Instruments, Capital Markets & SEBI',
  title: 'Money Markets, Capital Markets & SEBI Regulatory Architecture',
  description:
    'Comprehensive textbook guide to India’s Money Markets (Call/Notice/Term Money, T-Bills, CMBs, CPs, CDs, Repo/TREPS), money market yield math, Capital Markets (Primary IPO/QIP/Rights & Secondary NSE/BSE microstructure, T+1 settlement), and SEBI’s quasi-legislative, executive, and judicial powers.',
  syllabusMapping: ['rbi-fin-markets'],
  examTags: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO', 'IBPS PO', 'UPSC Prelims'],
  difficulty: 'intermediate',
  estimatedMinutes: 42,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale: 'Money market overnight rates (MIBOR, TREPS) serve as the operating target of RBI’s Monetary Policy Committee.',
    },
    {
      subjectId: 'banking-awareness',
      rationale: 'Banks use T-Bills for SLR compliance, CDs for wholesale funding, and ASBA for primary equity applications.',
    },
  ],
  importantFacts: [
    'Money markets trade short-term debt claims with original maturity up to 1 year (regulated primarily by RBI), whereas Capital markets mobilize medium-to-long-term equity and debt >1 year (regulated by SEBI).',
    'In the interbank money market, Call Money is overnight (1 day), Notice Money is 2–14 days, and Term Money is 15 days to 1 year.',
    'Treasury Bills (91-day, 182-day, 364-day) and Cash Management Bills (<91 days) are zero-coupon sovereign discount instruments issued ONLY by the Central Government; State Governments issue dated State Government Securities (SGS/SDLs), never T-Bills.',
    'Commercial Paper (CP, unsecured corporate promissory note, 7 days–1 year) and Certificates of Deposit (CD, negotiable bank/AIFI instrument) carry a minimum denomination of ₹5 lakh and multiples thereof.',
    'TREPS (Tri-Party Repo Dealing System), operated by CCIL since November 2018 (replacing CBLO), provides collateralized short-term borrowing across banks, mutual funds, and insurers.',
    'SEBI was established in 1988 and granted statutory status via the SEBI Act, 1992; it exercises quasi-legislative, quasi-executive, and quasi-judicial powers, with appeals lying before the Securities Appellate Tribunal (SAT).',
    'India transitioned fully to T+1 equity settlement in January 2023 and introduced optional T+0 same-day settlement beta for select stocks in 2024, alongside T+3 IPO listing timelines.',
  ],
  sections: [
    {
      id: 'mcm-intro',
      heading: '1. Architecture of Money Markets vs Capital Markets',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'mcm-p1',
          text: 'Financial markets bifurcate along the maturity spectrum of claims traded. The Money Market handles short-term debt instruments with an original maturity of one year or less, functioning as the liquidity management hub for commercial banks, corporates, mutual funds, and the sovereign. Because money market rates anchor the short end of the yield curve, RBI regulates core money market segments (under Section 45U–45W of the RBI Act, 1934) as the primary transmission channel of monetary policy.',
          keyPoint: true,
        },
        {
          id: 'mcm-p2',
          text: 'The Capital Market facilitates long-term capital formation (>1 year maturity) by issuing ownership claims (equity shares, preference shares) and long-dated credit claims (corporate debentures, municipal bonds, G-Secs). While Government Securities (G-Secs) are regulated by RBI under the Government Securities Act, 2006, corporate equity and debt issuance, mutual funds, and secondary stock exchanges are regulated by SEBI under the SEBI Act, 1992 and the Securities Contracts (Regulation) Act (SCRA), 1956.',
        },
      ],
    },
    {
      id: 'mcm-mm-instruments',
      heading: '2. Money Market Instruments in India: Tenor, Issuers & Prudential Rules',
      kind: 'classification',
      paragraphs: [
        {
          id: 'mcm-p3',
          text: 'Money market instruments are predominantly wholesale, high-credit-quality, and issued in dematerialized form. Understanding exact eligibility, collateral status, and tenor boundaries is critical for both RBI Grade B objective and descriptive papers.',
        },
      ],
      subtopics: [
        {
          id: 'mcm-sub-call',
          heading: 'A. Call, Notice & Term Money vs Repo & TREPS',
          paragraphs: [
            {
              id: 'mcm-p4',
              text: 'Call (1 day), Notice (2–14 days), and Term (15 days–1 year) Money are uncollateralized interbank lending facilities traded on CCIL’s NDS-CALL platform; the Weighted Average Call Rate (WACR) serves as the operational target of RBI’s monetary policy. Because unsecured exposure carries counterparty risk, RBI sets prudential borrowing and lending caps as percentages of capital funds. By contrast, Market Repo and TREPS (Tri-Party Repo) are collateralized against Government Securities, permitting broader participation by mutual funds, insurance companies, and corporates at rates close to the SDF floor.',
            },
          ],
        },
        {
          id: 'mcm-sub-tbill-cp-cd',
          heading: 'B. Sovereign Bills (T-Bills & CMBs) vs Private Paper (CP & CD)',
          paragraphs: [
            {
              id: 'mcm-p5',
              text: 'Treasury Bills (91-day, 182-day, 364-day) are zero-coupon sovereign debt issued via RBI auctions in minimum multiples of ₹10,000, while Cash Management Bills (CMBs, introduced 2010) have maturities under 91 days to bridge temporary cash-flow mismatches of the Central Government. Commercial Paper (CP) is an unsecured money-market promissory note issued by corporates, Primary Dealers, and AIFIs (minimum ₹5 lakh; tenor 7 days–1 year; minimum credit rating A3). Certificates of Deposit (CD) are issued by Scheduled Commercial Banks (excluding RRBs and LABs) for 7 days–1 year and by AIFIs for 1–3 years (minimum ₹5 lakh); banks cannot buy back their own CDs prematurely or lend against them.',
            },
          ],
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'mcm-money-market-table',
            caption: 'Comprehensive Matrix of Indian Money Market Instruments',
            headers: ['Instrument', 'Eligible Issuers / Participants', 'Tenor & Denomination', 'Collateral & Regulatory Nuances'],
            rows: [
              [
                'Call / Notice / Term Money',
                'Scheduled Commercial & Co-op Banks, Primary Dealers (PDs)',
                'Call: 1 day; Notice: 2–14 days; Term: 15 days–1 yr',
                'Uncollateralized; traded on NDS-CALL; WACR is RBI’s monetary policy operating target.',
              ],
              [
                'Treasury Bills (T-Bills)',
                'Central Government only (via RBI auctions)',
                '91, 182, 364 days; Min ₹10,000 & multiples',
                'Zero-coupon discount paper; risk-free sovereign; eligible for bank SLR and repo.',
              ],
              [
                'Cash Management Bills (CMBs)',
                'Central Government (for temporary cash mismatches)',
                'Less than 91 days',
                'Non-standard short-tenor discount bills; SLR-eligible.',
              ],
              [
                'Commercial Paper (CP)',
                'Corporates, PDs, AIFIs (tangible net worth & credit-rating norms)',
                '7 days to 1 year; Min ₹5 lakh & multiples',
                'Unsecured promissory note; requires min A3 rating; regulated under RBI Master Directions.',
              ],
              [
                'Certificate of Deposit (CD)',
                'SCBs (excl. RRBs/LABs) & AIFIs',
                'Banks: 7 days–1 yr; AIFIs: 1–3 yrs; Min ₹5 lakh',
                'Negotiable demat receipt; subject to CRR/SLR for banks; no bank loans against own CDs.',
              ],
              [
                'TREPS (Tri-Party Repo)',
                'Banks, MFs, Insurers, Corporates via CCIL',
                'Overnight to 1 year',
                'Collateralized by G-Secs; CCIL acts as central counterparty & tri-party collateral agent.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'mcm-mm-math',
      heading: '3. Money Market Pricing & Yield Conventions',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'mcm-p6',
          text: 'Unlike dated coupon-bearing bonds, money market securities such as T-Bills, CMBs, CPs, and CDs are issued at a discount to face value (typically ₹100 for T-Bills) and redeemed at par on maturity. Analysts must distinguish between the Money Market Yield (Actual/365 in India for T-Bills), Bank Discount Yield (360-day convention in US markets), and Bond Equivalent Yield when comparing returns across maturities.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'mcm-yield-formulas',
          title: 'Money Market Pricing & Annualized Yield Formulas',
          formulas: [
            {
              name: 'Discount Instrument Price (T-Bill / CP)',
              expression: 'P = F / [1 + (r × t / 365)]',
              variables: 'P = Issue/Market Price, F = Face Value (₹100), r = Annualized yield, t = Days to maturity',
              interpretation: 'Indian T-Bill auctions compute price using 365-day year convention.',
            },
            {
              name: 'Annualized Money Market Yield (India)',
              expression: 'Y = [(F − P) / P] × (365 / t) × 100',
              variables: 'F − P = Discount earned; denominator is purchase price P',
              interpretation: 'Measures true simple annualized return on invested capital P.',
            },
            {
              name: 'Bank Discount Yield (US T-Bill Convention)',
              expression: 'BDY = [(F − P) / F] × (360 / t) × 100',
              variables: 'Uses Face Value F in denominator and 360-day year',
              interpretation: 'Understates true effective yield because F > P and 360 < 365.',
            },
            {
              name: 'Effective Annual Yield (EAY)',
              expression: 'EAY = (1 + (F − P)/P)^(365/t) − 1',
              variables: 'Compounds the holding-period return over a 365-day year',
              interpretation: 'Used to compare compounding instruments across differing tenors.',
            },
          ],
        },
      ],
      callout: {
        title: 'Worked Numerical Example: 91-Day T-Bill Yield',
        body: 'Suppose a 91-day T-Bill of face value ₹100 is auctioned at ₹98.35. Discount = ₹1.65. Annualized Yield = (1.65 / 98.35) × (365 / 91) × 100 = 0.016777 × 4.01099 × 100 ≈ 6.73% p.a.',
        variant: 'concept',
      },
    },
    {
      id: 'mcm-primary-market',
      heading: '4. Primary Capital Market: Issuance Channels & Book-Building',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'mcm-p7',
          text: 'The Primary Market enables issuers to raise fresh long-term capital (or existing promoters/PE investors to divest holdings) through regulated disclosures under SEBI (Issue of Capital and Disclosure Requirements — ICDR) Regulations, 2018. Capital is mobilized via Public Issues (Initial Public Offerings — IPOs, and Follow-on Public Offers — FPOs), Offer for Sale (OFS) on exchange windows, Rights Issues (pro-rata offer to existing shareholders), Preferential Allotments, and Qualified Institutional Placements (QIPs — fast-track private placement to Qualified Institutional Buyers).',
          keyPoint: true,
        },
        {
          id: 'mcm-p8',
          text: 'Modern Indian IPOs predominantly utilize Book Building, where the issuer and Book Running Lead Managers (BRLMs) set a Price Band (floor price to cap price, capped at 105%–120% width) and investors bid across price-quantity pairs. Mandatory ASBA (Application Supported by Blocked Amount) ensures funds remain blocked in the investor’s bank account (including via UPI for retail investors up to ₹5 lakh) until allotment is finalized, eliminating refund delays and float misuse.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'mcm-ipo-flowchart',
          title: 'Primary Market IPO Book-Building & T+3 Listing Lifecycle',
          steps: [
            {
              step: 1,
              title: 'DRHP Filing & SEBI Observation',
              detail: 'Issuer files Draft Red Herring Prospectus (DRHP) via BRLMs; SEBI reviews disclosures and issues observations.',
            },
            {
              step: 2,
              title: 'RHP & Anchor Allocation',
              detail: 'Red Herring Prospectus (RHP) announces price band; Anchor Investors (QIB sub-category) bid 1 day prior with lock-in.',
            },
            {
              step: 3,
              title: 'ASBA / UPI Bidding Window',
              detail: 'QIBs (≥50% typically), NIIs (15%), and Retail Investors (35%) bid; funds remain blocked via ASBA/UPI.',
            },
            {
              step: 4,
              title: 'Cut-Off Price Discovery & Allotment',
              detail: 'Issue closes (T); BRLMs & issuer discover market-clearing Cut-Off Price; Registrar finalizes proportionate/lottery allotment.',
            },
            {
              step: 5,
              title: 'Demat Credit & T+3 Exchange Listing',
              detail: 'Shares credited to NSDL/CDSL demat accounts, unblocked funds released, and secondary trading commences on T+3.',
            },
          ],
        },
      ],
    },
    {
      id: 'mcm-secondary-market',
      heading: '5. Secondary Capital Market: Exchanges, Indices & Settlement',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'mcm-p9',
          text: 'The Secondary Market (NSE, BSE, MSEI) converts illiquid long-term corporate commitments into liquid financial assets through continuous anonymous electronic order-book matching (price–time priority). Benchmark indices—BSE SENSEX (30 free-float weighted large-cap stocks) and NSE NIFTY 50 (50 free-float weighted stocks across sectors)—track aggregate market sentiment using Free-Float Market Capitalization methodology, which excludes locked-in promoter holdings.',
        },
        {
          id: 'mcm-p10',
          text: 'Post-trade clearing and settlement are guaranteed by Clearing Corporations (NSE Clearing Ltd, ICCL) acting as Central Counterparties (CCPs) that interpose between buyer and seller via novation, backed by Core Settlement Guarantee Funds (Core SGF) and real-time VaR + Extreme Loss Margins. India moved from T+2 to T+1 rolling settlement across all equities by January 2023 and piloted optional T+0 same-day settlement in 2024—dramatically shrinking counterparty settlement risk and freeing working capital.',
        },
      ],
      bulletPoints: [
        'Circuit Breakers & Price Bands: Index-wide market halts trigger at 10%, 15%, and 20% movement in SENSEX/NIFTY to curb panic herding.',
        'Depositories (NSDL & CDSL): Governed by the Depositories Act, 1996, holding securities electronically via Depository Participants (DPs) to eliminate bad delivery and forgery.',
        'Securities Transaction Tax (STT) & Capital Gains: Direct transaction levy on exchange trades alongside Short-Term and Long-Term Capital Gains taxation.',
      ],
    },
    {
      id: 'mcm-sebi-framework',
      heading: '6. Statutory Mandate, Powers & Regulations of SEBI',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'mcm-p11',
          text: 'Originally created as a non-statutory body in April 1988 (replacing the Controller of Capital Issues), SEBI was conferred autonomous statutory status by the SEBI Act, 1992 (following the Harshad Mehta securities scam). Its preamble mandates a triad of duties: protecting the interests of investors in securities, promoting the development of the securities market, and regulating the securities market.',
          keyPoint: true,
        },
        {
          id: 'mcm-p12',
          text: 'SEBI uniquely combines three governmental powers within a specialized tribunal-supervised architecture: (1) Quasi-Legislative (drafting binding regulations such as ICDR, LODR, Prohibition of Insider Trading — PIT, Prohibition of Fraudulent and Unfair Trade Practices — PFUTP, and Substantial Acquisition of Shares and Takeovers — SAST); (2) Quasi-Executive (market surveillance, forensic audits, search/seizure with magistrate approval, and disgorgement of unlawful gains); and (3) Quasi-Judicial (passing adjudication orders, imposing monetary penalties under Chapter VIA, and debarring entities).',
        },
        {
          id: 'mcm-p13',
          text: 'Under Section 15T of the SEBI Act, 1992, any person aggrieved by a SEBI or Adjudicating Officer order may appeal within 45 days to the Securities Appellate Tribunal (SAT), and subsequently on questions of law to the Supreme Court of India (Section 15Z). Investor grievances against listed companies and intermediaries are routed through SEBI’s centralized web portal SCORES (SEBI Complaints Redress System) and the SMART ODR (Online Dispute Resolution) platform.',
        },
      ],
    },
    {
      id: 'mcm-participants',
      heading: '7. Institutional Participants, Corporate Bonds & Retail G-Sec Access',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'mcm-p14',
          text: 'Beyond retail investors, market liquidity relies on Mutual Funds (SEBI Mutual Funds Regulations, 1996 — pooling retail savings into Equity, Debt, Hybrid, Index, and ETF schemes), Foreign Portfolio Investors (FPIs, unified under SEBI FPI Regulations, 2019 across Category I sovereign/regulated funds and Category II others), Alternative Investment Funds (AIFs: Category I VC/infra, Category II PE/debt, Category III hedge funds), and Qualified Institutional Buyers (QIBs).',
        },
        {
          id: 'mcm-p15',
          text: 'To deepen India’s corporate debt market and diversify away from bank credit, SEBI and RBI introduced electronic Request for Quote (RFQ) platforms on exchanges for corporate bond transparency, mandated large corporates to raise 25% of incremental long-term borrowings via debt securities, lowered corporate bond face values on private placements from ₹10 lakh to ₹1 lakh (and ₹10,000 for select issuances), and launched the RBI Retail Direct Scheme (2021) allowing individuals to buy T-Bills, G-Secs, SGBs, and Floating Rate Savings Bonds directly at zero fee.',
        },
      ],
    },
    {
      id: 'mcm-challenges',
      heading: '8. Market Vulnerabilities & Regulatory Challenges',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'mcm-p16',
          text: 'First, while equity derivatives (Index Options) turnover in India surged globally, SEBI’s 2024 empirical studies documented that over 90% of individual F&O traders incurred net losses—prompting tighter contract sizing, weekly expiry rationalization, and upfront option premium collection to curb retail speculative excess.',
        },
        {
          id: 'mcm-p17',
          text: 'Second, secondary liquidity in corporate bonds remains concentrated in AAA/AA+ short-tenor private placements rather than lower-rated infrastructure debt. Third, combating front-running by institutional dealers, unregistered "finfluencers" offering misleading advice, and cross-border dark-pool or encrypted insider-trading rings requires continuous AI-driven surveillance and strict disgorgement enforcement.',
        },
      ],
    },
    {
      id: 'mcm-summary',
      heading: '9. High-Yield Exam Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'mcm-p18',
          text: 'Keep the RBI–SEBI demarcation sharp: RBI regulates money markets (Call/Notice/Term, T-Bills, CMBs, CPs, CDs, Repo/TREPS) and G-Secs; SEBI regulates equity/corporate-debt primary and secondary markets, Mutual Funds, AIFs, FPIs, and Commodity Derivatives. Memorize exact minimum denominations (₹5 lakh for CP/CD; ₹10,000 for T-Bills), maturity windows (1 day / 2–14 days / 15 days–1 yr), yield formulas, ASBA/T+1/T+3 mechanics, and SEBI’s quasi-judicial SAT appellate pathway.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-mcm-rbi-mm',
      title: 'Master Direction – Reserve Bank of India (Commercial Paper and Non-Convertible Debentures) & Call, Notice and Term Money Markets Directions',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Financial Markets Regulation Department Master Directions',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mcm-sebi-act',
      title: 'Securities and Exchange Board of India Act, 1992 & SEBI (ICDR) / (LODR) Regulations',
      institution: 'Securities and Exchange Board of India (SEBI)',
      chapterOrDocument: 'Section 11 (Powers & Functions) and Section 15T (Appeals to SAT)',
      url: 'https://www.sebi.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mcm-ccil',
      title: 'TREPS (Tri-Party Repo Dealing System) & Clearing Mechanisms',
      institution: 'Clearing Corporation of India Ltd (CCIL)',
      chapterOrDocument: 'Money Market Operations & Tri-Party Repo Framework',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-fin-mk-1',
      topicId: 'fin-money-capital-markets',
      subjectId: 'finance',
      question:
        'Which of the following statements regarding Treasury Bills (T-Bills) and Cash Management Bills (CMBs) in India is INCORRECT?',
      options: [
        'T-Bills are issued in standard tenors of 91 days, 182 days, and 364 days.',
        'Both T-Bills and CMBs are zero-coupon securities issued at a discount and redeemed at face value.',
        'State Governments regularly issue 91-day Treasury Bills alongside the Central Government.',
        'T-Bills qualify as eligible assets for commercial banks’ Statutory Liquidity Ratio (SLR).',
      ],
      correctIndex: 2,
      explanation:
        'Only the Government of India issues Treasury Bills and Cash Management Bills; State Governments raise market borrowings through dated State Government Securities (SGS / SDLs), never T-Bills.',
      incorrectOptionExplanations: {
        0: '91-day, 182-day, and 364-day are the three active T-Bill tenors auctioned by RBI.',
        1: 'Both instruments carry no periodic coupon and return face value at maturity.',
        3: 'Unencumbered T-Bills are SLR-eligible sovereign securities under Section 24 of the BR Act, 1949.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-mk-2',
      topicId: 'fin-money-capital-markets',
      subjectId: 'finance',
      question:
        'Under RBI Master Directions on Certificates of Deposit (CDs), which of the following rules applies to Scheduled Commercial Banks issuing CDs?',
      options: [
        'CDs can be issued in minimum denominations of ₹1 lakh with a maximum tenor of 5 years for banks.',
        'Banks are permitted to grant term loans to customers against the security of their own CDs.',
        'CDs are issued in dematerialized form in minimum denominations of ₹5 lakh, and banks cannot grant loans against CDs or buy back their own CDs prematurely.',
        'Regional Rural Banks (RRBs) are the largest issuers of negotiable CDs.',
      ],
      correctIndex: 2,
      explanation:
        'Banks can issue CDs for 7 days to 1 year (AIFIs 1–3 years) in minimum ₹5 lakh denominations and multiples; RBI prohibits banks from lending against CDs or buying back their own CDs before maturity (except under specific market-repo/secondary rules).',
      incorrectOptionExplanations: {
        0: 'Minimum denomination is ₹5 lakh (not ₹1 lakh), and bank CD maturity is capped at 1 year.',
        1: 'Banks are strictly barred from granting loans against CDs.',
        3: 'RRBs and Local Area Banks (LABs) are excluded from issuing CDs.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'IBPS PO', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-mk-3',
      topicId: 'fin-money-capital-markets',
      subjectId: 'finance',
      question:
        'A 182-day Treasury Bill with a face value of ₹100 is purchased at ₹96.50. Using the Indian 365-day money market yield convention, what is its approximate annualized yield?',
      options: ['3.63%', '7.02%', '7.27%', '6.50%'],
      correctIndex: 2,
      explanation:
        'Annualized Yield = [(100 − 96.50) / 96.50] × (365 / 182) × 100 = (3.50 / 96.50) × 2.00549 × 100 = 0.036269 × 2.00549 × 100 ≈ 7.27%.',
      incorrectOptionExplanations: {
        0: '3.63% is only the 182-day holding-period return without annualizing by (365/182).',
        1: '7.02% results from dividing the discount by Face Value ₹100 instead of purchase price ₹96.50.',
        3: '6.50% does not match the discount-to-price annualized ratio.',
      },
      difficulty: 'advanced',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-mk-4',
      topicId: 'fin-money-capital-markets',
      subjectId: 'finance',
      question:
        'In Indian primary capital markets, what is the core investor-protection function of the ASBA (Application Supported by Blocked Amount) mechanism?',
      options: [
        'It guarantees minimum 20% listing gains to retail IPO applicants.',
        'It keeps application money blocked in the applicant’s own bank account until allotment is finalized, debiting only for shares allotted.',
        'It allows companies to list shares without filing a Red Herring Prospectus.',
        'It waives Securities Transaction Tax for Qualified Institutional Buyers.',
      ],
      correctIndex: 1,
      explanation:
        'ASBA ensures investor funds remain in their interest-bearing bank account (blocked via lien/UPI mandate) and are debited only to the extent of successful allotment, preventing intermediary misuse of float funds.',
      incorrectOptionExplanations: {
        0: 'ASBA is a payment/blocking mechanism and offers no return guarantee.',
        2: 'Book-built public issues still require DRHP/RHP disclosures under SEBI ICDR Regulations.',
        3: 'ASBA has no connection to STT exemptions.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Finance', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-mk-5',
      topicId: 'fin-money-capital-markets',
      subjectId: 'finance',
      question:
        'Which institution acts as the tri-party agent and central counterparty for TREPS (Tri-Party Repo Dealing System), and what instrument did TREPS replace in 2018?',
      options: [
        'NSDL; replaced Commercial Paper',
        'CCIL; replaced CBLO (Collateralized Borrowing and Lending Obligation)',
        'NPCI; replaced Call Money',
        'BSE; replaced Participatory Notes',
      ],
      correctIndex: 1,
      explanation:
        'Clearing Corporation of India Ltd (CCIL) acts as the tri-party agent and central counterparty for TREPS, which replaced CBLO in November 2018 to align with international tri-party repo standards.',
      incorrectOptionExplanations: {
        0: 'NSDL is a securities depository; Commercial Paper remains an active corporate debt instrument.',
        2: 'NPCI runs retail payment rails, and Call Money continues alongside TREPS.',
        3: 'BSE is a stock exchange, and Participatory Notes are offshore derivative instruments.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
