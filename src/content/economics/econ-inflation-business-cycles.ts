import type { StudyTopic } from '../../types/content';

export const econInflationBusinessCycles: StudyTopic = {
  id: 'econ-inflation-business-cycles',
  subjectId: 'economics',
  unitId: 'econ-u1',
  unitTitle: 'Foundations, National Income & Inflation',
  chapterId: 'econ-c3',
  chapterTitle: 'Inflation, Deflation & Business Cycles',
  title: 'Inflation, Deflation, Price Indices (CPI/WPI), Phillips Curve & Business Cycles',
  description:
    'In-depth analysis of inflation types and causes, CPI vs WPI vs IIP vs GDP Deflator, Fisher equation and real interest rates, distributional impacts, Phillips Curve and NAIRU, and phases and indicators of business cycles.',
  syllabusMapping: ['upsc-pre-econ-monetary', 'rbi-p1-ga-monetary', 'rbi-esi-monetary-fiscal'],
  examTags: [
    'UPSC Prelims',
    'UPSC Mains GS III',
    'RBI Grade B Phase I',
    'RBI Grade B ESI',
    'SBI PO',
    'IBPS PO',
    'IBPS RRB PO',
  ],
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'banking-awareness',
      rationale:
        'Inflation erodes real deposit returns and drives MPC repo rate decisions that reprice bank EBLR and MCLR.',
    },
    {
      subjectId: 'finance',
      rationale:
        'Expected inflation directly shifts bond yields (Fisher effect) and nominal fixed-income valuations.',
    },
  ],
  importantFacts: [
    'Since adopting Flexible Inflation Targeting (2016), the RBI anchors monetary policy on CPI-Combined (base year 2012 = 100), compiled monthly by NSO (MoSPI).',
    'In CPI-Combined (2012 base), Food & Beverages carry a weight of 45.86%, making headline Indian inflation sensitive to monsoon and supply-chain shocks.',
    'The Wholesale Price Index (WPI, base year 2011–12 = 100) is compiled by the Office of the Economic Adviser (DPIIT) and tracks 697 commodities—goods ONLY, excluding services.',
    'Core Inflation excludes volatile food and fuel/light items to reveal persistent underlying demand pressures.',
    'Stagflation combines economic stagnation (slow growth and rising unemployment) with high inflation—often triggered by adverse supply shocks.',
    'In the long run, the Expectations-Augmented Phillips Curve is vertical at the Non-Accelerating Inflation Rate of Unemployment (NAIRU), indicating no permanent inflation-unemployment trade-off.',
  ],
  sections: [
    {
      id: 'inf-typology',
      heading: '1. Concepts, Causes & Variants of Price Dynamics',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'inf-p1',
          text: 'Inflation is a sustained, broad-based increase in the general price level of goods and services over time, reflecting a fall in the purchasing power of money. Economists distinguish inflation by speed—creeping (<3%), walking/moderate (3–10%), running/galloping (double/triple digits), and hyperinflation (>50% per month, causing flight from domestic currency)—and by underlying cause.',
          keyPoint: true,
        },
        {
          id: 'inf-p2',
          text: 'Demand-Pull Inflation occurs when Aggregate Demand outstrips Aggregate Supply ("too much money chasing too few goods"), driven by excess credit expansion, fiscal deficits, or surging exports/consumption. Cost-Push Inflation stems from rising input costs—oil/commodity shocks, wage-price spirals, currency depreciation (imported inflation), or indirect tax hikes—shifting the short-run Aggregate Supply curve leftward and risking output contraction alongside higher prices.',
        },
      ],
      bulletPoints: [
        'Headline vs Core Inflation: Headline captures the full consumption basket; Core strips out food and energy/fuel to isolate durable demand-side price momentum.',
        'Disinflation vs Deflation: Disinflation is a slowdown in the rate of inflation (e.g., 7% falling to 4%—prices still rise, just more slowly); Deflation is a sustained fall in the general price level (negative inflation rate), dangerous because consumers delay spending and real debt burdens surge (Irving Fisher’s Debt-Deflation spiral).',
        'Reflation: Deliberate monetary or fiscal stimulus to lift an economy out of deflation or deep recession toward trend inflation and output.',
        'Stagflation: Simultaneous stagnation/high unemployment and high inflation (e.g., 1970s oil shocks), creating a policy dilemma because tightening tames inflation at the cost of deeper recession.',
        'Skewflation & Base Effect: Skewflation denotes sharp price rises concentrated in a few commodities (e.g., onions, tomatoes) rather than across the economy; Base Effect arises when year-on-year inflation appears artificially high or low due to an abnormal price level in the corresponding month of the prior year.',
        'Shrinkflation & Greedflation: Shrinkflation reduces package size/quantity at an unchanged sticker price; Greedflation describes profit-margin expansion by firms with market power outpacing input cost increases.',
      ],
    },
    {
      id: 'inf-indices',
      heading: '2. Measuring Inflation in India: CPI, WPI, GDP Deflator & IIP',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'inf-p3',
          text: 'No single price index captures every transaction in the economy. India relies on multiple complementary indices compiled by distinct statistical agencies—NSO (MoSPI), Labour Bureau (Ministry of Labour & Employment), and the Office of the Economic Adviser (DPIIT, Ministry of Commerce & Industry).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'inflation-indices-table',
            caption: 'Comparison of Major Price & Output Indices in India',
            headers: [
              'Index & Base Year',
              'Compiler Agency',
              'Coverage & Weights',
              'Key Policy Use & Limitations',
            ],
            rows: [
              [
                'CPI (Combined: Rural + Urban), Base 2012',
                'NSO (MoSPI), Monthly',
                'Goods AND Services; Food & Beverages (~45.86%), Miscellaneous/Services (~28.32%), Housing (~10.07% urban only), Fuel & Light (~6.84%), Clothing/Footwear (~6.53%), Pan/Tobacco (~2.38%)',
                'Official nominal anchor for RBI’s Flexible Inflation Targeting; reflects retail cost of living; fixed Laspeyres basket risks substitution bias over time.',
              ],
              [
                'CPI-IW (2016 base), CPI-AL / CPI-RL (1986–87 base)',
                'Labour Bureau (Min. of Labour & Employment), Monthly',
                'Target population baskets for Industrial Workers (IW), Agricultural Labourers (AL), and Rural Labourers (RL)',
                'Used to index Dearness Allowance (DA) of government employees (CPI-IW) and revise statutory minimum wages/MGNREGA benchmarks.',
              ],
              [
                'WPI (Wholesale Price Index), Base 2011–12',
                'Office of the Economic Adviser (DPIIT), Monthly',
                '697 goods ONLY (NO services): Manufactured Products (64.23%), Primary Articles (22.62%), Fuel & Power (13.15%)',
                'Tracks producer/bulk-stage price pressure and serves as a deflator for manufacturing/trade in national accounts; omits services and retail margins.',
              ],
              [
                'GDP Deflator, Base 2011–12',
                'NSO (MoSPI), Quarterly/Annual',
                'All domestically produced final goods and services (current Paasche-type weights)',
                'Broadest domestic price measure; excludes imported goods (unlike CPI) and is available only with a quarterly lag.',
              ],
              [
                'IIP (Index of Industrial Production), Base 2011–12',
                'NSO (MoSPI), Monthly',
                'Physical volume output (not prices): Manufacturing (77.63%), Mining (14.37%), Electricity (7.99%); 8 Core Industries = 40.27% of IIP',
                'Tracks short-term industrial momentum and business cycle turning points.',
              ],
            ],
          },
        },
        {
          type: 'formula-sheet',
          id: 'inflation-formulas',
          title: 'Inflation Mathematics, Real Interest Rate & Index Formulas',
          formulas: [
            {
              name: 'Year-on-Year Inflation Rate',
              expression: 'pi_t = ((Index_t − Index_(t-12)) / Index_(t-12)) × 100',
              variables: 'Index_t = price index in month t; Index_(t-12) = index 12 months earlier',
              interpretation:
                'Headline YoY inflation can spike or dip purely due to an unusually low or high Index_(t-12) (the Base Effect).',
            },
            {
              name: 'Fisher Equation (Real Interest Rate)',
              expression: '1 + i = (1 + r)(1 + pi_e)  =>  r approx = i − pi_e',
              variables: 'i = nominal interest rate, r = real interest rate, pi_e = expected inflation',
              interpretation:
                'Positive real returns encourage financial savings over physical hoarding (gold/real estate); negative real rates transfer wealth from savers to borrowers.',
            },
            {
              name: 'Laspeyres vs Paasche Price Index',
              expression: 'Laspeyres = Sum(P_t * Q_0) / Sum(P_0 * Q_0);  Paasche = Sum(P_t * Q_t) / Sum(P_0 * Q_t)',
              variables: 'P = prices, Q = quantities in base (0) or current (t) period',
              interpretation:
                'CPI/WPI use fixed base-year Laspeyres weights (tending to overstate cost-of-living rise); GDP Deflator is a Paasche-type index.',
            },
            {
              name: 'Okun’s Law (Conceptual Benchmark)',
              expression: '(Y − Y*) / Y* = −beta * (u − u*)',
              variables: 'Y = actual GDP, Y* = potential GDP, u = unemployment, u* = natural rate',
              interpretation:
                'Empirically links cyclical rises in unemployment above the natural rate with negative output gaps below potential GDP.',
            },
          ],
        },
      ],
    },
    {
      id: 'inf-impacts-remedies',
      heading: '3. Economic Consequences of Inflation & Policy Toolkit',
      kind: 'pros-cons',
      paragraphs: [
        {
          id: 'inf-p4',
          text: 'Mild, predictable inflation (around 2–4% in emerging economies) lubricates relative price and real-wage adjustments ("greasing the wheels of the labour market") and discourages cash hoarding. However, high or volatile unanticipated inflation redistributes income arbitrarily and distorts long-term investment.',
        },
      ],
      bulletPoints: [
        'Debtors vs Creditors: Unanticipated inflation benefits debtors (who repay loans in depreciated rupees) and harms creditors/bondholders (receiving lower real value).',
        'Fixed-Income Earners vs Profit Earners: Salaried/pensioned households without full DA indexation lose real purchasing power, whereas flexible-price producers and equity/real-asset holders often see nominal gains initially.',
        'Fiscal Drag (Bracket Creep): Nominal income growth pushes taxpayers into higher progressive income-tax slabs even when real income is flat, raising tax revenue.',
        'External Competitiveness: Domestic inflation exceeding trading-partner inflation appreciates the Real Effective Exchange Rate (REER), making exports less competitive unless nominal currency depreciates.',
        'Policy Responses: (a) Monetary tightening (higher repo rate, CRR/OMO liquidity absorption); (b) Fiscal consolidation & duty cuts (reducing excise/customs on fuel, edible oils, pulses); (c) Supply-side management (FCI Open Market Sale Scheme [OMSS], buffer stocks, Minimum Export Price [MEP], Essential Commodities Act stock limits, Price Stabilization Fund).',
      ],
    },
    {
      id: 'inf-phillips-curve',
      heading: '4. Phillips Curve, Expectations & NAIRU',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'inf-p5',
          text: 'A.W. Phillips (1958) observed an empirical inverse relationship between wage inflation and unemployment in the UK. In the Short Run, when inflation expectations are sticky, expansionary policy lowers unemployment at the cost of higher inflation. However, Milton Friedman and Edmund Phelps demonstrated that once workers and firms revise inflation expectations upward, the short-run Phillips Curve shifts outward.',
        },
        {
          id: 'inf-p6',
          text: 'Consequently, the Long-Run Phillips Curve is vertical at the Natural Rate of Unemployment / NAIRU (Non-Accelerating Inflation Rate of Unemployment): attempting to hold unemployment permanently below NAIRU via monetary stimulus produces accelerating inflation without lasting employment gains. Reducing entrenched inflation entails a "Sacrifice Ratio"—the cumulative percentage of annual GDP lost per percentage-point reduction in trend inflation—which is smaller when central bank credibility anchors expectations.',
        },
      ],
    },
    {
      id: 'inf-business-cycles',
      heading: '5. Business Cycles: Phases, Theories, Indicators & Recovery Shapes',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'inf-p7',
          text: 'Business cycles are recurrent (though non-periodic) economy-wide fluctuations in aggregate output, employment, credit, and investment around a long-term growth trend. Economists classify high-frequency indicators by timing: Leading indicators move ahead of output turns (PMI, stock indices, building permits, yield curve slope); Coincident indicators move simultaneously (IIP, GST e-way bills, real GDP, employment); Lagging indicators confirm turns afterward (bank NPAs, unemployment rate, CPI core inflation).',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'business-cycle-flow',
          title: 'Four Phases of a Classic Business Cycle & Counter-Cyclical Policy',
          steps: [
            {
              step: 1,
              title: 'Expansion (Boom)',
              detail:
                'Rising consumption, capacity utilization, credit growth, and employment; counter-cyclical policy gradually normalizes surplus liquidity.',
            },
            {
              step: 2,
              title: 'Peak (Overheating)',
              detail:
                'Output hits/exceeds potential GDP; factor bottlenecks and demand-pull inflation emerge; RBI tightens rates and government trims deficits.',
            },
            {
              step: 3,
              title: 'Contraction / Recession',
              detail:
                'Falling investment, inventory buildup, and rising unemployment (two consecutive quarters of negative QoQ real GDP contraction is a common technical benchmark).',
            },
            {
              step: 4,
              title: 'Trough & Recovery',
              detail:
                'Output bottoms out; accommodative monetary policy and public capex stimulate aggregate demand, initiating recovery (V, U, W, L, or asymmetric K-shaped trajectories).',
            },
          ],
        },
      ],
      callout: {
        title: 'Recovery Shapes Tested in Mains & ESI',
        body: 'V-shaped = sharp downturn followed by rapid rebound to trend; U-shaped = prolonged trough before recovery; W-shaped = double-dip recession; L-shaped = permanent output loss with flat low growth; K-shaped = divergent recovery where formal/tech/large firms rebound rapidly while informal/contact-intensive/lower-income segments lag.',
        variant: 'concept',
      },
    },
    {
      id: 'inf-summary',
      heading: '6. Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'inf-p8',
          text: 'Keep index distinctions sharp for objective questions and policy trade-offs clear for descriptive essays:',
        },
      ],
      bulletPoints: [
        'CPI-Combined (NSO, base 2012) = includes services, 45.86% food weight, RBI’s statutory inflation target.',
        'WPI (OEA/DPIIT, base 2011–12) = goods only (no services), 64.23% manufactured goods weight.',
        'Real Interest Rate approx = Nominal Rate − Expected Inflation (Fisher Equation).',
        'Supply-side inflation (food/fuel) responds poorly to interest rate hikes alone and requires fiscal/trade/logistics measures alongside credible anchoring of inflation expectations.',
        'Counter-cyclical policy: Tighten during booms, stimulate during recessions; Pro-cyclical policy amplifies cycle volatility.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-inf-rbi',
      title: 'Monetary Policy Reports & Handbook of Statistics on the Indian Economy',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Inflation Dynamics, Core Inflation Measures & Business Cycle Indicators',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-inf-mospi',
      title: 'Consumer Price Index (Rural, Urban, Combined) — Methodology Note (Base 2012)',
      institution: 'National Statistical Office (NSO), MoSPI',
      chapterOrDocument: 'Weighting Diagram and Item Basket of CPI-C',
      url: 'https://www.mospi.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-inf-dpiit',
      title: 'Wholesale Price Index (Base 2011–12) Manual',
      institution: 'Office of the Economic Adviser, DPIIT, Ministry of Commerce and Industry',
      chapterOrDocument: 'WPI Commodity Basket & Weight Structure',
      url: 'https://eaindustry.nic.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-econ-inf-1',
      topicId: 'econ-inflation-business-cycles',
      subjectId: 'economics',
      question:
        'Which of the following correctly distinguishes India’s Wholesale Price Index (WPI, 2011–12 base) from the Consumer Price Index Combined (CPI-C, 2012 base)?',
      options: [
        'WPI includes services such as housing and healthcare, whereas CPI-C covers only goods.',
        'WPI covers goods only (excluding services) and gives the highest weight to Manufactured Products, whereas CPI-C includes services and gives the highest weight to Food & Beverages.',
        'Both WPI and CPI-C are compiled by the Reserve Bank of India every fortnight.',
        'WPI is the statutory nominal anchor for the Monetary Policy Committee under the RBI Act, 1934.',
      ],
      correctIndex: 1,
      explanation:
        'WPI (compiled monthly by OEA, DPIIT) tracks 697 goods and excludes services, with Manufactured Products carrying 64.23% weight. CPI-C (compiled monthly by NSO) includes services and assigns 45.86% weight to Food & Beverages.',
      incorrectOptionExplanations: {
        0: 'The reverse is true: CPI-C includes services, while WPI excludes services entirely.',
        2: 'WPI is compiled monthly by OEA (DPIIT) and CPI-C monthly by NSO (MoSPI), not by RBI.',
        3: 'CPI-Combined, not WPI, is the statutory inflation target under the 2016 RBI Act amendment.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-inf-2',
      topicId: 'econ-inflation-business-cycles',
      subjectId: 'economics',
      question:
        'Who among the following tends to GAIN from a sudden, unanticipated surge in inflation when loan contracts are fixed in nominal terms?',
      options: [
        'Fixed-rate bondholders and creditors',
        'Borrowers/debtors repaying fixed-interest loans',
        'Pensioners receiving unindexed fixed monthly stipends',
        'Cash hoarders holding physical currency notes',
      ],
      correctIndex: 1,
      explanation:
        'Unanticipated inflation lowers the real value of fixed nominal payments, effectively transferring purchasing power from creditors/lenders to borrowers/debtors.',
      incorrectOptionExplanations: {
        0: 'Creditors and fixed-rate bondholders lose real purchasing power on interest and principal repayments.',
        2: 'Unindexed pensioners suffer erosion of real consumption as prices rise faster than fixed stipends.',
        3: 'Physical currency earns zero nominal interest, so its real purchasing power shrinks during inflation.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'SBI PO', 'IBPS RRB PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-inf-3',
      topicId: 'econ-inflation-business-cycles',
      subjectId: 'economics',
      question:
        'What does a vertical Long-Run Phillips Curve at the Non-Accelerating Inflation Rate of Unemployment (NAIRU) signify?',
      options: [
        'Higher inflation permanently lowers unemployment in the long run.',
        'Monetary policy can permanently keep unemployment at zero without triggering inflation.',
        'Once inflation expectations fully adjust, there is no long-run trade-off between inflation and unemployment.',
        'Deflation automatically eliminates structural unemployment.',
      ],
      correctIndex: 2,
      explanation:
        'Friedman and Phelps showed that while a short-run trade-off exists when expectations lag, in the long run expectations adjust and unemployment returns to NAIRU—making the long-run Phillips Curve vertical.',
      incorrectOptionExplanations: {
        0: 'A permanent trade-off implies a downward-sloping long-run curve, which holds only under money illusion.',
        1: 'Pushing unemployment below NAIRU causes ever-accelerating inflation rather than sustainable zero unemployment.',
        3: 'Deflation typically worsens cyclical unemployment via higher real wages and debt-deflation pressures.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B ESI', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-inf-4',
      topicId: 'econ-inflation-business-cycles',
      subjectId: 'economics',
      question:
        'If headline CPI inflation falls from 7.2% in March to 5.4% in April, this macroeconomic phenomenon is accurately termed:',
      options: ['Deflation', 'Disinflation', 'Stagflation', 'Reflation'],
      correctIndex: 1,
      explanation:
        'Disinflation refers to a decline in the positive rate of inflation—the price level is still rising (at 5.4% YoY), just at a slower pace than before (7.2%).',
      incorrectOptionExplanations: {
        0: 'Deflation occurs only when the inflation rate turns negative (general price level falls).',
        2: 'Stagflation denotes simultaneous economic stagnation/recession and high inflation.',
        3: 'Reflation is a policy-induced rise in prices and output following a slump or deflation.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'IBPS PO', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-inf-5',
      topicId: 'econ-inflation-business-cycles',
      subjectId: 'economics',
      question:
        'Which of the following is classified as a "Lagging Indicator" of business cycle turning points?',
      options: [
        'Purchasing Managers’ Index (PMI) new orders',
        'Stock market equity index',
        'Non-Performing Assets (NPAs) ratio of commercial banks',
        'Building permits for new residential construction',
      ],
      correctIndex: 2,
      explanation:
        'Bank NPAs rise and peak several quarters after an economic downturn begins, confirming cyclical stress with a lag. PMI new orders, equity indices, and building permits are forward-looking Leading indicators.',
      incorrectOptionExplanations: {
        0: 'PMI new orders signal upcoming industrial production ahead of aggregate output.',
        1: 'Equity markets discount future earnings and act as leading indicators.',
        3: 'Building permits precede actual construction activity and GDP expansion.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B ESI', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
