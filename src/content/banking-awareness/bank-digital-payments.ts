import type { StudyTopic } from '../../types/content';

export const bankDigitalPayments: StudyTopic = {
  id: 'bank-digital-payments',
  subjectId: 'banking-awareness',
  unitId: 'bank-u2',
  unitTitle: 'Prudential Norms, Payments & Institutions',
  chapterId: 'bank-c6',
  chapterTitle: 'Digital Payments: UPI, NEFT, RTGS, IMPS & NPCI',
  title: 'Digital Payment Systems in India: UPI, NEFT, RTGS, IMPS, CBDC & NPCI',
  description:
    'Comprehensive technical and regulatory reference covering the PSS Act 2007, NPCI architecture, operational specifications of NEFT, RTGS, IMPS, UPI, AePS, BBPS, NACH, PPIs, Tokenization, Digital Rupee (e₹), and RBI’s failed-transaction TAT & zero-liability norms.',
  syllabusMapping: ['rbi-p1-ga-banking', 'sbi-clerk-payments', 'ibps-clerk-markets', 'ibps-rrb-clerk-payments'],
  examTags: [
    'RBI Grade B Phase I',
    'SBI PO',
    'SBI Clerk',
    'IBPS PO',
    'IBPS Clerk',
    'IBPS RRB PO',
    'IBPS RRB Clerk',
  ],
  difficulty: 'foundation',
  estimatedMinutes: 34,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'The Payment and Settlement Systems Act, 2007 designates RBI as the statutory regulator of payment systems in India, assisted by the Board for Regulation and Supervision of Payment and Settlement Systems (BPSS).',
    'NPCI (National Payments Corporation of India), incorporated in December 2008 as a Section 8 not-for-profit company promoted by RBI and IBA, operates UPI, IMPS, RuPay, AePS, NACH, NETC/FASTag, CTS, NFS, and BBPS.',
    'NEFT operates 24×7×365 (since 16 December 2019) settling in 48 half-hourly Deferred Net Settlement batches with NO RBI-prescribed minimum or maximum transfer cap (cash-based remittances capped at ₹50,000).',
    'RTGS operates 24×7×365 (since 14 December 2020) on a Real-Time Gross Settlement basis for high-value transfers with a minimum floor of ₹2 lakh and NO upper ceiling.',
    'IMPS provides instant 24×7 interbank transfers with a per-transaction ceiling of ₹5 lakh; standard UPI P2P/P2M limit is ₹1 lakh per day (enhanced to ₹2 lakh for capital markets/insurance and ₹5 lakh for tax, hospitals, education, and IPO/RBI Retail Direct).',
    'Under RBI’s Harmonisation of Turn Around Time (TAT) norms, failed ATM/IMPS/UPI P2P debits must be auto-reversed within T+1 calendar days (T+5 for merchant/POS/AePS), failing which banks owe ₹100 per day compensation.',
  ],
  sections: [
    {
      id: 'bdp-pss-npci',
      heading: '1. Statutory Governance (PSS Act, 2007) & NPCI Institutional Ecosystem',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bdp-p1',
          text: 'Under the Payment and Settlement Systems Act, 2007 (effective August 2008), no entity can commence or operate a payment system in India without authorization from the Reserve Bank of India. Policy oversight is steered by the Board for Regulation and Supervision of Payment and Settlement Systems (BPSS)—a sub-committee of the RBI Central Board chaired by the RBI Governor—while RBI’s Department of Payment and Settlement Systems (DPSS) executes licensing, supervision, and RBI Payments Vision 2025 ("E-Payments for Everyone, Everywhere, Everytime" built on 4 Es: Integrity, Inclusion, Innovation, Institutionalisation).',
          keyPoint: true,
        },
        {
          id: 'bdp-p2',
          text: 'Operating responsibilities are cleanly bifurcated: RBI directly owns and operates large-value and batch interbank rails (RTGS and NEFT), whereas retail digital payment infrastructure is operated predominantly by the National Payments Corporation of India (NPCI). Incorporated in December 2008 under Section 25 of the Companies Act, 1956 (now Section 8 of the Companies Act, 2013) as a not-for-profit umbrella entity backed by RBI and the Indian Banks’ Association (IBA) with 10 core promoter banks, NPCI also spun off NPCI Bharat BillPay Ltd (NBBL) for bill payments and NPCI International Payments Ltd (NIPL) to take UPI and RuPay global.',
        },
      ],
    },
    {
      id: 'bdp-rbi-rails',
      heading: '2. RBI-Operated Payment Rails: NEFT & RTGS',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'bdp-p3',
          text: 'National Electronic Funds Transfer (NEFT, launched 2005) is a nation-wide Deferred Net Settlement (DNS) system settling transactions in 48 half-hourly batches every day, 24×7×365 (since 16 December 2019). There is no RBI-prescribed minimum or maximum limit for account-to-account NEFT transfers (individual banks may set internet/mobile channel caps; walk-in non-account cash remittances and Indo-Nepal remittances via NEFT are capped at ₹50,000 per transaction). Each NEFT transaction carries a 16-character Unique Transaction Reference (UTR), and RBI waived NEFT/RTGS processing charges on online customer transactions effective July 2019.',
        },
        {
          id: 'bdp-p4',
          text: 'Real Time Gross Settlement (RTGS, launched 2004) processes high-value transfers continuously one-to-one ("real-time" and "gross" without netting) with immediate finality and irrevocability in RBI central bank money. Available 24×7×365 since 14 December 2020 (making India one of the few major jurisdictions with round-the-clock RTGS), it carries a minimum transaction value of ₹2,00,000 and no upper ceiling, utilizes ISO 20022 messaging standards, and generates a 22-character UTR.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'bdp-npci-rails',
      heading: '3. NPCI Instant & Card Rails: IMPS, UPI & RuPay',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'bdp-p5',
          text: 'Immediate Payment Service (IMPS, launched November 2010) provides instant 24×7 interbank clearing via Account + IFSC, Mobile Number + 7-digit MMID, or Aadhaar number, with a per-transaction ceiling enhanced by RBI from ₹2 lakh to ₹5 lakh. Unified Payments Interface (UPI, launched April 2016) revolutionized retail payments by layering an interoperable Virtual Payment Address (VPA, e.g., user@bank) and single-click two-factor authentication (device binding + 4/6-digit UPI PIN) atop the IMPS settlement backbone.',
        },
        {
          id: 'bdp-p6',
          text: 'While standard UPI person-to-person (P2P) and merchant (P2M) transactions are capped at ₹1 lakh per day (and 20 P2P transactions in 24 hours), NPCI/RBI permit ₹2 lakh per transaction for capital markets, collections, and insurance, and ₹5 lakh per transaction for tax payments, hospitals, educational institutions, IPO applications (ASBA), and RBI Retail Direct G-Sec purchases. RuPay (launched 2012) serves as India’s indigenous card network across debit, credit (including RuPay Credit Card linkage on UPI), prepaid, and NCMC (National Common Mobility Card) transit wallets.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'digital-payments-matrix',
            caption: 'Operational Comparison of Major Indian Electronic Payment Systems',
            headers: ['System', 'Operator', 'Settlement Mechanism', 'Hours & Availability', 'Limits & Key Identifiers'],
            rows: [
              ['NEFT', 'RBI', 'Deferred Net Settlement (48 half-hourly batches)', '24×7×365 (since Dec 2019)', 'Min: ₹1 (no floor); Max: No RBI cap (₹50k cash); 16-char UTR; IFSC'],
              ['RTGS', 'RBI', 'Real-Time Gross Settlement (irrevocable)', '24×7×365 (since Dec 2020)', 'Min: ₹2,00,000; Max: No RBI cap; 22-char UTR; ISO 20022'],
              ['IMPS', 'NPCI', 'Instant real-time interbank', '24×7×365', 'Min: ₹1; Max: ₹5,00,000 per txn; Account+IFSC or Mobile+MMID'],
              ['UPI', 'NPCI', 'Instant real-time via VPA / QR / Mobile', '24×7×365', 'Standard: ₹1L/day; Select categories: ₹2L / ₹5L (tax, hospitals, education, IPO)'],
              ['AePS', 'NPCI', 'Biometric Aadhaar authentication at micro-ATMs', '24×7×365', 'Bank-wise limits (commonly ₹10,000/txn, ₹50,000/day); zero smartphone needed'],
            ],
          },
        },
        {
          type: 'flowchart',
          id: 'upi-four-party-flow',
          title: 'UPI Four-Party Architecture & Real-Time Transaction Settlement Flow',
          steps: [
            {
              step: 1,
              title: 'Initiation at Payer PSP App',
              detail: 'Payer enters Payee VPA or scans QR code on a TPAP/PSP app, verifies payee name, and enters encrypted UPI PIN (2FA).',
            },
            {
              step: 2,
              title: 'NPCI Central Switch VPA Resolution',
              detail: 'Payer PSP routes request to NPCI UPI switch, which queries Payee PSP to resolve VPA into Beneficiary Bank account + IFSC.',
            },
            {
              step: 3,
              title: 'Remitter Bank Debit Authorization',
              detail: 'NPCI sends debit instruction to Remitter (Payer’s) Bank, which validates UPI PIN against HSM, checks balance, and debits account.',
            },
            {
              step: 4,
              title: 'Beneficiary Bank Credit Execution',
              detail: 'Upon debit confirmation, NPCI instructs Beneficiary Bank to credit payee’s account instantaneously.',
            },
            {
              step: 5,
              title: 'Dual Confirmation & Multilateral Settlement',
              detail: 'NPCI sends instant success responses to both PSPs; interbank net positions settle cyclically in RBI’s central settlement account.',
            },
          ],
        },
      ],
    },
    {
      id: 'bdp-inclusive-offline',
      heading: '4. Inclusive, Feature-Phone & Offline Rails: AePS, 123PAY & UPI Lite',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'bdp-p7',
          text: 'To ensure digital payments reach non-smartphone and rural users, NPCI operates the Aadhaar Enabled Payment System (AePS)—enabling biometric (fingerprint/iris) cash withdrawal, deposit, balance enquiry, and Aadhaar-to-Aadhaar fund transfer via Business Correspondents’ micro-ATMs—alongside BHIM Aadhaar Pay for merchant payments and *99# USSD mobile banking.',
        },
        {
          id: 'bdp-p8',
          text: 'RBI and NPCI further expanded inclusion through UPI 123PAY (enabling feature-phone users to transact via IVR call, app functionality, missed call, or proximity sound-based payments without internet), UPI Lite (an on-device wallet permitting pinless small-value payments without hitting core banking servers, enhanced to ₹1,000 per transaction and ₹5,000 total wallet balance under RBI’s 2024 revision), UPI LiteX (NFC-based completely offline transfers), UPI AutoPay (recurring e-mandates), and UPI Circle (delegated secondary-user payments).',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'bdp-clearing-transit',
      heading: '5. Bulk Clearing, Bill Payments & Transit Rails (NACH, BBPS, NETC, NFS)',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bdp-p9',
          text: 'Beyond P2P and P2M rails, NPCI runs foundational clearing and utility backbones across India’s banking system:',
        },
      ],
      bulletPoints: [
        'NACH (National Automated Clearing House): Replaced legacy ECS for high-volume repetitive credits (salaries, dividends, Direct Benefit Transfer via Aadhaar Payment Bridge System — APBS) and debits (EMIs, SIPs, utility bills).',
        'BBPS (Bharat Bill Payment System, operated by NBBL): Integrated interoperable bill payment ecosystem covering electricity, gas, water, telecom, FASTag, loan repayments, and municipal taxes.',
        'NETC / FASTag: Passive RFID-based electronic toll collection linked to prepaid wallets or bank accounts for non-stop highway transit.',
        'NFS (National Financial Switch): Largest shared ATM network in India interconnecting over 2.5 lakh ATMs across banks.',
      ],
    },
    {
      id: 'bdp-ppi-tokenization',
      heading: '6. Prepaid Payment Instruments (PPIs), Tokenization & MDR Policy',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bdp-p10',
          text: 'Prepaid Payment Instruments (PPIs—wallets, prepaid cards, gift cards) are classified by RBI into two active regulatory categories (after phasing out Closed-System reporting for pure internal store cards): Small/Minimum-KYC PPIs (capped at ₹10,000/month reload and ₹10,000 max balance; cash withdrawal prohibited) and Full-KYC PPIs (maximum outstanding balance ₹2 lakh, permitting fund transfers and cash withdrawal up to ₹2,000/txn and ₹10,000/month at ATMs/PoS, plus mandatory interoperability via UPI/cards).',
        },
        {
          id: 'bdp-p11',
          text: 'To protect card data from merchant breaches, RBI mandated Card-on-File Tokenization (CoFT, effective October 2022), replacing actual 16-digit card numbers stored by e-commerce merchants with unique device/merchant-specific cryptographic tokens. To accelerate adoption, the Government mandated zero Merchant Discount Rate (MDR) on RuPay Debit Cards and UPI P2M transactions (budgetary incentive schemes reimburse banks/PSPs), while RBI’s Payments Infrastructure Development Fund (PIDF) subsidizes PoS and QR deployment in Tier-3 to Tier-6 centres and North-Eastern states.',
        },
      ],
    },
    {
      id: 'bdp-cbdc-crossborder',
      heading: '7. Central Bank Digital Currency (e₹ / Digital Rupee) & Global Linkages',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'bdp-p12',
          text: 'Under an amended definition of "bank note" in Section 2(aiv) of the RBI Act, 1934 (Finance Act, 2022), RBI launched pilots for India’s Central Bank Digital Currency (CBDC)—Digital Rupee (e₹)—in two forms: e₹-Wholesale (launched 1 November 2022 for interbank G-Sec secondary market and call-money settlement) and e₹-Retail (launched 1 December 2022 as a legal-tender digital token held in bank-offered CBDC wallets). Unlike UPI (which settles bank deposits), e₹ is a direct sovereign liability on RBI’s balance sheet bearing zero interest.',
        },
        {
          id: 'bdp-p13',
          text: 'Cross-border fast-payment interoperability expanded via the RBI–MAS UPI–PayNow linkage (India–Singapore real-time remittances), UPI QR acceptance across Bhutan, Nepal, UAE, Mauritius, Sri Lanka, Singapore, and France, and RBI’s participation in BIS Project Nexus for multilateral instant payment linkage.',
        },
      ],
    },
    {
      id: 'bdp-tat-liability',
      heading: '8. Failed Transaction TAT Penalties & Zero-Liability Customer Protection',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'bdp-p14',
          text: 'To build trust in digital channels, RBI enforces strict Turn Around Time (TAT) auto-reversal deadlines for failed transactions where a customer’s account is debited without beneficiary credit, alongside a statutory customer-liability framework distinguishing bank negligence, third-party breaches, and customer negligence.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'rbi-tat-liability-table',
            caption: 'RBI Harmonised TAT Auto-Reversal Deadlines & Unauthorized Transaction Liability Rules',
            headers: ['Scenario / Channel', 'Auto-Reversal Deadline (TAT)', 'Penalty / Customer Liability Rule'],
            rows: [
              ['ATM Cash Not Dispensed', 'T + 5 calendar days', '₹100 per day delay compensation automatically credited by issuer bank'],
              ['IMPS / UPI P2P (Account Debited, Not Credited)', 'T + 1 calendar day', '₹100 per day compensation beyond T+1'],
              ['UPI P2M (Merchant) / AePS / Card at PoS', 'T + 5 calendar days (PoS/P2M)', '₹100 per day compensation beyond T+5'],
              ['Unauthorized Electronic Banking: Bank Fraud/Negligence', 'Immediate reporting', 'ZERO Customer Liability (even if customer does not report immediately)'],
              ['Third-Party Breach (Neither Bank nor Customer at Fault)', 'Reported within 3 working days', 'ZERO Liability; Reported in 4–7 working days: capped at ₹5,000–₹25,000; >7 days: per bank policy'],
              ['Customer Negligence (Sharing PIN/OTP)', 'Customer bears loss until reported', 'Any loss occurring AFTER reporting to the bank is borne by the bank'],
            ],
          },
        },
      ],
    },
    {
      id: 'bdp-revision-summary',
      heading: '9. Revision Summary & Exam Memory Matrix',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bdp-p15',
          text: 'High-yield anchor points: (1) PSS Act 2007 empowers RBI/BPSS; (2) RBI runs RTGS (min ₹2L, 24×7, 22-char UTR) and NEFT (no min/max, 48 half-hourly batches, 24×7, 16-char UTR); (3) NPCI runs UPI (₹1L/2L/5L limits), IMPS (₹5L), RuPay, AePS, NACH, BBPS, NETC, CTS, NFS; (4) Full-KYC PPI cap is ₹2 lakh; (5) CBDC e₹ is direct RBI liability unlike UPI bank money; (6) TAT penalty is ₹100/day (T+1 for UPI P2P/IMPS, T+5 for ATM/PoS), and 3-working-day reporting guarantees zero liability for third-party unauthorized breaches.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-bdp-rbi-pss',
      title: 'Payment and Settlement Systems Act, 2007, NEFT/RTGS FAQs & Harmonisation of TAT Circular',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'DPSS Guidelines: NEFT, RTGS, PPIs, CBDC Concept Note & Zero-Liability Rules',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bdp-npci',
      title: 'Product Architecture & Operational Limits: UPI, IMPS, AePS, RuPay, NACH & BBPS',
      institution: 'National Payments Corporation of India (NPCI)',
      chapterOrDocument: 'NPCI Official Product Specifications & UPI Operating Circulars',
      url: 'https://www.npci.org.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-bank-dp-1',
      topicId: 'bank-digital-payments',
      subjectId: 'banking-awareness',
      question:
        'What is the minimum transaction threshold required to initiate a fund transfer through Real Time Gross Settlement (RTGS) in India, and since when has RTGS operated 24×7×365?',
      options: [
        '₹50,000; December 2019',
        '₹1,00,000; April 2016',
        '₹2,00,000; December 2020',
        '₹5,00,000; November 2022',
      ],
      correctIndex: 2,
      explanation:
        'RTGS carries a minimum transaction value of ₹2,00,000 (with no upper ceiling) and has operated round-the-clock 24×7×365 since 14 December 2020.',
      incorrectOptionExplanations: {
        0: 'December 2019 was when NEFT became 24×7×365, and ₹50,000 is the cash-remittance cap in NEFT.',
        1: '₹1,00,000 is the standard daily UPI limit, and April 2016 was the UPI launch.',
        3: '₹5,00,000 is the IMPS per-transaction limit, and November 2022 was the e₹-Wholesale CBDC pilot launch.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI Clerk', 'IBPS Clerk', 'IBPS RRB Clerk', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-dp-2',
      topicId: 'bank-digital-payments',
      subjectId: 'banking-awareness',
      question:
        'How are National Electronic Funds Transfer (NEFT) transactions settled in India, and what is the maximum transaction limit for an online account-to-account NEFT transfer prescribed by RBI?',
      options: [
        'Real-time gross settlement; maximum ₹2 lakh',
        '48 half-hourly Deferred Net Settlement batches 24×7×365; no RBI-prescribed maximum ceiling',
        '12 hourly batches on weekdays only; maximum ₹5 lakh',
        'End-of-day batch settlement; maximum ₹10 lakh',
      ],
      correctIndex: 1,
      explanation:
        'NEFT settles in 48 half-hourly Deferred Net Settlement (DNS) batches around the clock 24×7×365 (since Dec 2019) with no RBI-prescribed minimum or maximum ceiling on account-based transfers.',
      incorrectOptionExplanations: {
        0: 'Real-time gross settlement describes RTGS, not NEFT.',
        2: 'NEFT moved from hourly weekday batches to 48 half-hourly 24×7 batches in December 2019.',
        3: 'NEFT settles every 30 minutes, not once at end of day.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI Clerk', 'IBPS Clerk', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-dp-3',
      topicId: 'bank-digital-payments',
      subjectId: 'banking-awareness',
      question:
        'Under RBI’s Harmonisation of Turn Around Time (TAT) framework, if a customer’s bank account is debited during a failed ATM cash withdrawal and the amount is not auto-reversed within the prescribed deadline, what is the timeline and daily compensation payable by the bank?',
      options: [
        'T + 1 calendar day; ₹50 per day',
        'T + 5 calendar days; ₹100 per day',
        'T + 7 working days; ₹200 per day',
        'T + 15 calendar days; ₹500 flat penalty',
      ],
      correctIndex: 1,
      explanation:
        'For failed ATM transactions, banks must auto-reverse debits within T + 5 calendar days, failing which they must pay ₹100 per day of delay automatically to the customer (for UPI P2P/IMPS, the TAT is T + 1 day with ₹100/day compensation).',
      incorrectOptionExplanations: {
        0: 'T + 1 calendar day applies to IMPS and UPI P2P transfers, and the penalty is ₹100/day, not ₹50.',
        2: 'The statutory ATM reversal deadline is 5 calendar days, not 7 working days.',
        3: 'Compensation is ₹100 per day of delay beyond T+5, not a flat ₹500 after 15 days.',
      },
      difficulty: 'intermediate',
      examRelevance: ['SBI PO', 'IBPS PO', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-dp-4',
      topicId: 'bank-digital-payments',
      subjectId: 'banking-awareness',
      question:
        'Which of the following statements accurately distinguishes RBI’s Retail Central Bank Digital Currency (e₹-Retail) from a regular UPI payment?',
      options: [
        'e₹-Retail is a direct liability of commercial banks, whereas UPI is a direct liability of RBI.',
        'e₹-Retail is a sovereign digital legal tender constituting a direct liability on RBI’s balance sheet, whereas UPI transfers commercial bank deposit money.',
        'e₹-Retail earns 6% guaranteed interest from RBI, whereas UPI accounts earn zero interest.',
        'e₹-Retail is operated by SEBI, whereas UPI is operated by IRDAI.',
      ],
      correctIndex: 1,
      explanation:
        'Like physical banknotes, e₹ (Digital Rupee) is central bank money—a direct sovereign liability on RBI’s balance sheet bearing zero interest—whereas UPI is an instant payment rail moving commercial bank deposit liabilities.',
      incorrectOptionExplanations: {
        0: 'The balance-sheet liabilities are inverted here.',
        2: 'RBI’s CBDC e₹ carries zero interest to avoid disintermediating bank deposits.',
        3: 'RBI issues e₹ under the RBI Act, 1934, and NPCI operates UPI.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Phase I', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-dp-5',
      topicId: 'bank-digital-payments',
      subjectId: 'banking-awareness',
      question:
        'If a bank customer suffers an unauthorized electronic banking transaction due to a third-party breach (where neither the bank nor the customer is at fault) and reports it to the bank within 3 working days of receiving the alert, what is the customer’s financial liability?',
      options: [
        '100% of the lost amount',
        'Capped at ₹25,000 regardless of account type',
        'Zero liability',
        '50% shared equally with NPCI',
      ],
      correctIndex: 2,
      explanation:
        'Under RBI’s Limiting Liability of Customers in Unauthorised Electronic Banking Transactions (2017) circular, reporting a third-party breach within 3 working days guarantees Zero Liability to the customer.',
      incorrectOptionExplanations: {
        0: '100% customer liability arises only for losses occurring prior to reporting when the customer themselves acted negligently (e.g., sharing OTP/PIN).',
        1: 'Tiered caps (₹5,000–₹25,000) apply only when reported between 4 and 7 working days.',
        3: 'NPCI does not split unauthorized fraud losses 50:50 with customers.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI Clerk', 'IBPS Clerk', 'IBPS RRB Clerk', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default bankDigitalPayments;
