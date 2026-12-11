import type { StudyTopic } from '../../types/content';

export const bankTerminologyProducts: StudyTopic = {
  id: 'bank-terminology-products',
  subjectId: 'banking-awareness',
  unitId: 'bank-u1',
  unitTitle: 'Banking History, Structure, Law & Terminology',
  chapterId: 'bank-c4',
  chapterTitle: 'Banking Terminology, Deposits & Credit Products',
  title: 'Banking Terminology, Deposit & Credit Products, Interest Benchmarks & KYC/DICGC',
  description:
    'Comprehensive reference covering CASA & Term Deposits, NRE/NRO/FCNR(B) accounts, Fund & Non-Fund credit facilities, MCLR vs EBLR pricing, IFSC/MICR/SWIFT/LEI codes, bank profitability ratios, KYC/PMLA/DICGC norms, and security charges.',
  syllabusMapping: [
    'sbi-po-banking-structure',
    'sbi-clerk-payments',
    'ibps-clerk-markets',
    'ibps-rrb-clerk-payments',
  ],
  examTags: [
    'SBI PO',
    'SBI Clerk',
    'IBPS PO',
    'IBPS Clerk',
    'IBPS RRB PO',
    'IBPS RRB Clerk',
    'RBI Grade B Phase I',
  ],
  difficulty: 'foundation',
  estimatedMinutes: 36,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'Savings Bank interest is calculated on a daily product basis since 1 April 2010; under Section 26A of the BR Act, 1949, deposits unclaimed for 10 years or more are transferred to RBI’s Depositor Education and Awareness Fund (DEAF).',
    'Effective 1 October 2019, RBI mandated External Benchmark Lending Rate (EBLR—linked to Repo Rate, 3M/6M T-Bill, or FBIL benchmark) for all new floating-rate personal, retail, and MSME loans, replacing MCLR for those segments.',
    'IFSC is an 11-character alphanumeric code (first 4 bank, 5th always "0", last 6 branch); MICR is a 9-digit numeric code (3 city, 3 bank, 3 branch); SWIFT/BIC is 8 or 11 characters; LEI is a 20-character global entity code.',
    'DICGC (wholly owned RBI subsidiary under the DICGC Act, 1961) insures deposits up to ₹5 lakh per depositor per bank (covering principal + interest, raised from ₹1 lakh on 4 February 2020), with claims payable within 90 days under the 2021 Amendment.',
    'Under PMLA, 2002, banks must report Cash Transaction Reports (CTR) for cash transactions exceeding ₹10 lakh in a month and Suspicious Transaction Reports (STR) within 7 days to FIU-IND.',
    'Pledge (Sec 172, Indian Contract Act) transfers possession of movable goods to the lender; Hypothecation keeps possession with the borrower; Mortgage (Transfer of Property Act, 1882 Sec 58) creates a charge over immovable property.',
  ],
  sections: [
    {
      id: 'btp-deposits',
      heading: '1. Deposit Products: CASA, Term Deposits, BSBDA & Unclaimed Deposits',
      kind: 'classification',
      paragraphs: [
        {
          id: 'btp-p1',
          text: 'Bank liabilities are anchored by retail and corporate deposits divided into Demand Liabilities (repayable on demand) and Time Liabilities (repayable after an agreed maturity). Low-cost CASA deposits—Current Accounts (zero interest, unlimited transactions, primarily for businesses, often paired with Overdraft limits) and Savings Accounts (interest calculated daily on end-of-day balance since 1 April 2010 and credited quarterly/half-yearly)—form the cheapest funding source for Indian banks.',
          keyPoint: true,
        },
        {
          id: 'btp-p2',
          text: 'Term Deposits lock funds for fixed tenors: Fixed Deposits (FDs, minimum 7 days to maximum 10 years normally; bulk deposits defined as single rupee term deposits of ₹3 crore and above for SCBs per RBI’s 2024 revision, with non-callable retail FDs allowed above ₹1 crore) and Recurring Deposits (RDs, monthly instalments typically 6 months to 10 years). Basic Savings Bank Deposit Accounts (BSBDA) require zero minimum balance and provide four free monthly withdrawals.',
        },
        {
          id: 'btp-p3',
          text: 'An account becomes "inoperative" or "dormant" if there are no customer-induced transactions for over 2 years (interest credits or bank charges do not reset dormancy; banks cannot levy penal charges for non-maintenance of minimum balance in inoperative accounts). Under Section 26 and 26A of the Banking Regulation Act, 1949, balances unclaimed for 10 years or more are transferred to RBI’s Depositor Education and Awareness Fund (DEAF), though depositors or legal heirs retain a perpetual right to reclaim funds with prescribed interest—facilitated via RBI’s centralized UDGAM (Unclaimed Deposits – Gateway to Access inforMation) portal.',
        },
      ],
    },
    {
      id: 'btp-nri-accounts',
      heading: '2. NRI Banking Accounts: NRE, NRO & FCNR(B)',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'btp-p4',
          text: 'Under FEMA (Deposit) Regulations, Non-Resident Indians (NRIs) and Persons of Indian Origin (PIOs) / Overseas Citizens of India (OCIs) hold specialized accounts depending on whether the source of funds is foreign remittances or domestic Indian income (such as rent, dividends, or pensions).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'nri-accounts-table',
            caption: 'Comparative Matrix of NRI Deposit Accounts under FEMA Regulations',
            headers: ['Feature', 'NRE (Non-Resident External)', 'NRO (Non-Resident Ordinary)', 'FCNR(B) (Foreign Currency Non-Resident Banks)'],
            rows: [
              ['Currency of Account', 'Indian Rupee (INR)', 'Indian Rupee (INR)', 'Permitted freely convertible Foreign Currencies (USD, GBP, EUR, JPY, etc.)'],
              ['Account Types', 'Savings, Current, Recurring, Fixed Deposit', 'Savings, Current, Recurring, Fixed Deposit', 'Term Deposit ONLY (1 year to 5 years; no Savings/Current)'],
              ['Source of Funds', 'Foreign remittances / NRE / FCNR(B) transfers', 'Indian income (rent, pension, dividend) + foreign remittances', 'Foreign remittances / NRE / FCNR(B) transfers'],
              ['Repatriability', '100% freely repatriable (principal + interest)', 'Interest freely repatriable; Principal up to USD 1 million/FY (post-tax)', '100% freely repatriable (principal + interest)'],
              ['Indian Income Tax on Interest', 'Tax-exempt in India (while NRI status holds)', 'Taxable in India (TDS @ 30% + surcharge/cess unless DTAA relief)', 'Tax-exempt in India (while NRI status holds)'],
              ['Exchange Rate Risk', 'Borne by Depositor (INR denominated)', 'Borne by Depositor (INR denominated)', 'Protected against INR depreciation (held in foreign currency)'],
            ],
          },
        },
      ],
    },
    {
      id: 'btp-credit-products',
      heading: '3. Credit Products: Fund-Based vs Non-Fund-Based Facilities',
      kind: 'types',
      paragraphs: [
        {
          id: 'btp-p5',
          text: 'Bank credit divides into Fund-Based facilities (involving immediate cash outflow) and Non-Fund-Based facilities (contingent commitments recorded off-balance-sheet unless invoked). Fund-based facilities include Term Loans (fixed repayment schedule for capex/housing/vehicles), Cash Credit (CC—revolving working capital limit against inventory/receivables drawing power), Overdraft (OD—allowing debit beyond zero balance against FD/shares/property), and Bill Purchase/Discounting (advancing funds against commercial trade bills).',
        },
        {
          id: 'btp-p6',
          text: 'Non-fund-based facilities facilitate domestic and cross-border trade without immediate liquidity outlay: a Bank Guarantee (BG—Financial Guarantee, Performance Guarantee, or Deferred Payment Guarantee) assures payment if the applicant defaults on contractual obligations; a Letter of Credit (LC—Sight, Usance, Irrevocable, Confirmed, Revolving, Red Clause allowing pre-shipment advance, or Back-to-Back) substitutes the issuing bank’s creditworthiness for the importer’s in international trade.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'btp-interest-benchmarks',
      heading: '4. Evolution of Lending Rate Benchmarks: BPLR → Base Rate → MCLR → EBLR',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'btp-p7',
          text: 'To improve monetary policy transmission—ensuring RBI Repo Rate cuts actually reach borrowers—India reformed bank loan pricing across four regimes: Benchmark Prime Lending Rate (BPLR, 2003, criticized for opaque below-BPLR corporate lending); Base Rate (July 2010, prohibiting sub-Base Rate loans); Marginal Cost of Funds based Lending Rate (MCLR, April 2016, incorporating four components: Marginal Cost of Funds, Negative Carry on CRR, Operating Costs, and Tenor Premium, with periodic 6/12-month resets); and External Benchmark Lending Rate (EBLR, mandatory from 1 October 2019).',
          keyPoint: true,
        },
        {
          id: 'btp-p8',
          text: 'Under EBLR, all new floating-rate personal/retail loans (housing, auto, education) and loans to Micro, Small, and Medium Enterprises must be linked to an external market benchmark—either RBI’s Policy Repo Rate, Government of India 3-Month or 6-Month Treasury Bill yields, or any other benchmark published by Financial Benchmarks India Pvt. Ltd. (FBIL)—and reset at least once every three months. The bank adds a fixed credit-risk/operating Spread over the benchmark.',
        },
      ],
    },
    {
      id: 'btp-codes-identifiers',
      heading: '5. Core Banking Codes & Identifiers: IFSC, MICR, SWIFT & LEI',
      kind: 'classification',
      paragraphs: [
        {
          id: 'btp-p9',
          text: 'Electronic clearing, cheque sorting, cross-border messaging, and large-borrower risk tracking rely on globally and nationally standardized alphanumeric identifiers.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'banking-codes-table',
            caption: 'Standardized Financial & Banking Identifiers Used in India',
            headers: ['Code / Identifier', 'Length & Format', 'Internal Structure', 'Primary Usage'],
            rows: [
              ['IFSC (Indian Financial System Code)', '11 characters (Alphanumeric)', 'Chars 1–4: Bank code; Char 5: "0" (reserved); Chars 6–11: Branch code', 'NEFT, RTGS, IMPS routing across bank branches in India'],
              ['MICR (Magnetic Ink Character Recognition)', '9 digits (Numeric)', 'Digits 1–3: City (PIN prefix); Digits 4–6: Bank; Digits 7–9: Branch', 'Automated cheque sorting and clearing via CTS'],
              ['SWIFT / BIC (Bank Identifier Code)', '8 or 11 characters (Alphanumeric)', '4 Bank + 2 Country ("IN") + 2 Location + optional 3 Branch ("XXX" for HQ)', 'Secure international interbank messaging and wire transfers'],
              ['LEI (Legal Entity Identifier)', '20 characters (Alphanumeric)', 'ISO 17442 global standard issued by GLEIF / LEIL in India', 'Mandatory for corporate borrowers ≥₹50 cr (phased to ≥₹5 cr) and RTGS/NEFT ≥₹50 cr'],
              ['MMID (Mobile Money Identifier)', '7 digits (Numeric)', 'First 4 digits identify bank; last 3 identify customer account', 'IMPS mobile-to-mobile transfers without IFSC'],
            ],
          },
        },
      ],
    },
    {
      id: 'btp-ratios',
      heading: '6. Core Bank Profitability, Liquidity & Efficiency Metrics',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'btp-p10',
          text: 'Analysts and RBI supervisors evaluate a bank’s operational health through spread profitability, deposit franchise stickiness, credit deployment efficiency, and loss absorption buffers.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'bank-metrics-formulas',
          title: 'High-Yield Bank Financial & Operational Formulas',
          formulas: [
            {
              name: 'Net Interest Income (NII) & Net Interest Margin (NIM)',
              expression: 'NII = Interest Earned − Interest Expended;  NIM = (NII / Average Interest-Earning Assets) × 100',
              variables: 'Interest-earning assets include advances and interest-bearing investments',
              interpretation: 'Core profitability gauge of financial intermediation; healthy Indian SCBs typically post 3%–4.5% NIM.',
            },
            {
              name: 'CASA Ratio',
              expression: 'CASA Ratio (%) = [(Current Deposits + Savings Deposits) / Total Deposits] × 100',
              variables: 'Low-cost demand deposits relative to total deposit base',
              interpretation: 'Higher CASA reduces Cost of Funds and widens NIM.',
            },
            {
              name: 'Credit–Deposit Ratio (CDR)',
              expression: 'CDR (%) = (Total Advances / Total Deposits) × 100',
              variables: 'Measures share of mobilized deposits deployed into loans',
              interpretation: 'Very high CDR (>80%–85%) signals tight liquidity; very low CDR signals weak credit demand.',
            },
            {
              name: 'Provisioning Coverage Ratio (PCR)',
              expression: 'PCR (%) = (Total Provisions Held for NPAs / Gross NPAs) × 100',
              variables: 'Reflects balance-sheet cushion already set aside against bad loans',
              interpretation: 'Higher PCR (≥70%) insulates net profit and net worth from future credit write-offs.',
            },
            {
              name: 'Cost-to-Income Ratio',
              expression: 'Cost-to-Income (%) = [Operating Expenses / (NII + Non-Interest Income)] × 100',
              variables: 'Operating expenses cover staff, technology, and branch overheads',
              interpretation: 'Lower ratio reflects superior operational efficiency.',
            },
          ],
        },
      ],
    },
    {
      id: 'btp-kyc-pmla-dicgc',
      heading: '7. KYC/AML Compliance (PMLA 2002), DICGC Deposit Insurance & Nomination',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'btp-p11',
          text: 'RBI’s Master Direction – Know Your Customer (KYC), 2016 rests on four pillars: Customer Acceptance Policy (CAP), Risk Management (Low, Medium, High risk categorization with periodic re-KYC every 10/8/2 years respectively), Customer Identification Procedures (CIP), and Monitoring of Transactions. Six documents qualify as Officially Valid Documents (OVDs): Passport, Driving Licence, Proof of Possession of Aadhaar Number, Voter’s Identity Card, NREGA Job Card, and National Population Register (NPR) letter. Video-based Customer Identification Process (V-CIP) enables paperless remote onboarding.',
        },
        {
          id: 'btp-p12',
          text: 'Under the Prevention of Money Laundering Act (PMLA), 2002, banks must maintain transaction records for 5 years and file reports with the Financial Intelligence Unit – India (FIU-IND): Cash Transaction Reports (CTRs) for cash transactions ≥ ₹10 lakh (single or integrally connected in a month) by the 15th of the succeeding month, and Suspicious Transaction Reports (STRs) within 7 working days of confirming suspicion regardless of amount.',
        },
        {
          id: 'btp-p13',
          text: 'Deposit Insurance is administered by the Deposit Insurance and Credit Guarantee Corporation (DICGC, a wholly owned RBI subsidiary under the DICGC Act, 1961). Effective 4 February 2020, DICGC covers up to ₹5 lakh per depositor per bank (principal and interest combined) in the same capacity and right—covering commercial banks, RRBs, SFBs, PBs, LABs, and co-operative banks (not PACS or NBFCs). Under the DICGC (Amendment) Act, 2021, insured depositors receive payouts within 90 days even when a bank is placed under RBI moratorium. Nomination provisions under Sections 45ZA–45ZF of the BR Act, 1949 govern deposits, safe custody, and lockers.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'btp-charges-glossary',
      heading: '8. Security Charges & Essential Banking Glossary',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'btp-p14',
          text: 'When banks lend against collateral, the exact legal charge depends on whether the asset is movable, immovable, documentary, or financial, and who retains physical possession.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'security-charges-table',
            caption: 'Legal Modes of Creating Charge on Collateral in Bank Lending',
            headers: ['Mode of Charge', 'Statutory Basis', 'Asset Type & Possession', 'Examples'],
            rows: [
              ['Pledge', 'Sec 172, Indian Contract Act, 1872', 'Movable goods; Possession transferred to Lender (Pawnor → Pawnee)', 'Gold loans, warehouse receipts, pledged shares'],
              ['Hypothecation', 'SARFAESI Act, 2002 Sec 2(1)(n)', 'Movable assets; Possession & ownership remain with Borrower', 'Auto loans, working capital inventory/stock, machinery'],
              ['Mortgage', 'Sec 58, Transfer of Property Act, 1882', 'Immovable property; Interest transferred while possession normally stays with borrower (Equitable Mortgage via deposit of title deeds)', 'Home loans, commercial real estate loans'],
              ['Assignment', 'Sec 130, Transfer of Property Act, 1882', 'Actionable claims / intangible financial rights transferred to bank', 'Life insurance policies (LIC), book debts, government receivables'],
              ['Lien', 'Sec 171, Indian Contract Act, 1872', 'Right to retain goods/securities already in bank’s possession until debt is paid', 'Loan against bank’s own Fixed Deposit (FD)'],
            ],
          },
        },
      ],
      bulletPoints: [
        'Nostro, Vostro & Loro Accounts: Nostro ("our account with you") is an Indian bank’s FX account held in a foreign bank; Vostro ("your account with us") is a foreign bank’s INR account in India; Loro ("their account with them") refers to a third bank’s account.',
        'Escrow Account: A ring-fenced third-party account where funds are held and released strictly upon fulfillment of pre-agreed contractual/project milestones.',
        'Bancassurance: Distribution of insurance products by banks as corporate agents (IRDAI allows tie-ups with up to 9 life, 9 general, and 9 standalone health insurers).',
        'Para-Banking: Permissible non-core financial activities undertaken by banks (credit cards, mutual funds, leasing, factoring, primary dealership) under Section 6(1) BR Act.',
        'Haircut: Percentage reduction applied to a collateral’s market value when computing its loanable or repo value to cushion price volatility.',
        'Account Aggregator (AA): RBI-licensed NBFC-AA consent manager enabling secure, encrypted financial data sharing between Financial Information Providers (FIPs) and Users (FIUs) without storing data.',
      ],
    },
    {
      id: 'btp-revision-summary',
      heading: '9. Revision Summary & Exam Memory Anchors',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'btp-p15',
          text: 'Consolidate high-frequency exam distinctions: (1) NRE & FCNR(B) interest is tax-free and fully repatriable, whereas NRO interest is taxable and principal repatriation is capped at USD 1 million/FY; (2) EBLR applies to retail/MSME floating loans since Oct 2019 with 3-month resets; (3) IFSC (11 chars, 5th = 0), MICR (9 digits), SWIFT (8/11), LEI (20 chars); (4) DICGC covers ₹5 lakh within 90 days; (5) Pledge = bank holds possession vs Hypothecation = borrower holds movable possession vs Mortgage = immovable property.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-btp-kyc-eblr',
      title: 'Master Direction – Know Your Customer (KYC) Direction, 2016 & External Benchmark Based Lending Guidelines',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'KYC/AML, DEAF Scheme (Sec 26A BR Act) & EBLR Pricing Norms',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-btp-dicgc',
      title: 'Deposit Insurance Coverage & Amendments (DICGC Act, 1961)',
      institution: 'Deposit Insurance and Credit Guarantee Corporation (DICGC)',
      chapterOrDocument: '₹5 Lakh Coverage Limit & 90-Day Interim Payout Framework',
      url: 'https://www.dicgc.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-btp-fiu',
      title: 'Prevention of Money Laundering Act (PMLA), 2002 — Reporting Obligations',
      institution: 'Financial Intelligence Unit – India (FIU-IND)',
      chapterOrDocument: 'CTR & STR Filing Thresholds and Timelines',
      url: 'https://fiuindia.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-bank-term-1',
      topicId: 'bank-terminology-products',
      subjectId: 'banking-awareness',
      question:
        'An NRI receives monthly rental income from an apartment in Bengaluru and wants to deposit it in India. Which account must be used, and what is the Indian income tax treatment of interest earned thereon?',
      options: [
        'NRE Account; interest is completely exempt from Indian income tax',
        'FCNR(B) Account; interest is exempt from Indian income tax',
        'NRO Account; interest is taxable in India (subject to TDS)',
        'BSBDA Account; interest is exempt up to ₹10 lakh',
      ],
      correctIndex: 2,
      explanation:
        'Domestic Indian income (such as rent, dividends, or Indian pension) of an NRI must be credited to an NRO (Non-Resident Ordinary) rupee account, and interest earned on NRO balances is taxable in India with TDS.',
      incorrectOptionExplanations: {
        0: 'NRE accounts can only receive foreign remittances or transfers from other NRE/FCNR(B) accounts, not domestic rupee rental income.',
        1: 'FCNR(B) is a foreign-currency term deposit funded strictly from abroad.',
        3: 'BSBDA is a domestic financial-inclusion savings account for resident individuals.',
      },
      difficulty: 'intermediate',
      examRelevance: ['SBI PO', 'IBPS Clerk', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-term-2',
      topicId: 'bank-terminology-products',
      subjectId: 'banking-awareness',
      question:
        'When a borrower pledges gold ornaments with a bank to obtain a loan, versus buying a car on an auto loan where the borrower retains possession of the vehicle, which pair of legal charges correctly describes the two transactions?',
      options: [
        'Mortgage for gold; Lien for car',
        'Pledge for gold; Hypothecation for car',
        'Hypothecation for gold; Pledge for car',
        'Assignment for gold; Mortgage for car',
      ],
      correctIndex: 1,
      explanation:
        'Under Section 172 of the Indian Contract Act, Pledge involves delivery of movable possession (gold) to the lender, whereas Hypothecation creates a charge over movable property (vehicle) while possession remains with the borrower.',
      incorrectOptionExplanations: {
        0: 'Mortgage applies only to immovable property under Section 58 of the Transfer of Property Act.',
        2: 'The two concepts are inverted here.',
        3: 'Assignment transfers actionable claims such as insurance policies or book debts, not gold.',
      },
      difficulty: 'foundation',
      examRelevance: ['IBPS Clerk', 'SBI Clerk', 'IBPS RRB Clerk'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-term-3',
      topicId: 'bank-terminology-products',
      subjectId: 'banking-awareness',
      question:
        'What is the maximum deposit insurance cover provided by DICGC per depositor per bank, and within how many days must insured funds be made available under the DICGC (Amendment) Act, 2021 when a bank is placed under moratorium?',
      options: [
        '₹1 lakh; 180 days',
        '₹2 lakh; 60 days',
        '₹5 lakh; 90 days',
        '₹10 lakh; 30 days',
      ],
      correctIndex: 2,
      explanation:
        'DICGC insures principal and interest combined up to ₹5 lakh per depositor per bank (since 4 February 2020), and the 2021 Amendment guarantees payout within 90 days of RBI imposing restrictions/moratorium.',
      incorrectOptionExplanations: {
        0: '₹1 lakh was the pre-February 2020 cap; payouts earlier had no 90-day statutory deadline.',
        1: '₹2 lakh is the Payments Bank balance cap, not the DICGC insurance ceiling.',
        3: 'DICGC coverage is ₹5 lakh, not ₹10 lakh.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI PO', 'SBI Clerk', 'IBPS Clerk', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-term-4',
      topicId: 'bank-terminology-products',
      subjectId: 'banking-awareness',
      question:
        'In an 11-character Indian Financial System Code (IFSC) such as SBIN0001234, what does the fifth character ("0") signify, and how many digits does a MICR code contain?',
      options: [
        'Fifth character identifies the state; MICR has 11 digits',
        'Fifth character is always zero reserved for future use; MICR has 9 digits',
        'Fifth character denotes currency; MICR has 6 digits',
        'Fifth character is a random checksum; MICR has 20 characters',
      ],
      correctIndex: 1,
      explanation:
        'In an 11-character IFSC, the first 4 alphabetic characters identify the bank, the 5th character is always "0" reserved for future use, and the last 6 identify the branch. MICR is a 9-digit numeric code (3 city + 3 bank + 3 branch).',
      incorrectOptionExplanations: {
        0: 'The 5th character is a fixed zero, not a state code, and MICR has 9 digits, not 11.',
        2: 'MICR has 9 digits, not 6.',
        3: '20 characters describes the Legal Entity Identifier (LEI), not MICR.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI Clerk', 'IBPS Clerk', 'IBPS RRB Clerk'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-term-5',
      topicId: 'bank-terminology-products',
      subjectId: 'banking-awareness',
      question:
        'Under Section 26A of the Banking Regulation Act, 1949, after how many years of remaining unclaimed must banks transfer credit balances to RBI’s Depositor Education and Awareness Fund (DEAF)?',
      options: ['2 years', '5 years', '10 years', '15 years'],
      correctIndex: 2,
      explanation:
        'After 2 years of no customer-induced activity, an account becomes inoperative/dormant; after 10 years or more of remaining unclaimed, balances are transferred to DEAF under Section 26A of the BR Act, 1949.',
      incorrectOptionExplanations: {
        0: '2 years marks classification as an inoperative/dormant account, not transfer to DEAF.',
        1: '5 years is the PMLA record-retention window, not the DEAF transfer threshold.',
        3: 'The statutory threshold under Section 26A is 10 years, not 15 years.',
      },
      difficulty: 'intermediate',
      examRelevance: ['SBI PO', 'IBPS PO', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default bankTerminologyProducts;
