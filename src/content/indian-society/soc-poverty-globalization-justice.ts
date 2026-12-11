import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'soc-poverty-globalization-justice',
  subjectId: 'indian-society',
  unitId: 'soc-u1',
  unitTitle: 'Social Structure, Demographics & Empowerment',
  chapterId: 'soc-c4',
  chapterTitle: 'Social Justice, Marginalized Groups & Globalization',
  title: 'Poverty, Globalization, Social Justice & Marginalized Communities in India',
  description:
    'In-depth sociological and developmental analysis of multidimensional poverty (Tendulkar, Rangarajan, NITI Aayog MPI), effects of post-1991 globalization on Indian culture, labour, and inequality, and constitutional/statutory social justice architecture for SCs, STs, OBCs, minorities, elderly, and Persons with Disabilities.',
  syllabusMapping: ['upsc-gs1-soc-demographics', 'rbi-esi-demographics'],
  examTags: ['UPSC Mains GS I', 'UPSC Mains GS II', 'RBI Grade B ESI'],
  difficulty: 'intermediate',
  estimatedMinutes: 42,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'Poverty estimation methodologies, Gini inequality, gig/informal labour markets, and post-1991 trade/FDI integration overlap directly with Indian Economy and RBI ESI.',
    },
    {
      subjectId: 'polity',
      rationale:
        'Constitutional bodies (NCSC, NCST, NCBC, Special Officer for Linguistic Minorities), Articles 15–17, 46, and 102nd/103rd Amendments frame affirmative action.',
    },
  ],
  importantFacts: [
    'NITI Aayog’s National Multidimensional Poverty Index (MPI, aligned with Alkire–Foster methodology across 12 indicators in Health, Education, and Standard of Living) reported headcount poverty falling from 29.17% (2013–14) to 11.28% (2022–23), lifting ~24.82 crore people out of multidimensional poverty.',
    'The Tendulkar Committee (2009) shifted poverty measurement from calorie-only norms to mixed-reference-period consumption including health and education, estimating 21.9% poverty in 2011–12; the Rangarajan Committee (2014) estimated 29.5% using a higher consumption basket.',
    'The Rights of Persons with Disabilities (RPwD) Act, 2016 expanded recognized disability categories from 7 (under the 1995 Act) to 21 conditions and raised reservation in government jobs to 4% and higher education to 5%.',
    'The 102nd Constitutional Amendment Act, 2018 conferred constitutional status on the National Commission for Backward Classes (NCBC) via Article 338B; the 103rd Amendment (2019) introduced 10% Economically Weaker Sections (EWS) reservation (upheld 3:2 in Janhit Abhiyan, 2022).',
    'Sociologist Roland Robertson coined "glocalization" to describe how global markets adapt to local cultural idioms (e.g., vernacular OTT content, localized fast-food menus), challenging simplistic "cultural homogenization" narratives.',
    'According to the Periodic Labour Force Survey (PLFS) and NCEUS estimates, over 80–90% of India’s workforce remains in the informal sector or informal employment without statutory social security.',
  ],
  sections: [
    {
      id: 'soc-pj-intro',
      heading: '1. Conceptualizing Poverty, Exclusion & Inequality',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'soc-pj-p1',
          text: 'Poverty is no longer viewed merely as inadequate caloric intake or low money income. Drawing on Amartya Sen’s Capability Approach, deprivation signifies "capability poverty"—the absence of substantive freedoms to achieve basic functionings such as adequate nutrition, literacy, longevity, and social dignity. Sociology further distinguishes absolute poverty (subsistence shortfall) from relative poverty (exclusion from prevailing living standards) and social exclusion (systemic denial of resources and voice based on caste, gender, disability, or ethnicity).',
          keyPoint: true,
        },
        {
          id: 'soc-pj-p2',
          text: 'Crucially, poverty and inequality move along distinct axes: rapid post-1991 growth substantially reduced extreme absolute poverty, yet wealth and income inequality widened (captured by Gini trends and World Inequality Lab estimates), creating uneven access to private healthcare, English-medium schooling, and digital capital.',
        },
      ],
    },
    {
      id: 'soc-pj-measurement',
      heading: '2. Evolution of Poverty Measurement in India: Income/Consumption to MPI',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'soc-pj-p3',
          text: 'India possesses one of the world’s longest traditions of official poverty measurement—from Dadabhai Naoroji’s pre-independence "jail cost of living" and the 1962 Working Group through Y.K. Alagh (1979 calorie norms: 2,400 kcal rural / 2,100 kcal urban), Lakdawala (1993 state-specific price indices), Tendulkar (2009), and Rangarajan (2014), to NITI Aayog’s National Multidimensional Poverty Index (MPI).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'poverty-committees-table',
            caption: 'Evolution of Poverty Estimation Methodologies in India',
            headers: ['Framework / Committee', 'Core Methodology & Recall Period', 'Key Output / Shift'],
            rows: [
              ['Alagh Task Force (1979)', 'Calorie-anchored consumption basket (2,400 kcal rural, 2,100 kcal urban) using Uniform Recall Period (URP).', 'Institutionalized rural–urban nutrition-linked poverty line.'],
              ['Tendulkar Committee (2009)', 'Moved away from calorie anchors; used Mixed Reference Period (MRP) and uniform urban basket adjusted for rural prices, including health/education.', 'Estimated 21.9% national poverty in 2011–12 (₹816 rural / ₹1,000 urban per capita/month).'],
              ['Rangarajan Committee (2014)', 'Separate rural & urban normative baskets covering food (calories, protein, fats), non-food essentials, and Modified MRP (MMRP).', 'Estimated 29.5% poverty in 2011–12 (₹972 rural / ₹1,407 urban per capita/month).'],
              ['NITI Aayog National MPI (2021, 2023, 2024)', 'Alkire–Foster counting method across 3 equal dimensions (Health, Education, Standard of Living) & 12 indicators using NFHS data.', 'Captured multidimensional deprivation drop from 29.17% (2013–14) to 11.28% (2022–23); tracks SDG 1.2.'],
            ],
          },
        },
      ],
    },
    {
      id: 'soc-pj-globalization',
      heading: '3. Globalization & Social Change in India: Cultural, Economic & Spatial Impacts',
      kind: 'pros-cons',
      paragraphs: [
        {
          id: 'soc-pj-p4',
          text: 'Globalization—accelerated in India following the 1991 Balance of Payments crisis and LPG (Liberalization, Privatization, Globalization) reforms—intensified cross-border flows of capital, technology, labour, information, and cultural symbols. As NCERT Sociology notes, globalization acts unevenly: empowering skilled urban professionals and digital entrepreneurs while exposing smallholders and informal workers to global price and automation volatility.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'soc-pj-sub-glob-dimensions',
          heading: 'Multi-Dimensional Impact on Indian Social Institutions',
          paragraphs: [
            {
              id: 'soc-pj-p5',
              text: 'Rather than erasing Indian traditions ("McDonaldization"), globalization frequently triggers cultural hybridization ("glocalization") and selective cultural revivalism.',
            },
          ],
          bulletPoints: [
            'Family & Youth Culture: Expansion of nuclear/single-person urban households, delayed marriage, consumerism, and globalized media, balanced by transnational remittance ties and digital kinship groups.',
            'Caste & Social Mobility: Marketization opened non-traditional urban service jobs (IT, BPO, hospitality) less tied to hereditary Jati, yet "opportunity hoarding" via English fluency and alumni networks persists.',
            'Labour & Gig Economy: Rise of contractualization, platform/gig work (delivery, ride-hailing), and feminized global value chains (garments, electronics)—often lacking formal contracts, paid leave, and collective bargaining.',
            'Agriculture & Rural Distress: Exposure to global commodity swings, contract farming, and input-cost inflation alongside rural non-farm diversification and digital remittance flows.',
          ],
        },
      ],
    },
    {
      id: 'soc-pj-marginalized',
      heading: '4. Marginalized Groups & Vulnerable Sections: Sociological Profile',
      kind: 'classification',
      paragraphs: [
        {
          id: 'soc-pj-p6',
          text: 'Social justice in India rests on recognizing structurally disadvantaged groups whose vulnerability stems from historical stigma, spatial isolation, physical impairment, or age-related dependency rather than income deficits alone.',
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'social-justice-architecture',
          title: 'Constitutional & Statutory Protection Architecture for Marginalized Groups',
          root: {
            label: 'Social Justice Architecture (Preamble + Arts 14–17, 38, 39A, 46)',
            children: [
              {
                label: 'Scheduled Castes & Scheduled Tribes',
                note: 'NCSC (Art 338), NCST (Art 338A), SC/ST (PoA) Act 1989, Prohibition of Manual Scavenging Act 2013, PESA 1996, FRA 2006',
              },
              {
                label: 'OBCs & Economically Weaker Sections',
                note: 'NCBC (Art 338B, 102nd Amendment), 27% OBC quota (Indra Sawhney 1992 creamy layer), 10% EWS quota (103rd Amendment)',
              },
              {
                label: 'Religious & Linguistic Minorities',
                note: 'Arts 29–30, National Commission for Minorities Act 1992, Sachar Committee (2006) targeted inclusion',
              },
              {
                label: 'Persons with Disabilities, Elderly & Transgender Persons',
                note: 'RPwD Act 2016 (21 conditions), Maintenance & Welfare of Parents and Senior Citizens Act 2007, Transgender Persons Act 2019',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'soc-pj-affirmative',
      heading: '5. Constitutional Social Justice, Affirmative Action & Judicial Doctrine',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'soc-pj-p7',
          text: 'Indian affirmative action operationalizes substantive equality—treating unequals differently to achieve real parity (Article 14, State of Kerala v. N.M. Thomas, 1976). Key constitutional milestones regulate reservation ceilings, creamy-layer exclusion, and sub-classification.',
        },
      ],
      bulletPoints: [
        'Indra Sawhney v. Union of India (1992): Upheld 27% OBC reservation, mandated exclusion of the "creamy layer" among OBCs, capped vertical reservations ordinarily at 50%, and barred reservations in promotions (subsequently modified via 77th and 85th Amendments for SCs/STs, subject to M. Nagaraj 2006 / Jarnail Singh 2018 conditions).',
        '103rd Amendment & Janhit Abhiyan v. Union of India (2022): Upheld 10% EWS quota strictly on economic criteria excluding SC/ST/OBC beneficiaries.',
        'State of Punjab v. Davinder Singh (2024): A 7-judge Supreme Court bench overruled E.V. Chinnaiah (2004), permitting States to sub-classify Scheduled Castes based on empirical backwardness data while upholding intra-class equity.',
      ],
      callout: {
        title: 'Vertical vs Horizontal Reservation',
        body: 'Vertical reservations (SC, ST, OBC, EWS) operate as separate social compartments under Articles 15/16, whereas horizontal reservations (Women, Persons with Disabilities under RPwD Act 2016, Ex-Servicemen) cut across vertical categories.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'soc-pj-elderly-pwds',
      heading: '6. Emerging Priorities: Silver Economy, Disability Inclusion & Gig Social Security',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'soc-pj-p8',
          text: 'Two fast-growing social justice frontiers require urgent policy adaptation. First, India’s elderly population (60+) is rising rapidly alongside nuclearization and migration of adult children, driving "feminization of ageing" (longer female life expectancy with lower widow pension/asset security). Addressing eldercare needs integrated geriatric clinics (NPHCE), universal pension indexing, and assisted-living regulation under the 2007 Senior Citizens Act.',
        },
        {
          id: 'soc-pj-p9',
          text: 'Second, moving Persons with Disabilities from charity-based welfare to rights-based accessibility (UNCRPD, RPwD Act 2016, Sugamya Bharat Abhiyan) demands universal physical and digital accessibility, inclusive schooling, and assistive-tech support. Similarly, the Code on Social Security, 2020 and e-Shram portal aim to extend health, maternity, and accident insurance to unorganized and platform gig workers.',
        },
      ],
    },
    {
      id: 'soc-pj-challenges',
      heading: '7. Structural Challenges in Realizing Social Justice',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'soc-pj-p10',
          text: 'Persistent implementation gaps undermine statutory entitlements: manual scavenging deaths despite the 2013 Prohibition Act; low conviction rates and protracted trials under the SC/ST (PoA) Act; shrinking public-sector job pools limiting the reach of reservations amidst privatization and contractualization; digital divides excluding elderly and rural marginalized citizens from welfare; and acute multidimensional poverty pockets across aspirational districts and tribal belts.',
        },
      ],
    },
    {
      id: 'soc-pj-wayforward',
      heading: '8. Way Forward: Universal Basic Services + Targeted Empowerment',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'soc-pj-p11',
          text: 'Bridging the gap between growth and justice requires investing in universal foundational public goods (quality public schools, primary health centres, clean water under Jal Jeevan Mission, piped sanitation) alongside targeted empowerment: Stand-Up India and Venture Capital Funds for SC/ST entrepreneurs, post-matric scholarships delivered via transparent DBT, mechanized sanitation ("NAMASTE" scheme), and portable social security for migrant and gig workers.',
        },
      ],
    },
    {
      id: 'soc-pj-cross',
      heading: '9. Cross-Subject Linkages & Exam Application',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'soc-pj-p12',
          text: 'For UPSC GS I & II and RBI Grade B ESI, integrate poverty estimation committees (Tendulkar, Rangarajan, NITI MPI) with sociological critiques of globalization (glocalization, informalization, digital divide) and constitutional social-justice jurisprudence (Indra Sawhney, RPwD 2016, 102nd/103rd Amendments).',
        },
      ],
    },
    {
      id: 'soc-pj-revision',
      heading: '10. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'soc-pj-p13',
          text: 'Multidimensional poverty fell sharply, yet relative inequality, informal labour vulnerability, and structural marginalization make capability-building social justice indispensable in a globalized economy.',
        },
      ],
      bulletPoints: [
        'Poverty Frameworks: Alagh (1979 calories), Tendulkar (2009: 21.9%), Rangarajan (2014: 29.5%), NITI Aayog MPI (2022–23: 11.28%).',
        'Globalization Concepts: Glocalization (Robertson), cultural hybridization, gig/informalization, digital divide.',
        'Social Justice Milestones: RPwD Act 2016 (21 disabilities, 4% jobs / 5% education), 102nd Amendment (NCBC Art 338B), 103rd Amendment (EWS 10%), Davinder Singh (2024 SC sub-classification).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-soc-pj-niti',
      title: 'National Multidimensional Poverty Index: A Progress Review & Discussion Paper',
      institution: 'NITI Aayog, Government of India',
      chapterOrDocument: 'Alkire–Foster Methodology & 12-Indicator MPI Trends',
      url: 'https://www.niti.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-soc-pj-ncert',
      title: 'Social Change and Development in India (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 6: Globalisation and Social Change; Chapter 5: Change and Development in Industrial Society',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-soc-pj-msje',
      title: 'Compendium of Social Justice Legislations (RPwD Act 2016, PoA Act 1989, Senior Citizens Act 2007)',
      institution: 'Ministry of Social Justice and Empowerment, Government of India',
      chapterOrDocument: 'Statutory Frameworks for SCs, OBCs, PwDs, Senior Citizens & Transgender Persons',
      url: 'https://socialjustice.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-soc-pj-1',
      topicId: 'soc-poverty-globalization-justice',
      subjectId: 'indian-society',
      question:
        'Which three equally weighted dimensions form the basis of NITI Aayog’s National Multidimensional Poverty Index (MPI)?',
      options: [
        'Income, Fiscal Deficit, and Inflation',
        'Health, Education, and Standard of Living',
        'Agriculture, Manufacturing, and Services',
        'Employment, Urbanization, and Banking Access',
      ],
      correctIndex: 1,
      explanation:
        'Aligned with UNDP/OPHI’s global MPI using the Alkire–Foster method, NITI Aayog’s National MPI evaluates deprivation across three equal dimensions—Health, Education, and Standard of Living—spanning 12 indicators (including maternal health and bank accounts).',
      incorrectOptionExplanations: {
        0: 'These are macroeconomic variables, not household multidimensional poverty dimensions.',
        2: 'These are sectoral GDP classifications.',
        3: 'Bank accounts are one of the 12 indicators under Standard of Living, not a standalone dimension.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS I', 'UPSC Mains GS II', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-pj-2',
      topicId: 'soc-poverty-globalization-justice',
      subjectId: 'indian-society',
      question:
        'How did the Tendulkar Committee (2009) mark a methodological shift from the earlier Alagh (1979) and Lakdawala (1993) poverty estimation approaches?',
      options: [
        'It switched solely to asset ownership without considering consumption expenditure.',
        'It moved away from explicit calorie-intake anchors and incorporated private household spending on health and education using Mixed Reference Period (MRP) data.',
        'It abolished the poverty line for rural India.',
        'It pegged India’s poverty line directly to the US federal poverty threshold.',
      ],
      correctIndex: 1,
      explanation:
        'The Tendulkar Committee dropped the calorie-norm anchor (2,400/2,100 kcal), adopted a uniform urban basket adjusted via price relatives for rural areas, incorporated health and education expenditure, and used MRP recall.',
      incorrectOptionExplanations: {
        0: 'Tendulkar remained expenditure-based using NSSO Consumer Expenditure Surveys.',
        2: 'It provided updated state-wise rural and urban poverty lines.',
        3: 'Poverty lines were rooted in Indian NSSO price and expenditure data, not US thresholds.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B ESI', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-pj-3',
      topicId: 'soc-poverty-globalization-justice',
      subjectId: 'indian-society',
      question:
        'Under the Rights of Persons with Disabilities (RPwD) Act, 2016, what reservation percentages are mandated for Persons with Benchmark Disabilities in government employment and government-aided higher education institutions respectively?',
      options: [
        '3% in employment and 3% in higher education',
        '4% in employment and 5% in higher education',
        '5% in employment and 10% in higher education',
        '2% in employment and 4% in higher education',
      ],
      correctIndex: 1,
      explanation:
        'Replacing the 1995 Act (which had 3% across 7 disabilities), the RPwD Act, 2016 expanded recognized disabilities to 21 conditions and increased reservation to 4% in government jobs and 5% in government/aided higher education institutions.',
      incorrectOptionExplanations: {
        0: '3% was the quota under the earlier Persons with Disabilities Act, 1995.',
        2: '10% applies to the 103rd Amendment EWS quota, not RPwD.',
        3: 'These figures do not match Sections 32 and 34 of the RPwD Act, 2016.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS II', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-pj-4',
      topicId: 'soc-poverty-globalization-justice',
      subjectId: 'indian-society',
      question:
        'In sociological studies of globalization, what does the term "glocalization" (coined by Roland Robertson) describe?',
      options: [
        'Total erasure of indigenous languages and local customs by Western media',
        'The blending of global products, formats, and capital with local cultural tastes, languages, and traditions',
        'Complete prohibition of multinational corporations inside local markets',
        'Migration of rural populations exclusively to foreign megacities',
      ],
      correctIndex: 1,
      explanation:
        'Glocalization describes how global cultural and economic flows adapt to and hybridize with local idioms—visible in India’s vernacular OTT/music industries, localized fast-food menus, and festival-linked digital commerce.',
      incorrectOptionExplanations: {
        0: 'Total erasure describes simplistic cultural homogenization, which glocalization challenges.',
        2: 'Glocalization involves active market integration, not autarkic bans.',
        3: 'It is a socio-cultural and economic adaptation concept rather than international rural-to-foreign migration.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-pj-5',
      topicId: 'soc-poverty-globalization-justice',
      subjectId: 'indian-society',
      question:
        'Which Constitutional Amendment conferred constitutional status upon the National Commission for Backward Classes (NCBC) under Article 338B?',
      options: [
        '101st Constitutional Amendment Act, 2016',
        '102nd Constitutional Amendment Act, 2018',
        '103rd Constitutional Amendment Act, 2019',
        '104th Constitutional Amendment Act, 2020',
      ],
      correctIndex: 1,
      explanation:
        'The 102nd Constitutional Amendment Act, 2018 inserted Articles 338B and 342A, elevating NCBC from a statutory body (1993) to a constitutional body parallel to NCSC (Art 338) and NCST (Art 338A).',
      incorrectOptionExplanations: {
        0: 'The 101st Amendment introduced the Goods and Services Tax (GST).',
        2: 'The 103rd Amendment introduced 10% EWS reservation under Articles 15(6) and 16(6).',
        3: 'The 104th Amendment extended SC/ST legislative reservations and ended nominated Anglo-Indian seats.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS II', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
