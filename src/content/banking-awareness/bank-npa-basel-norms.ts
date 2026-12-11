import type { StudyTopic } from '../../types/content';

export const bankNpaBaselNorms: StudyTopic = {
  id: 'bank-npa-basel-norms',
  subjectId: 'banking-awareness',
  unitId: 'bank-u2',
  unitTitle: 'Prudential Norms, Payments & Institutions',
  chapterId: 'bank-c5',
  chapterTitle: 'Asset Classification, NPAs, IBC & Basel III Norms',
  title: 'Non-Performing Assets (NPAs), Asset Classification, IBC & Basel III Capital Norms',
  description:
    'Authoritative Master Topic linking Banking Awareness and RBI Grade B Finance: IRACP 90-day & crop-season NPA norms, SMA-0/1/2 early warning, provisioning matrix, SARFAESI/IBC/NARCL/June 7 Circular, PCA Framework, and Basel III CRAR, CCB, CCyB, D-SIBs, Leverage Ratio, LCR & NSFR.',
  syllabusMapping: ['rbi-fin-banking-reg', 'sbi-po-banking-structure', 'ibps-po-npa-basel', 'ibps-rrb-po-psl'],
  examTags: [
    'RBI Grade B Phase I',
    'RBI Grade B Finance',
    'SBI PO',
    'IBPS PO',
    'IBPS RRB PO',
    'UPSC Mains GS III',
  ],
  difficulty: 'intermediate',
  estimatedMinutes: 38,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'finance',
      rationale:
        'Basel III capital buffers, risk-weighted assets, and liquidity ratios form the backbone of bank risk management and financial stability.',
    },
  ],
  importantFacts: [
    'A loan turns into a Non-Performing Asset (NPA) when interest and/or principal remains overdue for more than 90 days; for agricultural loans, the trigger is two crop seasons (short-duration crops) or one crop season (long-duration crops).',
    'Before breaching the 90-day NPA threshold, banks classify stressed accounts into Special Mention Accounts: SMA-0 (1–30 days), SMA-1 (31–60 days), and SMA-2 (61–90 days), with CRILC reporting required for aggregate exposures of ₹5 crore and above.',
    'Non-performing assets progress through three tiers: Sub-Standard (NPA for ≤ 12 months), Doubtful (Sub-Standard for > 12 months, split into D1/D2/D3), and Loss Asset (uncollectible per bank, auditors, or RBI).',
    'Under RBI’s Prudential Framework (7 June 2019), lenders must review defaults within 30 days and execute an Inter-Creditor Agreement (ICA) backed by 75% of lenders by value and 60% by number, facing 20%–35% additional provisioning penalties if resolution fails within 180/365 days.',
    'Under RBI’s Basel III implementation, Indian SCBs must maintain minimum CET1 of 5.5%, Tier 1 of 7.0%, Total CRAR of 9.0% (vs BCBS 8.0%), plus a 2.5% Capital Conservation Buffer (CCB)—totalling 11.5% of Risk-Weighted Assets.',
    'Basel III liquidity standards require Liquidity Coverage Ratio (LCR ≥ 100%) for 30-day acute stress resilience via HQLA, and Net Stable Funding Ratio (NSFR ≥ 100%) over a 1-year structural horizon, alongside a Leverage Ratio floor of 3.5% (4.0% for D-SIBs).',
  ],
  sections: [
    {
      id: 'npa-iracp-foundations',
      heading: '1. Income Recognition & Asset Classification (IRACP) Foundations',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'npa-p1',
          text: 'Under RBI’s Master Circular on Prudential Norms on Income Recognition, Asset Classification and Provisioning (IRACP), income on Performing (Standard) assets is recognized on an accrual basis, whereas income on Non-Performing Assets (NPAs) can be recognized ONLY on a cash/realization basis—meaning accrued but uncollected interest must be reversed once an account turns NPA. This prevents banks from inflating artificial profits on non-paying loans.',
          keyPoint: true,
        },
        {
          id: 'npa-p2',
          text: 'An asset becomes non-performing when it ceases to generate income for the bank. Specifically, an NPA is a loan or advance where: (a) interest and/or principal instalment remains overdue for more than 90 days in respect of a Term Loan; (b) a Cash Credit / Overdraft (CC/OD) account remains "Out of Order" for more than 90 days (i.e., continuous balance exceeding sanctioned limit/drawing power, or credits insufficient to cover interest debited over 90 days); (c) a bill purchased/discounted remains overdue for more than 90 days; or (d) for Agricultural Advances, principal or interest remains overdue for two crop seasons (short-duration crops) or one crop season (long-duration crops exceeding one year).',
        },
      ],
    },
    {
      id: 'npa-sma-classification',
      heading: '2. Early Warning (SMA-0/1/2), Asset Categories & Provisioning Norms',
      kind: 'classification',
      paragraphs: [
        {
          id: 'npa-p3',
          text: 'To detect stress early and halt "evergreening" (disguising bad loans via fresh top-up loans), RBI mandates tagging overdue Standard accounts into Special Mention Accounts (SMAs) and weekly/monthly reporting to the Central Repository of Information on Large Credits (CRILC) for borrowers with aggregate fund and non-fund exposure of ₹5 crore and above. Once past 90 days, an NPA moves sequentially through Sub-Standard, Doubtful (D1, D2, D3), and Loss categories with rising mandatory loan-loss provisions charged against bank profits.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'npa-iracp-matrix',
            caption: 'RBI IRACP Classification, Overdue Duration & Provisioning Requirements',
            headers: ['Asset / Watch Category', 'Overdue / Duration Criterion', 'Minimum Provisioning Requirement (SCBs)'],
            rows: [
              ['Standard Asset', 'Regular payments; no overdue >90 days', 'Farm & SME: 0.25%; Commercial Real Estate (CRE): 1.00%; CRE-Residential Housing: 0.75%; All others: 0.40%'],
              ['SMA-0', 'Principal/interest overdue 1–30 days (or incipient stress)', 'Tracked as Standard Asset; CRILC alert if ≥₹5 cr'],
              ['SMA-1', 'Principal/interest overdue 31–60 days', 'Tracked as Standard Asset; heightened lender monitoring'],
              ['SMA-2', 'Principal/interest overdue 61–90 days', 'Imminent NPA warning; credit committees alerted'],
              ['Sub-Standard Asset', 'Remained NPA for ≤ 12 months', '15% on secured portion; 25% on unsecured portion (20% for infrastructure escrow shortfalls)'],
              ['Doubtful – D1', 'Remained Sub-Standard >12 months (Doubtful up to 1 year)', '25% on secured portion + 100% on unsecured portion'],
              ['Doubtful – D2', 'Doubtful for > 1 year and up to 3 years', '40% on secured portion + 100% on unsecured portion'],
              ['Doubtful – D3', 'Doubtful for > 3 years', '100% on secured portion + 100% on unsecured portion'],
              ['Loss Asset', 'Identified as uncollectible by bank, auditors, or RBI', '100% provision or complete write-off from balance sheet'],
            ],
          },
        },
      ],
      callout: {
        title: 'Gross NPA vs Net NPA & Write-Off Distinction',
        body: 'Gross NPA (GNPA) is the total stock of non-performing loans before deducting provisions. Net NPA (NNPA) = Gross NPA minus loan-loss provisions held (and DICGC/ECGC claims received). Crucially, a "technical write-off" removes fully provided NPAs from the balance sheet for tax/capital efficiency while preserving the bank’s legal right to recover—it is NOT a loan waiver.',
        variant: 'concept',
      },
    },
    {
      id: 'npa-resolution-tools',
      heading: '3. NPA Resolution Architecture: Lok Adalats, DRTs, SARFAESI, IBC & NARCL',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'npa-p4',
          text: 'India deploys a multi-tiered recovery and resolution ladder scaled by ticket size and legal complexity: Lok Adalats (under Legal Services Authorities Act, 1987) handle small consensual claims up to ₹20 lakh with zero court fee; Debt Recovery Tribunals (DRTs and appellate DRATs under the RDDBFI Act, 1993) adjudicate bank recovery suits of ₹20 lakh and above (threshold raised from ₹10 lakh in 2018); and Asset Reconstruction Companies (ARCs) buy stressed loans at a discount for specialized recovery.',
        },
        {
          id: 'npa-p5',
          text: 'The SARFAESI Act, 2002 (Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act) empowers secured creditors to enforce security without court intervention: after classifying an account as NPA, the bank issues a 60-day statutory demand notice under Section 13(2); if unpaid, Section 13(4) authorizes taking possession and auctioning the collateral (excluding agricultural land, exposures ≤ ₹1 lakh, or where remaining dues are <20% of principal + interest). Security interests are registered centrally with CERSAI.',
        },
        {
          id: 'npa-p6',
          text: 'For systemic corporate defaults, the Insolvency and Bankruptcy Code (IBC), 2016 shifted India from "debtor-in-possession" to "creditor-in-control". Triggered on defaults of ≥ ₹1 crore (raised from ₹1 lakh in 2020) before the National Company Law Tribunal (NCLT) and overseen by the Insolvency and Bankruptcy Board of India (IBBI), a Resolution Professional takes management control while a Committee of Creditors (CoC, requiring 66% voting share) approves a resolution plan within 180 days (extendable by 90 days; outer statutory cap 330 days including litigation)—failing which liquidation follows. To clear legacy big-ticket PSBs’ bad loans (≥ ₹500 crore), the Government backed NARCL (National Asset Reconstruction Company Ltd, 51% PSB-owned) paired with IDRCL using a 15% cash + 85% Government-guaranteed Security Receipts (SRs) model.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'npa-resolution-flow',
          title: 'Stressed Asset Lifecycle: From First Default to Resolution / Recovery',
          steps: [
            {
              step: 1,
              title: 'Day 1–90: SMA Tagging & 30-Day Review Period',
              detail: 'Account flagged as SMA-0 (1–30d), SMA-1 (31–60d), SMA-2 (61–90d). Under June 7, 2019 Circular, default triggers mandatory 30-day lender review and ICA.',
            },
            {
              step: 2,
              title: 'Day 91: NPA Classification & Provisioning',
              detail: 'Loan classified as Sub-Standard; interest accrual ceases; bank initiates 15%/25% provisioning and reverses uncollected interest.',
            },
            {
              step: 3,
              title: 'Bilateral / Multi-Lender Resolution (180 Days)',
              detail: 'Restructuring outside IBC via ICA (75% by value, 60% by number); delay beyond 180/365 days attracts +20%/+15% penal provisioning.',
            },
            {
              step: 4,
              title: 'Secured Enforcement (SARFAESI / DRT / NARCL)',
              detail: '60-day Section 13(2) notice → Section 13(4) asset possession & auction, DRT claim (≥₹20L), or sale to ARCs/NARCL.',
            },
            {
              step: 5,
              title: 'Corporate Insolvency (IBC 2016 via NCLT)',
              detail: 'CIRP initiated (≥₹1 cr default); moratorium imposed; CoC (66% vote) approves turnaround plan within 270/330 days or triggers liquidation.',
            },
          ],
        },
      ],
    },
    {
      id: 'npa-june7-pca',
      heading: '4. RBI June 7, 2019 Stressed Asset Circular & Revised PCA Framework',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'npa-p7',
          text: 'After the Supreme Court struck down RBI’s Feb 12, 2018 circular in Dharani Sugars (2019) for issuing a blanket Section 35AA insolvency mandate, RBI issued the Prudential Framework for Resolution of Stressed Assets (7 June 2019), replacing earlier schemes (CDR, SDR, S4A, JLF). It gives lenders a 30-day Review Period from default to design a Resolution Plan; if multiple lenders are involved, signing an Inter-Creditor Agreement (ICA) binds all lenders whenever approved by 75% by value and 60% by number. Failure to implement a viable plan within 180 days imposes an additional 20% provision (rising by another 15%—to 35% total—after 365 days), creating strong financial incentives for timely action.',
        },
        {
          id: 'npa-p8',
          text: 'At the bank-wide supervisory level, RBI operates the Prompt Corrective Action (PCA) Framework (revised November 2021, effective 1 January 2022) to intervene early in weak SCBs across three Risk Thresholds (RT-1, RT-2, RT-3) monitoring Capital (CRAR and CET1), Asset Quality (Net NPA ratio: ≥6%, ≥9%, ≥12%), and Leverage Ratio (Tier 1 Leverage ≤4.0% / <3.5%). Triggering PCA restricts dividend distribution, branch expansion, management compensation, and high-risk lending, and can lead to board supersession or forced merger at RT-3.',
        },
      ],
    },
    {
      id: 'basel-evolution',
      heading: '5. Evolution of Basel Accords (Basel I, II & III)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'npa-p9',
          text: 'Headquartered at the Bank for International Settlements (BIS) in Basel, Switzerland, the Basel Committee on Banking Supervision (BCBS) sets global prudential capital and liquidity standards to prevent cross-border bank failures. Basel I (1988) introduced a simple 8% minimum Capital-to-Risk-Weighted Assets Ratio (CRAR) addressing only Credit Risk across broad risk buckets (0%, 20%, 50%, 100%). Basel II (2004) introduced a Three-Pillar architecture—Pillar 1 (Minimum Capital for Credit, Market, and Operational Risks), Pillar 2 (Supervisory Review Process / ICAAP), and Pillar 3 (Market Discipline via public disclosures).',
        },
        {
          id: 'npa-p10',
          text: 'The 2008 Global Financial Crisis exposed thin equity quality, hidden off-balance-sheet leverage, and acute wholesale funding runs—prompting Basel III (2010, finalized 2017). Basel III sharply raised Common Equity Tier 1 (CET1) quality, added countercyclical and systemic buffers, introduced a non-risk-based Leverage Ratio backstop, and pioneered quantitative liquidity standards (LCR and NSFR).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'basel-iii-india-table',
            caption: 'Basel III Minimum Capital & Buffer Requirements: BCBS Global Floor vs RBI India Norms (% of RWA)',
            headers: ['Capital Component', 'BCBS Global Minimum', 'RBI Minimum (India)', 'Key Eligible Instruments & Rules'],
            rows: [
              ['Common Equity Tier 1 (CET1)', '4.5%', '5.5%', 'Paid-up equity share capital, statutory/disclosed reserves, retained earnings (highest loss-absorption)'],
              ['Additional Tier 1 (AT1)', 'Up to 1.5%', 'Up to 1.5%', 'Perpetual Non-Cumulative Preference Shares (PNCPS) & Perpetual Debt Instruments (subject to write-down/conversion at PONV)'],
              ['Minimum Tier 1 Capital (CET1 + AT1)', '6.0%', '7.0%', 'Going-concern capital absorbing losses while bank remains solvent'],
              ['Tier 2 Capital', 'Up to 2.0%', 'Up to 2.0%', 'Subordinated debt (≥5 yr maturity), general provisions (capped at 1.25% credit RWA), revaluation reserves (55% discount)'],
              ['Minimum Total Capital (CRAR)', '8.0%', '9.0%', 'Minimum Tier 1 + Tier 2 before buffers'],
              ['Capital Conservation Buffer (CCB)', '2.5% (CET1)', '2.5% (CET1)', 'Mandatory buffer built in good times; breach restricts dividends and bonuses'],
              ['Total CRAR + CCB', '10.5%', '11.5%', 'Effective floor for all Scheduled Commercial Banks in India'],
              ['Countercyclical Capital Buffer (CCyB)', '0%–2.5% (CET1)', '0%–2.5% (Currently 0%)', 'Macroprudential buffer activated by RBI during excessive credit booms'],
              ['D-SIB Additional CET1 Surcharge', '1.0%–3.5% (G-SIBs)', '0.20%–0.80% (D-SIBs)', 'Applies to SBI, HDFC Bank, and ICICI Bank based on systemic importance buckets'],
            ],
          },
        },
      ],
    },
    {
      id: 'basel-formulas-liquidity',
      heading: '6. Basel III Formulas, Leverage Ratio, LCR & NSFR',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'npa-p11',
          text: 'Under Pillar 1, banks compute Risk-Weighted Assets (RWA) separately for Credit Risk (Standardized Approach using external ratings in India, or Internal Ratings-Based approaches), Market Risk (Standardized Duration Method / Value-at-Risk), and Operational Risk (Basic Indicator Approach — 15% of 3-year average positive gross income, Standardized Approach, or Basel III’s consolidated Standardized Measurement Approach). Alongside risk-weighted CRAR, Basel III enforces a non-risk-weighted Leverage Ratio and two complementary liquidity ratios.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'npa-basel-formulas',
          title: 'Essential NPA & Basel III Regulatory Ratios',
          formulas: [
            {
              name: 'Capital to Risk-Weighted Assets Ratio (CRAR)',
              expression: 'CRAR (%) = [(Tier 1 Capital + Tier 2 Capital) / Total Risk-Weighted Assets] × 100',
              variables: 'Total RWA = Credit RWA + Market RWA + Operational RWA; India Floor = 9.0% (+ 2.5% CCB = 11.5%)',
              interpretation: 'Measures solvency buffer relative to riskiness of assets; sovereign G-Secs carry 0% credit risk weight.',
            },
            {
              name: 'Basel III Leverage Ratio',
              expression: 'Leverage Ratio (%) = [Tier 1 Capital / Total Exposure Measure (On- + Off-Balance Sheet)] × 100',
              variables: 'RBI Floor: ≥ 4.0% for D-SIBs and ≥ 3.5% for other SCBs',
              interpretation: 'Non-risk-based backstop preventing excessive balance-sheet leverage regardless of low internal risk weights.',
            },
            {
              name: 'Liquidity Coverage Ratio (LCR)',
              expression: 'LCR (%) = [Stock of High-Quality Liquid Assets (HQLA) / Total Net Cash Outflows over next 30 calendar days] × 100 ≥ 100%',
              variables: 'Level 1 HQLA (cash, excess CRR, G-Secs/FALLCR) carries 0% haircut; Level 2A/2B carry 15%–50% haircuts',
              interpretation: 'Ensures short-term 30-day survival under acute idiosyncratic + market-wide liquidity stress.',
            },
            {
              name: 'Net Stable Funding Ratio (NSFR)',
              expression: 'NSFR (%) = [Available Stable Funding (ASF) / Required Stable Funding (RSF)] × 100 ≥ 100%',
              variables: 'Evaluated over a 1-year structural horizon; retail deposits & equity carry high ASF weights',
              interpretation: 'Curbs maturity mismatch by requiring long-term illiquid loans to be backed by stable funding.',
            },
            {
              name: 'Net NPA Ratio',
              expression: 'Net NPA (%) = [(Gross NPA − Provisions on NPAs) / (Gross Advances − Provisions on NPAs)] × 100',
              variables: 'PCA thresholds trigger at Net NPA ≥ 6% (RT-1), ≥ 9% (RT-2), and ≥ 12% (RT-3)',
              interpretation: 'Captures residual unprovided bad-loan burden threatening bank equity.',
            },
          ],
        },
      ],
    },
    {
      id: 'npa-dsib-ecl',
      heading: '7. Domestic Systemically Important Banks (D-SIBs) & Expected Credit Loss (ECL)',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'npa-p12',
          text: 'Applying the "too big to fail" regulatory principle, RBI identifies Domestic Systemically Important Banks (D-SIBs) annually based on size, interconnectedness, lack of readily available substitutes, and complexity. In India, State Bank of India, HDFC Bank, and ICICI Bank are designated as D-SIBs and must hold additional CET1 capital surcharges (beyond 11.5%) and a higher 4.0% Leverage Ratio.',
        },
        {
          id: 'npa-p13',
          text: 'To align Indian accounting with global IFRS 9 standards, RBI has initiated transition groundwork toward an Expected Credit Loss (ECL) provisioning regime—shifting from the backward-looking "incurred loss" model (provisioning only after 90-day default) to forward-looking lifetime expected loss provisioning across Stage 1, Stage 2, and Stage 3 assets.',
        },
      ],
    },
    {
      id: 'npa-challenges-summary',
      heading: '8. Structural Challenges & Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'npa-p14',
          text: 'Persistent challenges in stressed asset management include judicial delays and heavy haircuts in NCLT proceedings (sometimes exceeding 60%–70% on legacy cases), slow capital market depth for AT1 bonds following write-down episodes, and cyclical provisioning pressure during macroeconomic shocks.',
        },
        {
          id: 'npa-p15',
          text: 'Revision Checklist: 90-day rule (2/1 crop seasons for agri); SMA-0 (1–30), SMA-1 (31–60), SMA-2 (61–90); Sub-Standard ≤12m → Doubtful (>12m; D1/D2/D3) → Loss; SARFAESI 60-day notice; DRT ≥₹20L; IBC ≥₹1 cr & 66% CoC; June 7 Circular (30d review, ICA 75%/60%, 180d +20%/+15%); Basel III India (CET1 5.5%, Tier 1 7.0%, CRAR 9.0% + CCB 2.5% = 11.5%; LCR & NSFR ≥100%; Leverage 3.5%/4.0%).',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-npa-iracp',
      title: 'Master Circular – Prudential Norms on Income Recognition, Asset Classification and Provisioning (IRACP) & June 7, 2019 Stressed Assets Circular',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'NPA Definitions, SMA-0/1/2, Provisioning Rates & ICA Framework',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-npa-basel',
      title: 'Master Circular – Basel III Capital Regulations & Liquidity Standards (LCR / NSFR)',
      institution: 'Reserve Bank of India (RBI) / Basel Committee on Banking Supervision (BIS)',
      chapterOrDocument: 'CET1, Tier 1, CRAR, CCB, Leverage Ratio, D-SIBs & HQLA Rules',
      url: 'https://www.bis.org/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-npa-ibbi',
      title: 'Insolvency and Bankruptcy Code, 2016 & SARFAESI Act, 2002',
      institution: 'Insolvency and Bankruptcy Board of India (IBBI) / India Code',
      chapterOrDocument: 'CIRP Timelines, CoC Thresholds & Non-Judicial Enforcement',
      url: 'https://ibbi.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-bank-npa-1',
      topicId: 'bank-npa-basel-norms',
      subjectId: 'banking-awareness',
      question:
        'A term loan instalment remains overdue for 45 days. Under RBI’s Special Mention Account (SMA) early-warning framework, how is the account classified?',
      options: ['SMA-0', 'SMA-1', 'SMA-2', 'Sub-Standard Asset'],
      correctIndex: 1,
      explanation:
        'SMA-0 covers 1–30 days overdue, SMA-1 covers 31–60 days overdue, SMA-2 covers 61–90 days overdue, and beyond 90 days the loan becomes a Sub-Standard Non-Performing Asset.',
      incorrectOptionExplanations: {
        0: 'SMA-0 applies only up to 30 days overdue.',
        2: 'SMA-2 applies from 61 to 90 days overdue.',
        3: 'Sub-Standard classification begins only after crossing 90 days overdue.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI PO', 'IBPS PO', 'RBI Grade B Finance'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-npa-2',
      topicId: 'bank-npa-basel-norms',
      subjectId: 'banking-awareness',
      question:
        'Under RBI’s Basel III norms for Indian Scheduled Commercial Banks, what is the minimum Common Equity Tier 1 (CET1) ratio BEFORE the Capital Conservation Buffer, and what is the minimum Total CRAR INCLUDING CCB?',
      options: [
        '4.5% CET1; 10.5% Total CRAR + CCB',
        '5.5% CET1; 11.5% Total CRAR + CCB',
        '6.0% CET1; 12.0% Total CRAR + CCB',
        '7.0% CET1; 13.5% Total CRAR + CCB',
      ],
      correctIndex: 1,
      explanation:
        'RBI prescribes stricter floors than BCBS: minimum CET1 of 5.5% (vs BCBS 4.5%), Tier 1 of 7.0%, Total CRAR of 9.0%, plus a 2.5% Capital Conservation Buffer (CCB), totalling 11.5%.',
      incorrectOptionExplanations: {
        0: '4.5% CET1 and 10.5% total are BCBS global minima, not RBI’s stricter Indian norms.',
        2: '6.0% is BCBS minimum Tier 1 capital, not RBI’s CET1.',
        3: '7.0% is RBI’s minimum Tier 1 capital (CET1 + AT1), not CET1 alone.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'IBPS PO', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-npa-3',
      topicId: 'bank-npa-basel-norms',
      subjectId: 'banking-awareness',
      question:
        'Under RBI’s Prudential Framework for Resolution of Stressed Assets (June 7, 2019), what approval threshold is required among lenders to make an Inter-Creditor Agreement (ICA) resolution plan binding on all participating lenders?',
      options: [
        '51% by value and 51% by number of lenders',
        '66% by value only',
        '75% by value of total outstanding credit facilities and 60% by number of lenders',
        '100% unanimous consent of every lender',
      ],
      correctIndex: 2,
      explanation:
        'Under the June 7, 2019 Circular, an ICA resolution decision agreed by lenders representing 75% by value of total outstanding credit facilities and 60% by number is binding on all lenders.',
      incorrectOptionExplanations: {
        0: 'Simple 51% majority is insufficient under the ICA framework.',
        1: '66% by value is the CoC voting threshold under IBC 2016, not RBI’s ICA rule.',
        3: 'Requiring 100% unanimity caused holdout gridlocks under earlier JLF regimes and was deliberately replaced.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'IBPS PO', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-npa-4',
      topicId: 'bank-npa-basel-norms',
      subjectId: 'banking-awareness',
      question:
        'For an agricultural loan granted for a short-duration crop versus a long-duration crop, when does the account become a Non-Performing Asset (NPA)?',
      options: [
        'Overdue for 90 days in both cases',
        'Overdue for two crop seasons (short-duration) and one crop season (long-duration)',
        'Overdue for one crop season (short-duration) and two crop seasons (long-duration)',
        'Overdue for three years in both cases',
      ],
      correctIndex: 1,
      explanation:
        'Under RBI IRACP norms, agricultural advances turn NPA if principal or interest remains overdue for two crop seasons for short-duration crops and one crop season for long-duration crops (crops with crop season >1 year).',
      incorrectOptionExplanations: {
        0: 'The 90-day standard rule applies to non-agricultural term loans and CC/OD accounts, not seasonal crop loans.',
        2: 'Short-duration and long-duration thresholds are reversed here.',
        3: 'Three years applies to Doubtful-D3 classification, not initial NPA recognition.',
      },
      difficulty: 'foundation',
      examRelevance: ['IBPS RRB PO', 'IBPS PO', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-npa-5',
      topicId: 'bank-npa-basel-norms',
      subjectId: 'banking-awareness',
      question:
        'What specific balance-sheet vulnerability does the Basel III Net Stable Funding Ratio (NSFR) address compared to the Liquidity Coverage Ratio (LCR)?',
      options: [
        'NSFR tests 30-day acute cash survival; LCR tests 1-year structural funding',
        'NSFR ensures long-term assets are backed by stable funding over a 1-year horizon; LCR ensures 30-day survival against acute cash outflows using HQLA',
        'NSFR measures credit default risk on sovereign bonds; LCR measures operational fraud losses',
        'NSFR applies only to Payments Banks; LCR applies only to RRBs',
      ],
      correctIndex: 1,
      explanation:
        'LCR = HQLA / Net Cash Outflows over 30 days ≥ 100% (short-term stress survival), while NSFR = Available Stable Funding / Required Stable Funding ≥ 100% over a 1-year horizon (structural maturity-mismatch control).',
      incorrectOptionExplanations: {
        0: 'The 30-day vs 1-year time horizons are reversed here.',
        2: 'Both LCR and NSFR are liquidity standards, not credit or operational risk ratios.',
        3: 'Basel III LCR and NSFR apply to Scheduled Commercial Banks (excluding RRBs/LABs/PBs).',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Finance', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default bankNpaBaselNorms;
