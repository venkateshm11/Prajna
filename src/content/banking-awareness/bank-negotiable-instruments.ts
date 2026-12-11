import type { StudyTopic } from '../../types/content';

export const bankNegotiableInstruments: StudyTopic = {
  id: 'bank-negotiable-instruments',
  subjectId: 'banking-awareness',
  unitId: 'bank-u1',
  unitTitle: 'Banking History, Structure, Law & Terminology',
  chapterId: 'bank-c3',
  chapterTitle: 'Negotiable Instruments Act, 1881 & Banking Law',
  title: 'Negotiable Instruments Act, 1881, Cheque Clearing & Banker–Customer Law',
  description:
    'Exhaustive legal study of Promissory Notes, Bills of Exchange, Cheques, Demand Drafts, Holder vs Holder in Due Course, Endorsements, Crossing, Section 138 criminal dishonour timelines (including 2018 Amendments), CTS/Positive Pay, and Banker–Customer legal rights.',
  syllabusMapping: ['ibps-po-npa-basel', 'ibps-clerk-markets', 'ibps-rrb-clerk-payments'],
  examTags: [
    'IBPS PO',
    'IBPS Clerk',
    'IBPS RRB Clerk',
    'SBI PO',
    'SBI Clerk',
    'IBPS RRB PO',
  ],
  difficulty: 'intermediate',
  estimatedMinutes: 34,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'The Negotiable Instruments Act, 1881 came into force on 1 March 1882; Section 13 recognizes three negotiable instruments—Promissory Note (Section 4), Bill of Exchange (Section 5), and Cheque (Section 6).',
    'Under RBI’s directive effective 1 April 2012, the validity period of Cheques, Demand Drafts, Pay Orders, and Banker’s Cheques is 3 months from the date of issue (earlier 6 months).',
    'Under Section 138 (dishonour of cheque for insufficiency of funds), the payee must send a written demand notice within 30 days of receiving the dishonour memo, give the drawer 15 days to pay, and file a criminal complaint within 1 month thereafter (Section 142); punishment extends up to 2 years imprisonment and/or fine up to twice the cheque amount.',
    'The Negotiable Instruments (Amendment) Act, 2018 inserted Section 143A (interim compensation up to 20% of cheque amount during trial) and Section 148 (minimum 20% deposit by appellant against conviction).',
    'Crossing of a cheque applies ONLY to cheques (Sections 123–131A) and Demand Drafts, never to Promissory Notes or Bills of Exchange; "Account Payee" crossing restricts proceeds solely to the named payee’s bank account.',
    'Under Section 171 of the Indian Contract Act, 1872, a banker enjoys a General Lien over goods and securities bailed to it in the ordinary course of banking unless there is a contract to the contrary.',
  ],
  sections: [
    {
      id: 'bni-statute-concepts',
      heading: '1. Statutory Architecture & Core Principles of Negotiability',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'bni-p1',
          text: 'Enacted on 9 December 1881 and brought into force on 1 March 1882, the Negotiable Instruments Act, 1881 codifies the law relating to commercial paper in India. Under Section 13, a "negotiable instrument" means a promissory note, bill of exchange, or cheque payable either to order or to bearer. Beyond statutory instruments, instruments recognized by mercantile custom—such as Hundis, Railway Receipts, and Treasury Bills—may also acquire negotiability by usage.',
          keyPoint: true,
        },
        {
          id: 'bni-p2',
          text: 'Negotiability rests on four legal pillars: (1) free transferability by delivery (for bearer instruments) or endorsement and delivery (for order instruments); (2) transfer of a better title—a Holder in Due Course acquires title free from prior defects of the transferor (an exception to the rule "nemo dat quod non habet"); (3) the holder’s right to sue in their own name without notifying the original debtor; and (4) statutory presumptions under Section 118 (regarding consideration, date, time of acceptance, and holder-in-due-course status) until proved otherwise.',
        },
      ],
      callout: {
        title: 'RBI Act Restriction on Bearer Demand Instruments (Section 31)',
        body: 'Under Section 31 of the RBI Act, 1934, no person in India other than the RBI or the Central Government can draw, accept, make, or issue any bill of exchange, hundi, or promissory note payable to bearer on demand—preserving the central bank’s currency monopoly. Cheques are exempted from this bar because they are drawn on a specified banker.',
        variant: 'caution',
      },
    },
    {
      id: 'bni-three-instruments',
      heading: '2. Promissory Note (Sec 4), Bill of Exchange (Sec 5) & Cheque (Sec 6)',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bni-p3',
          text: 'Section 4 defines a Promissory Note as an unconditional undertaking in writing (not being a bank-note or currency-note), signed by the maker, to pay a certain sum of money only to, or to the order of, a certain person, or to the bearer of the instrument. It involves two original parties: the Maker (debtor/promisor) and the Payee (creditor).',
        },
        {
          id: 'bni-p4',
          text: 'Section 5 defines a Bill of Exchange as an unconditional order in writing, signed by the maker (Drawer), directing a certain person (Drawee) to pay a certain sum of money only to, or to the order of, a certain person or the bearer (Payee). When a time/usance bill is presented to the drawee and signed across its face, the drawee becomes the Acceptor and is entitled to three statutory "days of grace" after nominal maturity (Section 22), whereas demand/sight bills carry no grace days.',
        },
        {
          id: 'bni-p5',
          text: 'Section 6 defines a Cheque as a bill of exchange drawn on a specified banker and not expressed to be payable otherwise than on demand. The 2002 Amendment explicitly broadened Section 6 to recognize "a cheque in the electronic form" and "a truncated cheque". Under Section 85A, a Demand Draft (DD) is an order drawn by one office of a bank upon another office of the same bank for a sum payable to order on demand (it cannot be issued payable to bearer under RBI Act Sec 31).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'ni-instruments-comparison',
            caption: 'Statutory Comparison: Promissory Note vs Bill of Exchange vs Cheque vs Demand Draft',
            headers: ['Parameter', 'Promissory Note (Sec 4)', 'Bill of Exchange (Sec 5)', 'Cheque (Sec 6)', 'Demand Draft (Sec 85A)'],
            rows: [
              ['Nature of Mandate', 'Unconditional written promise to pay', 'Unconditional written order to pay', 'Unconditional order drawn on a specified banker', 'Bank-to-bank order drawn by one branch on another'],
              ['Original Parties', '2 parties: Maker & Payee', '3 parties: Drawer, Drawee & Payee', '3 parties: Drawer (customer), Drawee (bank), Payee', 'Drawer & Drawee are branches of same bank; Payee is third party'],
              ['Acceptance Required?', 'No (maker is already liable)', 'Yes (for usance/after-sight bills)', 'No (payable strictly on demand)', 'No (pre-paid by purchaser)'],
              ['Payable to Bearer?', 'Restricted on demand by RBI Act Sec 31', 'Restricted on demand by RBI Act Sec 31', 'Yes (valid bearer cheque allowed)', 'No (always payable to order)'],
              ['Crossing & Stamp Duty', 'No crossing; Stamp duty required', 'No crossing; Stamp duty required (except demand bills)', 'Crossing permitted (Secs 123–131); No stamp duty', 'Crossing permitted; Dishonour virtually nil (pre-funded)'],
            ],
          },
        },
      ],
    },
    {
      id: 'bni-key-definitions',
      heading: '3. Holder (Sec 8), Holder in Due Course (Sec 9), Payment in Due Course (Sec 10) & Alterations',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'bni-p6',
          text: 'A "Holder" (Section 8) is any person entitled in their own name to the possession of a negotiable instrument and to receive or recover the amount due thereon from the parties thereto. By contrast, a "Holder in Due Course" (HDC, Section 9) is a person who acquires the instrument (1) for lawful consideration, (2) before it becomes overdue/payable, and (3) in good faith without sufficient cause to believe any defect existed in the transferor’s title. An HDC enjoys superior statutory protection—prior equities or fraud between earlier parties cannot defeat an HDC’s claim.',
          keyPoint: true,
        },
        {
          id: 'bni-p7',
          text: 'Under Section 10, "Payment in Due Course" means payment made in accordance with the apparent tenor of the instrument, in good faith and without negligence, to any person in possession thereof under circumstances that afford no reasonable ground for believing they are not entitled to receive payment. Under Section 87, any "Material Alteration" (changing date, sum, time/place of payment, or crossing without drawer’s authentication) renders the instrument void against prior non-consenting parties—except permitted alterations like crossing an open cheque or completing an inchoate stamped instrument under Section 20.',
        },
      ],
    },
    {
      id: 'bni-negotiation-endorsement',
      heading: '4. Negotiation (Sec 14) & Types of Endorsements (Secs 15–16, 50–56)',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bni-p8',
          text: 'Under Section 14, transferring a negotiable instrument so as to constitute the transferee the holder thereof is called "negotiation". A bearer instrument is negotiated by mere delivery (Section 47), whereas an order instrument requires endorsement followed by delivery (Section 48). An endorsement (Section 15) occurs when the maker or holder signs the instrument (ordinarily on its reverse, or on an attached slip of paper called an "Allonge" if space is exhausted) for the purpose of negotiation.',
        },
      ],
      bulletPoints: [
        'Blank (General) Endorsement (Sec 16): Endorser signs only their name without specifying a transferee; converts an order instrument into a bearer instrument.',
        'Special (Full) Endorsement (Sec 16): Endorser signs and specifies the person to whom or to whose order payment is to be made (e.g., "Pay A or order").',
        'Restrictive Endorsement (Sec 50): Prohibits further negotiation or restricts authority to deal with the instrument (e.g., "Pay A only" or "Pay A for my use").',
        'Sans Recourse Endorsement (Sec 52): Endorser excludes personal liability in the event of dishonour by adding "Sans Recourse" or "Without Recourse".',
        'Facultative Endorsement: Endorser waives some statutory right (e.g., "Notice of dishonour waived"), increasing their liability.',
        'Conditional / Qualified Endorsement (Sec 52): Makes the endorser’s liability or transferee’s right contingent on a specified event.',
      ],
    },
    {
      id: 'bni-crossing-protection',
      heading: '5. Crossing of Cheques (Secs 123–131A) & Statutory Banker Protections',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'bni-p9',
          text: 'An uncrossed ("open") cheque can be encashed directly across the bank counter, risking theft or fraud. Crossing—adding two parallel transverse lines across the face of a cheque—instructs the paying banker to remit funds only through a bank account rather than over the counter. Crossing protects the drawer and true owner by creating an auditable banking trail.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'cheque-crossing-table',
            caption: 'Statutory Classification of Cheque Crossings & Banker Protections (NI Act, 1881)',
            headers: ['Crossing Type / Section', 'Visual / Textual Form', 'Legal Effect & Risk Mitigation'],
            rows: [
              ['General Crossing (Sec 123)', 'Two parallel transverse lines with/without "& Co."', 'Payable only through any collecting banker; cannot be paid in cash over counter.'],
              ['Special Crossing (Sec 124)', 'Name of a specific banker written across face (lines optional)', 'Payable strictly to the named banker (or its collection agent); strongest bank-level routing control.'],
              ['Not Negotiable Crossing (Sec 130)', 'Words "Not Negotiable" added to general/special crossing', 'Cheque remains transferable, BUT transferee cannot obtain a better title than the transferor (eliminates HDC protection).'],
              ['Account Payee Crossing (Judicial / RBI norm)', 'Words "A/c Payee" or "A/c Payee Only" inside crossing', 'Collecting banker must credit proceeds ONLY to the named payee’s account; third-party endorsement barred by RBI instructions.'],
              ['Paying Banker Protection (Secs 85 & 128)', 'Payment in due course of order/bearer/crossed cheque', 'Discharges paying banker from liability for forged endorsement if paid in due course without negligence.'],
              ['Collecting Banker Protection (Sec 131)', 'Collection of crossed cheque for a customer', 'Protects collecting banker from conversion liability if acted in good faith, without negligence, and for a KYC-verified customer.'],
            ],
          },
        },
      ],
    },
    {
      id: 'bni-section-138',
      heading: '6. Cheque Dishonour, Section 138 Criminal Liability & 2018 Amendments',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'bni-p10',
          text: 'Before 1988, cheque dishonour triggered only slow civil recovery suits. The Banking, Public Financial Institutions and Negotiable Instruments Laws (Amendment) Act, 1988 introduced Chapter XVII (Sections 138–142), criminalizing dishonour of cheques drawn for discharge of a legally enforceable debt or liability due to insufficiency of funds or exceeding the arrangement with the bank (also encompassing "stop payment" and "account closed" instructions per Supreme Court jurisprudence).',
          keyPoint: true,
        },
        {
          id: 'bni-p11',
          text: 'To curb dilatory appeals by drawers, the Negotiable Instruments (Amendment) Act, 2018 added two potent remedies: Section 143A empowers the trial court to order the drawer to pay interim compensation up to 20% of the cheque amount (within 60 days, extendable by 30 days) once the drawer pleads not guilty; and Section 148 empowers the appellate court to require the convicted drawer to deposit a minimum of 20% of the fine/compensation awarded by the trial court during appeal.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'sec-138-timeline-flow',
          title: 'Mandatory Statutory Timeline for Prosecution under Section 138 & 142 (NI Act)',
          steps: [
            {
              step: 1,
              title: 'Presentation within Validity (3 Months)',
              detail: 'Payee/holder presents the cheque to the bank within 3 months from the date on which it is drawn (or within its validity period, whichever is earlier).',
            },
            {
              step: 2,
              title: 'Dishonour & Return Memo',
              detail: 'Drawee bank returns cheque unpaid with a Dishonour Memo citing "Insufficient Funds", "Exceeds Arrangement", or equivalent legal ground.',
            },
            {
              step: 3,
              title: 'Statutory Demand Notice (Within 30 Days)',
              detail: 'Payee issues a written demand notice to the drawer within 30 days of receiving information from the bank regarding dishonour.',
            },
            {
              step: 4,
              title: 'Drawer’s Statutory Grace Window (15 Days)',
              detail: 'Drawer has 15 days from receipt of the notice to make full payment of the cheque amount; payment within 15 days extinguishes criminal offence.',
            },
            {
              step: 5,
              title: 'Filing Complaint under Sec 142 (Within 1 Month)',
              detail: 'If unpaid after 15 days, cause of action arises on Day 16; payee must file complaint before Judicial Magistrate (JMFC/MM) within 1 month. Penalty: up to 2 years jail and/or fine up to 2× cheque amount.',
            },
          ],
        },
      ],
    },
    {
      id: 'bni-cts-positive-pay',
      heading: '7. Cheque Truncation System (CTS), Positive Pay & Cheque Variants',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'bni-p12',
          text: 'Under the Cheque Truncation System (CTS), physical movement of paper cheques across clearing houses is eliminated; the presenting bank captures an electronic image (front/back with UV/MICR metadata) and transmits it through the NPCI CTS grid to the drawee bank—cutting clearing cycles to T+0/T+1. Standardized CTS-2010 cheques mandate uniform security features (watermark, void pantograph, standardized field placement).',
        },
        {
          id: 'bni-p13',
          text: 'To prevent high-value cheque tampering, RBI introduced the Positive Pay System (effective 1 January 2021), requiring drawers issuing cheques of ₹50,000 and above (compulsory at ₹5 lakh+ in many banks) to reconfirm key details (cheque number, date, amount, payee name) electronically via SMS/mobile banking/internet banking before clearing.',
        },
      ],
      bulletPoints: [
        'Stale Cheque: Presented after expiry of 3 months from date of issue; drawee bank must refuse payment without drawer’s revalidation.',
        'Post-Dated Cheque (PDC): Bears a future date; cannot be paid before that date and remains valid for 3 months from the date written on the cheque.',
        'Ante-Dated Cheque: Bears a date earlier than actual presentation date (valid if within 3 months of the written date).',
        'Mutilated Cheque: Torn or damaged cheque requiring drawer’s confirmation before payment.',
      ],
    },
    {
      id: 'bni-banker-customer-law',
      heading: '8. Banker–Customer Legal Relationships, Lien, Set-Off & Garnishee Orders',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bni-p14',
          text: 'The legal relationship between a banker and customer shifts dynamically with the service rendered: Debtor–Creditor when the customer deposits funds (bank is debtor, customer is creditor; customer is an unsecured creditor); Creditor–Debtor when the bank grants a loan; Agent–Principal when collecting cheques or executing standing instructions; Bailee–Bailor for valuables deposited in safe custody; Lessor–Lessee for safe deposit lockers (governed by RBI’s revised 2021 locker agreement rules capping liability at 100× annual rent for bank negligence/fire/theft); and Trustee–Beneficiary for funds held in escrow or for a specific purpose.',
          keyPoint: true,
        },
        {
          id: 'bni-p15',
          text: 'Banks also exercise critical statutory rights and respond to legal orders: General Lien (Section 171, Indian Contract Act, 1872) allows retaining goods/securities in the same capacity until dues are cleared (does not extend to safe custody boxes or trust accounts); Right of Set-Off permits combining debit and credit balances of the same customer in the same right; Garnishee Order (Order 21 Rule 46, Civil Procedure Code, 1908) issued by a court attaches a customer’s credit balance (Order Nisi freezes funds, Order Absolute directs payment to judgment creditor); and Attachment Order under Section 226(3) of the Income Tax Act, 1961 attaches existing and future credits for tax arrears. Under Clayton’s Rule (Devaynes v. Noble, 1816), in a running credit/overdraft account, the first debit is extinguished by the first credit unless appropriated otherwise.',
        },
      ],
    },
    {
      id: 'bni-revision-summary',
      heading: '9. Revision Summary & High-Frequency Exam Traps',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bni-p16',
          text: 'Key takeaways for IBPS/SBI/RRB exams: (1) Three NI Act instruments (Secs 4, 5, 6); (2) Cheque/DD validity is 3 months from date of issue; (3) Section 138 timeline is 3 months → 30 days notice → 15 days payment grace → 1 month complaint, with 20% interim compensation/appeal deposit under Secs 143A/148; (4) "Not Negotiable" crossing removes HDC superior title while preserving transferability, whereas "Account Payee" restricts credit strictly to the payee’s account; (5) Locker relationship is Lessor–Lessee while safe-custody article deposit is Lessor/Bailee–Bailor; (6) Garnishee Order applies only to existing clear credit balances, whereas Income Tax Attachment covers future receipts as well.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-bni-ni-act',
      title: 'The Negotiable Instruments Act, 1881 (as amended in 2002 and 2018)',
      institution: 'India Code / Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Sections 4–16, 85–87, 118, 123–131A, and Chapter XVII (Sections 138–148)',
      url: 'https://www.indiacode.nic.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bni-rbi-cts',
      title: 'RBI Master Circular / Guidelines on Cheque Truncation System (CTS), Positive Pay & Safe Deposit Lockers',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'Validity Period of Cheques (2012), Positive Pay System (2020) & Revised Locker Instructions (2021)',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-bank-ni-1',
      topicId: 'bank-negotiable-instruments',
      subjectId: 'banking-awareness',
      question:
        'Under Section 138 and Section 142 of the Negotiable Instruments Act, 1881, within how many days of receiving the bank’s dishonour memo must the payee issue a statutory written demand notice to the drawer, and how many days does the drawer have to pay thereafter?',
      options: [
        '15 days to issue notice; 30 days for drawer to pay',
        '30 days to issue notice; 15 days for drawer to pay',
        '60 days to issue notice; 30 days for drawer to pay',
        '90 days to issue notice; 15 days for drawer to pay',
      ],
      correctIndex: 1,
      explanation:
        'Under proviso (b) and (c) to Section 138, the payee must send a written demand notice within 30 days of receiving the return memo from the bank, and the drawer gets 15 days from receipt of that notice to make payment before a Section 138 offence crystallizes.',
      incorrectOptionExplanations: {
        0: 'The 30-day and 15-day windows are reversed here.',
        2: '60 days applies to SARFAESI Section 13(2) demand notices, not NI Act Section 138.',
        3: '90 days (3 months) is the cheque presentation validity period, not the notice window.',
      },
      difficulty: 'intermediate',
      examRelevance: ['IBPS PO', 'IBPS Clerk', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-ni-2',
      topicId: 'bank-negotiable-instruments',
      subjectId: 'banking-awareness',
      question:
        'What is the exact legal effect of adding the words "Not Negotiable" across a crossed cheque under Section 130 of the Negotiable Instruments Act, 1881?',
      options: [
        'The cheque becomes completely non-transferable and void if endorsed.',
        'The cheque remains transferable, but the transferee cannot acquire a better title than that of the transferor.',
        'The cheque can be encashed in cash over the bank counter by any bearer.',
        'The bank must pay the cheque even if the drawer’s account has zero balance.',
      ],
      correctIndex: 1,
      explanation:
        'Under Section 130, a "Not Negotiable" crossing strips away the core feature of negotiability (Holder in Due Course superior title): the cheque can still be transferred, but any defect in a prior holder’s title passes to subsequent transferees.',
      incorrectOptionExplanations: {
        0: 'Section 130 does not bar transferability; "Account Payee" or restrictive endorsements restrict further transfer.',
        2: 'Because it is a crossed cheque, over-the-counter cash payment is strictly barred.',
        3: 'Crossing never obligates a bank to honour an unfunded cheque.',
      },
      difficulty: 'intermediate',
      examRelevance: ['IBPS PO', 'SBI PO', 'IBPS Clerk'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-ni-3',
      topicId: 'bank-negotiable-instruments',
      subjectId: 'banking-awareness',
      question:
        'Under the Negotiable Instruments (Amendment) Act, 2018, what is the maximum interim compensation a trial court may direct a drawer to pay to the complainant under Section 143A?',
      options: [
        '10% of the cheque amount',
        '20% of the cheque amount',
        '50% of the cheque amount',
        '100% of the cheque amount',
      ],
      correctIndex: 1,
      explanation:
        'Section 143A empowers the trial court to order interim compensation not exceeding 20% of the cheque amount when the drawer pleads not guilty in a summary/summons trial.',
      incorrectOptionExplanations: {
        0: 'The statutory cap under Section 143A is 20%, not 10%.',
        2: '50% exceeds the statutory interim compensation ceiling.',
        3: 'Up to 200% (twice the cheque amount) is the maximum final fine upon conviction under Section 138, not interim compensation.',
      },
      difficulty: 'intermediate',
      examRelevance: ['IBPS PO', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-ni-4',
      topicId: 'bank-negotiable-instruments',
      subjectId: 'banking-awareness',
      question:
        'When a customer deposits funds into a standard Savings or Fixed Deposit account with a commercial bank, what is the primary legal relationship between the bank and the customer?',
      options: [
        'Bank is Creditor; Customer is Debtor',
        'Bank is Debtor; Customer is Creditor',
        'Bank is Lessee; Customer is Lessor',
        'Bank is Bailee; Customer is Bailor',
      ],
      correctIndex: 1,
      explanation:
        'Deposits are a liability on the bank’s balance sheet repayable on demand or maturity, making the bank the Debtor and the depositor the Creditor. The relationship reverses to Creditor–Debtor when the bank lends money to a borrower.',
      incorrectOptionExplanations: {
        0: 'Creditor–Debtor describes a loan/advance, not a deposit.',
        2: 'Lessor–Lessee applies when a bank rents a Safe Deposit Locker to a customer.',
        3: 'Bailee–Bailor applies when a customer leaves specific sealed articles/valuables in safe custody.',
      },
      difficulty: 'foundation',
      examRelevance: ['IBPS Clerk', 'SBI Clerk', 'IBPS RRB Clerk'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-ni-5',
      topicId: 'bank-negotiable-instruments',
      subjectId: 'banking-awareness',
      question:
        'Which type of endorsement under Section 52 of the Negotiable Instruments Act, 1881 allows an endorser to transfer an instrument while expressly excluding their own personal liability in case of dishonour?',
      options: [
        'Blank Endorsement',
        'Facultative Endorsement',
        'Sans Recourse Endorsement',
        'Special Endorsement',
      ],
      correctIndex: 2,
      explanation:
        'A "Sans Recourse" ("Without Recourse") endorsement under Section 52 absolves the endorser from liability to subsequent holders if the instrument is dishonoured.',
      incorrectOptionExplanations: {
        0: 'A Blank endorsement simply signs the endorser’s name, converting an order instrument to bearer without excluding liability.',
        1: 'A Facultative endorsement waives a statutory right of the endorser (like notice of dishonour), expanding rather than limiting liability.',
        3: 'A Special endorsement names the transferee ("Pay X or order") and retains standard endorser liability.',
      },
      difficulty: 'intermediate',
      examRelevance: ['IBPS PO', 'IBPS Clerk', 'IBPS RRB PO'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default bankNegotiableInstruments;
