import type { StudyTopic } from '../../types/content';

export const finRiskCorporateGovernance: StudyTopic = {
  id: 'fin-risk-corporate-governance',
  subjectId: 'finance',
  unitId: 'fin-u2',
  unitTitle: 'Regulation, Risk, Reforms & Governance',
  chapterId: 'fin-c5',
  chapterTitle: 'Financial Risk Management & Corporate Governance',
  title: 'Financial Risk Management, ALM & Corporate Governance in Banks and Corporates',
  description:
    'In-depth analysis of banking and financial risk taxonomy (Credit, Market, Operational, Liquidity, Climate), quantitative risk metrics (VaR, Expected Shortfall, PD×LGD×EAD, Repricing & Duration Gap, LCR/NSFR), Basel III Three Pillars, Three Lines of Defense, SEBI LODR (Kotak Committee), and RBI bank governance norms.',
  syllabusMapping: ['rbi-fin-risk-gov'],
  examTags: ['RBI Grade B Finance', 'RBI Grade B Management'],
  difficulty: 'advanced',
  estimatedMinutes: 44,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'management',
      rationale: 'Corporate governance structures, board oversight, vigil mechanisms, and agency theory directly bridge Finance and Management/GS IV.',
    },
    {
      subjectId: 'banking-awareness',
      rationale: 'Basel III capital buffers (CRAR, CCB, CCyB) and liquidity ratios (LCR, NSFR) operationalize risk management in Indian banks.',
    },
  ],
  importantFacts: [
    'Under BCBS/Basel III, bank risks divide into Credit Risk (Expected Loss = PD × LGD × EAD), Market Risk, Operational Risk, and Liquidity Risk (Funding vs Market liquidity).',
    'Value at Risk (VaR) estimates the maximum loss not exceeded at a confidence level (e.g., 99% over 10 days), but ignores tail loss severity beyond that quantile—motivating Basel’s shift toward Expected Shortfall (ES / Conditional VaR).',
    'In Asset-Liability Management (ALM), a Positive Repricing Gap (Rate Sensitive Assets > Rate Sensitive Liabilities) boosts Net Interest Income (NII) when interest rates rise, whereas a Negative Gap compresses NII.',
    'Basel III requires Liquidity Coverage Ratio (LCR = HQLA / 30-day Net Cash Outflows ≥ 100%) for short-term stress resilience and Net Stable Funding Ratio (NSFR = ASF / RSF ≥ 100%) for structural 1-year funding stability.',
    'The Three Lines of Defense model separates Front-Office Risk Ownership (Line 1), Independent Risk & Compliance Oversight such as CRO/CCO (Line 2), and Internal Audit Assurance (Line 3).',
    'SEBI (LODR) Regulations, 2015 (strengthened by the Uday Kotak Committee, 2017) mandate ≥50% Independent Directors if the Chairperson is executive/promoter, two-thirds Independent Directors on the Audit Committee, and a Risk Management Committee for top 1,000 listed firms.',
    'RBI’s 2021 Bank Governance Circular caps MD/CEO tenure in private banks at 15 years (12 years for promoter-CEOs), sets an upper age limit of 70 years, and mandates a Non-Executive Independent Chair.',
  ],
  sections: [
    {
      id: 'rcg-intro',
      heading: '1. Financial Risk Architecture & Systemic Interconnectedness',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'rcg-p1',
          text: 'Risk in finance is not synonymous with uncertainty alone; it represents measurable dispersion of unexpected financial outcomes that can erode economic capital or solvency. Banks and financial intermediaries intentionally absorb risk through maturity transformation (funding long-term illiquid assets with short-term withdrawable deposits), credit transformation, and liquidity transformation. Effective risk management does not aim to eliminate risk—which would eliminate economic return—but to price, diversify, hedge, and capitalize it within Board-approved Risk Appetite Statements (RAS).',
          keyPoint: true,
        },
        {
          id: 'rcg-p2',
          text: 'Distinguishing Expected Loss (EL) from Unexpected Loss (UL) is foundational to Basel capital regulation. Expected Loss represents the statistically predictable average credit loss over the cycle and must be absorbed by loan-loss pricing and Provisions; Unexpected Loss represents extreme tail volatility above the mean and must be absorbed by Shareholders’ Equity (Tier 1 Capital).',
        },
      ],
    },
    {
      id: 'rcg-taxonomy',
      heading: '2. Taxonomy of Financial & Banking Risks',
      kind: 'classification',
      paragraphs: [
        {
          id: 'rcg-p3',
          text: 'Under Basel Committee on Banking Supervision (BCBS) standards and RBI Master Directions, financial institutions manage four core Pillar 1/liquidity risk families alongside emerging strategic, reputational, and climate-related financial risks.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'rcg-risk-table',
            caption: 'Comprehensive Taxonomy of Financial Risks, Drivers & Mitigation Instruments',
            headers: ['Risk Category', 'Sub-Types & Economic Drivers', 'Measurement & Mitigation Architecture'],
            rows: [
              [
                'Credit Risk',
                'Default risk, Credit Spread/Downgrade risk, Counterparty Credit Risk (CCR), Concentration risk',
                'Internal/External Ratings, PD/LGD/EAD models, Collateral haircuts, Single/Group Borrower Exposure Caps (LEF), CDS, Securitization.',
              ],
              [
                'Market Risk',
                'Interest Rate Risk (yield curve/repricing), FX Risk, Equity Price Risk, Commodity Risk',
                'VaR, Expected Shortfall, Modified Duration, DV01, Greeks (Delta/Vega), Stop-loss limits, IRS/FX/Futures hedging.',
              ],
              [
                'Operational Risk',
                'Internal/external fraud, IT/cyber outages, Legal/compliance failure, Model & Business Disruption risk',
                'Risk & Control Self-Assessment (RCSA), Key Risk Indicators (KRIs), Loss Data Collection, Standardized Measurement Approach (SMA), BCP/DR.',
              ],
              [
                'Liquidity Risk',
                'Funding Liquidity Risk (deposit run/rollover freeze) & Market Liquidity Risk (fire-sale bid–ask widening)',
                'ALM Structural Liquidity Statements, LCR (≥100%), NSFR (≥100%), Contingency Funding Plans (CFP), RBI MSF window.',
              ],
              [
                'Climate & ESG Risk',
                'Physical Risk (floods/cyclones damaging collateral) & Transition Risk (stranded fossil-fuel assets under net-zero policy)',
                'RBI Climate Risk Stress Testing, Green taxonomy alignment, Sectoral exposure decarbonization disclosures.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'rcg-quant-metrics',
      heading: '3. Quantitative Risk Measurement: VaR, Expected Shortfall & Credit Loss',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'rcg-p4',
          text: 'Market risk measurement relies primarily on Value at Risk (VaR), computed via three methods: Variance–Covariance (Parametric Normal), Historical Simulation, and Monte Carlo Simulation. Despite its simplicity, VaR suffers from two mathematical weaknesses: (1) it fails to quantify extreme losses beyond the cutoff percentile ("tail blindness"), and (2) it is not sub-additive for skewed distributions, meaning portfolio VaR can occasionally exceed the sum of standalone VaRs. Consequently, Basel’s Fundamental Review of the Trading Book (FRTB) shifts capital calibration from 99% VaR to 97.5% Expected Shortfall (ES)—the conditional average of losses exceeding the VaR threshold.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'rcg-quant-formulas',
          title: 'Core Risk Measurement & ALM Equations',
          formulas: [
            {
              name: 'Credit Expected Loss (EL)',
              expression: 'EL = PD × LGD × EAD',
              variables: 'PD = Probability of Default (%), LGD = 1 − Recovery Rate (%), EAD = Exposure at Default (₹)',
              interpretation: 'Covered by loan pricing and provisions; Unexpected Loss determines regulatory capital.',
            },
            {
              name: 'Parametric Value at Risk (VaR)',
              expression: 'VaR(α, T) = Portfolio Value × z_α × σ_daily × √T',
              variables: 'z_α = normal quantile (1.645 for 95%, 2.326 for 99% one-tailed); T = holding days',
              interpretation: 'Assumes normally distributed i.i.d. returns; understates fat-tailed crisis losses.',
            },
            {
              name: 'Repricing Gap & NII Sensitivity',
              expression: 'Gap = RSA − RSL  ;  ΔNII ≈ Gap × Δr',
              variables: 'RSA = Rate Sensitive Assets, RSL = Rate Sensitive Liabilities in a given maturity bucket',
              interpretation: 'Positive Gap gains when rates rise; Negative Gap gains when rates fall.',
            },
            {
              name: 'Duration Gap & Equity Sensitivity',
              expression: 'DGAP = D_A − (L/A) × D_L  ;  ΔE ≈ −DGAP × A × [Δy / (1 + y)]',
              variables: 'D_A, D_L = Asset & Liability Durations; L/A = Leverage; E = Economic Value of Equity',
              interpretation: 'Banks with long-term fixed loans and short-term deposits have DGAP > 0 and lose equity value when rates spike.',
            },
            {
              name: 'Basel III Liquidity Ratios (LCR & NSFR)',
              expression: 'LCR = HQLA / Net Cash Outflows (30 days) ≥ 100%  ;  NSFR = ASF / RSF ≥ 100%',
              variables: 'HQLA = High Quality Liquid Assets; ASF/RSF = Available/Required Stable Funding (>1 yr)',
              interpretation: 'LCR ensures 30-day survival; NSFR curbs over-reliance on short-term wholesale funding.',
            },
          ],
        },
      ],
    },
    {
      id: 'rcg-alm-governance',
      heading: '4. Asset-Liability Management (ALM) & Three Lines of Defense',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'rcg-p5',
          text: 'Every Scheduled Commercial Bank and Middle/Upper-Layer NBFC operates an Asset-Liability Management Committee (ALCO) chaired by the MD/CEO or Executive Director, alongside heads of Treasury, Credit, and Risk. ALCO manages Structural Liquidity Statements across granular maturity buckets (Day 1, 2–7 days, 8–14 days, 15–30 days, up to >5 years)—where RBI caps cumulative negative mismatches in short-term buckets (e.g., 1–28 days)—and monitors Interest Rate Risk in the Banking Book (IRRBB) via Earnings-at-Risk (EaR) and Economic Value of Equity (EVE).',
        },
        {
          id: 'rcg-p6',
          text: 'Institutionally, enterprise risk management follows the Basel/IIA "Three Lines of Defense" model to prevent conflicts of interest between revenue-generating business units and risk gatekeepers.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'rcg-3lod-flow',
          title: 'Three Lines of Defense Governance Architecture in Banks',
          steps: [
            {
              step: 1,
              title: 'Board & Risk Management Committee (RMCB)',
              detail: 'Approves Risk Appetite Statement, capital/liquidity thresholds, and oversees independent risk culture.',
            },
            {
              step: 2,
              title: '1st Line: Business & Treasury Front Office',
              detail: 'Originates loans/trades, owns day-to-day risk within sanctioned limits, and conducts first-level KYC/credit checks.',
            },
            {
              step: 3,
              title: '2nd Line: Independent Risk (CRO) & Compliance (CCO)',
              detail: 'Reports directly to RMCB/Board; sets underwriting models, stress tests, VaR limits, and monitors regulatory compliance.',
            },
            {
              step: 4,
              title: '3rd Line: Internal Audit & RBI Supervisory Review (SREP)',
              detail: 'Provides independent assurance to Audit Committee on control efficacy, validated externally by RBI supervisors.',
            },
          ],
        },
      ],
    },
    {
      id: 'rcg-basel-pillars',
      heading: '5. Basel III Three-Pillar Architecture & Stress Testing',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'rcg-p7',
          text: 'Basel III rests on three mutually reinforcing pillars. Pillar 1 sets minimum quantitative capital charges for Credit, Market, and Operational Risk (Indian banks must maintain 9% CRAR + 2.5% Capital Conservation Buffer = 11.5%, plus Countercyclical Capital Buffer when activated and D-SIB surcharges for SBI, ICICI Bank, and HDFC Bank). Pillar 2 (Supervisory Review Process) requires banks to run an Internal Capital Adequacy Assessment Process (ICAAP) covering non-Pillar-1 risks like concentration risk, IRRBB, and reputational risk, reviewed by RBI under SREP. Pillar 3 enforces Market Discipline through mandatory quarterly disclosures of capital composition, leverage ratio, LCR, and NPA ageing.',
        },
        {
          id: 'rcg-p8',
          text: 'Because statistical VaR models break down during correlated liquidity panics, banks supplement VaR with Sensitivity Analysis, Historical/Hypothetical Scenario Stress Testing, and Reverse Stress Testing (identifying extreme scenarios capable of rendering the bank’s business model unviable).',
        },
      ],
    },
    {
      id: 'rcg-corp-gov-sebi',
      heading: '6. Corporate Governance Frameworks: Companies Act 2013 & SEBI LODR',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'rcg-p9',
          text: 'Corporate governance is the system of rules, board oversight, and accountability mechanisms that aligns managerial decisions with shareholders and broader stakeholders—mitigating the Principal–Agent problem (management vs dispersed owners) and Principal–Principal conflict (controlling promoters tunneling value from minority shareholders). India’s framework evolved from the Kumar Mangalam Birla Committee (1999) and Narayana Murthy Committee (2003) to the Companies Act, 2013 and the Uday Kotak Committee (2017) reforms embedded into SEBI (Listing Obligations and Disclosure Requirements — LODR) Regulations, 2015.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Board Composition & Independence: At least 6 directors for top 2,000 listed entities with at least 1 Independent Woman Director; ≥33% Independent Directors if Chairperson is non-executive non-promoter, and ≥50% Independent Directors if Chairperson is executive or related to promoter.',
        'Audit Committee (Reg 18 LODR): Minimum 3 directors, with ≥2/3rds Independent Directors, chaired by an Independent Director; all members financially literate and at least one with accounting/financial expertise.',
        'Risk Management Committee (Reg 21 LODR): Mandatory for top 1,000 listed entities by market cap, chaired by a Board member, meeting at least twice yearly to oversee cyber and enterprise risks.',
        'Related Party Transactions (RPTs): Material RPTs require prior Audit Committee approval (by Independent Directors only) and majority-of-minority shareholder approval without promoter voting.',
        'Vigil Mechanism & Business Responsibility (BRSR): Mandatory protected whistleblower channel directly accessible to Audit Committee Chair, plus ESG disclosures via Business Responsibility and Sustainability Reporting (BRSR) for top 1,000 listed firms.',
      ],
    },
    {
      id: 'rcg-rbi-bank-gov',
      heading: '7. Special Corporate Governance Standards for Banks (RBI 2021 Guidelines)',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'rcg-p10',
          text: 'Unlike non-financial corporates where shareholders bear primary residual risk, banks operate with ~90% depositor leverage and implicit public safety nets. Failure of bank governance (evidenced in Yes Bank, PMC Bank, and Laxmi Vilas Bank episodes) threatens systemic confidence. Accordingly, RBI’s April 2021 Master Instructions on Corporate Governance in Private Sector Banks, Small Finance Banks, and foreign bank subsidiaries impose stricter board guardrails than general company law.',
        },
        {
          id: 'rcg-p11',
          text: 'Under RBI’s norms: (1) Chair of the Board must be an Independent Director; (2) MD & CEO or Whole-Time Director (WTD) tenure in the same bank is capped at 15 years (capped at 12 years if the MD/CEO is also a promoter/major shareholder, extendable to 15 only in extraordinary circumstances), with an upper age limit of 70 years; (3) Non-Executive Directors’ total tenure cannot exceed 8 consecutive years with an upper age limit of 75 years; (4) Chief Risk Officer (CRO) and Chief Compliance Officer (CCO) have fixed minimum tenures and protected direct reporting to Risk/Audit Committees to prevent commercial pressure; and (5) Mandatory Malus and Clawback clauses on variable pay of Material Risk Takers.',
        },
      ],
    },
    {
      id: 'rcg-limitations',
      heading: '8. Model Failures & Governance Challenges',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'rcg-p12',
          text: 'Quantitative risk models suffer from procyclicality (underestimating PD and volatility during booms, overreacting during busts), correlation breakdowns (correlations spike toward 1.0 during crises, eroding diversification benefits assumed in VaR), and blind spots in unmodeled liquidity spirals (such as the 2023 Silicon Valley Bank collapse driven by unhedged Held-to-Maturity bond duration risk paired with concentrated uninsured digital deposit flight).',
        },
        {
          id: 'rcg-p13',
          text: 'In corporate governance, "box-ticking" compliance remains a chronic challenge: nominee or "friendly" independent directors reluctant to challenge dominant promoters, statutory auditor rotation loopholes, evergreening of stressed corporate loans, and opaque multi-layered holding structures require active forensic supervision alongside statutory rules.',
        },
      ],
    },
    {
      id: 'rcg-summary',
      heading: '9. Exam Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'rcg-p14',
          text: 'Master both quantitative risk mechanics and institutional governance rules: EL = PD × LGD × EAD; VaR vs Expected Shortfall; Repricing Gap (RSA − RSL) and Duration Gap; LCR (30-day HQLA) and NSFR (1-year stable funding); Three Lines of Defense; SEBI LODR thresholds (≥50% IDs for executive chair, 2/3 IDs on Audit Committee); and RBI’s 15-year/12-year MD/CEO tenure and 70-year age caps.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-rcg-rbi-gov',
      title: 'Corporate Governance in Banks – Appointment of Directors and Constitution of Committees of the Board & Guidelines on ALM',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Department of Regulation Circulars (April 2021) & Basel III Master Circulars',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-rcg-sebi-lodr',
      title: 'SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015 & Report of the Committee on Corporate Governance (Kotak Committee)',
      institution: 'Securities and Exchange Board of India (SEBI)',
      chapterOrDocument: 'Chapter IV: Board of Directors, Audit Committee & Risk Management Committee',
      url: 'https://www.sebi.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-rcg-bcbs',
      title: 'Basel III: Finalising Post-Crisis Reforms & Minimum Capital Requirements for Market Risk (FRTB)',
      institution: 'Bank for International Settlements (BIS) — BCBS',
      chapterOrDocument: 'Credit, Market (VaR/Expected Shortfall), Operational & Liquidity Risk Standards',
      url: 'https://www.bis.org/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-fin-rk-1',
      topicId: 'fin-risk-corporate-governance',
      subjectId: 'finance',
      question:
        'A commercial bank reports Rate Sensitive Assets (RSA) of ₹4,500 crore and Rate Sensitive Liabilities (RSL) of ₹3,200 crore in its 3–6 month maturity bucket. If benchmark interest rates rise by 100 bps (+1%), what is the expected directional impact on Net Interest Income (NII) in that bucket?',
      options: [
        'NII decreases by ₹13 crore because funding costs rise faster.',
        'NII increases by approximately ₹13 crore because RSA exceeds RSL (Positive Repricing Gap).',
        'NII remains unchanged because RSA and RSL cancel out.',
        'Tier 1 equity declines automatically by ₹1,300 crore.',
      ],
      correctIndex: 1,
      explanation:
        'Repricing Gap = RSA − RSL = ₹4,500 − ₹3,200 = +₹1,300 crore. Approximate change in NII = Gap × Δr = ₹1,300 crore × (+0.01) = +₹13 crore.',
      incorrectOptionExplanations: {
        0: 'NII decreases on a rate hike only when RSL > RSA (a Negative Repricing Gap).',
        2: 'NII is unaffected only when Gap = 0 (RSA = RSL).',
        3: 'Repricing gap affects periodic NII, not an instant ₹1,300 crore capital write-off.',
      },
      difficulty: 'advanced',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-rk-2',
      topicId: 'fin-risk-corporate-governance',
      subjectId: 'finance',
      question:
        'Why did the Basel Committee on Banking Supervision (BCBS) shift market risk calibration under FRTB from Value at Risk (VaR) toward Expected Shortfall (ES)?',
      options: [
        'Because VaR can only measure operational fraud and ignores interest rates.',
        'Because VaR ignores the magnitude of extreme tail losses beyond the confidence threshold and lacks sub-additivity.',
        'Because Expected Shortfall eliminates the need for holding any Tier 1 capital.',
        'Because VaR requires a 10-year holding period for every equity share.',
      ],
      correctIndex: 1,
      explanation:
        'VaR merely indicates the minimum loss at the worst (1−α)% cutoff without measuring how severe tail losses beyond that cutoff can be, and is not always sub-additive. Expected Shortfall averages losses in the tail beyond the threshold and is a coherent risk measure.',
      incorrectOptionExplanations: {
        0: 'VaR is specifically a market-risk metric covering interest rate, FX, equity, and commodity exposures.',
        2: 'Expected Shortfall typically produces more conservative (higher) capital requirements for fat-tailed trading books.',
        3: 'Basel VaR historically used a 10-day (not 10-year) liquidity horizon.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-rk-3',
      topicId: 'fin-risk-corporate-governance',
      subjectId: 'finance',
      question:
        'Under SEBI (LODR) Regulations, 2015, what is the minimum required composition of Independent Directors in the Audit Committee of a listed company?',
      options: [
        'At least one-third of the committee',
        'At least one-half of the committee',
        'At least two-thirds of the committee, with an Independent Director as Chairperson',
        '100% Independent Directors in all listed companies',
      ],
      correctIndex: 2,
      explanation:
        'Regulation 18 of SEBI (LODR) Regulations mandates a minimum of 3 directors in the Audit Committee, of whom at least two-thirds must be Independent Directors, and the Chairperson must be an Independent Director.',
      incorrectOptionExplanations: {
        0: 'One-third applies to full Board independence when the Board Chairperson is non-executive non-promoter.',
        1: 'One-half applies to full Board independence when the Chairperson is executive or promoter-related.',
        3: '100% Independent Directors is required only for certain super-voting-right (SR) share structures, not standard Audit Committees.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-rk-4',
      topicId: 'fin-risk-corporate-governance',
      subjectId: 'finance',
      question:
        'Under RBI’s 2021 Corporate Governance instructions for Private Sector Banks, what are the maximum permitted tenure and upper age limit for an MD & CEO who is NOT a promoter or major shareholder?',
      options: [
        '8 years tenure; 65 years upper age limit',
        '12 years tenure; 75 years upper age limit',
        '15 years tenure in the same bank; 70 years upper age limit',
        'Unlimited tenure subject to annual shareholder resolution',
      ],
      correctIndex: 2,
      explanation:
        'RBI caps the tenure of an MD & CEO / WTD in the same private bank at 15 years (12 years for promoter/major-shareholder CEOs in normal course) and sets an upper age limit of 70 years.',
      incorrectOptionExplanations: {
        0: '8 consecutive years is the tenure cap for Non-Executive Directors (whose upper age limit is 75).',
        1: '12 years applies to promoter-CEOs, while 75 years is the upper age limit for Non-Executive Directors.',
        3: 'RBI explicitly capped CEO tenures in 2021 to prevent management entrenchment.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-fin-rk-5',
      topicId: 'fin-risk-corporate-governance',
      subjectId: 'finance',
      question:
        'In credit risk modeling, a corporate loan has Exposure at Default (EAD) of ₹100 crore, Probability of Default (PD) of 2%, and expected Recovery Rate of 40%. What is its Expected Loss (EL)?',
      options: ['₹0.80 crore', '₹1.20 crore', '₹2.00 crore', '₹40.00 crore'],
      correctIndex: 1,
      explanation:
        'Loss Given Default (LGD) = 1 − Recovery Rate = 1 − 0.40 = 60%. Expected Loss = PD × LGD × EAD = 0.02 × 0.60 × ₹100 crore = ₹1.20 crore.',
      incorrectOptionExplanations: {
        0: '₹0.80 crore mistakenly uses Recovery Rate (40%) instead of LGD (1 − 40% = 60%).',
        2: '₹2.00 crore ignores recovery completely (assumes 100% LGD).',
        3: '₹40.00 crore is the recoverable amount if default were 100% certain, not Expected Loss.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
