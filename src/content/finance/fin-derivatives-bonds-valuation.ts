import type { StudyTopic } from '../../types/content';

export const finDerivativesBondsValuation: StudyTopic = {
  id: 'fin-derivatives-bonds-valuation',
  subjectId: 'finance',
  unitId: 'fin-u1',
  unitTitle: 'Financial System, Markets & Instruments',
  chapterId: 'fin-c3',
  chapterTitle: 'Bond Valuation, Yield Curves & Financial Derivatives',
  title: 'Bond Valuation, Duration, Yield Curves & Financial Derivatives',
  description:
    'Rigorous quantitative and regulatory treatment of fixed-income valuation (YTM, Clean vs Dirty price, Macaulay/Modified Duration, Convexity, Term Structure theories) and financial derivatives (Forwards, Futures, Options payoffs, Put–Call Parity, Option Greeks, Interest Rate & Currency Swaps, and CDS).',
  syllabusMapping: ['rbi-fin-markets'],
  examTags: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO', 'IBPS PO'],
  difficulty: 'advanced',
  estimatedMinutes: 45,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale: 'Central bank policy rates anchor the short end of the sovereign yield curve, while inflation expectations shape long-term yields.',
    },
    {
      subjectId: 'banking-awareness',
      rationale: 'Banks apply Modified Duration and MTM accounting across HTM, AFS, and HFT investment portfolios under RBI prudential norms.',
    },
  ],
  importantFacts: [
    'Bond prices move inversely to market yields (YTM); a bond trades at a discount when YTM > Coupon Rate, at par when YTM = Coupon Rate, and at a premium when YTM < Coupon Rate.',
    'Dirty Price (Invoice Price) = Clean Price + Accrued Interest since the last coupon payment date; Indian G-Secs follow a 30/360 day-count convention for coupon accrual.',
    'Macaulay Duration measures the weighted average time to receive a bond’s cash flows (for a zero-coupon bond, Macaulay Duration equals its maturity T), whereas Modified Duration measures percentage price sensitivity per 1% yield shift.',
    'Convexity corrects Duration’s linear tangent approximation for large yield changes: actual bond prices fall less when yields rise and rise more when yields fall than Duration alone predicts.',
    'Futures differ from Forwards by being exchange-traded, standardized, daily Marked-to-Market (MTM), and cleared through a Central Counterparty (eliminating bilateral counterparty default risk).',
    'Put–Call Parity for European options on a non-dividend stock establishes C + PV(K) = P + S₀, linking Call, Put, Spot, and risk-free bond positions.',
    'Option Greeks quantify sensitivities: Delta (underlying price), Gamma (rate of change of Delta), Theta (time decay), Vega (implied volatility), and Rho (interest rate).',
  ],
  sections: [
    {
      id: 'dbv-intro',
      heading: '1. Fixed-Income Cash Flows & Time Value Foundations',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'dbv-p1',
          text: 'Fixed-income valuation and financial derivatives form the analytical core of RBI Grade B Finance. A plain-vanilla bond is a contractual debt obligation promising periodic coupon payments (typically semi-annual for Indian Government Securities) and repayment of principal (Par/Face Value) at maturity. Its intrinsic fair value equals the present value of all promised future cash flows discounted at the appropriate market-required yield.',
          keyPoint: true,
        },
        {
          id: 'dbv-p2',
          text: 'Derivatives—Forwards, Futures, Options, and Swaps—are financial contracts whose value derives from an underlying asset (equity, index, interest rate, currency, commodity, or credit event). Rather than mobilizing primary capital, derivatives unbundle and transfer specific risks from hedgers (who seek certainty) to speculators (who absorb risk for expected return) and arbitrageurs (who enforce law-of-one-price alignment across spot and derivative markets).',
        },
      ],
    },
    {
      id: 'dbv-bond-pricing',
      heading: '2. Bond Pricing, Yield Metrics & Malkiel’s Theorems',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'dbv-p3',
          text: 'A bond’s Yield to Maturity (YTM) is the single internal rate of return (IRR) that equates the present value of future coupons and principal to the bond’s current market price—implicitly assuming all interim coupons are reinvested at the same YTM (reinvestment risk). When a bond is traded between coupon dates, the quoted price excluding accrued interest is the Clean Price, while the actual cash settled by the buyer—the Dirty (Invoice) Price—adds Accrued Interest earned since the previous coupon date.',
        },
        {
          id: 'dbv-p4',
          text: 'Burton Malkiel’s classic Bond Pricing Theorems explain price behaviour: (1) Bond prices move inversely to yields; (2) For a given yield change, longer-maturity bonds experience greater percentage price changes (at a diminishing rate); (3) Lower-coupon bonds exhibit greater percentage price sensitivity than higher-coupon bonds of the same maturity; and (4) A yield decline raises bond price by more than an equal-magnitude yield increase lowers it (positive convexity).',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'dbv-bond-formulas',
          title: 'Core Bond Valuation, Yield & Duration Formulas',
          formulas: [
            {
              name: 'Bond Fair Value (Semi-Annual Coupon)',
              expression: 'P = Σ [ (C/2) / (1 + y/2)^t ] + F / (1 + y/2)^(2N)',
              variables: 'C = Annual Coupon, F = Face Value, y = Annualized YTM, N = Years to maturity, t = 1..2N',
              interpretation: 'Prices coupon stream as an annuity plus present value of redemption principal.',
            },
            {
              name: 'Current Yield vs YTM',
              expression: 'Current Yield = Annual Coupon / Clean Market Price',
              variables: 'Ignores capital gain/loss at maturity and time value of reinvestment',
              interpretation: 'For discount bonds: YTM > Current Yield > Coupon Rate (reversed for premium bonds).',
            },
            {
              name: 'Macaulay Duration (MacDur)',
              expression: 'MacDur = [ Σ t × PV(CF_t) ] / P',
              variables: 't = time period (in years) of cash flow CF_t; P = Dirty Bond Price',
              interpretation: 'Weighted-average payback horizon; equals maturity T for a zero-coupon bond.',
            },
            {
              name: 'Modified Duration (ModDur) & Price Change',
              expression: 'ModDur = MacDur / (1 + y/k) ;  ΔP/P ≈ −ModDur × Δy',
              variables: 'k = compounding frequency per year (k=2 for semi-annual G-Secs)',
              interpretation: 'Estimates percentage price drop for a 100 bps (+0.01) parallel rise in yield.',
            },
            {
              name: 'Duration + Convexity Approximation',
              expression: 'ΔP/P ≈ (−ModDur × Δy) + (0.5 × Convexity × (Δy)²)',
              variables: 'Second-order Taylor expansion capturing curvature of Price–Yield curve',
              interpretation: 'Positive convexity always adds a favourable upward adjustment for both yield rises and falls.',
            },
          ],
        },
      ],
      callout: {
        title: 'Worked Numerical Example: Duration Price Sensitivity',
        body: 'Suppose a 10-year Indian G-Sec has a Modified Duration of 6.8 years and trades at ₹100. If the RBI MPC surprises markets with a 50 bps (+0.005) parallel upward shift in yields, approximate price change = −6.8 × (+0.005) = −3.40%, pushing bond price down toward ₹96.60 (before positive convexity cushion).',
        variant: 'concept',
      },
    },
    {
      id: 'dbv-duration-convexity',
      heading: '3. Interest Rate Risk, Callable Bonds & Immunization',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'dbv-p5',
          text: 'Fixed-income portfolios face two offsetting components of interest rate risk: Price Risk (rising yields reduce current market value) and Reinvestment Risk (falling yields reduce the return earned on reinvested coupons). Portfolio Immunization matches the Macaulay Duration of bond assets to the investor’s target liability horizon so that Price Risk and Reinvestment Risk cancel out for small parallel yield shifts.',
        },
        {
          id: 'dbv-p6',
          text: 'Callable bonds (allowing the issuer to redeem early when interest rates fall) exhibit Negative Convexity at low yields because upside price appreciation is capped near the call price; therefore, analysts evaluate them using Yield to Call (YTC) and Effective Duration rather than simple Modified Duration. Similarly, DV01 (Dollar Value of an 01) measures the absolute rupee change in bond price for a 1 basis point (0.01%) yield move.',
        },
      ],
    },
    {
      id: 'dbv-yield-curve',
      heading: '4. Term Structure of Interest Rates & Yield Curve Theories',
      kind: 'classification',
      paragraphs: [
        {
          id: 'dbv-p7',
          text: 'The Yield Curve plots Yields to Maturity of default-free sovereign bonds (like Indian G-Secs) against their remaining maturities at a point in time. Normally upward-sloping (long rates > short rates), the curve can flatten or invert (short rates > long rates)—historically a potent leading indicator of tighter monetary policy and impending economic slowdown.',
        },
      ],
      bulletPoints: [
        'Pure Expectations Theory: Long-term yields equal the geometric average of expected future short-term interest rates; an inverted curve signals markets expect aggressive future rate cuts due to recession.',
        'Liquidity Preference Theory (Hicks): Investors demand a positive Liquidity/Term Premium for holding longer-maturity bonds due to higher duration price risk, giving the curve an upward bias even when future short rates are expected to stay flat.',
        'Market Segmentation & Preferred Habitat Theory: Institutional investors (banks at short end, insurers/pension funds at long end) have distinct maturity habitats; supply–demand imbalances in a segment can create kinks unless arbitrageurs are compensated by risk premia.',
      ],
    },
    {
      id: 'dbv-forwards-futures',
      heading: '5. Forwards vs Futures & Cost-of-Carry Valuation',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'dbv-p8',
          text: 'Both Forward and Futures contracts obligate the buyer (long) to purchase and the seller (short) to deliver a specified asset at a predetermined price on a future date. However, their institutional clearing mechanics diverge sharply.',
          keyPoint: true,
        },
        {
          id: 'dbv-p9',
          text: 'Under no-arbitrage Cost-of-Carry pricing, the fair Futures price of an asset equals its Spot price compounded at the risk-free financing rate less any income yield (dividends or convenience yield) earned before expiry. If Futures trade above fair value, arbitrageurs execute Cash-and-Carry Arbitrage (borrow cash, buy spot, short futures); if below, Reverse Cash-and-Carry Arbitrage.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'dbv-fwd-fut-table',
            caption: 'Structural Comparison: Forward Contracts vs Futures Contracts',
            headers: ['Feature', 'Forward Contract', 'Futures Contract'],
            rows: [
              ['Trading Venue & Terms', 'Over-The-Counter (OTC); customized size, asset grade & settlement date', 'Organized Exchange (NSE/BSE/MCX); standardized lot size & expiry'],
              ['Counterparty Risk', 'High bilateral default risk (unless centrally cleared)', 'Virtually eliminated via Clearing Corporation novation'],
              ['Margin & Cash Flow', 'Usually no upfront margin or interim cash flow; settled at maturity', 'Initial Margin + daily Mark-to-Market (MTM) Variation Margin'],
              ['Liquidity & Exit', 'Illiquid; requires counterparty consent to unwind early', 'High liquidity; easily closed by taking an offsetting trade'],
              ['Regulatory Oversight (India)', 'RBI (for OTC FX & Interest Rate forwards)', 'SEBI (for equity, currency & commodity exchange futures); RBI/SEBI joint norms for currency/IRF'],
            ],
          },
        },
      ],
    },
    {
      id: 'dbv-options',
      heading: '6. Options Mechanics, Payoffs, Put–Call Parity & Greeks',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'dbv-p10',
          text: 'Unlike linear futures obligations, an Option grants the buyer (holder) the right—but NOT the obligation—to buy (Call Option) or sell (Put Option) an underlying asset at a fixed Strike Price (K) on or before expiration (European options exercise only at expiry; American options anytime up to expiry). The buyer pays an upfront Option Premium to the option writer (seller), capping the buyer’s maximum loss at the premium while exposing an uncovered writer to asymmetric downside risk.',
        },
        {
          id: 'dbv-p11',
          text: 'An option’s premium equals Intrinsic Value (immediate exercise value, floored at zero) plus Time Value (reflecting volatility and remaining time to expiry). Options are In-the-Money (ITM: S > K for Call; S < K for Put), At-the-Money (ATM: S ≈ K), or Out-of-the-Money (OTM: zero intrinsic value). The Black–Scholes–Merton (BSM) model prices European options using five inputs: Spot (S), Strike (K), Time (T), Risk-free rate (r), and Volatility (σ).',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'dbv-deriv-formulas',
          title: 'Key Derivatives Pricing, Payoff & Parity Equations',
          formulas: [
            {
              name: 'Cost-of-Carry Futures Price',
              expression: 'F₀ = S₀ × e^((r − q)T)   [or S₀ × (1 + r − q)^T]',
              variables: 'S₀ = Spot price, r = risk-free rate, q = continuous dividend/income yield, T = time (years)',
              interpretation: 'Captures net financing cost of holding spot until delivery.',
            },
            {
              name: 'Option Payoffs at Expiration (S_T)',
              expression: 'Call = max(S_T − K, 0)  ;  Put = max(K − S_T, 0)',
              variables: 'Net Profit = Payoff − Premium Paid (for buyer); asymmetric non-linear payoff',
              interpretation: 'Long Call has unlimited upside; Long Put caps downside and gains when price falls.',
            },
            {
              name: 'Put–Call Parity (European Options)',
              expression: 'C + K × e^(−rT) = P + S₀',
              variables: 'Fiduciary Call (Call + PV of Strike) = Protective Put (Put + Spot)',
              interpretation: 'No-arbitrage identity linking Call and Put prices at identical K and T.',
            },
            {
              name: 'Option Delta & Put-Call Delta Relation',
              expression: 'Δ_Call = ∂C/∂S ∈ [0, 1]  ;  Δ_Put = Δ_Call − 1 ∈ [−1, 0]',
              variables: 'Measures option price change per ₹1 change in underlying spot price',
              interpretation: 'ATM Call has Delta ≈ +0.50; ATM Put has Delta ≈ −0.50; used for Delta-neutral hedging.',
            },
          ],
        },
      ],
    },
    {
      id: 'dbv-swaps-cds',
      heading: '7. Interest Rate Swaps, Currency Swaps & Credit Default Swaps (CDS)',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'dbv-p12',
          text: 'A Swap is an OTC agreement between two parties to exchange streams of cash flows over time based on a notional principal. In a Plain-Vanilla Interest Rate Swap (IRS), one party pays a fixed interest rate and receives a floating benchmark rate (in India, MIBOR Overnight Index Swap — OIS is the flagship benchmark) without exchanging notional principal. In a Cross-Currency Swap, counterparties exchange both principal and interest payments in two different currencies, allowing borrowers to tap comparative funding advantages abroad and hedge FX risk.',
        },
        {
          id: 'dbv-p13',
          text: 'A Credit Default Swap (CDS) acts like default insurance on a reference corporate or sovereign bond: the Protection Buyer pays periodic premiums (CDS spread) to the Protection Seller, who compensates the buyer for loss if a defined Credit Event (bankruptcy, failure to pay, restructuring) occurs. While CDS aids credit risk dispersion, excessive naked leverage and counterparty concentration (e.g., AIG in 2008) can amplify systemic fragility.',
        },
      ],
    },
    {
      id: 'dbv-india-reg',
      heading: '8. Indian Regulatory Framework & Market Challenges',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'dbv-p14',
          text: 'Under Section 45U–45W of the RBI Act, 1934, RBI regulates OTC interest rate derivatives (OIS, Forward Rate Agreements), foreign currency derivatives (FX forwards, swaps, options), and Credit Default Swaps (revised RBI Master Direction on CDS, 2022 expanding market-makers and eligible retail/non-retail users). Exchange-traded equity, index, currency, and commodity derivatives are regulated by SEBI under SCRA, 1956.',
        },
        {
          id: 'dbv-p15',
          text: 'Key operational risks include basis risk (imperfect correlation between hedged exposure and futures contract), liquidity risk in far-month contracts, model risk in BSM constant-volatility assumptions (evidenced by "volatility smiles"), and speculative retail herding in zero-day-to-expiry index options—addressed by SEBI’s 2024 suitability and contract-sizing measures.',
        },
      ],
    },
    {
      id: 'dbv-summary',
      heading: '9. Revision Summary & High-Yield Formulas',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'dbv-p16',
          text: 'For RBI Grade B Phase II numericals and theory: remember that Modified Duration approximates first-order bond price sensitivity while Convexity improves accuracy for large rate moves; that Yield Curve inversion warns of expected slowdown/rate cuts; that Futures enforce daily MTM through clearing houses unlike OTC Forwards; and that Put–Call Parity binds European Call and Put valuations to prevent riskless arbitrage.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-dbv-hull',
      title: 'Options, Futures, and Other Derivatives',
      institution: 'John C. Hull / Pearson',
      chapterOrDocument: 'Chapters on Mechanics of Futures, Cost of Carry, Swaps, Put-Call Parity & Greeks',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-dbv-rbi-deriv',
      title: 'Master Direction – Reserve Bank of India (Credit Derivatives) & Rupee Interest Rate Derivatives Directions',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Financial Markets Regulation Department (FMRD) Directions',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-dbv-sebi-fo',
      title: 'SEBI Equity & Currency Derivatives Framework & Clearing Risk Management Circulars',
      institution: 'Securities and Exchange Board of India (SEBI)',
      chapterOrDocument: 'Market Regulation Department Circulars',
      url: 'https://www.sebi.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-fin-dbv-1',
      topicId: 'fin-derivatives-bonds-valuation',
      subjectId: 'finance',
      question:
        'A 10-year Government of India bond pays an annual coupon of 7% (semi-annual) and has a Modified Duration of 6.5 years. If market yields rise abruptly by 100 basis points (+1%), what is the approximate impact on the bond’s price?',
      options: [
        'Price rises by approximately 6.5%',
        'Price falls by approximately 6.5% (slightly cushioned by positive convexity)',
        'Price falls by exactly 1.0%',
        'Price remains unchanged because the coupon is fixed',
      ],
      correctIndex: 1,
      explanation:
        'ΔP/P ≈ −Modified Duration × Δy = −6.5 × (+0.01) = −6.5%. Because plain-vanilla bonds have positive convexity, the actual drop is slightly less severe than the linear duration estimate.',
      incorrectOptionExplanations: {
        0: 'Bond prices and market yields move inversely; rising yields reduce bond prices.',
        2: '1.0% is the yield change (Δy), not the price change.',
        3: 'Fixed coupons become less attractive when market yields rise, forcing market price down.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-dbv-2',
      topicId: 'fin-derivatives-bonds-valuation',
      subjectId: 'finance',
      question:
        'For a zero-coupon bond maturing in exactly 5 years, which of the following statements about its Macaulay Duration is correct?',
      options: [
        'Macaulay Duration is 0 years because no coupons are paid.',
        'Macaulay Duration is 2.5 years (half of maturity).',
        'Macaulay Duration is exactly 5 years (equal to its maturity).',
        'Macaulay Duration exceeds 5 years when YTM is positive.',
      ],
      correctIndex: 2,
      explanation:
        'Because 100% of a zero-coupon bond’s cash flow occurs at maturity T, its cash-flow-weighted average time to receipt (Macaulay Duration) equals T = 5 years.',
      incorrectOptionExplanations: {
        0: 'Only coupon-bearing bonds have duration shorter than maturity; zero cash flow until T means weight is 100% at T.',
        1: '2.5 years understates the horizon since there are no intermediate cash flows.',
        3: 'Macaulay Duration of an option-free bond can never exceed its maturity.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-dbv-3',
      topicId: 'fin-derivatives-bonds-valuation',
      subjectId: 'finance',
      question:
        'Which Option Greek measures the rate at which an option’s value erodes purely due to the passage of time toward expiration (holding price and volatility constant)?',
      options: ['Delta', 'Gamma', 'Theta', 'Vega'],
      correctIndex: 2,
      explanation:
        'Theta (∂V/∂t) measures time decay—typically negative for long option buyers as time value shrinks toward zero at expiry.',
      incorrectOptionExplanations: {
        0: 'Delta measures sensitivity to changes in the underlying asset’s spot price.',
        1: 'Gamma measures the rate of change of Delta with respect to the underlying price.',
        3: 'Vega measures sensitivity to changes in implied volatility of the underlying.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-dbv-4',
      topicId: 'fin-derivatives-bonds-valuation',
      subjectId: 'finance',
      question:
        'According to Put–Call Parity for European options on a non-dividend-paying stock, a portfolio consisting of a Long Call and a risk-free zero-coupon bond paying Strike K at expiry is identical in payoff to:',
      options: [
        'A Long Put plus one share of the underlying stock (Protective Put)',
        'A Short Put minus one share of the underlying stock',
        'A Forward contract struck at zero',
        'Two Long Calls at different strikes',
      ],
      correctIndex: 0,
      explanation:
        'Put–Call Parity states C + PV(K) = P + S₀. Both sides yield max(S_T, K) at expiration T, preventing riskless arbitrage.',
      incorrectOptionExplanations: {
        1: 'Short Put minus stock produces negative payoff exposure inconsistent with max(S_T, K).',
        2: 'A forward contract has linear payoff S_T − K, lacking the downside floor at K.',
        3: 'Two Long Calls yield 2 × max(S_T − K, 0), not max(S_T, K).',
      },
      difficulty: 'advanced',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-dbv-5',
      topicId: 'fin-derivatives-bonds-valuation',
      subjectId: 'finance',
      question:
        'Why do Futures contracts largely eliminate bilateral counterparty default risk compared to OTC Forward contracts?',
      options: [
        'Futures contracts prohibit any price movement above 1% per day.',
        'Futures are novated through an exchange Clearing Corporation and settled daily via Mark-to-Market (MTM) variation margins.',
        'Futures are always backed by sovereign Treasury Bills issued by the corporate seller.',
        'Futures never require any margin deposit from market participants.',
      ],
      correctIndex: 1,
      explanation:
        'The Clearing Corporation becomes buyer to every seller and seller to every buyer (novation), collecting Initial Margin and settling daily profits/losses through Mark-to-Market Variation Margin so losses do not accumulate until expiry.',
      incorrectOptionExplanations: {
        0: 'Futures have dynamic price bands/circuit filters, not a static 1% ban on movement.',
        2: 'Corporate/equity futures are backed by clearing margins, not sovereign guarantees on corporate sellers.',
        3: 'Futures strictly mandate Initial and Maintenance/MTM margins.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
