import type { StudyTopic } from '../../types/content';

export const econPovertyUnemploymentInclusion: StudyTopic = {
  id: 'econ-poverty-unemployment-inclusion',
  subjectId: 'economics',
  unitId: 'econ-u2',
  unitTitle: 'Monetary, Fiscal & Development Policy',
  chapterId: 'econ-c7',
  chapterTitle: 'Poverty, Unemployment & Human Capital',
  title: 'Poverty Estimation, Inequality, Unemployment (PLFS), Inclusion & Human Capital',
  description:
    'Exhaustive study of absolute vs relative poverty, recall periods (URP/MRP/MMRP), Indian expert committees (Alagh, Lakdawala, Tendulkar, Rangarajan), National MPI, inequality (Lorenz/Gini), unemployment types and PLFS metrics, demographic dividend, JAM Trinity, MGNREGA, and the four Labour Codes.',
  syllabusMapping: ['upsc-gs3-econ-national-income', 'rbi-esi-poverty-reforms'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
  difficulty: 'intermediate',
  estimatedMinutes: 36,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'indian-society',
      rationale:
        'Demographic transition, women’s workforce participation, caste/rural-urban disparities, and human capital outcomes intersect directly with Indian Society.',
    },
    {
      subjectId: 'governance',
      rationale:
        'Welfare delivery architecture—DBT, JAM Trinity, MGNREGA social audits, and NRLM self-help groups—bridges economic policy and public governance.',
    },
  ],
  importantFacts: [
    'Alagh Committee (1979) established India’s calorie-based poverty line at 2,400 kcal/person/day for rural areas and 2,100 kcal/person/day for urban areas.',
    'The Suresh Tendulkar Committee (2009) moved away from a strict calorie anchor, adopted a uniform Poverty Line Basket using Mixed Recall Period (MRP), and included private health and education outlays.',
    'The C. Rangarajan Committee (2014) reverted to separate rural/urban baskets, adopted Modified Mixed Recall Period (MMRP), and incorporated normative requirements for calories, protein, and fats alongside essential non-food spending.',
    'NITI Aayog’s National Multidimensional Poverty Index (MPI) tracks 12 indicators across Health, Education, and Standard of Living—adding Maternal Health and Bank Account to the 10 global MPI indicators.',
    'Under NSO’s Periodic Labour Force Survey (PLFS), the Unemployment Rate (UR) equals (Unemployed / Total Labour Force) × 100, where Labour Force = Employed + Unemployed actively seeking/available for work.',
    'Disguised unemployment occurs when more workers are engaged in an activity (typically subsistence agriculture) than required, so the Marginal Productivity of Labour (MPL) is zero or near-zero.',
  ],
  sections: [
    {
      id: 'pui-poverty-committees',
      heading: '1. Poverty Concepts, Recall Periods & Expert Committees in India',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'pui-p1',
          text: 'Absolute Poverty measures deprivation relative to a fixed minimum subsistence threshold (Poverty Line Basket of food, health, shelter, and basic goods) below which basic human needs go unmet. Relative Poverty compares a household’s income/consumption against the societal distribution (e.g., earning below 50% or 60% of national median income), capturing inequality even in rich nations.',
          keyPoint: true,
        },
        {
          id: 'pui-p2',
          text: 'Historically, India measured poverty using Monthly Per Capita Consumption Expenditure (MPCE) from NSSO Household Consumption Expenditure Surveys (HCES) rather than income, because informal/farm incomes fluctuate seasonally. Recall periods critically affect measured MPCE: Uniform Recall Period (URP, 30-day recall for all items); Mixed Recall Period (MRP, 365-day recall for 5 low-frequency items—clothing, footwear, durables, education, institutional health—and 30-day for the rest); and Modified Mixed Recall Period (MMRP, 7-day recall for perishables/edible oil/spices/beverages, 365-day for low-frequency items, and 30-day for remaining items).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'poverty-committees-table',
            caption: 'Evolution of Official Poverty Estimation Committees in India',
            headers: ['Committee / Task Force (Year)', 'Anchor & Recall Methodology', 'Key Conceptual Contribution'],
            rows: [
              [
                'Working Group (1962) & Dandekar-Rath (1971)',
                '2,250 kcal/day benchmark (NSSO data)',
                'First systematic nutritional linkage to minimum consumer expenditure.',
              ],
              [
                'Y.K. Alagh Task Force (1979)',
                'Separate Rural (2,400 kcal) & Urban (2,100 kcal) lines; URP',
                'Official calorie-anchored poverty lines updated solely for price inflation over subsequent decades.',
              ],
              [
                'D.T. Lakdawala Committee (1993)',
                'Retained Alagh calorie norms; disaggregated state-specific price indices (CPI-AL / CPI-IW)',
                'Stopped uniform pro-rata scaling to National Accounts; reflected inter-state cost-of-living differences.',
              ],
              [
                'Suresh Tendulkar Committee (2009)',
                'Moved away from calorie norm; uniform all-India urban basket; MRP recall; added private health & education',
                'Recognized changing consumption patterns and declining state provisioning; revised 2004–05 poverty higher (37.2%) and 2011–12 estimate to 21.9%.',
              ],
              [
                'C. Rangarajan Committee (2014)',
                'Separate Rural & Urban baskets; MMRP recall; calories + protein + fats + normative non-food',
                'Raised 2011–12 poverty estimate to 29.5%, arguing Tendulkar line was too austere; never formally notified as official policy line.',
              ],
              [
                'Arvind Panagariya Task Force (2015) & NITI Aayog MPI',
                'Recommended tracking both consumption poverty and multidimensional deprivation',
                'Led to NITI Aayog’s National MPI (Alkire-Foster method across 12 indicators) alongside HCES 2022–23 resumption.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'pui-inequality-inclusion',
      heading: '2. Inequality Metrics, Poverty Indices & Financial Inclusion',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'pui-p3',
          text: 'Headcount Ratio (HCR) merely counts the share of people below the poverty line and fails to reflect how deep their deprivation is (a transfer from a destitute person to a slightly less poor person leaves HCR unchanged). The Poverty Gap Index measures average shortfall below the line (depth), while the Squared Poverty Gap (Foster-Greer-Thorbecke FGT-2) weights the poorest most heavily (severity).',
        },
        {
          id: 'pui-p4',
          text: 'Financial Inclusion—affordable access to formal savings, credit, payments, insurance, and pensions—anchors Inclusive Growth. India’s JAM Trinity (Pradhan Mantri Jan Dhan Yojana bank accounts, Aadhaar biometric digital identity, and Mobile/UPI connectivity) enables Direct Benefit Transfer (DBT), cutting ghost beneficiaries and intermediary leakages while expanding formal credit via MUDRA, Stand-Up India, PM SVANidhi, and SHG-Bank Linkage.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'pui-formulas',
          title: 'Key Poverty, Inequality & Labour Market Formulas',
          formulas: [
            {
              name: 'Headcount Ratio (HCR) & Poverty Gap Index (PGI)',
              expression: 'HCR = q / N;  PGI = (1 / N) * Sum_i((z − y_i) / z)',
              variables: 'q = poor population, N = total population, z = poverty line, y_i = expenditure of poor person i',
              interpretation:
                'HCR measures incidence of poverty; PGI measures depth (average proportionate shortfall from the line across total population).',
            },
            {
              name: 'Labour Force Participation Rate (LFPR)',
              expression: 'LFPR = ((Employed + Unemployed) / Working-Age Population 15+) × 100',
              variables: 'Labour Force = Employed + Unemployed actively seeking/available for work',
              interpretation:
                'Captures share of working-age population supplying or willing to supply labour; excludes discouraged workers, full-time students, and unpaid homemakers.',
            },
            {
              name: 'Worker Population Ratio (WPR) & Unemployment Rate (UR)',
              expression: 'WPR = (Employed / Population 15+) × 100;  UR = (Unemployed / Labour Force) × 100',
              variables: 'Note denominator difference: WPR uses Population; UR uses Labour Force',
              interpretation:
                'UR can fall even without job creation if discouraged workers drop out of the Labour Force (lowering LFPR).',
            },
            {
              name: 'Dependency Ratio',
              expression: 'Dependency Ratio = (Pop <15 + Pop 65+) / Pop (15–64)',
              variables: 'Youth + Elderly dependents relative to working-age cohort',
              interpretation:
                'Declining dependency ratio creates the Demographic Dividend window if matched with health, skills, and jobs.',
            },
          ],
        },
      ],
    },
    {
      id: 'pui-unemployment',
      heading: '3. Unemployment Typology, PLFS Methodology & Informality',
      kind: 'classification',
      paragraphs: [
        {
          id: 'pui-p5',
          text: 'NSO’s Periodic Labour Force Survey (PLFS, launched 2017) tracks employment using two principal reference frames: Usual Status (Principal Status + Subsidiary Status — PS+SS over a 365-day reference period, counting a person working >=30 days in subsidiary capacity as employed) and Current Weekly Status (CWS — employed if worked for at least 1 hour on any day during the preceding 7 days).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'unemployment-types-table',
            caption: 'Taxonomy of Unemployment Types & Indian Labour Market Context',
            headers: ['Type of Unemployment', 'Economic Mechanism', 'Indian Policy Context & Examples'],
            rows: [
              [
                'Structural Unemployment',
                'Long-term mismatch between worker skills/location and evolving industry demand or technology',
                'Automation, AI shift, and agricultural transition requiring Skill India / PMKVY / apprenticeship reskilling.',
              ],
              [
                'Disguised (Hidden) Unemployment',
                'Excess workers share a fixed task so Marginal Productivity of Labour (MPL) = 0',
                'Prevalent in fragmented Indian agriculture where removing surplus family labour leaves total output unchanged.',
              ],
              [
                'Seasonal Unemployment',
                'Demand for labour fluctuates sharply across agricultural/climatic cycles',
                'Lean non-sowing/non-harvest months addressed via MGNREGA and rural non-farm diversification.',
              ],
              [
                'Frictional Unemployment',
                'Temporary voluntary/search transition between jobs or fresh graduates entering labour force',
                'Reduced by job portals (NCS), labour market information, and portable social security.',
              ],
              [
                'Cyclical Unemployment',
                'Involuntary job losses from deficient aggregate demand during business-cycle recessions',
                'Addressed via counter-cyclical monetary easing and fiscal capex stimulus.',
              ],
              [
                'Underemployment & Educated Unemployment',
                'Workers engaged part-time or below skill qualification; high UR among graduates',
                'Reflects employability gap and insufficient formal non-farm white-collar/manufacturing job creation.',
              ],
            ],
          },
        },
      ],
      callout: {
        title: 'Female LFPR Paradox & U-Shaped Curve',
        body: 'In India, rising household incomes and higher secondary/college enrolment initially pulled rural women out of distress manual farm labour before sufficient formal urban/non-farm jobs emerged—creating a U-shaped relationship between development and Female LFPR. Expanding childcare, safe transit, and formal sector access is critical to unlocking growth.',
        variant: 'concept',
      },
    },
    {
      id: 'pui-human-capital',
      heading: '4. Human Capital, Demographic Dividend & Social Security Architecture',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'pui-p6',
          text: 'Human Capital—the stock of education, technical skills, cognitive health, and nutrition embodied in people—determines labour productivity and Total Factor Productivity (TFP). Unlike physical capital, human capital generates positive knowledge spillovers and raises returns on physical infrastructure. India stands in a multi-decade Demographic Dividend window (median age under 30, large working-age 15–64 cohort), which turns into a "demographic liability" unless matched by foundational learning (NEP 2020), preventive healthcare (Ayushman Bharat PM-JAY, POSHAN Abhiyaan), and productive employment.',
        },
      ],
      bulletPoints: [
        'MGNREGA (2005): Legally mandated demand-driven right to 100 days of guaranteed unskilled manual wage employment per rural household per financial year (extended to 150 days in drought/forest-rights contexts), with >=1/3 female participation and statutory unemployment allowance if work is not provided within 15 days.',
        'Livelihood & Self-Employment: Deendayal Antyodaya Yojana — NRLM (SHG-led rural women’s micro-enterprises) and NULM; PM SVANidhi (street vendor micro-credit); PM Vishwakarma (traditional artisans).',
        'Social Security & Pensions: Jan Suraksha suite (PMJJBY life cover, PMSBY accident cover, Atal Pension Yojana for unorganized workers), PM-SYM (voluntary contributory pension for unorganized workers), and EPFO/ESIC expansion.',
        'Four Labour Codes (2019–2020): Consolidated 29 central labour laws into Code on Wages, Industrial Relations Code, Code on Social Security (explicitly recognizing gig and platform workers), and Occupational Safety, Health & Working Conditions (OSHWC) Code.',
      ],
    },
    {
      id: 'pui-challenges',
      heading: '5. Structural Challenges & Policy Gaps',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'pui-p7',
          text: 'Sustaining poverty reduction and translating demographic scale into broad-based prosperity faces five persistent bottlenecks:',
        },
      ],
      bulletPoints: [
        'Informalization & Missing Social Safety Net: Roughly 90%+ of India’s workforce operates in informal employment (either in informal enterprises or without formal written contracts/social security in formal firms), leaving households vulnerable to health shocks (catastrophic out-of-pocket medical expenditure).',
        'Learning & Nutrition Gaps: High schooling enrolment coexists with foundational literacy/numeracy deficits and persistent child stunting/anaemia.',
        'Regional Demographic Divergence: Southern and western states are aging faster while northern and eastern states account for the bulk of future labour-force additions, requiring interstate labour portability (One Nation One Ration Card) and balanced regional industrialization.',
        'Gig Economy Precarity: Platform workers gain flexible entry but face algorithmic income volatility and nascent social-security implementation.',
      ],
    },
    {
      id: 'pui-summary',
      heading: '6. Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'pui-p8',
          text: 'Keep committee timelines, recall periods, and PLFS definitions crisp for Prelims and RBI ESI:',
        },
      ],
      bulletPoints: [
        'Alagh (2400/2100 kcal) -> Lakdawala (state price indices) -> Tendulkar (uniform urban basket, MRP, health/edu included) -> Rangarajan (MMRP, separate rural/urban baskets, protein+fat+calorie).',
        'National MPI (NITI Aayog) = 3 dimensions, 12 indicators (includes Maternal Health & Bank Account).',
        'Disguised unemployment => MPL = 0; Frictional => job-search transitions; Structural => skill mismatch.',
        'Labour Force = Employed + Unemployed; UR = Unemployed / Labour Force (not Total Population).',
        'Four Labour Codes consolidate 29 central laws and bring gig/platform workers into the Social Security Code.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pui-rangarajan',
      title: 'Report of the Expert Group to Review the Methodology for Measurement of Poverty (Rangarajan Committee)',
      institution: 'Planning Commission, Government of India (2014)',
      chapterOrDocument: 'Comparison with Tendulkar Methodology & MMRP Recall',
      url: 'https://www.niti.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pui-mpi',
      title: 'India National Multidimensional Poverty Index: A Progress Review',
      institution: 'NITI Aayog',
      chapterOrDocument: 'Methodology & 12 Indicator Framework',
      url: 'https://www.niti.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pui-plfs',
      title: 'Periodic Labour Force Survey (PLFS) — Concepts, Definitions & Annual Report',
      institution: 'National Statistical Office (NSO), MoSPI',
      chapterOrDocument: 'Usual Status (PS+SS), CWS, LFPR, WPR & UR Definitions',
      url: 'https://www.mospi.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-econ-pui-1',
      topicId: 'econ-poverty-unemployment-inclusion',
      subjectId: 'economics',
      question:
        'Which methodological shift distinguished the Suresh Tendulkar Committee (2009) from earlier official Indian poverty committees (Alagh and Lakdawala)?',
      options: [
        'It defined poverty strictly using a 2,500 kcal daily calorie intake norm.',
        'It moved away from a calorie-intake anchor, adopted Mixed Recall Period (MRP), and explicitly incorporated private expenditure on health and education.',
        'It replaced consumption expenditure entirely with household income tax data.',
        'It restricted poverty measurement solely to urban metropolitan cities.',
      ],
      correctIndex: 1,
      explanation:
        'The Tendulkar Committee (2009) abandoned the outdated 1973–74 calorie norm, adopted the Mixed Recall Period (MRP), used a uniform all-India urban Poverty Line Basket across states (adjusted for price differentials), and included private spending on health and education.',
      incorrectOptionExplanations: {
        0: 'Alagh (1979) and Lakdawala (1993) used 2400/2100 kcal anchors; Tendulkar moved away from calorie anchors.',
        2: 'India’s official poverty committees have consistently relied on NSSO consumption expenditure surveys, not income tax returns.',
        3: 'Tendulkar estimated poverty across both rural and urban India.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-pui-2',
      topicId: 'econ-poverty-unemployment-inclusion',
      subjectId: 'economics',
      question:
        'Which two additional indicators does NITI Aayog’s National Multidimensional Poverty Index (MPI) include beyond the 10 indicators of the Global MPI?',
      options: [
        'Internet Speed and Air Quality Index',
        'Maternal Health and Bank Account',
        'Land Ownership and Crop Insurance',
        'Income Tax Filing and Higher Secondary Graduation',
      ],
      correctIndex: 1,
      explanation:
        'NITI Aayog’s National MPI retains all 10 Global MPI indicators (across Health, Education, and Standard of Living) and adds Maternal Health (under Health) and Bank Account (under Standard of Living), totaling 12 indicators.',
      incorrectOptionExplanations: {
        0: 'Internet speed and AQI are not part of the National MPI 12-indicator architecture.',
        2: 'Agricultural land ownership and crop insurance are not National MPI indicators.',
        3: 'Tax filing and senior-secondary graduation are not among the 12 National MPI indicators.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-pui-3',
      topicId: 'econ-poverty-unemployment-inclusion',
      subjectId: 'economics',
      question:
        'If five workers are cultivating a small agricultural plot where three workers can produce the exact same total output without any loss of yield, the two surplus workers exemplify:',
      options: [
        'Frictional Unemployment',
        'Cyclical Unemployment',
        'Disguised Unemployment',
        'Open Technological Unemployment',
      ],
      correctIndex: 2,
      explanation:
        'Disguised unemployment exists when more workers are employed than technically needed, yielding zero marginal productivity (MPL = 0) for the extra workers.',
      incorrectOptionExplanations: {
        0: 'Frictional unemployment arises from brief job-search transitions between roles.',
        1: 'Cyclical unemployment results from aggregate demand downturns in recessions.',
        3: 'Open unemployment means a worker is visibly without any work and actively seeking employment.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-pui-4',
      topicId: 'econ-poverty-unemployment-inclusion',
      subjectId: 'economics',
      question:
        'Under the Periodic Labour Force Survey (PLFS) framework, how is the Unemployment Rate (UR) calculated?',
      options: [
        '(Unemployed persons / Total population aged 15+) × 100',
        '(Unemployed persons / Total Labour Force) × 100',
        '(Total Employed persons / Total Labour Force) × 100',
        '(Persons outside the labour force / Total population) × 100',
      ],
      correctIndex: 1,
      explanation:
        'Unemployment Rate equals the percentage of persons unemployed among those in the Labour Force (Employed + Unemployed actively seeking/available for work), not the entire working-age population.',
      incorrectOptionExplanations: {
        0: 'Dividing by total working-age population (instead of Labour Force) understates UR because students, retirees, and homemakers are outside the labour force.',
        2: 'Employed / Labour Force gives the employment rate among labour force participants (100 − UR).',
        3: 'Persons outside the labour force measure non-participation (100 − LFPR), not unemployment.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-pui-5',
      topicId: 'econ-poverty-unemployment-inclusion',
      subjectId: 'economics',
      question:
        'What does a Gini Coefficient equal to 0 represent in income distribution analysis?',
      options: [
        'Complete inequality where a single household earns all national income',
        'Perfect equality where every household earns an identical share of income',
        'Zero GDP growth over two consecutive quarters',
        '100% headcount poverty across the country',
      ],
      correctIndex: 1,
      explanation:
        'The Gini Coefficient measures the ratio of the area between the 45-degree Line of Perfect Equality and the Lorenz Curve to the total area under the 45-degree line. When the Lorenz Curve coincides with the 45-degree line, the area between them is zero, giving Gini = 0 (perfect equality).',
      incorrectOptionExplanations: {
        0: 'Complete inequality corresponds to a Gini Coefficient of 1 (or 100 on a 0–100 scale).',
        2: 'GDP growth rates are unrelated to the static Gini inequality index.',
        3: 'A perfectly equal society can still be poor or rich; Gini measures dispersion, not absolute income level.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
