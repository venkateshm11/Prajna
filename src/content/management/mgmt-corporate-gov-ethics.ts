import type { StudyTopic } from '../../types/content';

export const mgmtCorporateGovEthics: StudyTopic = {
  id: 'mgmt-corporate-gov-ethics',
  subjectId: 'management',
  unitId: 'mgmt-u2',
  unitTitle: 'HRM, Corporate Governance & Ethics',
  chapterId: 'mgmt-c6',
  chapterTitle: 'Corporate Governance & Ethics in Management',
  title: 'Corporate Governance, Ethical Frameworks, CSR & Probity in Management',
  description:
    'Comprehensive RBI Grade B Management & UPSC GS IV synthesis covering Agency vs Stakeholder theory, Normative Ethics (Utilitarianism, Kantian Deontology, Virtue Ethics, Rawlsian Justice, Trusteeship), Kohlberg’s Moral Development, SEBI LODR & Companies Act 2013 Board Governance, Section 135 CSR & Carroll’s Pyramid, Code of Ethics vs Code of Conduct, and 2nd ARC / Nolan Committee values.',
  syllabusMapping: ['rbi-mgmt-principles-hrm', 'upsc-gs4-ethics-mgmt'],
  examTags: ['RBI Grade B Management', 'UPSC Mains GS IV'],
  difficulty: 'intermediate',
  estimatedMinutes: 44,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'finance',
      rationale: 'SEBI LODR board rules, Audit Committee independence, related-party controls, and ESG/BRSR disclosures anchor financial market integrity.',
    },
    {
      subjectId: 'governance',
      rationale: 'Nolan Principles, 2nd ARC Ethics in Governance, RTI, and Lokpal institutionalize public-sector probity and accountability.',
    },
  ],
  importantFacts: [
    'Corporate governance rests on four foundational pillars: Fairness, Accountability, Responsibility, and Transparency—mitigating both Principal–Agent conflict (managers vs owners) and Principal–Principal conflict (controlling promoters vs minority shareholders).',
    'R. Edward Freeman’s Stakeholder Theory (1984) holds that firms bear fiduciary and ethical duties toward all groups affected by corporate actions (employees, customers, suppliers, communities, environment), countering Milton Friedman’s pure Shareholder Primacy thesis.',
    'Normative ethics divides into Consequentialism/Utilitarianism (Bentham/Mill: greatest good for greatest number), Deontology (Kant: universalizable duty & human dignity), Virtue Ethics (Aristotle: moral character & Golden Mean), and Justice as Fairness (John Rawls: Veil of Ignorance & Difference Principle).',
    'Lawrence Kohlberg’s Cognitive Moral Development progresses through Pre-Conventional (obedience/self-interest), Conventional (peer approval/law-and-order), and Post-Conventional (social contract/universal ethical principles).',
    'Section 135 of the Companies Act, 2013 mandates ≥2% of average 3-year net profits on CSR for companies meeting ANY of three thresholds: Net Worth ≥₹500 crore, Turnover ≥₹1,000 crore, or Net Profit ≥₹5 crore.',
    'A Code of Ethics is aspirational and values-based (guiding judgment in grey zones), whereas a Code of Conduct is prescriptive, rule-based, and legally enforceable with disciplinary penalties (2nd ARC 4th Report).',
    'The Nolan Committee (UK, 1995) articulated Seven Principles of Public Life—Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, and Leadership—endorsed by India’s 2nd Administrative Reforms Commission.',
  ],
  sections: [
    {
      id: 'cge-intro',
      heading: '1. Foundations of Business Ethics & Corporate Governance Theories',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'cge-p1',
          text: 'Ethics in management examines moral principles governing individual and organizational conduct beyond bare legal compliance ("law defines the floor; ethics defines aspiration"). Corporate Governance operationalizes ethical accountability at the enterprise apex through board oversight, transparent reporting, minority protection, and risk controls—built upon Fairness, Accountability, Responsibility, and Transparency.',
          keyPoint: true,
        },
        {
          id: 'cge-p2',
          text: 'Two rival governance philosophies shape modern debate: (1) Agency Theory (Jensen & Meckling) & Shareholder Primacy (Milton Friedman, 1970: "the social responsibility of business is to increase its profits within the rules of the game"), which focuses on aligning self-interested managers (agents) with shareholders (principals) via monitoring and stock incentives; and (2) Stakeholder Theory (R. Edward Freeman, 1984) & Stewardship Theory (Davis, Schoorman & Donaldson: managers as trustworthy stewards intrinsically motivated by collective institutional mission), which argue long-term value creation requires balancing employees, customers, depositors, suppliers, regulators, and ecological sustainability.',
        },
      ],
    },
    {
      id: 'cge-normative-ethics',
      heading: '2. Normative Ethical Frameworks & Indian Philosophical Traditions',
      kind: 'classification',
      paragraphs: [
        {
          id: 'cge-p3',
          text: 'When managers or civil servants confront ethical dilemmas where competing values collide (e.g., short-term job preservation vs environmental safety), normative moral philosophies supply structured reasoning frameworks essential for both RBI Grade B case studies and UPSC GS IV answers.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'cge-ethics-table',
            caption: 'Major Normative Ethical Theories in Management & Public Administration',
            headers: ['Ethical Framework', 'Key Thinkers', 'Decision Criterion & Strengths', 'Core Limitation'],
            rows: [
              [
                'Utilitarianism (Teleological / Consequentialist)',
                'Jeremy Bentham, John Stuart Mill',
                'Action is right if it maximizes net utility/welfare for the greatest number; pragmatic cost–benefit tool',
                'Can justify harming innocent minorities ("tyranny of majority") & struggles to quantify non-monetary dignity.',
              ],
              [
                'Deontology (Duty-Based)',
                'Immanuel Kant',
                'Categorical Imperative: act only on maxims universalizable without contradiction, treating humans always as ends, never mere means',
                'Absolutist rigidity when two fundamental moral duties conflict (e.g., honesty vs saving a life).',
              ],
              [
                'Virtue Ethics',
                'Aristotle, Alasdair MacIntyre',
                'Focuses on moral character (integrity, courage, temperance, phronesis/practical wisdom) over isolated rule-checking',
                'Offers less granular guidance for novel institutional/technical policy trade-offs.',
              ],
              [
                'Justice as Fairness',
                'John Rawls',
                'Rules chosen behind a "Veil of Ignorance" protect equal basic liberties and permit inequalities only if benefiting the least advantaged (Difference Principle)',
                'Idealized social contract assumptions may clash with libertarian property rights.',
              ],
              [
                'Indian Ethos: Nishkama Karma & Trusteeship',
                'Bhagavad Gita; Mahatma Gandhi',
                'Selfless duty without attachment to personal reward; Wealth holders act as social Trustees; Gandhi’s Seven Social Sins (e.g., Commerce without Morality)',
                'Requires high internalized moral discipline against hypocrisy or paternalism.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'cge-moral-dev',
      heading: '3. Moral Development (Kohlberg) & Ethical Dilemma Anatomy',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'cge-p4',
          text: 'Lawrence Kohlberg’s Six-Stage Theory of Cognitive Moral Development explains why individuals facing identical workplace pressures act differently: Level 1 Pre-Conventional (Stage 1: avoid punishment; Stage 2: instrumental self-interest); Level 2 Conventional (Stage 3: peer approval; Stage 4: upholding law and organizational rules—where most adults operate); and Level 3 Post-Conventional / Principled (Stage 5: democratic social contract & rights; Stage 6: universal ethical principles of justice and human dignity even against unjust rules).',
        },
        {
          id: 'cge-p5',
          text: 'Complementarily, Thomas Jones’s Issue-Contingent Model shows that Moral Intensity (magnitude of consequences, social consensus, probability of effect, temporal immediacy, proximity, concentration of effect) shapes whether managers recognize an ethical issue. Organizational cultures that normalize "everyone does it" or punish dissenting whistleblowers push Stage 4 employees into ethical conformity failures ("obedience to authority", Milgram).',
        },
      ],
    },
    {
      id: 'cge-board-gov',
      heading: '4. Corporate Governance Institutions: Companies Act 2013 & SEBI LODR',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'cge-p6',
          text: 'In India, corporate governance is anchored by the Companies Act, 2013 (replacing the 1956 Act after the Satyam Computer scandal of 2009) and SEBI (LODR) Regulations, 2015 (incorporating the Kumar Mangalam Birla, Naresh Chandra, Narayana Murthy, and Uday Kotak 2017 Committees). Board effectiveness relies on separating management execution from independent board supervision.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Independent Directors (Sec 149 Companies Act & SEBI LODR): Non-executive directors free from pecuniary or familial ties to promoters/management; capped at two consecutive 5-year terms with a 3-year cooling-off period; required to hold separate annual meetings without executive directors.',
        'Statutory Board Committees: Audit Committee (≥2/3 Independent Directors, oversees financial reporting, internal audit & RPTs), Nomination & Remuneration Committee (NRC — executive pay & board evaluation), Stakeholders Relationship Committee (SRC — investor grievances), CSR Committee, and Risk Management Committee (mandatory for top 1,000 listed firms).',
        'Class Action Suits & NFRA: Section 245 enables minority shareholders/depositors to file class action suits before NCLT; Section 132 created the National Financial Reporting Authority (NFRA) as an independent audit regulator to enforce accounting/auditing standards.',
        'Vigil Mechanism / Whistleblower Protection: Mandatory under Section 177(9) of Companies Act and Reg 22 of SEBI LODR, complemented in the public sector by the Whistle Blowers Protection Act, 2014 and CVC’s PIDPI (Public Interest Disclosure and Protection of Informers) Resolution.',
      ],
    },
    {
      id: 'cge-2arc-nolan',
      heading: '5. Public Ethics: 2nd ARC (4th Report) & Nolan’s Seven Principles',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'cge-p7',
          text: 'India’s Second Administrative Reforms Commission (2nd ARC, 4th Report: "Ethics in Governance", chaired by Veerappa Moily, 2007) provides the authoritative blueprint linking administrative ethics (UPSC GS IV) and institutional governance. Drawing on the UK Nolan Committee on Standards in Public Life (1995), 2nd ARC urges embedding seven foundational values: Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, and Leadership—while reforming the Prevention of Corruption Act to criminalize collusive bribery, establishing Lokpal/Lokayuktas, protecting honest civil servants from frivolous prosecution, and distinguishing Codes of Ethics from Codes of Conduct.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'cge-codes-table',
            caption: 'Code of Ethics vs Code of Conduct (2nd ARC & Corporate Governance)',
            headers: ['Dimension', 'Code of Ethics', 'Code of Conduct'],
            rows: [
              [
                'Nature & Scope',
                'Broad, aspirational statement of core values, moral ideals & institutional mission',
                'Specific, prescriptive rules defining permitted vs prohibited behaviours (e.g., gift limits, insider trading)',
              ],
              [
                'Decision Guidance',
                'Guides ethical judgment in novel "grey areas" not covered by explicit manuals',
                'Sets clear bright-line compliance boundaries ("dos and don’ts")',
              ],
              [
                'Enforceability',
                'Morally persuasive; builds ethical culture ("spirit of the law")',
                'Legally/contractually enforceable with formal disciplinary sanctions ("letter of the law")',
              ],
              [
                'Indian Example',
                '2nd ARC proposed Code of Ethics for Ministers & Civil Services Values',
                'All India Services (Conduct) Rules, 1968; SEBI PIT Code of Conduct for Designated Persons',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'cge-csr-esg',
      heading: '6. Corporate Social Responsibility (CSR), Carroll’s Pyramid & Section 135',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'cge-p8',
          text: 'Archie Carroll’s Pyramid of CSR (1991) arranges corporate responsibilities into four tiers: Economic (base: be profitable and viable), Legal (obey laws and regulations), Ethical (do what is right and fair beyond legal minimums), and Philanthropic (top: contribute resources to community quality of life). John Elkington’s Triple Bottom Line (TBL) similarly evaluates firms across People, Planet, and Profit—evolving today into standardized ESG (Environmental, Social, Governance) investing and SEBI’s mandatory Business Responsibility and Sustainability Reporting (BRSR / BRSR Core).',
        },
        {
          id: 'cge-p9',
          text: 'India became the first major economy to mandate CSR spending under Section 135 of the Companies Act, 2013 (effective April 2014). Companies meeting any financial threshold must form a 3-member CSR Committee (including ≥1 Independent Director), spend ≥2% of average net profits of the preceding 3 years on Schedule VII activities (hunger/poverty, education, gender equality, environmental sustainability, rural sports, heritage), and transfer unspent CSR amounts (if unrelated to ongoing projects) into Schedule VII funds (e.g., PM National Relief Fund) within 6 months of financial year-end.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'cge-csr-formulas',
          title: 'Statutory CSR Thresholds & Governance Metrics (Companies Act, 2013)',
          formulas: [
            {
              name: 'Section 135 CSR Applicability Triggers (ANY ONE)',
              expression: 'Net Worth ≥ ₹500 crore  OR  Turnover ≥ ₹1,000 crore  OR  Net Profit ≥ ₹5 crore',
              variables: 'Evaluated during the immediately preceding financial year under Section 198 net profit rules',
              interpretation: 'Applies to Indian companies and foreign company branches/project offices in India.',
            },
            {
              name: 'Mandatory Annual CSR Outlay',
              expression: 'Minimum CSR Spend = 2% × [ (NP_{t−1} + NP_{t−2} + NP_{t−3}) / 3 ]',
              variables: 'NP = Net Profit computed under Section 198 (excluding foreign branch profits & dividend from CSR-compliant domestic firms)',
              interpretation: 'Unspent non-ongoing project funds must transfer to a Schedule VII fund within 6 months.',
            },
            {
              name: 'Triple Bottom Line / ESG Value Integration',
              expression: 'Sustainable Enterprise Value = Financial Return + Social Impact (People) + Ecological Stewardship (Planet)',
              variables: 'Measured via SEBI BRSR Core (9 ESG KPIs with reasonable assurance for top listed firms)',
              interpretation: 'Prevents short-term profit extraction through unpriced environmental or labour externalities.',
            },
          ],
        },
      ],
    },
    {
      id: 'cge-ethical-process',
      heading: '7. Institutionalizing Ethics & Resolving Ethical Dilemmas',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'cge-p10',
          text: 'Ethical failures rarely stem from ignorance of textbook philosophy; they arise from misaligned sales quotas, fear of retaliation, and ambiguous conflict-of-interest norms. High-integrity organizations embed Ethics Committees, Chief Ethics Officers, mandatory Conflict-of-Interest disclosures (actual, potential, and perceived conflicts), ethics training via realistic dilemma simulations, and periodic Ethics Audits.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'cge-dilemma-flow',
          title: 'Structured Ethical Dilemma Resolution Protocol (Management & GS IV)',
          steps: [
            {
              step: 1,
              title: 'Identify Facts, Stakeholders & Conflict Type',
              detail: 'Separate verifiable facts from assumptions; map affected stakeholders and distinguish Legal vs Ethical obligations.',
            },
            {
              step: 2,
              title: 'Test Against Multi-Lens Ethical Frameworks',
              detail: 'Evaluate Consequences (Utilitarian harm/benefit), Duties/Rights (Kantian dignity), Justice (Rawls), and Virtues.',
            },
            {
              step: 3,
              title: 'Apply Publicity ("Newspaper") & Reciprocity Tests',
              detail: 'Ask: Would this decision withstand front-page public scrutiny and align with constitutional/organizational values?',
            },
            {
              step: 4,
              title: 'Decide, Document & Protect Institutional Integrity',
              detail: 'Execute the most defensible option with transparency, record written rationale, and recuse if conflict of interest exists.',
            },
          ],
        },
      ],
    },
    {
      id: 'cge-challenges',
      heading: '8. Governance Failures, Greenwashing & Cross-Border Dilemmas',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'cge-p11',
          text: 'Landmark collapses—Enron/WorldCom (leading to US Sarbanes–Oxley Act, 2002), Satyam (2009: falsified bank balances and captive board), and IL&FS/Yes Bank (2018–20: evergreening, related-party tunneling, and suppressed bad loans)—demonstrate that formal board checkboxes fail when promoters intimidate Independent Directors or auditors compromise independence for lucrative consulting fees.',
        },
        {
          id: 'cge-p12',
          text: 'In CSR and sustainability, critics warn of "CSR capture" (spending 2% near promoter-linked trusts/home constituencies) and "Greenwashing" (exaggerated ESG claims without auditable supply-chain reductions). Globally, multinational managers also navigate the tension between Ethical Relativism ("when in Rome, do as the Romans do") and Ethical Imperialism (imposing home-country norms inflexibly)—resolved by Thomas Donaldson’s "Hypernorms" (universal core human rights and anti-bribery standards) alongside local moral free space.',
        },
      ],
    },
    {
      id: 'cge-summary',
      heading: '9. Exam Revision Summary (RBI Grade B & UPSC GS IV)',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'cge-p13',
          text: 'Synthesize both exam perspectives: contrast Agency vs Stakeholder theories; apply Utilitarianism, Kantian Deontology, Virtue Ethics, Rawlsian Justice, and Gandhian Trusteeship to dilemmas; know Kohlberg’s 3 levels / 6 stages; recall SEBI LODR & Companies Act 2013 board rules (Independent Directors, Audit Committee, NFRA, Vigil Mechanism) and Section 135 CSR triggers (₹500 cr Net Worth / ₹1,000 cr Turnover / ₹5 cr Net Profit → 2% spend); and pair Nolan’s 7 Principles with 2nd ARC’s Code of Ethics vs Code of Conduct distinction.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-cge-2arc',
      title: 'Second Administrative Reforms Commission — 4th Report: Ethics in Governance',
      institution: 'Department of Administrative Reforms and Public Grievances (DARPG), Government of India',
      chapterOrDocument: 'Ethical Framework, Nolan Principles, Codes of Ethics/Conduct & Corporate Governance Ethics',
      url: 'https://darpg.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-cge-mca',
      title: 'The Companies Act, 2013 & SEBI (LODR) Regulations, 2015',
      institution: 'Ministry of Corporate Affairs (MCA) & SEBI',
      chapterOrDocument: 'Sections 135 (CSR), 149 (Independent Directors), 177 (Audit & Vigil Mechanism), and Kotak Committee Reforms',
      url: 'https://www.mca.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-cge-robbins-koontz',
      title: 'Organizational Behavior & Essentials of Management',
      institution: 'Robbins & Judge / Koontz & Weihrich',
      chapterOrDocument: 'Ethical Behaviour, Kohlberg’s Moral Development & Corporate Social Responsibility',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-mgmt-cge-1',
      topicId: 'mgmt-corporate-gov-ethics',
      subjectId: 'management',
      question:
        'Under Section 135 of the Companies Act, 2013, a company in India is legally mandated to constitute a CSR Committee and spend at least 2% of its average net profits of the preceding three financial years if it crosses ANY of which threshold sets in the immediately preceding financial year?',
      options: [
        'Net Worth ≥ ₹50 crore OR Turnover ≥ ₹100 crore OR Net Profit ≥ ₹1 crore',
        'Net Worth ≥ ₹500 crore OR Turnover ≥ ₹1,000 crore OR Net Profit ≥ ₹5 crore',
        'Net Worth ≥ ₹1,000 crore AND Turnover ≥ ₹5,000 crore simultaneously',
        'Only Public Sector Undertakings listed on NSE',
      ],
      correctIndex: 1,
      explanation:
        'Section 135(1) applies to every company (public or private) having Net Worth ≥ ₹500 crore, OR Turnover ≥ ₹1,000 crore, OR Net Profit ≥ ₹5 crore during the immediately preceding financial year.',
      incorrectOptionExplanations: {
        0: 'Those thresholds are ten times too low.',
        2: 'The statutory triggers are disjunctive ("OR"), not conjunctive ("AND"), and use ₹500 cr / ₹1,000 cr / ₹5 cr.',
        3: 'Section 135 applies uniformly to eligible private, public, and foreign companies in India, not only PSUs.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-cge-2',
      topicId: 'mgmt-corporate-gov-ethics',
      subjectId: 'management',
      question:
        'Which normative ethical theory evaluates the morality of a managerial action purely by whether its principle can be universalized without contradiction and whether it respects human beings always as ends in themselves rather than mere instruments?',
      options: [
        'Act Utilitarianism',
        'Kantian Deontology',
        'Ethical Egoism',
        'Milton Friedman’s Shareholder Primacy',
      ],
      correctIndex: 1,
      explanation:
        'Immanuel Kant’s deontological ethics centers on the Categorical Imperative—universalizability of moral duty and the intrinsic dignity of persons as ends, independent of utilitarian cost–benefit outcomes.',
      incorrectOptionExplanations: {
        0: 'Utilitarianism judges actions strictly by net aggregate consequences ("greatest happiness"), not duty.',
        2: 'Ethical Egoism prioritizes individual self-interest.',
        3: 'Shareholder Primacy is an economic corporate-purpose doctrine, not Kantian moral philosophy.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-cge-3',
      topicId: 'mgmt-corporate-gov-ethics',
      subjectId: 'management',
      question:
        'In Lawrence Kohlberg’s Stages of Cognitive Moral Development, a bank compliance officer who blows the whistle on illegal money laundering out of commitment to universal justice and public trust—even while fearing social ostracism and termination under flawed internal norms—operates at which stage?',
      options: [
        'Pre-Conventional (Stage 1: Punishment avoidance)',
        'Conventional (Stage 3: Interpersonal conformity)',
        'Post-Conventional / Principled (Stage 6: Universal ethical principles)',
        'Pre-Conventional (Stage 2: Self-interest exchange)',
      ],
      correctIndex: 2,
      explanation:
        'Post-Conventional morality (Stages 5–6) anchors judgment in universal principles of justice, rights, and public welfare even when they conflict with peer pressure or flawed institutional authority.',
      incorrectOptionExplanations: {
        0: 'Stage 1 obeys authority solely to avoid punishment; whistleblowing risks punishment for principle.',
        1: 'Stage 3 conforms to peer group expectations rather than challenging flawed internal norms.',
        3: 'Stage 2 acts purely for personal quid-pro-quo gain.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-cge-4',
      topicId: 'mgmt-corporate-gov-ethics',
      subjectId: 'management',
      question:
        'According to the Second Administrative Reforms Commission (4th Report: Ethics in Governance), how does a "Code of Ethics" fundamentally differ from a "Code of Conduct"?',
      options: [
        'A Code of Ethics is criminal law enforced by police, whereas a Code of Conduct is purely optional poetry.',
        'A Code of Ethics sets broad, aspirational values guiding judgment in grey areas, whereas a Code of Conduct lays down specific, enforceable rules of permitted and prohibited behaviour.',
        'Code of Ethics applies only to private startups, while Code of Conduct applies only to foreign citizens.',
        'There is zero distinction; both terms mean identical statutory tax schedules.',
      ],
      correctIndex: 1,
      explanation:
        '2nd ARC highlights that a values-based Code of Ethics inspires moral judgment when rules are silent, complementing a rule-based Code of Conduct that prescribes concrete dos/don’ts and disciplinary sanctions.',
      incorrectOptionExplanations: {
        0: 'This reverses enforceability: Conduct rules carry formal disciplinary sanctions while Codes of Ethics are aspirational.',
        2: '2nd ARC explicitly recommended a statutory Code of Ethics alongside Conduct Rules for public functionaries.',
        3: 'They perform complementary but distinct governance roles.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-cge-5',
      topicId: 'mgmt-corporate-gov-ethics',
      subjectId: 'management',
      question:
        'Which of the following correctly lists the Seven Principles of Public Life articulated by the Nolan Committee (1995) and endorsed by India’s 2nd ARC?',
      options: [
        'Profit, Speed, Secrecy, Loyalty, Obedience, Competition, Hierarchy',
        'Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, Leadership',
        'Utilitarianism, Deontology, Egoism, Relativism, Nepotism, Bureaucracy, Centralization',
        'Fairness, Liquidity, Solvency, Margin, Leverage, Convexity, Duration',
      ],
      correctIndex: 1,
      explanation:
        'The Nolan Committee’s Seven Principles of Public Life are Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, and Leadership.',
      incorrectOptionExplanations: {
        0: 'Secrecy and blind obedience contradict public accountability and openness.',
        2: 'Those are mixed philosophical doctrines and organizational pathologies, not Nolan’s 7 principles.',
        3: 'Liquidity, solvency, convexity, and duration are financial risk terms.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS IV', 'RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
