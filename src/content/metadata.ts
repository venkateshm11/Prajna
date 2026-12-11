import type { SubjectId, SubjectMetadata } from '../types/content';

export const SUBJECT_METADATA: SubjectMetadata[] = [
  {
    id: 'history',
    title: 'History & Indian Heritage',
    shortTitle: 'History',
    category: 'core-gs',
    description:
      'Ancient, Medieval, Modern Indian History, Indian National Movement, Post-Independence Consolidation, Art & Culture, and World History.',
    examTags: ['UPSC Prelims', 'UPSC Mains GS I', 'RBI Grade B Phase I'],
    units: [
      {
        id: 'hist-u1',
        title: 'Ancient & Medieval India, Art & Culture',
        chapters: [
          {
            id: 'hist-c1',
            title: 'Indus Valley Civilization',
            topicIds: ['hist-indus-valley'],
          },
          {
            id: 'hist-c2',
            title: 'Vedic Age, Heterodox Sects & Mahajanapadas',
            topicIds: ['hist-vedic-mahajanapadas'],
          },
          {
            id: 'hist-c3',
            title: 'Mauryan & Gupta Empires',
            topicIds: ['hist-mauryan-gupta'],
          },
          {
            id: 'hist-c4',
            title: 'Delhi Sultanate, Vijayanagara & Mughal Empire',
            topicIds: ['hist-medieval-sultanate-mughal'],
          },
          {
            id: 'hist-c5',
            title: 'Indian Art, Architecture & Bhakti-Sufi Traditions',
            topicIds: ['hist-bhakti-sufi-art-culture'],
          },
        ],
      },
      {
        id: 'hist-u2',
        title: 'Modern India, Post-Independence & World History',
        chapters: [
          {
            id: 'hist-c6',
            title: 'British Expansion, Reform Movements & Revolt of 1857',
            topicIds: ['hist-revolt-1857-nationalism'],
          },
          {
            id: 'hist-c7',
            title: 'Indian National Movement (1885–1918)',
            topicIds: ['hist-national-movement-1885-1918'],
          },
          {
            id: 'hist-c8',
            title: 'Gandhian Era, Constitutional Acts & Independence',
            topicIds: ['hist-gandhian-era-independence'],
          },
          {
            id: 'hist-c9',
            title: 'Post-Independence India & Modern World History',
            topicIds: ['hist-post-independence-world'],
          },
        ],
      },
    ],
  },
  {
    id: 'polity',
    title: 'Indian Polity & Constitution',
    shortTitle: 'Polity',
    category: 'core-gs',
    description:
      'Constitutional Development, Preamble, Fundamental Rights, DPSPs, Union & State Executives, Parliament, Judiciary, Federalism, Bodies, and Local Government.',
    examTags: ['UPSC Prelims', 'UPSC Mains GS II', 'RBI Grade B Phase I'],
    units: [
      {
        id: 'pol-u1',
        title: 'Constitutional Foundations, Rights & Duties',
        chapters: [
          {
            id: 'pol-c1',
            title: 'Historical Evolution & Making of the Constitution',
            topicIds: ['pol-historical-making'],
          },
          {
            id: 'pol-c2',
            title: 'Preamble, Salient Features & Basic Structure',
            topicIds: ['pol-preamble-basic-structure'],
          },
          {
            id: 'pol-c3',
            title: 'Fundamental Rights & Writ Jurisdiction',
            topicIds: ['pol-fundamental-rights'],
          },
          {
            id: 'pol-c4',
            title: 'Directive Principles, Fundamental Duties & Amendments',
            topicIds: ['pol-dpsp-duties-amendment'],
          },
        ],
      },
      {
        id: 'pol-u2',
        title: 'Organs of Government, Federalism & Institutions',
        chapters: [
          {
            id: 'pol-c5',
            title: 'Union & State Executive',
            topicIds: ['pol-union-state-executive'],
          },
          {
            id: 'pol-c6',
            title: 'Parliament & State Legislatures',
            topicIds: ['pol-parliament-legislative'],
          },
          {
            id: 'pol-c7',
            title: 'Judiciary, Judicial Review & Tribunals',
            topicIds: ['pol-judiciary'],
          },
          {
            id: 'pol-c8',
            title: 'Federalism, Centre-State Relations & Emergency Provisions',
            topicIds: ['pol-federalism-emergency'],
          },
          {
            id: 'pol-c9',
            title: 'Constitutional/Statutory Bodies, Local Government & Elections',
            topicIds: ['pol-bodies-local-elections'],
          },
        ],
      },
    ],
  },
  {
    id: 'economics',
    title: 'Economics & Indian Economy',
    shortTitle: 'Economics',
    category: 'core-gs',
    description:
      'Micro & Macroeconomic Principles, National Income, Inflation, Monetary & Fiscal Policy, Growth & Reforms, Poverty/Employment, Sectors, and External Trade.',
    examTags: [
      'UPSC Prelims',
      'UPSC Mains GS III',
      'RBI Grade B Phase I',
      'RBI Grade B ESI',
      'RBI Grade B Finance',
      'SBI PO',
      'IBPS PO',
      'IBPS RRB PO',
    ],
    units: [
      {
        id: 'econ-u1',
        title: 'Foundations, National Income & Inflation',
        chapters: [
          {
            id: 'econ-c1',
            title: 'Basic Economic Concepts & Microeconomics',
            topicIds: ['econ-basic-microeconomics'],
          },
          {
            id: 'econ-c2',
            title: 'National Income Accounting',
            topicIds: ['econ-national-income'],
          },
          {
            id: 'econ-c3',
            title: 'Inflation, Deflation & Business Cycles',
            topicIds: ['econ-inflation-business-cycles'],
          },
        ],
      },
      {
        id: 'econ-u2',
        title: 'Monetary, Fiscal & Development Policy',
        chapters: [
          {
            id: 'econ-c4',
            title: 'Monetary Policy, Inflation Targeting & RBI Instruments',
            topicIds: ['econ-monetary-policy-rbi'],
          },
          {
            id: 'econ-c5',
            title: 'Fiscal Policy, Union Budget, Taxation & FRBM',
            topicIds: ['econ-fiscal-policy-budget'],
          },
          {
            id: 'econ-c6',
            title: 'Economic Growth, Planning, NITI Aayog & 1991 Reforms',
            topicIds: ['econ-planning-reforms-growth'],
          },
          {
            id: 'econ-c7',
            title: 'Poverty, Unemployment & Human Capital',
            topicIds: ['econ-poverty-unemployment-inclusion'],
          },
        ],
      },
      {
        id: 'econ-u3',
        title: 'Sectoral Economy & External Sector',
        chapters: [
          {
            id: 'econ-c8',
            title: 'Agriculture, Industry, MSMEs & Infrastructure',
            topicIds: ['econ-agriculture-industry-infra'],
          },
          {
            id: 'econ-c9',
            title: 'International Trade, Balance of Payments & Exchange Rates',
            topicIds: ['econ-external-sector-bop'],
          },
        ],
      },
    ],
  },
  {
    id: 'geography',
    title: 'Geography',
    shortTitle: 'Geography',
    category: 'core-gs',
    description:
      'Geomorphology, Climatology, Oceanography, Indian Physiography & Drainage, Soils & Agriculture, Minerals & Industries, Human & World Geography.',
    examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
    units: [
      {
        id: 'geo-u1',
        title: 'Physical Geography',
        chapters: [
          {
            id: 'geo-c1',
            title: 'Geomorphology, Plate Tectonics & Earthquakes',
            topicIds: ['geo-plate-tectonics-earthquakes'],
          },
          {
            id: 'geo-c2',
            title: 'Climatology, Jet Streams & Indian Monsoon',
            topicIds: ['geo-indian-monsoon'],
          },
          {
            id: 'geo-c3',
            title: 'Oceanography & Marine Systems',
            topicIds: ['geo-oceanography'],
          },
        ],
      },
      {
        id: 'geo-u2',
        title: 'Indian, Economic & World Geography',
        chapters: [
          {
            id: 'geo-c4',
            title: 'Indian Physiography & Drainage Systems',
            topicIds: ['geo-indian-physiography-drainage'],
          },
          {
            id: 'geo-c5',
            title: 'Indian Soils, Natural Vegetation & Agriculture',
            topicIds: ['geo-indian-soils-vegetation-agri'],
          },
          {
            id: 'geo-c6',
            title: 'Natural Resources, Energy & Industrial Geography',
            topicIds: ['geo-resources-industries'],
          },
          {
            id: 'geo-c7',
            title: 'Human, Population & Settlement Geography',
            topicIds: ['geo-human-population'],
          },
          {
            id: 'geo-c8',
            title: 'World Physical & Regional Geography',
            topicIds: ['geo-world-regional'],
          },
        ],
      },
    ],
  },
  {
    id: 'environment',
    title: 'Environment & Ecology',
    shortTitle: 'Environment',
    category: 'core-gs',
    description:
      'Ecosystems & Ecological Principles, Biodiversity Conservation, Environmental Pollution & EIA, Climate Change Science & Treaties, and Indian Environmental Law.',
    examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B ESI'],
    units: [
      {
        id: 'env-u1',
        title: 'Ecology, Biodiversity & Pollution',
        chapters: [
          {
            id: 'env-c1',
            title: 'Ecosystems, Energy Flow & Biogeochemical Cycles',
            topicIds: ['env-ecosystems-ecology'],
          },
          {
            id: 'env-c2',
            title: 'Biodiversity, Protected Areas & Wildlife Act 1972',
            topicIds: ['env-biodiversity-conservation'],
          },
          {
            id: 'env-c3',
            title: 'Environmental Pollution & Impact Assessment (EIA)',
            topicIds: ['env-pollution-eia'],
          },
        ],
      },
      {
        id: 'env-u2',
        title: 'Climate Change & Environmental Governance',
        chapters: [
          {
            id: 'env-c4',
            title: 'Climate Change, UNFCCC, Paris Agreement & India’s NDCs',
            topicIds: ['env-climate-change-conventions'],
          },
          {
            id: 'env-c5',
            title: 'Environmental Legislation, NGT & International Conventions',
            topicIds: ['env-legislation-institutions'],
          },
        ],
      },
    ],
  },
  {
    id: 'science-technology',
    title: 'Science & Technology',
    shortTitle: 'Science & Tech',
    category: 'core-gs',
    description:
      'Fundamentals of Physics, Chemistry & Biology, Biotechnology & CRISPR, Space Technology & ISRO, IT/AI/Quantum Computing, and Emerging Technologies.',
    examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B Phase I'],
    units: [
      {
        id: 'sci-u1',
        title: 'Fundamental Sciences & Health',
        chapters: [
          {
            id: 'sci-c1',
            title: 'Physics Fundamentals & Nuclear Energy',
            topicIds: ['sci-physics-energy'],
          },
          {
            id: 'sci-c2',
            title: 'Chemistry Fundamentals, Materials & Green Energy',
            topicIds: ['sci-chemistry-materials'],
          },
          {
            id: 'sci-c3',
            title: 'Biology, Genetics, Immunity & Public Health',
            topicIds: ['sci-biology-health'],
          },
        ],
      },
      {
        id: 'sci-u2',
        title: 'Frontier Technologies',
        chapters: [
          {
            id: 'sci-c4',
            title: 'Biotechnology, Recombinant DNA & CRISPR-Cas9',
            topicIds: ['sci-biotechnology-crispr'],
          },
          {
            id: 'sci-c5',
            title: 'Space Technology, Orbits & Indian Space Programme',
            topicIds: ['sci-space-isro'],
          },
          {
            id: 'sci-c6',
            title: 'IT, Artificial Intelligence, Quantum & Nanotechnology',
            topicIds: ['sci-it-ai-nano-emerging'],
          },
        ],
      },
    ],
  },
  {
    id: 'indian-society',
    title: 'Indian Society & Social Justice',
    shortTitle: 'Indian Society',
    category: 'core-gs',
    description:
      'Diversity, Caste & Social Structure, Demographic Transition & Urbanization, Women & Child Empowerment, Social Justice, and Globalization.',
    examTags: ['UPSC Mains GS I', 'UPSC Mains GS II', 'RBI Grade B ESI'],
    units: [
      {
        id: 'soc-u1',
        title: 'Social Structure, Demographics & Empowerment',
        chapters: [
          {
            id: 'soc-c1',
            title: 'Indian Diversity, Caste, Tribe, Secularism & Regionalism',
            topicIds: ['soc-diversity-social-structure'],
          },
          {
            id: 'soc-c2',
            title: 'Demographic Transition, Dividend & Urbanization',
            topicIds: ['soc-demographics-urbanization'],
          },
          {
            id: 'soc-c3',
            title: 'Women, Children & Social Empowerment',
            topicIds: ['soc-women-children-empowerment'],
          },
          {
            id: 'soc-c4',
            title: 'Social Justice, Marginalized Groups & Globalization',
            topicIds: ['soc-poverty-globalization-justice'],
          },
        ],
      },
    ],
  },
  {
    id: 'governance',
    title: 'Governance & Public Policy',
    shortTitle: 'Governance',
    category: 'core-gs',
    description:
      'Transparency, RTI, Citizen’s Charters, E-Governance, Accountability Institutions, Civil Services Role, and Public Service Delivery.',
    examTags: ['UPSC Mains GS II', 'UPSC Mains GS IV'],
    units: [
      {
        id: 'gov-u1',
        title: 'Transparency, Accountability & Delivery',
        chapters: [
          {
            id: 'gov-c1',
            title: 'RTI Act, Citizen’s Charters & E-Governance',
            topicIds: ['gov-transparency-rti-egov'],
          },
          {
            id: 'gov-c2',
            title: 'Accountability, Civil Services, Lokpal & Reforms',
            topicIds: ['gov-accountability-civil-services'],
          },
          {
            id: 'gov-c3',
            title: 'Public Policy Delivery, DBT, SHGs & Civil Society',
            topicIds: ['gov-policies-delivery-shgs'],
          },
        ],
      },
    ],
  },
  {
    id: 'international-relations',
    title: 'International Relations',
    shortTitle: 'Intl. Relations',
    category: 'core-gs',
    description:
      'India’s Foreign Policy, Neighbourhood Relations, Bilateral Ties with Major Powers, Multilateral Institutions (UN, IMF, WB, WTO), and Regional Groupings.',
    examTags: [
      'UPSC Prelims',
      'UPSC Mains GS II',
      'UPSC Mains GS III',
      'RBI Grade B Phase I',
      'RBI Grade B ESI',
    ],
    units: [
      {
        id: 'ir-u1',
        title: 'Foreign Policy, Bilateral & Multilateral Order',
        chapters: [
          {
            id: 'ir-c1',
            title: 'India’s Foreign Policy & Neighbourhood Relations',
            topicIds: ['ir-foreign-policy-neighbourhood'],
          },
          {
            id: 'ir-c2',
            title: 'Bilateral Relations with Major Global Powers',
            topicIds: ['ir-major-powers'],
          },
          {
            id: 'ir-c3',
            title: 'IMF, World Bank, WTO & United Nations Reform',
            topicIds: ['ir-multilateral-institutions'],
          },
          {
            id: 'ir-c4',
            title: 'Regional & Plurilateral Groupings (G20, BRICS, QUAD, ASEAN, SCO)',
            topicIds: ['ir-regional-groupings'],
          },
        ],
      },
    ],
  },
  {
    id: 'internal-security',
    title: 'Internal Security',
    shortTitle: 'Security',
    category: 'core-gs',
    description:
      'Cybersecurity & Critical Information Infrastructure, Insurgency & LWE, Border & Coastal Management, Money Laundering, and Security Agencies.',
    examTags: ['UPSC Mains GS III'],
    units: [
      {
        id: 'sec-u1',
        title: 'Internal Threats, Borders & Security Apparatus',
        chapters: [
          {
            id: 'sec-c1',
            title: 'Cybersecurity Threats, NCIIPC & CERT-In Framework',
            topicIds: ['sec-cybersecurity-architecture'],
          },
          {
            id: 'sec-c2',
            title: 'Left-Wing Extremism, Insurgency & Cross-Border Terrorism',
            topicIds: ['sec-insurgency-lwe-extremism'],
          },
          {
            id: 'sec-c3',
            title: 'Border Management & Coastal Security Architecture',
            topicIds: ['sec-border-coastal-management'],
          },
          {
            id: 'sec-c4',
            title: 'Money Laundering (PMLA), Organized Crime & Security Forces',
            topicIds: ['sec-money-laundering-forces'],
          },
        ],
      },
    ],
  },
  {
    id: 'disaster-management',
    title: 'Disaster Management',
    shortTitle: 'Disaster Mgmt',
    category: 'core-gs',
    description:
      'Natural & Man-Made Disasters, Disaster Management Act 2005, NDMA Institutional Structure, Mitigation, and Sendai Framework.',
    examTags: ['UPSC Mains GS III'],
    units: [
      {
        id: 'dm-u1',
        title: 'Hazards, Mitigation & Institutional Framework',
        chapters: [
          {
            id: 'dm-c1',
            title: 'Natural Disasters: Earthquakes, Floods, Cyclones & Landslides',
            topicIds: ['dm-natural-disasters'],
          },
          {
            id: 'dm-c2',
            title: 'Man-Made & CBRN Disasters',
            topicIds: ['dm-manmade-cbrn'],
          },
          {
            id: 'dm-c3',
            title: 'Disaster Management Act 2005, NDMA & Sendai Framework',
            topicIds: ['dm-ndma-sendai-framework'],
          },
        ],
      },
    ],
  },
  {
    id: 'banking-awareness',
    title: 'Banking Awareness',
    shortTitle: 'Banking',
    category: 'banking',
    description:
      'Indian Banking History & Structure, RBI Functions, Negotiable Instruments Act, Banking Terminology, PSL, NPAs, Basel Norms, Digital Payments, AIFIs, Insurance & Committees.',
    examTags: [
      'RBI Grade B Phase I',
      'RBI Grade B Finance',
      'SBI PO',
      'SBI Clerk',
      'IBPS PO',
      'IBPS Clerk',
      'IBPS RRB PO',
      'IBPS RRB Clerk',
    ],
    units: [
      {
        id: 'bank-u1',
        title: 'Banking History, Structure, Law & Terminology',
        chapters: [
          {
            id: 'bank-c1',
            title: 'History of Indian Banking & RBI Functions',
            topicIds: ['bank-history-rbi-functions'],
          },
          {
            id: 'bank-c2',
            title: 'Types of Banks, Priority Sector Lending & Financial Inclusion',
            topicIds: ['bank-structure-rbi-psl'],
          },
          {
            id: 'bank-c3',
            title: 'Negotiable Instruments Act, 1881 & Banking Law',
            topicIds: ['bank-negotiable-instruments'],
          },
          {
            id: 'bank-c4',
            title: 'Banking Terminology, Deposits & Credit Products',
            topicIds: ['bank-terminology-products'],
          },
        ],
      },
      {
        id: 'bank-u2',
        title: 'Prudential Norms, Payments & Institutions',
        chapters: [
          {
            id: 'bank-c5',
            title: 'Asset Classification, NPAs, IBC & Basel III Norms',
            topicIds: ['bank-npa-basel-norms'],
          },
          {
            id: 'bank-c6',
            title: 'Digital Payments: UPI, NEFT, RTGS, IMPS & NPCI',
            topicIds: ['bank-digital-payments'],
          },
          {
            id: 'bank-c7',
            title: 'NABARD, SIDBI, NHB, EXIM & Insurance Awareness',
            topicIds: ['bank-aifis-insurance'],
          },
          {
            id: 'bank-c8',
            title: 'Landmark Banking & Financial Sector Committees',
            topicIds: ['bank-important-committees'],
          },
        ],
      },
    ],
  },
  {
    id: 'finance',
    title: 'Finance & Financial Markets',
    shortTitle: 'Finance',
    category: 'finance',
    description:
      'Indian Financial System, Money & Capital Markets, Bond Valuation & Derivatives, NBFC Regulation & Reforms, Risk Management, Corporate Governance, and Alternate Finance.',
    examTags: [
      'RBI Grade B Phase I',
      'RBI Grade B Finance',
      'SBI PO',
      'IBPS PO',
      'UPSC Prelims',
    ],
    units: [
      {
        id: 'fin-u1',
        title: 'Financial System, Markets & Instruments',
        chapters: [
          {
            id: 'fin-c1',
            title: 'Indian Financial System & Regulatory Architecture',
            topicIds: ['fin-indian-financial-system'],
          },
          {
            id: 'fin-c2',
            title: 'Money Market Instruments, Capital Markets & SEBI',
            topicIds: ['fin-money-capital-markets'],
          },
          {
            id: 'fin-c3',
            title: 'Bond Valuation, Yield Curves & Financial Derivatives',
            topicIds: ['fin-derivatives-bonds-valuation'],
          },
        ],
      },
      {
        id: 'fin-u2',
        title: 'Regulation, Risk, Reforms & Governance',
        chapters: [
          {
            id: 'fin-c4',
            title: 'NBFCs, Microfinance, FinTech & Financial Reforms',
            topicIds: ['fin-banking-nbfc-reforms'],
          },
          {
            id: 'fin-c5',
            title: 'Financial Risk Management & Corporate Governance',
            topicIds: ['fin-risk-corporate-governance'],
          },
          {
            id: 'fin-c6',
            title: 'Financial Inclusion, PPPs, Green Bonds & REITs/InvITs',
            topicIds: ['fin-financial-inclusion-alternates'],
          },
        ],
      },
    ],
  },
  {
    id: 'management',
    title: 'Management & Organizational Behaviour',
    shortTitle: 'Management',
    category: 'management',
    description:
      'Management Principles & Functions, Organizational Structure & Change, Motivation & Leadership, OB & Communication, HRM, Corporate Governance, and Ethics.',
    examTags: ['RBI Grade B Management', 'UPSC Mains GS IV'],
    units: [
      {
        id: 'mgmt-u1',
        title: 'Principles, Structure & Organizational Behaviour',
        chapters: [
          {
            id: 'mgmt-c1',
            title: 'Management Thought, Functions & MBO',
            topicIds: ['mgmt-principles-functions'],
          },
          {
            id: 'mgmt-c2',
            title: 'Organizational Structure, Delegation & Change Management',
            topicIds: ['mgmt-org-structure-change'],
          },
          {
            id: 'mgmt-c3',
            title: 'Motivation Theories & Leadership Frameworks',
            topicIds: ['mgmt-motivation-leadership'],
          },
          {
            id: 'mgmt-c4',
            title: 'Organizational Behaviour, Conflict & Communication',
            topicIds: ['mgmt-ob-communication'],
          },
        ],
      },
      {
        id: 'mgmt-u2',
        title: 'HRM, Corporate Governance & Ethics',
        chapters: [
          {
            id: 'mgmt-c5',
            title: 'Human Resource Management, Training & Appraisal',
            topicIds: ['mgmt-hrm-development'],
          },
          {
            id: 'mgmt-c6',
            title: 'Corporate Governance & Ethics in Management',
            topicIds: ['mgmt-corporate-gov-ethics'],
          },
        ],
      },
    ],
  },
];

export function getSubjectMetadata(subjectId: SubjectId): SubjectMetadata | undefined {
  return SUBJECT_METADATA.find((s) => s.id === subjectId);
}
