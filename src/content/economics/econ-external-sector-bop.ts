import type { StudyTopic } from '../../types/content';

export const econExternalSectorBop: StudyTopic = {
  id: 'econ-external-sector-bop',
  subjectId: 'economics',
  unitId: 'econ-u3',
  unitTitle: 'Sectoral Economy & External Sector',
  chapterId: 'econ-c9',
  chapterTitle: 'International Trade, Balance of Payments & Exchange Rates',
  title: 'International Trade, Balance of Payments (BoP), Exchange Rates (NEER/REER), Forex & WTO',
  description:
    'Exhaustive macro-international economics covering trade theories, tariffs/NTBs and FTAs, BPM6 Balance of Payments structure (Current vs Capital/Financial Accounts, FDI vs FPI), Twin Deficit identity, Exchange Rate regimes, NEER/REER, Marshall-Lerner & J-Curve, Current/Capital Account Convertibility (Tarapore Committees), Forex Reserves, Impossible Trinity, and WTO agreements.',
  syllabusMapping: ['upsc-pre-econ-monetary', 'rbi-p1-ga-monetary', 'rbi-esi-monetary-fiscal'],
  examTags: [
    'UPSC Prelims',
    'UPSC Mains GS III',
    'RBI Grade B Phase I',
    'RBI Grade B ESI',
    'RBI Grade B Finance',
    'SBI PO',
    'IBPS PO',
  ],
  difficulty: 'advanced',
  estimatedMinutes: 40,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'international-relations',
      rationale:
        'WTO rules (AoA, TRIPS, Dispute Settlement), IMF SDR quotas, and bilateral FTAs link external economics directly to global diplomacy.',
    },
    {
      subjectId: 'finance',
      rationale:
        'FX spot/forward markets, ECBs, NRI deposits, and FPI debt/equity flows shape domestic capital market liquidity and sovereign risk spreads.',
    },
  ],
  importantFacts: [
    'The Balance of Payments (BoP) is a double-entry statistical record of all economic transactions between residents of a country and the rest of the world during a given period; in accounting terms, Overall BoP always balances to zero.',
    'India typically runs a merchandise trade deficit offset partly by a strong Services surplus (IT/BPM) and Secondary Income surplus (private remittances).',
    'India achieved full Current Account Convertibility in August 1994 (accepting IMF Article VIII obligations) and maintains calibrated partial Capital Account Convertibility guided by the Tarapore Committees (1997 and 2006).',
    'An appreciation in the Real Effective Exchange Rate (REER > 100) indicates real rupee overvaluation relative to trading partners, eroding India’s export price competitiveness.',
    'India’s Foreign Exchange Reserves held by RBI comprise four components: Foreign Currency Assets (FCA, largest share), Gold, Special Drawing Rights (SDRs), and Reserve Tranche Position (RTP) with the IMF.',
    'Under the Marshall-Lerner Condition, currency depreciation improves the trade balance only if the sum of absolute price elasticities of exports and imports exceeds unity (|ex| + |em| > 1).',
    'The Impossible Trinity (Mundell-Fleming Trilemma) states that an economy cannot simultaneously maintain a fixed exchange rate, free capital mobility, and an independent domestic monetary policy.',
  ],
  sections: [
    {
      id: 'ext-trade-theory',
      heading: '1. Theories of International Trade, Protectionism & Trade Agreements',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'ext-p1',
          text: 'Classical trade theory began with Adam Smith’s Absolute Advantage (specialize where absolute productivity is higher) and David Ricardo’s Comparative Advantage—proving that even if one nation is absolutely more productive in all goods, both nations gain by specializing in goods where their relative opportunity cost is lower. The Heckscher-Ohlin (H-O) Theorem extends this to factor endowments: capital-abundant countries export capital-intensive goods while labour-abundant countries export labour-intensive goods.',
          keyPoint: true,
        },
        {
          id: 'ext-p2',
          text: 'In practice, nations deploy Tariff Barriers (Ad Valorem % duties, Specific per-unit duties, Anti-Dumping Duty against predatory below-fair-value pricing, Countervailing Duty [CVD] to offset foreign export subsidies, and temporary Safeguard Duties) and Non-Tariff Barriers (quotas, Sanitary & Phytosanitary [SPS] food-safety rules, Technical Barriers to Trade [TBT], and strict Rules of Origin). Economic integration progresses through five deepening tiers: Preferential Trade Agreement (PTA) -> Free Trade Area (FTA, zero internal tariffs, e.g., India-ASEAN, India-UAE CEPA) -> Customs Union (FTA + common external tariff) -> Common Market (free labour & capital movement) -> Economic & Monetary Union (harmonized fiscal/monetary policy & shared currency, e.g., Eurozone).',
        },
      ],
    },
    {
      id: 'ext-bop',
      heading: '2. Balance of Payments (BoP) Architecture (IMF BPM6)',
      kind: 'classification',
      paragraphs: [
        {
          id: 'ext-p3',
          text: 'Every cross-border inflow of foreign exchange (exports, inward FDI, foreign loans, remittances received) is recorded as a Credit (+), while every outflow (imports, outward FDI, debt repayment, foreign travel) is recorded as a Debit (−). Following IMF’s Sixth BoP Manual (BPM6), RBI classifies transactions into the Current Account (flows of goods, services, primary income, and current transfers) and the Capital & Financial Account (changes in cross-border financial assets/liabilities and capital transfers).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'bop-structure-table',
            caption: 'Structure of India’s Balance of Payments (Current, Capital/Financial & Reserves)',
            headers: ['BoP Account / Sub-Head', 'Included Transactions', 'Nature & India’s Structural Pattern'],
            rows: [
              [
                'Current Account: Merchandise (Visible) Trade',
                'Exports & Imports of physical goods (oil, gold, electronics, machinery, pharma, textiles)',
                'Autonomous; India runs a persistent merchandise trade deficit due to crude oil, gold, and electronics imports.',
              ],
              [
                'Current Account: Invisibles — Services',
                'Software/IT-BPM, financial, transport, travel, business services',
                'Autonomous; major structural surplus cushion for India.',
              ],
              [
                'Current Account: Invisibles — Primary & Secondary Income',
                'Primary: Interest, dividends, profits on cross-border investments (NFIA). Secondary: Workers’ remittances, grants, gifts',
                'Primary income is typically net negative (outward investment returns); Secondary income is strongly positive (India is top global remittance recipient).',
              ],
              [
                'Capital & Financial Account: FDI vs FPI',
                'FDI (>=10% equity stake, long-term management control, greenfield/M&A); FPI/FII (<10% portfolio equity & debt)',
                'FDI is sticky, non-debt creating, and technology-bringing; FPI is volatile ("hot money") sensitive to global rates (US Fed).',
              ],
              [
                'Capital & Financial Account: Debt & Banking Flows',
                'External Commercial Borrowings (ECB), NRI Deposits (FCNR-B, NRE, NRO), Trade Credit, Multilateral/Bilateral Loans',
                'Debt-creating flows monitored closely by RBI via end-use, interest-rate cap, and maturity norms.',
              ],
              [
                'Official Reserve Account ("Below the Line")',
                'Net change in RBI Foreign Exchange Reserves (accommodating balance)',
                'BoP Surplus adds to RBI reserves (recorded as negative/debit in accounting); BoP Deficit draws down reserves.',
              ],
            ],
          },
        },
      ],
      callout: {
        title: 'Autonomous ("Above the Line") vs Accommodating ("Below the Line")',
        body: 'Autonomous transactions occur independently for profit/consumption motives (trade, remittances, FDI/FPI) and determine whether the overall BoP is in surplus or deficit. Accommodating transactions (RBI’s reserve drawdown/accumulation or IMF BoP support) occur solely to settle the resulting gap so total BoP sums to zero.',
        variant: 'concept',
      },
    },
    {
      id: 'ext-fx-convertibility',
      heading: '3. Exchange Rate Regimes, NEER/REER & Currency Convertibility',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ext-p4',
          text: 'Under a Fixed (Pegged) exchange rate, the central bank commits to buy/sell currency at a set parity—adjusting via official Devaluation or Revaluation. Under a Floating regime, market demand and supply set the price via Depreciation or Appreciation. Since replacing the dual-rate LERMS (1992) with a unified market-determined system in March 1993, India operates a Managed Float ("dirty float"): RBI does not target any fixed rupee level, intervening only to curb disorderly volatility and build precautionary reserves.',
        },
        {
          id: 'ext-p5',
          text: 'Convertibility measures the freedom to convert domestic currency into foreign exchange at market rates. India adopted full Current Account Convertibility in August 1994 (under IMF Article VIII, allowing unrestricted FX for trade, travel, education, remittances—subject to reasonable LRS limits). On the Capital Account, India maintains calibrated partial convertibility (liberal for FDI/FPI inflows, regulated for resident outward capital and short-term external debt), guided by the S.S. Tarapore Committees I (1997) and II (2006) which prescribed fiscal consolidation (<3.5% deficit), low inflation, and strong bank health (<5% gross NPAs) as preconditions before full capital account liberalization.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'ext-formulas',
          title: 'Key Open-Economy, Exchange Rate & BoP Formulas',
          formulas: [
            {
              name: 'Real Exchange Rate (RER) & REER',
              expression: 'RER = (e * P*) / P;  REER = NEER × (P_domestic / P_foreign_basket)',
              variables: 'e = INR per USD, P* = foreign price level, P = domestic price level; RBI tracks 6-currency & 40-currency baskets',
              interpretation:
                'If domestic inflation exceeds partner inflation without nominal rupee depreciation, REER rises (>100), making Indian exports costlier and imports cheaper.',
            },
            {
              name: 'Twin Deficit Identity (National Accounts)',
              expression: '(X − M) = (S − I) + (T − G)',
              variables: 'X−M = Current Account Balance, S−I = Private Savings-Investment Gap, T−G = Fiscal Balance',
              interpretation:
                'When domestic investment and fiscal deficits outpace domestic savings, the economy must run a Current Account Deficit financed by foreign capital.',
            },
            {
              name: 'Marshall-Lerner Condition',
              expression: '|e_exports| + |e_imports| > 1',
              variables: 'Price elasticities of demand for exports and imports',
              interpretation:
                'Currency depreciation improves the trade balance over time only when export and import volumes are sufficiently price-elastic (initially worsening in the short run along a J-Curve due to sticky existing contracts).',
            },
            {
              name: 'Import Cover & Reserve Adequacy',
              expression: 'Import Cover (Months) = Total Forex Reserves / Average Monthly Merchandise Imports',
              variables: 'Standard adequacy rules also include Guidotti-Greenspan Rule: Reserves >= 100% of Short-Term External Debt (<=1 year)',
              interpretation:
                'Measures external shock resilience against sudden capital stops or oil-price spikes.',
            },
          ],
        },
      ],
    },
    {
      id: 'ext-reserves-trilemma',
      heading: '4. Foreign Exchange Reserves, Impossible Trinity & Sterilization',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'ext-p6',
          text: 'India’s Forex Reserves managed by the RBI (under RBI Act 1934 & FEMA 1999) comprise four components: (1) Foreign Currency Assets (FCA — sovereign bonds/deposits in USD, EUR, JPY, GBP, etc., excluding valuation changes); (2) Monetary Gold; (3) Special Drawing Rights (SDRs allocated by IMF); and (4) Reserve Tranche Position (RTP) with the IMF.',
        },
        {
          id: 'ext-p7',
          text: 'Under the Impossible Trinity (Mundell-Fleming Trilemma), a central bank cannot simultaneously fix its exchange rate, permit unrestricted cross-border capital mobility, and run an independent domestic interest-rate policy. When large foreign capital inflows prompt RBI to buy USD to prevent sharp rupee appreciation, RBI releases equivalent rupees into the banking system—expanding Reserve Money (M0) and risking inflation. RBI neutralizes ("sterilizes") this excess liquidity via OMO bond sales, VRRR auctions, or Market Stabilization Scheme (MSS) bills.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'ext-sterilization-flow',
          title: 'BoP Surplus, FX Intervention & Monetary Sterilization Mechanism',
          steps: [
            {
              step: 1,
              title: 'Surge in Foreign Capital Inflows (FDI / FPI)',
              detail:
                'Excess supply of USD creates upward pressure on the INR (appreciation), threatening export competitiveness.',
            },
            {
              step: 2,
              title: 'RBI Purchases USD in Spot FX Market',
              detail:
                'Forex reserves (Net Foreign Assets on RBI balance sheet) rise, while RBI injects equivalent INR liquidity (M0 expands).',
            },
            {
              step: 3,
              title: 'Inflationary Excess Liquidity Risk',
              detail:
                'Unchecked M0 expansion lowers interbank rates below the MPC’s Repo target and fuels domestic credit/price inflation.',
            },
            {
              step: 4,
              title: 'Sterilization via OMO Sales / MSS / VRRR',
              detail:
                'RBI sells G-Secs or issues MSS bills to absorb the injected INR, restoring Net Domestic Assets + Net Foreign Assets balance without losing monetary autonomy.',
            },
          ],
        },
      ],
    },
    {
      id: 'ext-wto',
      heading: '5. WTO Framework, Subsidy Boxes & Trade Policy Challenges',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'ext-p8',
          text: 'Established on 1 January 1995 via the Marrakesh Agreement (succeeding GATT 1947), the World Trade Organization (WTO) anchors multilateral trade on Most-Favoured Nation (MFN — non-discrimination across trading partners, with Article XXIV exceptions for FTAs/customs unions) and National Treatment (treating imported goods no worse than domestic goods once cleared at customs).',
        },
      ],
      bulletPoints: [
        'Agreement on Agriculture (AoA) Boxes: Green Box (minimal/non-trade-distorting subsidies like R&D, pest control, decoupled income support — unlimited); Blue Box (production-limiting subsidies); Amber Box (trade-distorting price supports like MSP & input subsidies — capped at De Minimis limit of 10% of value of agricultural production for developing countries, 5% for developed).',
        'Public Stockholding & Bali Peace Clause (2013): Protects developing countries’ food-security procurement programmes (India’s NFSA/MSP) from WTO challenge pending a Permanent Solution.',
        'TRIPS & Public Health: Sets minimum IP standards; Doha Declaration (2001) affirms flexibilities like Compulsory Licensing (Section 84 of Indian Patents Act) and parallel imports for public health emergencies.',
        'Contemporary Frictions: Appellate Body impasse in WTO Dispute Settlement, Carbon Border Adjustment Mechanism (CBAM) green tariffs, e-commerce moratorium debates, and rising global friend-shoring / supply-chain bifurcation.',
      ],
    },
    {
      id: 'ext-summary',
      heading: '6. Revision Summary & External Sector Risks',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'ext-p9',
          text: 'External resilience balances Current Account Deficit sustainability (conventionally comfortable around 1.5–2.5% of GDP when funded by stable FDI), low Short-Term External Debt relative to Forex Reserves, and rupee internationalization initiatives (Special Rupee Vostro Accounts — SRVA).',
        },
      ],
      bulletPoints: [
        'BoP Credits (+) = inflows (exports, remittances received, FDI/FPI inflows, ECBs); Debits (−) = outflows (imports, FDI abroad, debt repayment).',
        'Remittances sit in Current Account (Secondary Income); FDI/FPI/ECB/NRI deposits sit in Capital/Financial Account.',
        'REER > 100 = real overvaluation (hurts exports, makes imports cheaper); NEER ignores inflation differentials.',
        '4 Forex Reserve components: FCA + Gold + SDR + Reserve Tranche Position at IMF.',
        'Tarapore Committees (1997, 2006) laid out macro preconditions for Capital Account Convertibility.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-ext-rbi-bop',
      title: 'Balance of Payments Manual for India & Handbook of Statistics on the Indian Economy',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'BPM6 Classification, NEER/REER Methodology (6 & 40 Currency Baskets) & Forex Reserves',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ext-ncert',
      title: 'Introductory Macroeconomics (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 6: Open Economy Macroeconomics',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ext-wto',
      title: 'Understanding the WTO — Principles, Agreement on Agriculture & TRIPS',
      institution: 'World Trade Organization (WTO)',
      chapterOrDocument: 'Marrakesh Agreement, AoA Domestic Support Boxes & Doha Declaration',
      url: 'https://www.wto.org/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-econ-ext-1',
      topicId: 'econ-external-sector-bop',
      subjectId: 'economics',
      question:
        'In India’s Balance of Payments (BoP) compiled under IMF BPM6 norms, under which sub-account are inward private remittances sent by Non-Resident Indians (NRIs) to their families recorded?',
      options: [
        'Capital & Financial Account under Banking Capital',
        'Current Account under Secondary Income (Current Transfers)',
        'Current Account under Primary Income (NFIA)',
        'Official Reserve Account',
      ],
      correctIndex: 1,
      explanation:
        'Unilateral private remittances from NRIs to resident households are unrequited current transfers recorded in the Current Account under Secondary Income (Invisibles). By contrast, funds placed in NRI deposit accounts (FCNR-B, NRE, NRO) are Capital/Financial Account flows.',
      incorrectOptionExplanations: {
        0: 'Banking Capital records changes in NRI deposit balances (repayable liabilities), not unilateral family remittances.',
        2: 'Primary Income covers factor returns on cross-border capital and labour (dividends, interest, compensation of short-term border workers).',
        3: 'The Official Reserve Account tracks net changes in RBI’s foreign exchange reserves.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-ext-2',
      topicId: 'econ-external-sector-bop',
      subjectId: 'economics',
      question:
        'If India’s 40-currency trade-weighted Real Effective Exchange Rate (REER) index rises above 100 (say, from 100 to 108), what does this signify?',
      options: [
        'The Indian Rupee has depreciated in real terms, boosting export competitiveness.',
        'The Indian Rupee has appreciated in real terms relative to trading partners, eroding India’s export price competitiveness.',
        'India’s nominal trade deficit has turned into a surplus.',
        'Foreign exchange reserves have fallen below the IMF Reserve Tranche.',
      ],
      correctIndex: 1,
      explanation:
        'An increase in REER above its base (=100) indicates real appreciation of the domestic currency (due either to nominal appreciation or higher domestic inflation relative to trading partners), making Indian exports costlier abroad and imports cheaper domestically.',
      incorrectOptionExplanations: {
        0: 'Real depreciation corresponds to a fall in REER below 100.',
        2: 'An overvalued REER (>100) tends to widen—not eliminate—trade deficits.',
        3: 'REER is an inflation-adjusted exchange rate index, not a reserve-level indicator.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI', 'RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-ext-3',
      topicId: 'econ-external-sector-bop',
      subjectId: 'economics',
      question:
        'Which of the following is NOT one of the four official components of India’s Foreign Exchange Reserves held by the RBI?',
      options: [
        'Foreign Currency Assets (FCA)',
        'Special Drawing Rights (SDRs)',
        'Reserve Tranche Position (RTP) in the IMF',
        'Sovereign Gold Bonds (SGBs) held by domestic retail investors',
      ],
      correctIndex: 3,
      explanation:
        'India’s official Forex Reserves consist of Foreign Currency Assets (FCA), Monetary Gold held by RBI, Special Drawing Rights (SDRs), and Reserve Tranche Position (RTP) with the IMF. SGBs are rupee-denominated domestic public debt liabilities of the Government of India.',
      incorrectOptionExplanations: {
        0: 'FCA forms the largest component of India’s forex reserves.',
        1: 'SDRs allocated by the IMF are counted as official reserve assets.',
        2: 'RTP represents India’s unconditional quota-based reserve asset at the IMF.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-ext-4',
      topicId: 'econ-external-sector-bop',
      subjectId: 'economics',
      question:
        'Under the "Impossible Trinity" (Mundell-Fleming Trilemma) in open-economy macroeconomics, which combination of three policy goals CANNOT be achieved simultaneously?',
      options: [
        'Flexible exchange rate, free capital mobility, and independent monetary policy',
        'Fixed exchange rate, free capital mobility, and independent monetary policy',
        'Fixed exchange rate, capital controls, and independent monetary policy',
        'Independent monetary policy, inflation targeting, and floating exchange rate',
      ],
      correctIndex: 1,
      explanation:
        'An economy can achieve at most two of the three: (1) Fixed Exchange Rate, (2) Free Capital Mobility, and (3) Independent Monetary Policy. With free capital flows and a fixed exchange rate, domestic interest rates must mirror the anchor currency’s rates.',
      incorrectOptionExplanations: {
        0: 'A floating exchange rate allows both free capital mobility and independent monetary policy.',
        2: 'Capital controls insulate domestic interest rates, allowing both a fixed exchange rate and independent monetary policy.',
        3: 'Inflation targeting with a floating exchange rate is consistent with independent monetary policy.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI', 'RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-ext-5',
      topicId: 'econ-external-sector-bop',
      subjectId: 'economics',
      question:
        'In WTO Agreement on Agriculture (AoA) terminology, domestic price support subsidies such as MSP procurement and input subsidies that directly distort production and trade are classified under which "Box"?',
      options: ['Green Box', 'Blue Box', 'Amber Box', 'White Box'],
      correctIndex: 2,
      explanation:
        'Trade-distorting subsidies—such as market price support (MSP) and non-exempt input subsidies—fall under the Amber Box and are capped under Aggregate Measurement of Support (AMS) / De Minimis thresholds (10% for developing countries).',
      incorrectOptionExplanations: {
        0: 'Green Box covers non- or minimally trade-distorting support (research, extension, decoupled income support) with no spending ceiling.',
        1: 'Blue Box covers Amber-type payments tied to mandatory production-limiting programmes.',
        3: 'There is no "White Box" category in the WTO Agreement on Agriculture.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
