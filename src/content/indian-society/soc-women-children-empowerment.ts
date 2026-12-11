import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'soc-women-children-empowerment',
  subjectId: 'indian-society',
  unitId: 'soc-u1',
  unitTitle: 'Social Structure, Demographics & Empowerment',
  chapterId: 'soc-c3',
  chapterTitle: 'Women, Children & Social Empowerment',
  title: 'Women’s Empowerment, Gender Equality & Child Rights in India',
  description:
    'Comprehensive sociology and social-policy study of patriarchy, gender socialization, women’s movements, constitutional and statutory protections (POSH, PWDVA, Maternity Benefit, Nari Shakti Vandan Adhiniyam), female labour force participation (care economy), and child nutrition, education, and protection frameworks.',
  syllabusMapping: ['upsc-gs1-soc-demographics', 'rbi-esi-demographics'],
  examTags: ['UPSC Mains GS I', 'UPSC Mains GS II', 'RBI Grade B ESI'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale:
        'Articles 15(3), 16, 21A, 24, 39(a)/(d)/(e), 42, 45, 51A(e), 243D/T (one-third PRI/ULB quotas), and the 106th Constitutional Amendment Act anchor gender and child justice.',
    },
    {
      subjectId: 'economics',
      rationale:
        'Female Labour Force Participation Rate (PLFS), unpaid care work (Time Use Survey), gender wage gaps, and SHG credit linkage shape inclusive growth.',
    },
  ],
  importantFacts: [
    'The 106th Constitutional Amendment Act, 2023 (Nari Shakti Vandan Adhiniyam) reserves one-third (33%) of seats for women in the Lok Sabha, State Legislative Assemblies, and Delhi Assembly, effective post-delimitation.',
    'The 73rd and 74th Constitutional Amendments (1992) mandate at least one-third reservation for women in Panchayati Raj Institutions and Urban Local Bodies; over 20 Indian states have raised this to 50%.',
    'According to NFHS-5 (2019–21), 23.3% of women aged 20–24 were married before age 18 (down from 26.8% in NFHS-4), and institutional births reached 88.6%, while anaemia among women aged 15–49 rose to 57.0%.',
    'Under NFHS-5 child nutrition indicators, 35.5% of children under 5 were stunted (low height-for-age), 19.3% were wasted (low weight-for-height), and 32.1% were underweight.',
    'MoSPI’s Time Use Survey (2019) documented that Indian women spend nearly 299 minutes per day on unpaid domestic services and caregiving versus ~97 minutes for men, explaining structural constraints on paid FLFPR.',
    'The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 codified the Supreme Court’s 1997 Vishaka Guidelines, mandating Internal Complaints Committees (ICC) in workplaces with 10+ workers.',
  ],
  sections: [
    {
      id: 'soc-wom-intro',
      heading: '1. Gender vs Sex, Patriarchy & Sociological Foundations',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'soc-wom-p1',
          text: 'Sociology distinguishes biological "sex" (chromosomal and anatomical traits) from "gender" (socially constructed roles, norms, behaviours, and power hierarchies ascribed to men, women, and gender minorities). Patriarchy—as theorized by Sylvia Walby and Gerda Lerner—operates as a structural system of male authority across six interconnected sites: household production, paid labour, the state, male violence, sexuality, and cultural institutions.',
          keyPoint: true,
        },
        {
          id: 'soc-wom-p2',
          text: 'In India, patriarchy intersects asymmetrically with caste, class, religion, and region (Uma Chakravarti’s "Brahmanical patriarchy"), tying family honour to control over women’s mobility, property inheritance, and endogamous marriage choices. Understanding this intersectionality explains why formal legal equality alone rarely guarantees substantive empowerment.',
        },
      ],
    },
    {
      id: 'soc-wom-movements',
      heading: '2. Historical Evolution of Women’s Organizations & Movements in India',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'soc-wom-p3',
          text: 'India’s women’s movement transitioned from 19th-century male-led social reform (focused on Sati abolition 1829, widow remarriage 1856, Age of Consent) through autonomous nationalist mobilization (AIWC 1927, Sarojini Naidu, Kamaladevi Chattopadhyay) to post-independence rights-based activism triggered by the landmark 1974 "Towards Equality" report of the Committee on the Status of Women in India (CSWI).',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'womens-movement-timeline',
          title: 'Phases of Women’s Empowerment & Legal Milestones in India',
          items: [
            {
              yearOrPeriod: '1927–1947',
              event: 'All India Women’s Conference (AIWC) & Suffrage Struggle',
              significance: 'Secured universal adult franchise and constitutional equality commitments (Karachi Resolution 1931) at Independence.',
            },
            {
              yearOrPeriod: '1974',
              event: '"Towards Equality" Report (CSWI)',
              significance: 'Exposed declining sex ratios, wage disparities, and invisible female labour; catalyzed Second-Wave Indian feminism and 1976 Equal Remuneration Act.',
            },
            {
              yearOrPeriod: '1980s–1990s',
              event: 'Anti-Dowry, Criminal Law Reform & 73rd/74th Amendments',
              significance: 'Enacted Sec 498A IPC (1983), 33% local body reservations (1992), NCW (1992), and Vishaka Guidelines (1997).',
            },
            {
              yearOrPeriod: '2005–2023',
              event: 'Inheritance, Workplace Safety & Parliamentary Reservation',
              significance: 'Hindu Succession (Amendment) Act 2005 (coparcenary rights), PWDVA 2005, POSH Act 2013, and 106th Amendment Act 2023.',
            },
          ],
        },
      ],
    },
    {
      id: 'soc-wom-constitutional',
      heading: '3. Constitutional & Statutory Architecture for Women',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'soc-wom-p4',
          text: 'The Constitution moves beyond formal non-discrimination (Articles 14, 15(1), 16(1)) to explicit affirmative empowerment under Article 15(3), enabling special legislative protections, reservations, and welfare entitlements. Complementary statutory enactments address domestic violence, workplace harassment, dowry, inheritance, and maternity.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'women-laws-table',
            caption: 'Key Constitutional & Statutory Safeguards for Women in India',
            headers: ['Provision / Statute', 'Core Legal Protection & Institutional Mechanism'],
            rows: [
              ['Art. 15(3), Art. 39(d), Art. 42 & Art. 51A(e)', 'Special state provisions for women; equal pay for equal work; maternity relief; Fundamental Duty to renounce practices derogatory to women’s dignity.'],
              ['73rd/74th & 106th Amendments', 'Mandatory 1/3rd reservation in PRIs/ULBs (Arts 243D, 243T) and 33% reservation in Lok Sabha & State Assemblies (Arts 330A, 332A).'],
              ['Protection of Women from Domestic Violence Act (PWDVA), 2005', 'Civil law covering physical, sexual, verbal, emotional, and economic abuse; guarantees Right to Residence and Protection Officers.'],
              ['POSH Act, 2013', 'Mandates Internal Complaints Committee (ICC) for workplaces with ≥10 employees and Local Complaints Committee (LCC) at district level.'],
              ['Maternity Benefit (Amendment) Act, 2017', 'Provides 26 weeks paid maternity leave (for first two children), work-from-home options, and mandatory crèche facilities (≥50 employees).'],
              ['Hindu Succession (Amendment) Act, 2005', 'Granted daughters equal birthright as coparceners in ancestral joint-family property (upheld retrospectively in Vineeta Sharma v. Rakesh Sharma, 2020).'],
            ],
          },
        },
      ],
    },
    {
      id: 'soc-wom-economy',
      heading: '4. Women in the Economy: FLFPR, Care Burden & Glass Ceilings',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'soc-wom-p5',
          text: 'A major structural puzzle in India’s growth story is the gap between rising female secondary/tertiary educational attainment and comparatively low formal Female Labour Force Participation Rate (FLFPR). Periodic Labour Force Survey (PLFS) trends show recent rises in rural FLFPR driven largely by self-employment and unpaid family farm helpers, whereas urban formal female employment remains constrained by safety deficits, limited childcare infrastructure, and social norms.',
          keyPoint: true,
        },
        {
          id: 'soc-wom-p6',
          text: 'Economist Jayati Ghosh and MoSPI’s Time Use Survey highlight the "double burden" and "care penalty": women perform the overwhelming share of unpaid domestic cooking, water/fuel fetching, and child/elder care. Meanwhile, in formal employment, women face occupational segregation ("pink-collar" clustering), the "motherhood penalty", and the "glass ceiling" (under-representation in corporate boards and senior judiciary despite Companies Act 2013 requirements for at least one woman director).',
        },
      ],
      bulletPoints: [
        'Digital & Financial Inclusion: PMJDY accounts (~55%+ held by women), DAY-NRLM Self-Help Groups (over 9–10 crore women mobilized), and MUDRA micro-enterprise loans expand female agency.',
        'Gender Budgeting: Adopted formally in Union Budget 2005–06 (Gender Budget Statement Part A 100% women-specific and Part B ≥30% women-targeted allocations) to audit fiscal equity.',
        'Land & Asset Ownership: NFHS-5 shows ~43% of women report owning a house or land alone or jointly, though effective control and formal titling remain much lower.',
      ],
    },
    {
      id: 'soc-wom-political',
      heading: '5. Political Empowerment: From Proxy Sarpanch-Pati to Parliamentary Quotas',
      kind: 'pros-cons',
      paragraphs: [
        {
          id: 'soc-wom-p7',
          text: 'Over 1.4 million elected women representatives serve in Panchayati Raj Institutions across India—the largest grassroots female political cohort globally. Empirical studies (Chattopadhyay & Duflo) prove that women-led Panchayats invest significantly more in drinking water, sanitation, and primary schooling. While early phases saw "Sarpanch-Pati" proxy rule, multi-term quotas and SHG federation linkages have progressively built autonomous female leadership.',
        },
        {
          id: 'soc-wom-p8',
          text: 'At the Union and State levels, female representation hovered around ~14–15% in the Lok Sabha prior to implementation of the 106th Amendment Act (2023), whose actual operationalization awaits the post-2026 census and delimitation exercise.',
        },
      ],
    },
    {
      id: 'soc-wom-children',
      heading: '6. Child Rights, Nutrition, Education & Protection Framework',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'soc-wom-p9',
          text: 'India is home to the world’s largest child and adolescent population (~30%+ under age 18). Child development sits across four interdependent rights clusters recognized by the UN Convention on the Rights of the Child (UNCRC, ratified by India in 1992): Survival, Development, Protection, and Participation.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'soc-wom-sub-childlaws',
          heading: 'Constitutional & Statutory Ecosystem for Children',
          paragraphs: [
            {
              id: 'soc-wom-p10',
              text: 'India pairs constitutional mandates—Article 21A (free and compulsory education aged 6–14), Article 24 (ban on hazardous child labour below 14), Article 39(e)-(f) (protection against abuse and exploitation), and Article 45 (early childhood care below age 6)—with specialized statutory institutions including NCPCR/SCPCRs.',
            },
          ],
          bulletPoints: [
            'Nutrition & Health: Saksham Anganwadi & POSHAN 2.0 (combating NFHS-5 stunting 35.5%, wasting 19.3%, and anaemia), PM POSHAN (Mid-Day Meal), and Mission Indradhanush.',
            'Education: Right to Education (RTE) Act, 2009 (25% EWS quota in private unaided schools, pupil–teacher norms) and NEP 2020 (5+3+3+4 Foundational Literacy & Numeracy under NIPUN Bharat).',
            'Protection against Exploitation: POCSO Act, 2012 (gender-neutral protection against child sexual offences, special courts), Juvenile Justice (Care and Protection of Children) Act, 2015, Prohibition of Child Marriage Act, 2006, and Child Labour (Prohibition and Regulation) Amendment Act, 2016.',
          ],
        },
      ],
    },
    {
      id: 'soc-wom-challenges',
      heading: '7. Persistent Gaps & Emerging Threats',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'soc-wom-p11',
          text: 'Despite progressive legislation, structural enforcement gaps persist: high conviction-delay and low reporting in sexual and domestic violence; marital rape exception debates under criminal law; declining/skewed Sex Ratio at Birth (929 in NFHS-5); persistent child marriage in rural and poorer districts (23.3% nationally, higher in West Bengal, Bihar, Tripura); adolescent learning poverty post-pandemic; and emerging cyber-harassment, deepfake abuse, and online child exploitation.',
        },
        {
          id: 'soc-wom-p12',
          text: 'Similarly, the Child Labour Amendment (2016) drew critique from child rights advocates for permitting children under 14 to assist in "family enterprises" after school hours, risking hidden domestic and agrarian child labour among marginalized households.',
        },
      ],
      callout: {
        title: 'Triple Burden of Malnutrition',
        body: 'NFHS-5 highlights India’s "triple burden" among women and children: persistent undernutrition (stunting/wasting), widespread micronutrient deficiency ("hidden hunger"—57% women and 67% children aged 6–59 months anaemic), and rising adult/urban overweight and obesity.',
        variant: 'caution',
      },
    },
    {
      id: 'soc-wom-wayforward',
      heading: '8. Policy Priorities: Investing in the Care Economy & Capabilities',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'soc-wom-p13',
          text: 'Sustainable gender and child empowerment requires moving from "women’s welfare" to "women-led development" (Amartya Sen’s agency framework): expanding public crèches and eldercare infrastructure (converting unpaid care into paid care jobs), enforcing safe urban transit and hostels for working women, ensuring property and credit title parity, strengthening ICDS/Anganwadi worker professionalization, and linking adolescent girls’ secondary schooling completion with skill pathways (Beti Bachao Beti Padhao, Mission Shakti, Mission Vatsalya).',
        },
      ],
    },
    {
      id: 'soc-wom-cross',
      heading: '9. Cross-Subject Linkages & Exam Application',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'soc-wom-p14',
          text: 'Connect GS I sociological analysis (care economy, feminization of agriculture, urban safety) with GS II welfare schemes (Mission Shakti, POSHAN 2.0, RTE, POCSO), GS IV ethics (gender sensitivity, emotional intelligence in public administration), and RBI Grade B ESI (FLFPR, Human Capital Index, SHG-Bank Linkage).',
        },
      ],
    },
    {
      id: 'soc-wom-revision',
      heading: '10. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'soc-wom-p15',
          text: 'Women and child empowerment combines constitutional guarantees, protective statutes, economic agency via SHGs and formal jobs, and early-childhood human capital investments.',
        },
      ],
      bulletPoints: [
        'NFHS-5 Benchmarks: Child marriage 23.3%, Institutional births 88.6%, Women anaemia 57.0%, Under-5 stunting 35.5%, wasting 19.3%, SRB 929.',
        'Key Statutes: PWDVA 2005, Hindu Succession Amendment 2005, POSH 2013, Maternity Benefit Amendment 2017, POCSO 2012, JJ Act 2015, RTE 2009.',
        'Political Quotas: 73rd/74th Amendments (1/3rd local) & 106th Amendment 2023 (1/3rd Lok Sabha/Assemblies).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-soc-wom-nfhs5',
      title: 'National Family Health Survey (NFHS-5), 2019–21: India Report',
      institution: 'Ministry of Health and Family Welfare (MoHFW) & IIPS',
      chapterOrDocument: 'Women’s Empowerment, Maternal/Child Nutrition & Anaemia Indicators',
      url: 'https://main.mohfw.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-soc-wom-wcd',
      title: 'Annual Report & Umbrella Schemes (Mission Shakti, Mission Vatsalya, POSHAN 2.0)',
      institution: 'Ministry of Women and Child Development (MWCD), Government of India',
      chapterOrDocument: 'Legislative & Institutional Framework for Women and Children',
      url: 'https://wcd.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-soc-wom-ncert',
      title: 'Social Change and Development in India (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 8: Social Movements (Women’s Movement)',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-soc-wom-1',
      topicId: 'soc-women-children-empowerment',
      subjectId: 'indian-society',
      question:
        'Under the 106th Constitutional Amendment Act, 2023 (Nari Shakti Vandan Adhiniyam), the one-third reservation for women applies directly to:',
      options: [
        'Rajya Sabha, State Legislative Councils, and Gram Panchayats',
        'Lok Sabha, State Legislative Assemblies, and the Legislative Assembly of NCT of Delhi',
        'Supreme Court and High Court collegium appointments',
        'Union Cabinet portfolios and All India Services',
      ],
      correctIndex: 1,
      explanation:
        'The 106th Constitutional Amendment Act, 2023 inserted Articles 330A, 332A, and amended Article 239AA to reserve one-third of seats for women in the Lok Sabha, State Legislative Assemblies, and Delhi Assembly (including one-third within SC/ST reserved seats), effective after the next census and delimitation.',
      incorrectOptionExplanations: {
        0: 'The 106th Amendment does not apply to the Rajya Sabha or State Legislative Councils; PRIs already had 1/3rd reservation under the 73rd Amendment.',
        2: 'Judicial appointments are not covered by the 106th Constitutional Amendment.',
        3: 'Cabinet ministries and civil services are outside the scope of the 106th Amendment.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS I', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-wom-2',
      topicId: 'soc-women-children-empowerment',
      subjectId: 'indian-society',
      question:
        'Under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH Act), when must an employer constitute an Internal Complaints Committee (ICC)?',
      options: [
        'Only in central government ministries regardless of staff count',
        'In every workplace employing 10 or more workers',
        'Only in listed public companies employing over 500 workers',
        'Only after a formal police FIR is registered',
      ],
      correctIndex: 1,
      explanation:
        'Section 4 of the POSH Act, 2013 mandates every employer with 10 or more employees to constitute an Internal Complaints Committee (ICC), while workplaces with fewer than 10 workers or complaints against the employer go to the district-level Local Complaints Committee (LCC).',
      incorrectOptionExplanations: {
        0: 'The Act covers both public and private sectors, organized and unorganized workplaces.',
        2: 'The statutory threshold is 10 or more workers, not 500.',
        3: 'The ICC is a mandatory preventive and redressal body created proactively by the employer prior to any complaint.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS II', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-wom-3',
      topicId: 'soc-women-children-empowerment',
      subjectId: 'indian-society',
      question:
        'Which landmark 1974 report first systematically documented declining sex ratios, invisible unpaid work, and socio-economic marginalization of Indian women, catalyzing modern gender policy?',
      options: [
        'Sarkaria Commission Report',
        'Towards Equality Report (Committee on the Status of Women in India)',
        'Sachar Committee Report',
        'Kothari Commission Report',
      ],
      correctIndex: 1,
      explanation:
        'Published in December 1974 by the Committee on the Status of Women in India (CSWI), "Towards Equality" became the foundational charter for India’s contemporary women’s movement and gender statistics.',
      incorrectOptionExplanations: {
        0: 'The Sarkaria Commission (1983–88) examined Centre–State relations.',
        2: 'The Sachar Committee (2005–06) examined the socio-economic and educational status of Muslims in India.',
        3: 'The Kothari Commission (1964–66) focused on national education policy.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-wom-4',
      topicId: 'soc-women-children-empowerment',
      subjectId: 'indian-society',
      question:
        'In NFHS-5 (2019–21) child nutrition metrics, what does "stunting" specifically measure?',
      options: [
        'Low weight-for-height, indicating acute short-term undernutrition',
        'Low height-for-age, reflecting chronic undernutrition and repeated infections over time',
        'Excess body mass index relative to age',
        'Low haemoglobin concentration in infants',
      ],
      correctIndex: 1,
      explanation:
        'Stunting (low height-for-age; 35.5% in NFHS-5) captures chronic, cumulative undernutrition and poor maternal/early-childhood health, whereas wasting (low weight-for-height; 19.3%) reflects acute malnutrition.',
      incorrectOptionExplanations: {
        0: 'Low weight-for-height defines wasting, not stunting.',
        2: 'Excess BMI-for-age defines overweight/obesity.',
        3: 'Low haemoglobin defines anaemia.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS I', 'UPSC Mains GS II', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-wom-5',
      topicId: 'soc-women-children-empowerment',
      subjectId: 'indian-society',
      question:
        'What did MoSPI’s Time Use Survey (2019) empirically establish regarding India’s low formal Female Labour Force Participation Rate (FLFPR)?',
      options: [
        'Indian women work fewer total hours per day than men when unpaid work is counted.',
        'Women bear a disproportionate burden of unpaid domestic and caregiving work (~299 minutes/day vs ~97 minutes for men), constraining time available for paid employment.',
        'Urban men spend more hours on unpaid domestic chores than rural women.',
        'Unpaid family care work is already fully included inside India’s headline GDP.',
      ],
      correctIndex: 1,
      explanation:
        'The 2019 Time Use Survey quantified the stark gender asymmetry in unpaid care and domestic services, demonstrating that women perform longer total work hours when unpaid household labour is counted alongside paid work.',
      incorrectOptionExplanations: {
        0: 'When paid and unpaid work are combined, women’s total daily work hours typically exceed or match men’s.',
        2: 'Rural and urban women both spend dramatically more time on unpaid care than men.',
        3: 'Under standard System of National Accounts (SNA) rules, unpaid domestic and caregiving services within one’s own household fall outside the GDP production boundary.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
