import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'gov-transparency-rti-egov',
  subjectId: 'governance',
  unitId: 'gov-u1',
  unitTitle: 'Transparency, Accountability & Delivery',
  chapterId: 'gov-c1',
  chapterTitle: 'RTI Act, Citizen’s Charters & E-Governance',
  title: 'Transparency, Right to Information Act 2005, Citizen’s Charters & E-Governance',
  description:
    'Exhaustive governance study of good governance norms, statutory architecture of the RTI Act 2005 (Sections 4, 7, 8, 11, 12, 15, 24 & 2019 Amendment), Citizen’s Charters and 2nd ARC’s Sevottam model, Social Audits, and India’s Digital Public Infrastructure (DPI) ecosystem.',
  syllabusMapping: ['upsc-gs2-gov-rti'],
  examTags: ['UPSC Mains GS II', 'UPSC Mains GS IV'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale:
        'Article 19(1)(a) (Right to Know jurisprudence), Article 21 (privacy under Puttaswamy 2017), and constitutional transparency bodies underpin RTI and e-governance.',
    },
    {
      subjectId: 'management',
      rationale:
        'Sevottam service-quality standards, public ethics, and administrative probity connect directly with UPSC GS IV Ethics and Organizational Behaviour.',
    },
  ],
  importantFacts: [
    'The Supreme Court in State of UP v. Raj Narain (1975) and S.P. Gupta v. Union of India (1981) held that the Right to Know is implicit in the Fundamental Right to Freedom of Speech and Expression under Article 19(1)(a).',
    'Section 4(1)(b) of the RTI Act, 2005 mandates every Public Authority to suo motu publish 17 categories of operational manuals and records so citizens rarely need formal filings.',
    'Under Section 7(1), a Public Information Officer (PIO) must respond within 30 days—or within 48 hours if the information concerns the life or liberty of a person.',
    'Section 8(2) contains a public interest override: even exempted information under Section 8(1) or the Official Secrets Act, 1923 may be disclosed if public interest outweighs harm to protected interests.',
    'The Sevottam framework (endorsed by the 2nd ARC 12th Report) integrates three pillars: Citizen’s Charter Implementation, Public Grievance Redressal, and Service Delivery Capability.',
    'Section 17 of the MGNREGA, 2005 pioneered statutory Social Audits by Gram Sabhas; Meghalaya enacted India’s first standalone Social Audit legislation in 2017.',
  ],
  sections: [
    {
      id: 'gov-rti-intro',
      heading: '1. From Government to Good Governance: Conceptual Foundations',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'gov-rti-p1',
          text: 'The World Bank and UNDP define "governance" as the exercise of economic, political, and administrative authority to manage a country’s affairs at all levels. "Good governance" shifts the state from opaque, ruler-centric secrecy—historically codified in colonial statutes such as the Official Secrets Act, 1923—toward citizen-centric transparency, participation, rule of law, responsiveness, equity, and accountability.',
          keyPoint: true,
        },
        {
          id: 'gov-rti-p2',
          text: 'Transparency is the foundational precondition for accountability: without timely access to official decisions, budgets, and service benchmarks, citizens cannot evaluate performance or check corruption. India’s transparency ecosystem rests on four interlocking pillars: statutory Right to Information (RTI), Citizen’s Charters and Right to Service laws, participatory Social Audits, and Digital Public Infrastructure (E-Governance).',
        },
      ],
    },
    {
      id: 'gov-rti-evolution',
      heading: '2. Historical Evolution of India’s Right to Information Movement',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'gov-rti-p3',
          text: 'India’s RTI legislation emerged not merely from top-down administrative reform but from a powerful grassroots struggle led by the Mazdoor Kisan Shakti Sangathan (MKSS) in Devdungri, Rajasthan during the 1990s. Demanding muster rolls and bills at public hearings (Jan Sunwais) to expose wage theft on drought-relief works, MKSS coined the slogan "Hamara Paisa, Hamara Hisab" (Our Money, Our Account).',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'rti-evolution-timeline',
          title: 'Evolution of Transparency & Right to Information in India',
          items: [
            {
              yearOrPeriod: '1975–1981',
              event: 'Raj Narain & S.P. Gupta Supreme Court Rulings',
              significance: 'Recognized citizens’ Right to Know public acts as an essential corollary of Article 19(1)(a).',
            },
            {
              yearOrPeriod: '1994–1997',
              event: 'MKSS Jan Sunwais & State RTI Laws (Tamil Nadu, Goa)',
              significance: 'Demonstrated grass-roots social accountability; Tamil Nadu (1997) became the first Indian state to pass an RTI statute.',
            },
            {
              yearOrPeriod: '2002',
              event: 'Freedom of Information Act, 2002',
              significance: 'Enacted by Parliament with broad exemptions and no independent appellate commission; never notified into force.',
            },
            {
              yearOrPeriod: '2005',
              event: 'Right to Information Act, 2005 (Effective 12 Oct 2005)',
              significance: 'Replaced the 2002 Act; created independent CIC/SICs, mandatory timelines, penalty provisions (Sec 20), and public-interest override (Sec 8(2)).',
            },
            {
              yearOrPeriod: '2019 & 2023',
              event: 'RTI (Amendment) Act, 2019 & DPDP Act, 2023 Sec 44(3)',
              significance: '2019 Act gave Union Government rule-making power over IC tenure/salaries; DPDP Act 2023 amended Sec 8(1)(j) to restrict personal information disclosure without public-interest balancing.',
            },
          ],
        },
      ],
    },
    {
      id: 'gov-rti-statute',
      heading: '3. Statutory Architecture of the RTI Act, 2005',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'gov-rti-p4',
          text: 'The RTI Act, 2005 applies to all "Public Authorities" (Section 2(h))—constitutional bodies, statutory entities, government departments, and NGOs substantially financed directly or indirectly by government funds. Notably, Section 22 gives the RTI Act overriding effect over the Official Secrets Act, 1923 and any inconsistent law.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'gov-rti-sub-sections',
          heading: 'Core Operational Sections & Exemptions',
          paragraphs: [
            {
              id: 'gov-rti-p5',
              text: 'The Act balances disclosure with legitimate state and privacy interests through narrowly tailored exemptions and an explicit two-tier appeal mechanism.',
            },
          ],
          bulletPoints: [
            'Section 4 (Proactive Disclosure): Requires computerization of records and suo motu publication of 17 organizational manuals, subsidy lists, and policy rationales.',
            'Section 6 (Simple Filing): Citizen need not state reasons for seeking information or personal details beyond contact information.',
            'Section 8(1) & 8(2) (Exemptions vs Override): Lists 10 exemptions (sovereignty/security, cabinet papers prior to decision finalization, commercial confidence, fiduciary data, personal privacy), subject to Section 8(2) public-interest override.',
            'Section 19 & 20 (Appeals & Penalties): First Appeal within 30 days to senior officer (FAA); Second Appeal within 90 days to CIC/SIC; Section 20 empowers Commissions to fine errant PIOs ₹250/day up to ₹25,000 and recommend disciplinary action.',
            'Section 24 (Intelligence/Security Agencies): Second Schedule agencies are exempt except for allegations of corruption and human rights violations.',
          ],
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'rti-timelines-table',
            caption: 'Mandatory Response Timelines under Section 7 of the RTI Act, 2005',
            headers: ['Scenario', 'Statutory Deadline & Condition'],
            rows: [
              ['Standard request to PIO', '30 days from receipt of application'],
              ['Information concerning life or liberty of a person', '48 hours from receipt (Proviso to Sec 7(1))'],
              ['Request submitted via Assistant PIO (APIO)', '+5 days added (35 days total)'],
              ['Third-party confidential information consultation (Sec 11)', '40 days total (includes 10-day third-party representation window)'],
              ['Human rights violation data from Sec 24 exempted agency', '45 days (only with prior approval of CIC/SIC)'],
            ],
          },
        },
      ],
    },
    {
      id: 'gov-rti-2arc',
      heading: '4. Second ARC Recommendations & Challenges in RTI Implementation',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'gov-rti-p6',
          text: 'The 2nd Administrative Reforms Commission’s 1st Report ("Right to Information: Master Key to Good Governance") called RTI the fulcrum of administrative reform, recommending repeal of the Official Secrets Act 1923 (replacing it with a narrow national security clause in the National Security Act), rigorous record digitization, and a National Coordination Committee.',
        },
        {
          id: 'gov-rti-p7',
          text: 'Persistent bottlenecks include: massive pendency and vacancies across CIC and SICs (leading to Supreme Court directions in Anjali Bhardwaj v. Union of India, 2019); poor compliance with Section 4 suo motu disclosures; violence and intimidation against RTI activists (despite the Whistle Blowers Protection Act, 2014 remaining unoperationalized via rules); and concerns that the RTI Amendment Act, 2019 (removing fixed 5-year parity with Election Commissioners) and DPDP Act, 2023 amendment to Section 8(1)(j) dilute institutional independence and anti-corruption scrutiny.',
        },
      ],
    },
    {
      id: 'gov-rti-charters',
      heading: '5. Citizen’s Charters, Sevottam Model & Right to Public Services',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'gov-rti-p8',
          text: 'Originating in the UK (1991) and adopted by India in 1997, a Citizen’s Charter is a public agency’s formal pledge specifying service standards, turnaround times, grievance officers, and citizen expectations. However, early Indian charters failed due to top-down bureaucratic drafting ("one-size-fits-all"), lack of staff training, and non-justiciability.',
          keyPoint: true,
        },
        {
          id: 'gov-rti-p9',
          text: 'To overcome these weaknesses, the 2nd ARC (12th Report: "Citizen Centric Administration") recommended making charters decentralized (unit-specific), consultative, and measurable through DARPG’s Sevottam ("Uttam Seva") framework, alongside statutory Right to Public Services Acts (pioneered by Madhya Pradesh’s Lok Seva Guarantee Act, 2010) imposing financial penalties on officials for delayed delivery of certificates and utilities.',
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'sevottam-hierarchy',
          title: 'Three Pillars of the Sevottam Service Excellence Framework (DARPG / 2nd ARC)',
          root: {
            label: 'Sevottam Model ("Uttam Seva" — IS 15700 Quality Standard)',
            children: [
              {
                label: 'Module 1: Citizen’s Charter Implementation',
                note: 'Clear service standards, citizen consultation, realistic timelines, regular internal review',
              },
              {
                label: 'Module 2: Public Grievance Redressal',
                note: 'Accessible receipt (CPGRAMS), time-bound disposal, root-cause systemic correction',
              },
              {
                label: 'Module 3: Service Delivery Capability',
                note: 'Customer-facing staff training, digitized backend workflows, infrastructure adequacy',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'gov-rti-social-audit',
      heading: '6. Social Audits & Participatory Accountability',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'gov-rti-p10',
          text: 'Unlike conventional financial audits conducted post-facto by CAG or internal auditors, a Social Audit is a continuous, community-led verification comparing official expenditure records against physical outcomes on the ground in an open Gram Sabha or Ward Sabha. Institutionalized under Section 17 of MGNREGA (2005) and Audit of Schemes Rules (2011), Social Audits use independent Social Audit Units (SAUs) to verify muster rolls, asset quality, and beneficiary entitlements.',
        },
      ],
      bulletPoints: [
        'Best Practices: Andhra Pradesh’s Society for Social Audit, Accountability and Transparency (SSAAT) and Meghalaya’s Community Participation and Public Services Social Audit Act, 2017.',
        'Limitations: Resistance from local elites and implementing officials, delayed Action Taken Reports (ATRs), and lack of financial independence for SAUs in several states.',
      ],
    },
    {
      id: 'gov-rti-egov',
      heading: '7. E-Governance, SMART Administration & Digital Public Infrastructure (DPI)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'gov-rti-p11',
          text: 'E-Governance applies Information and Communication Technologies (ICT) to achieve SMART governance—Simple, Moral, Accountable, Responsive, and Transparent. India evolved from early National e-Governance Plan (NeGP, 2006) portals and Mission Mode Projects (e-District, MCA21, Passport Seva) toward open, interoperable Digital Public Infrastructure ("India Stack"): Aadhaar (foundational identity), UPI (instant payments), DigiLocker & API Setu (verifiable credentials), Account Aggregator (consent-based data sharing), and ONDC (open e-commerce).',
          keyPoint: true,
        },
        {
          id: 'gov-rti-p12',
          text: 'Four interaction channels organize e-governance: G2C (Government-to-Citizen: UMANG, Bhoomi land records, CPGRAMS), G2B (Government-to-Business: GeM public procurement, GSTN, SPICe+), G2G (Government-to-Government: e-Office, PRAGATI), and G2E (Government-to-Employee: iGOT Karmayogi, e-HRMS).',
        },
      ],
      callout: {
        title: '2nd ARC 11th Report Principle on E-Governance',
        body: 'The 2nd ARC (11th Report: "Promoting e-Governance: The SMART Way Forward") stressed that Business Process Re-engineering (BPR) must precede digitization—merely computerizing complex legacy paperwork ("automating chaos") yields inefficiency rather than reform.',
        variant: 'concept',
      },
    },
    {
      id: 'gov-rti-egov-challenges',
      heading: '8. Risks & Limitations of E-Governance and Transparency Tools',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'gov-rti-p13',
          text: 'Rapid digitization introduces distinct governance risks: the urban–rural, gender, and linguistic digital divide (NFHS-5 shows wide gender gaps in mobile internet usage); biometric or connectivity exclusion denying rations or pensions to manual labourers and the elderly; algorithmic opacity in automated welfare eligibility scoring; cybersecurity threats to Critical Information Infrastructure; and legacy silos preventing inter-departmental data interoperability.',
        },
        {
          id: 'gov-rti-p14',
          text: 'Mitigating these requires offline/assisted Common Service Centres (CSCs) with human fallbacks (mandatory exception-handling protocols), privacy-by-design under the DPDP Act 2023, vernacular voice/AI interfaces (Bhashini), and strict alignment between DPI efficiency and constitutional due process.',
        },
      ],
    },
    {
      id: 'gov-rti-cross',
      heading: '9. Cross-Subject Linkages & Exam Application',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'gov-rti-p15',
          text: 'Transparency, RTI, Sevottam, and E-Governance appear routinely in both UPSC Mains GS II (Governance) and GS IV (Probity in Governance, Code of Ethics, Citizen’s Charters). Always anchor analytical answers in 2nd ARC Reports (1st Report on RTI, 11th on E-Governance, 12th on Citizen-Centric Administration) and concrete DPI examples (GeM, CPGRAMS, DigiLocker, Social Audit).',
        },
      ],
    },
    {
      id: 'gov-rti-revision',
      heading: '10. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'gov-rti-p16',
          text: 'Combining statutory transparency (RTI, Social Audits), enforceable service guarantees (Sevottam, Right to Service), and inclusive Digital Public Infrastructure transforms governance from discretionary patronage to citizen entitlement.',
        },
      ],
      bulletPoints: [
        'RTI 2005: Art 19(1)(a) root; Sec 4 suo motu; Sec 7(1) 30d/48h; Sec 8(2) public-interest override; Sec 20 penalty; Sec 22 overrides OSA 1923.',
        '2nd ARC Reports: 1st (RTI), 11th (E-Governance + BPR), 12th (Citizen-Centric Admin & Sevottam).',
        'E-Governance Channels: G2C (UMANG, CPGRAMS), G2B (GeM, GSTN), G2G (e-Office, PRAGATI), G2E (iGOT Karmayogi).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-gov-rti-act',
      title: 'The Right to Information Act, 2005 (Act No. 22 of 2005)',
      institution: 'Department of Personnel and Training (DoPT), Ministry of Personnel, Public Grievances and Pensions',
      chapterOrDocument: 'Sections 2, 4, 6, 7, 8, 11, 12, 15, 19, 20, 22 & 24',
      url: 'https://rti.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-gov-rti-2arc',
      title: 'Second Administrative Reforms Commission — 1st, 11th & 12th Reports',
      institution: 'Department of Administrative Reforms and Public Grievances (DARPG)',
      chapterOrDocument: 'RTI: Master Key to Good Governance; Promoting e-Governance; Citizen Centric Administration',
      url: 'https://darpg.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-gov-rti-meity',
      title: 'Digital India & India Stack Digital Public Infrastructure Overview',
      institution: 'Ministry of Electronics and Information Technology (MeitY), Government of India',
      chapterOrDocument: 'DigiLocker, UMANG, Bhashini & NeGP Governance Frameworks',
      url: 'https://www.meity.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-gov-rti-1',
      topicId: 'gov-transparency-rti-egov',
      subjectId: 'governance',
      question:
        'Under Section 7(1) of the RTI Act, 2005, within how many hours must a PIO furnish information when it concerns the life or liberty of a person?',
      options: ['12 hours', '24 hours', '48 hours', '72 hours'],
      correctIndex: 2,
      explanation:
        'The proviso to Section 7(1) of the RTI Act, 2005 mandates that where the information sought concerns the life or liberty of a person, the same shall be provided within 48 hours of the receipt of the request.',
      incorrectOptionExplanations: {
        0: '12 hours is not a statutory timeline in the RTI Act.',
        1: '24 hours is the general criminal-procedure benchmark for magistrate production (Art 22), not the RTI proviso.',
        3: '72 hours is not the statutory RTI life-or-liberty deadline.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-gov-rti-2',
      topicId: 'gov-transparency-rti-egov',
      subjectId: 'governance',
      question:
        'Which provision of the RTI Act, 2005 empowers a Public Authority or Information Commission to disclose otherwise exempted information if public interest outweighs potential harm?',
      options: ['Section 4(1)(b)', 'Section 8(2)', 'Section 11(1)', 'Section 24(1)'],
      correctIndex: 1,
      explanation:
        'Section 8(2) provides a crucial public-interest override stating that notwithstanding anything in the Official Secrets Act, 1923 or Section 8(1) exemptions, a public authority may allow access if public interest in disclosure outweighs the harm to protected interests.',
      incorrectOptionExplanations: {
        0: 'Section 4(1)(b) mandates proactive suo motu disclosures of 17 organizational categories.',
        2: 'Section 11 deals with notice and representation procedures for third-party confidential information.',
        3: 'Section 24 exempts listed intelligence/security organizations except for corruption or human rights violation allegations.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS II', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-gov-rti-3',
      topicId: 'gov-transparency-rti-egov',
      subjectId: 'governance',
      question:
        'What are the three core modules of the "Sevottam" framework endorsed by the 2nd Administrative Reforms Commission?',
      options: [
        'Taxation, Disinvestment, and Monetary Control',
        'Citizen’s Charter implementation, Public Grievance Redressal, and Service Delivery Capability',
        'Police Reform, Judicial Appointments, and Election Audits',
        'Fiscal Federalism, GST Council, and NITI Aayog',
      ],
      correctIndex: 1,
      explanation:
        'Developed by DARPG and endorsed by the 2nd ARC (12th Report), Sevottam integrates Citizen’s Charter Implementation, Public Grievance Mechanism, and Service Delivery Enablers/Capability.',
      incorrectOptionExplanations: {
        0: 'These are macroeconomic policy levers, unrelated to administrative service excellence.',
        2: 'These belong to criminal justice and electoral governance.',
        3: 'These represent cooperative fiscal federalism institutions.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS II', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-gov-rti-4',
      topicId: 'gov-transparency-rti-egov',
      subjectId: 'governance',
      question:
        'In the 2nd ARC’s 11th Report on E-Governance, what reform is emphasized as an essential prerequisite BEFORE automating or digitizing public workflows?',
      options: [
        'Privatizing all District Collectorates',
        'Business Process Re-engineering (BPR) to simplify legacy steps and eliminate redundant clearances',
        'Abolishing all paper receipts immediately across rural panchayats',
        'Replacing statutory laws with executive algorithms',
      ],
      correctIndex: 1,
      explanation:
        'The 2nd ARC cautioned that computerizing broken manual workflows merely speeds up inefficiency; Business Process Re-engineering (BPR) must first streamline forms, reduce layers, and redesign accountability before IT deployment.',
      incorrectOptionExplanations: {
        0: 'The Commission advocated state capacity and citizen-centricity, not privatizing district administration.',
        2: 'Abrupt elimination of paper/assisted channels without transition causes exclusion.',
        3: 'E-governance operates within statutory legal authority, not outside it.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS II', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-gov-rti-5',
      topicId: 'gov-transparency-rti-egov',
      subjectId: 'governance',
      question:
        'Which landmark social welfare statute first mandated Gram Sabha-conducted Social Audits under Section 17 across India?',
      options: [
        'Official Secrets Act, 1923',
        'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA), 2005',
        'Insolvency and Bankruptcy Code, 2016',
        'Prevention of Corruption Act, 1988',
      ],
      correctIndex: 1,
      explanation:
        'Section 17 of MGNREGA, 2005 legally mandated regular Social Audits by Gram Sabhas of all works and expenditures under the scheme, establishing the institutional template later adopted by NFSA 2013 and other schemes.',
      incorrectOptionExplanations: {
        0: 'The Official Secrets Act restricts official disclosure rather than mandating participatory audits.',
        2: 'IBC governs corporate and individual insolvency resolution.',
        3: 'The Prevention of Corruption Act penalizes bribery and criminal misconduct rather than institutionalizing Gram Sabha social audits.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
