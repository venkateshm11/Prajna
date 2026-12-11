import type { StudyTopic } from '../../types/content';

export const econMonetaryPolicyRbi: StudyTopic = {
  id: 'econ-monetary-policy-rbi',
  subjectId: 'economics',
  unitId: 'econ-u2',
  unitTitle: 'Monetary, Fiscal & Development Policy',
  chapterId: 'econ-c4',
  chapterTitle: 'Monetary Policy, Inflation Targeting & RBI Instruments',
  title: 'Monetary Policy Framework, RBI Instruments, Money Supply & Transmission',
  description:
    'Authoritative Master Topic integrating Macroeconomics, RBI Governance, and Banking Liquidity: Evolution of India’s monetary regime, Flexible Inflation Targeting (RBI Act 1934 Chapter IIIF), MPC rules, Money Supply (M0–M4) & Money Multiplier, LAF corridor (SDF/Repo/MSF), CRR/SLR/OMOs/MSS, transmission channels, EBLR, and structural frictions.',
  syllabusMapping: ['upsc-pre-econ-monetary', 'rbi-p1-ga-monetary', 'rbi-esi-monetary-fiscal'],
  examTags: [
    'UPSC Prelims',
    'UPSC Mains GS III',
    'RBI Grade B Phase I',
    'RBI Grade B ESI',
    'RBI Grade B Finance',
    'SBI PO',
    'IBPS PO',
    'IBPS RRB PO',
  ],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'banking-awareness',
      rationale:
        'CRR, SLR, LAF, SDF, MSF, and EBLR directly govern commercial bank liquidity management, NDTL compliance, and loan pricing.',
    },
    {
      subjectId: 'finance',
      rationale:
        'The Policy Repo Rate anchors short-term money market benchmarks (MIBOR, TREPS, T-Bills) and shapes the sovereign yield curve.',
    },
  ],
  importantFacts: [
    'Section 45ZB of the Reserve Bank of India Act, 1934 (inserted via Finance Act, 2016) establishes the 6-member Monetary Policy Committee (MPC): 3 RBI officials and 3 Central Government nominees.',
    'The RBI Governor is the ex-officio Chairperson of the MPC and exercises a second/casting vote under Section 45ZE in the event of a 3–3 tie.',
    'India’s Flexible Inflation Targeting (FIT) framework targets CPI (Combined) inflation of 4% with a tolerance band of ±2% (2% to 6%).',
    'Under Section 45ZN of the RBI Act, 1934, RBI fails its statutory inflation target if average CPI Combined inflation stays above 6% or below 2% for three consecutive quarters, triggering a written report to the Central Government.',
    'Introduced in April 2022 under Section 17 of the RBI Act, the Standing Deposit Facility (SDF) is an uncollateralized overnight deposit facility that serves as the floor of the Liquidity Adjustment Facility (LAF) corridor.',
    'CRR is mandated under Section 42(1) of the RBI Act, 1934 (zero interest earned by banks), whereas SLR is mandated under Section 24 of the Banking Regulation Act, 1949.',
    'To improve monetary transmission, RBI mandated External Benchmark Lending Rates (EBLR) linked to Repo/T-Bill/FBIL benchmarks for all new floating-rate personal, retail, and MSME loans from October 2019.',
  ],
  sections: [
    {
      id: 'mp-evolution',
      heading: '1. Evolution of India’s Monetary Policy Framework',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'mp-p1',
          text: 'India’s monetary regime evolved across four distinct phases in step with financial liberalization and macro-institutional maturity. Until the mid-1980s, monetary policy largely accommodated fiscal deficits through ad-hoc Treasury Bills (automatic monetization). Following the Sukhamoy Chakravarty Committee (1985), the RBI adopted Monetary Targeting using Broad Money (M3) growth as an intermediate target.',
        },
        {
          id: 'mp-p2',
          text: 'As financial deregulation weakened stable money-demand relationships in the 1990s, Governor Bimal Jalan introduced the Multiple Indicator Approach (1998), tracking interest rates, credit, inflation, fiscal deficits, and exchange rates simultaneously. Finally, acting on the Urjit Patel Committee Report (2014) and the Monetary Policy Framework Agreement (February 2015), Parliament amended the RBI Act, 1934 in 2016 (inserting Chapter IIIF, Sections 45Z to 45ZO) to institute statutory Flexible Inflation Targeting (FIT).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'mp-evolution-timeline',
          title: 'Key Milestones in Indian Monetary Policy Architecture',
          items: [
            {
              yearOrPeriod: '1985',
              event: 'Chakravarty Committee & Monetary Targeting',
              significance:
                'Introduced formal M3 growth targeting alongside administered interest rates and high CRR/SLR.',
            },
            {
              yearOrPeriod: '1994–1997',
              event: 'Abolition of Ad-hoc Treasury Bills',
              significance:
                'Agreements between RBI and Central Government ended automatic monetization of budget deficits, replaced by Ways and Means Advances (WMA) in April 1997.',
            },
            {
              yearOrPeriod: '1998–2014',
              event: 'Multiple Indicator Approach & LAF Introduction (2000)',
              significance:
                'Shifted operating procedure toward short-term interest rates via the Liquidity Adjustment Facility (Narasimham II recommendation).',
            },
            {
              yearOrPeriod: '2014–2016',
              event: 'Urjit Patel Committee & Chapter IIIF RBI Act Amendment',
              significance:
                'Established CPI-Combined (4% ± 2%) as nominal anchor and created the statutory 6-member Monetary Policy Committee (MPC).',
            },
            {
              yearOrPeriod: '2022',
              event: 'Introduction of Standing Deposit Facility (SDF)',
              significance:
                'Replaced fixed-rate Reverse Repo as the effective floor of the LAF corridor without requiring RBI G-Sec collateral.',
            },
          ],
        },
      ],
    },
    {
      id: 'mp-fit-mpc',
      heading: '2. Flexible Inflation Targeting (FIT) & MPC Statutory Architecture',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'mp-p3',
          text: 'Section 45ZA of the RBI Act, 1934 states that the Central Government, in consultation with the RBI, determines the inflation target once every five years. The statutory mandate explicitly recognizes price stability as the primary objective while keeping in mind the objective of growth ("flexible" rather than strict inflation targeting, giving room to look through temporary supply shocks).',
          keyPoint: true,
        },
        {
          id: 'mp-p4',
          text: 'The Monetary Policy Committee (Section 45ZB) comprises six members: three internal RBI members (Governor as ex-officio Chairperson, Deputy Governor in charge of Monetary Policy, and one RBI officer nominated by the Central Board) and three external experts appointed by the Central Government on the recommendation of a Search-cum-Selection Committee.',
        },
      ],
      bulletPoints: [
        'Tenure & Eligibility: External MPC members hold office for four years and are NOT eligible for reappointment (ensuring independence).',
        'Meeting & Quorum: MPC must meet at least four times a year (currently meets bi-monthly, 6 times annually); quorum is 4 members, of whom at least one must be the Governor (or in their absence, the nominated Deputy Governor).',
        'Voting & Transparency: Decisions are taken by majority vote; the Governor exercises a second/casting vote in a tie (Section 45ZE). Minutes of the meeting, including individual votes and reasoning, are published on the 14th day after the decision.',
        'Accountability Failure Clause (Section 45ZN): If average CPI-Combined inflation stays >6% or <2% for three consecutive quarters, RBI must submit a report to the Central Government detailing reasons for failure, remedial actions, and estimated timeframe to return to target.',
      ],
    },
    {
      id: 'mp-money-supply',
      heading: '3. Money Supply Aggregates, High-Powered Money & Money Multiplier',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'mp-p5',
          text: 'Understanding monetary expansion requires distinguishing Reserve Money (M0, or High-Powered Money)—created directly by the Central Bank—from Broad Money (M3)—created jointly by the RBI and commercial banks through fractional-reserve credit creation. On the RBI’s Monetary Aggregates classification (Working Group on Money Supply, Y.V. Reddy Committee 1998), M0, M1, and M3 remain the core measures tracked alongside Liquidity Aggregates (L1, L2, L3, which incorporate post-office deposits and NBFC/FI borrowings).',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'mp-money-formulas',
          title: 'Money Supply Definitions, Money Multiplier & Velocity Identities',
          formulas: [
            {
              name: 'Reserve Money (M0 / High-Powered Money)',
              expression: 'M0 = Currency in Circulation + Bankers’ Deposits with RBI + Other Deposits with RBI',
              variables: 'Monetary base on the liability side of RBI’s balance sheet',
              interpretation:
                'Direct central bank money; increases when RBI buys forex, buys G-Secs (OMO), or lends to banks.',
            },
            {
              name: 'Narrow Money (M1) & Broad Money (M3)',
              expression: 'M1 = Currency with Public + Demand Deposits + Other Deposits with RBI;  M3 = M1 + Time Deposits with Banks',
              variables: 'M2 = M1 + Post Office Savings Deposits; M4 = M3 + Total Post Office Deposits (excl. NSC)',
              interpretation:
                'M1 is the most liquid transaction measure; M3 is the standard measure of aggregate monetary resources.',
            },
            {
              name: 'Money Multiplier (m)',
              expression: 'm = M3 / M0 = (1 + c) / (c + r)',
              variables: 'c = Currency-to-Deposit ratio (C/D), r = Reserve-to-Deposit ratio (CRR + excess reserves)',
              interpretation:
                'Raising CRR (higher r) or higher cash hoarding by public (higher c) reduces the money multiplier and contracts credit creation.',
            },
            {
              name: 'Quantity Theory of Money (Fisher Equation of Exchange)',
              expression: 'M * V = P * Y',
              variables: 'M = money supply, V = income velocity of money, P = price level, Y = real output',
              interpretation:
                'When V and Y are stable near full employment, excess growth in M translates directly into higher P (inflation).',
            },
          ],
        },
      ],
    },
    {
      id: 'mp-instruments',
      heading: '4. Quantitative & Qualitative Instruments of RBI Monetary Policy',
      kind: 'classification',
      paragraphs: [
        {
          id: 'mp-p6',
          text: 'The RBI deploys Quantitative (general) instruments to regulate the overall volume and cost of liquidity, and Qualitative (selective) instruments to steer credit flow across sectors. Under the modern operating framework, the Weighted Average Call Rate (WACR) in the overnight interbank market is the operating target, steered tightly inside the LAF corridor bounded by SDF (floor) and MSF (ceiling).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'rbi-instruments-table',
            caption: 'Comprehensive Toolkit of RBI Monetary Policy Instruments',
            headers: ['Instrument', 'Statutory Basis', 'Operational Mechanism & Liquidity Impact'],
            rows: [
              [
                'Policy Repo Rate',
                'RBI Act, 1934 (MPC)',
                'Rate at which RBI lends overnight funds to banks against eligible SLR/G-Sec collateral; primary policy anchor for the LAF corridor and EBLR loans.',
              ],
              [
                'Standing Deposit Facility (SDF)',
                'Sec 17, RBI Act (introduced April 2022)',
                'Uncollateralized overnight deposit facility for banks at RBI (typically 25 bps below Repo); absorbs surplus liquidity without requiring RBI collateral—forms the floor of LAF.',
              ],
              [
                'Marginal Standing Facility (MSF)',
                'RBI Act, 1934 (2011)',
                'Penal overnight borrowing window (typically 25 bps above Repo) allowing Scheduled Commercial Banks to dip into SLR securities up to prescribed limits—forms the ceiling of LAF.',
              ],
              [
                'VRR & VRRR Auctions',
                'RBI Liquidity Framework',
                'Variable Rate Repo (injects short/term liquidity) and Variable Rate Reverse Repo (absorbs transient/frictional surplus liquidity via market auctions).',
              ],
              [
                'Bank Rate',
                'Sec 49, RBI Act, 1934',
                'Standard long-term rediscount rate (aligned with MSF rate); serves primarily as the penal rate for reserve-requirement shortfalls rather than active liquidity signaling.',
              ],
              [
                'Cash Reserve Ratio (CRR)',
                'Sec 42(1), RBI Act, 1934',
                'Percentage of Net Demand and Time Liabilities (NDTL) banks must hold as cash balances with RBI; earns ZERO interest; direct blunt tool for durable liquidity.',
              ],
              [
                'Statutory Liquidity Ratio (SLR)',
                'Sec 24, Banking Regulation Act, 1949',
                'Percentage of NDTL banks must invest in liquid approved assets (cash, gold, unencumbered G-Secs/SDLs); ensures bank solvency and creates captive sovereign debt demand.',
              ],
              [
                'Open Market Operations (OMO) & Operation Twist',
                'RBI Act, 1934',
                'Outright purchase (injects durable M0 liquidity) or sale (absorbs durable liquidity) of G-Secs; Operation Twist simultaneously buys long-end G-Secs and sells short-end T-Bills to flatten yield curves.',
              ],
              [
                'Market Stabilization Scheme (MSS, 2004)',
                'MoU between GoI & RBI',
                'Issuance of special Government Treasury Bills/dated securities strictly to sterilize large foreign capital inflows; proceeds sit idle in a separate GoI cash account with RBI (not used for fiscal spending).',
              ],
              [
                'Qualitative Tools (Margin, Moral Suasion, PSL)',
                'BR Act, 1949 (Sec 21 / 35A)',
                'LTV/Margin norms on gold/real-estate loans, higher risk weights on unsecured retail credit, Moral Suasion, Credit Rationing, and Priority Sector Lending directives.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'mp-transmission',
      heading: '5. Monetary Policy Stances, Transmission Channels & Benchmark Evolution',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'mp-p7',
          text: 'Monetary policy acts with "long and variable lags" (typically 3–4 quarters in India) through five channels: (1) Interest Rate Channel (repo -> money market -> bank lending/deposit rates -> C and I); (2) Credit / Bank Lending Channel (liquidity tightness alters bank willingness to lend); (3) Asset Price Channel (higher rates lower bond/equity/real-estate valuations via wealth effects); (4) Exchange Rate Channel (higher domestic real interest rates attract capital inflows, appreciating INR and dampening net exports/imported inflation); and (5) Expectations Channel (forward guidance anchors wage-price setting).',
        },
        {
          id: 'mp-p8',
          text: 'MPC Policy Stances signal future rate direction: Accommodative (prepared to expand money supply / cut rates to support growth, ruling out immediate hikes), Neutral (data-dependent flexibility to either cut or hike), Withdrawal of Accommodation (phasing out excess pandemic-era liquidity/low rates), and Tightening / Calibrated Tightening (rate hikes on the table to curb inflation).',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'mp-transmission-flow',
          title: 'Monetary Policy Transmission Mechanism (Repo Rate Hike Example)',
          steps: [
            {
              step: 1,
              title: 'MPC Raises Policy Repo Rate',
              detail:
                'Signals tighter monetary stance; SDF (floor) and MSF (ceiling) shift upward in lockstep around the new Repo Rate.',
            },
            {
              step: 2,
              title: 'Money Market & Bond Yields Reprice',
              detail:
                'WACR, TREPS, T-Bill, and corporate bond yields move higher as RBI aligns system liquidity.',
            },
            {
              step: 3,
              title: 'Bank Lending & Deposit Rates Adjust',
              detail:
                'External Benchmark Lending Rates (EBLR) reprice immediately (within 3 months for existing floating loans), while MCLR and term-deposit rates follow with a lag.',
            },
            {
              step: 4,
              title: 'Aggregate Demand & Inflation Expectations Moderate',
              detail:
                'Higher borrowing costs temper leveraged consumption and capex while stronger INR/anchored expectations contain CPI inflation.',
            },
          ],
        },
      ],
      callout: {
        title: 'Evolution of Bank Loan Pricing Benchmarks in India',
        body: 'BPLR (2003, opaque, allowed sub-BPLR corporate lending) -> Base Rate (2010, minimum floor based on average cost of funds) -> MCLR (April 2016, Marginal Cost of Funds based Lending Rate, still lagged due to sticky deposit costs) -> EBLR (October 2019, mandated linking of new floating retail & MSME loans directly to Repo Rate, 3/6-month T-Bills, or FBIL market benchmarks for rapid pass-through).',
        variant: 'exam-tip',
      },
    },
    {
      id: 'mp-challenges',
      heading: '6. Structural Frictions & Limitations of Monetary Policy',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'mp-p9',
          text: 'Despite institutional modernization under FIT and EBLR, monetary policy in an emerging economy like India faces significant structural constraints:',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Supply-Shock Dominance in CPI: Food & Beverages (45.86%) and Fuel & Light (6.84%) comprise over half of CPI-Combined; interest rate hikes cannot grow onions or lower global crude prices, though persistent food shocks risk spilling into core expectations.',
        'Deposit Rate Stickiness & Small Savings Competition: Banks rely heavily on fixed-rate retail term deposits (which reprice slowly) and compete with government-administered Small Savings Schemes (PPF, Sukanya Samriddhi, NSC), limiting downward rate transmission during easing cycles.',
        'Large Informal Credit & Cash Economy: Informal moneylenders and cash transactions sit partially outside formal repo-linked transmission.',
        'Liquidity Trap & Risk Aversion: During severe downturns, even near-zero rates may fail to spur private borrowing if corporate balance sheets are over-leveraged and banks suffer elevated NPAs.',
        'Impossible Trinity (Trilemma): Managing exchange rate volatility while maintaining open capital flows constrains completely autonomous domestic interest rate policy, requiring sterilized FX intervention (OMO/MSS).',
      ],
    },
    {
      id: 'mp-summary',
      heading: '7. Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'mp-p10',
          text: 'Consolidate statutory sections, corridor ordering, and liquidity direction for rapid Prelims and RBI Phase I/II recall:',
        },
      ],
      bulletPoints: [
        'LAF Corridor Order (lowest to highest rate): SDF < Policy Repo Rate < MSF (= Bank Rate).',
        'MPC = 6 members (3 RBI + 3 Govt), 4% ± 2% CPI-C target, Governor has casting vote, failure = 3 consecutive quarters outside 2%–6%.',
        'CRR (Sec 42(1) RBI Act) = cash only with RBI, zero interest; SLR (Sec 24 BR Act) = cash/gold/G-Secs with bank, earns yield.',
        'To curb inflation (Hawkish / Tightening): Raise Repo/SDF/MSF, raise CRR/SLR, sell G-Secs via OMO, run VRRR auctions.',
        'To fight recession (Dovish / Accommodative): Cut Repo/SDF/MSF, lower CRR/SLR, buy G-Secs via OMO, conduct VRR/LTRO.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-mp-rbiact',
      title: 'The Reserve Bank of India Act, 1934 (Chapter IIIF — Monetary Policy)',
      institution: 'Reserve Bank of India / Ministry of Law and Justice',
      chapterOrDocument: 'Sections 17, 42, 45Z–45ZO, and 49',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mp-rbi-report',
      title: 'Report of the Expert Committee to Revise and Strengthen the Monetary Policy Framework (Urjit Patel Committee)',
      institution: 'Reserve Bank of India (2014)',
      chapterOrDocument: 'Recommendations on Flexible Inflation Targeting, CPI Anchor & MPC',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mp-laf',
      title: 'Revised Liquidity Management Framework & Master Directions on CRR/SLR and EBLR',
      institution: 'Reserve Bank of India',
      chapterOrDocument: 'Monetary Policy Department Operational Circulars (2019–2022)',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-econ-mp-1',
      topicId: 'econ-monetary-policy-rbi',
      subjectId: 'economics',
      question:
        'Under the amended Reserve Bank of India Act, 1934, when is the RBI deemed to have failed to meet its statutory inflation target?',
      options: [
        'If WPI inflation exceeds 6% in any single month',
        'If average CPI Combined inflation stays above 6% or below 2% for three consecutive quarters',
        'If Repo Rate remains unchanged for four consecutive MPC meetings',
        'If fiscal deficit exceeds 4% of GDP in a financial year',
      ],
      correctIndex: 1,
      explanation:
        'Under Section 45ZN of the RBI Act, 1934 and Government notification, the RBI fails to meet the target if average CPI Combined inflation is >6% or <2% for any three consecutive quarters, triggering a mandatory accountability report to the Central Government.',
      incorrectOptionExplanations: {
        0: 'The statutory target is defined over CPI Combined (not WPI) and evaluated over three consecutive quarters rather than a single month.',
        2: 'MPC rate pauses do not constitute a statutory failure; only inflation outcomes breaching the 2%–6% band for three consecutive quarters do.',
        3: 'Fiscal deficit limits fall under the FRBM Act, 2003 (Ministry of Finance), not the RBI’s inflation target.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'RBI Grade B ESI', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-mp-2',
      topicId: 'econ-monetary-policy-rbi',
      subjectId: 'economics',
      question:
        'What key operational advantage does the Standing Deposit Facility (SDF) provide to the RBI compared to the fixed-rate Reverse Repo?',
      options: [
        'SDF allows banks to borrow uncollateralized funds from RBI at zero interest.',
        'SDF absorbs overnight surplus liquidity from banks without requiring RBI to pledge government securities as collateral.',
        'SDF counts toward the bank’s Cash Reserve Ratio (CRR) requirement.',
        'SDF is available only to Regional Rural Banks and NBFCs.',
      ],
      correctIndex: 1,
      explanation:
        'Unlike Reverse Repo (which requires RBI to transfer G-Secs as collateral to banks), SDF allows RBI to absorb excess liquidity without collateral constraints, serving as the floor of the LAF corridor.',
      incorrectOptionExplanations: {
        0: 'SDF is a deposit facility for banks to park surplus funds with RBI (earning interest), not a borrowing facility.',
        2: 'Balances placed under SDF do NOT count toward CRR, though they are eligible for SLR calculation if specified/as overnight RBI balances? Actually SDF balances are an uncollateralized deposit at RBI and do NOT count toward CRR (CRR is strictly cash balance maintained under Sec 42).',
        3: 'SDF is available to all LAF-eligible Scheduled Commercial Banks, not restricted to RRBs/NBFCs.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Finance', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-mp-3',
      topicId: 'econ-monetary-policy-rbi',
      subjectId: 'economics',
      question:
        'Which statutory provision mandates Scheduled Commercial Banks in India to maintain the Statutory Liquidity Ratio (SLR)?',
      options: [
        'Section 42 of the RBI Act, 1934',
        'Section 24 of the Banking Regulation Act, 1949',
        'Section 45ZB of the RBI Act, 1934',
        'Section 138 of the Negotiable Instruments Act, 1881',
      ],
      correctIndex: 1,
      explanation:
        'SLR is mandated under Section 24 of the Banking Regulation Act, 1949, whereas CRR is mandated under Section 42(1) of the RBI Act, 1934.',
      incorrectOptionExplanations: {
        0: 'Section 42 of the RBI Act, 1934 governs the Cash Reserve Ratio (CRR).',
        2: 'Section 45ZB of the RBI Act establishes the Monetary Policy Committee (MPC).',
        3: 'Section 138 of the Negotiable Instruments Act deals with dishonour of cheques.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Phase I', 'SBI PO', 'IBPS PO', 'IBPS RRB PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-mp-4',
      topicId: 'econ-monetary-policy-rbi',
      subjectId: 'economics',
      question:
        'In the event of a 3–3 tie during a vote on the Policy Repo Rate in the Monetary Policy Committee (MPC), how is the decision resolved?',
      options: [
        'The decision is referred to the Union Finance Minister.',
        'The status quo rate automatically continues.',
        'The RBI Governor, as ex-officio Chairperson, exercises a second or casting vote.',
        'The senior-most external member casts an additional vote.',
      ],
      correctIndex: 2,
      explanation:
        'Section 45ZE of the RBI Act, 1934 grants the Chairperson of the MPC (the RBI Governor) a second or casting vote in the event of equality of votes.',
      incorrectOptionExplanations: {
        0: 'The Union Finance Minister has no voting or tie-breaking role in MPC decisions.',
        1: 'The Act resolves ties through the Chairperson’s casting vote rather than defaulting to status quo.',
        3: 'External members hold one regular vote each and have no casting vote.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-mp-5',
      topicId: 'econ-monetary-policy-rbi',
      subjectId: 'economics',
      question:
        'If the public decides to hold a larger fraction of its money in physical cash (increasing the currency-to-deposit ratio c), while the Reserve Money (M0) and reserve ratio (r) remain unchanged, what happens to the Money Multiplier and Broad Money (M3)?',
      options: [
        'Both the Money Multiplier and Broad Money (M3) increase.',
        'Both the Money Multiplier and Broad Money (M3) decrease.',
        'The Money Multiplier increases, but M3 decreases.',
        'Neither the Money Multiplier nor M3 is affected.',
      ],
      correctIndex: 1,
      explanation:
        'Since m = (1 + c) / (c + r) and r < 1, an increase in the currency-to-deposit ratio (c) drains high-powered cash out of bank vaults, reducing commercial banks’ ability to create credit deposits and lowering both the money multiplier and M3.',
      incorrectOptionExplanations: {
        0: 'Higher cash hoarding reduces deposit mobilization and bank credit creation, shrinking m and M3.',
        2: 'Because M3 = m × M0 and M0 is constant, m and M3 move in the same direction.',
        3: 'Currency-to-deposit preference is a direct determinant of the banking system’s deposit-creation multiplier.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI', 'RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
