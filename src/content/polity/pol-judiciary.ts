import type { StudyTopic } from '../../types/content';

export const polJudiciary: StudyTopic = {
  id: 'pol-judiciary',
  subjectId: 'polity',
  unitId: 'pol-u2',
  unitTitle: 'Organs of Government, Federalism & Institutions',
  chapterId: 'pol-c7',
  chapterTitle: 'Judiciary, Judicial Review & Tribunals',
  title: 'Indian Judiciary: Supreme Court, High Courts, Judicial Review & Tribunals',
  description:
    'Exhaustive analysis of India’s integrated judicial system: Supreme Court (Articles 124–147), High Courts (Articles 214–231), Subordinate Courts (Articles 233–237), Collegium evolution (First to Fourth Judges Cases & NJAC), Original/Appellate/Advisory/Curative jurisdictions, Judicial Review vs Activism, PIL, Lok Adalats, and Tribunals (Part XIVA, Arts 323A–323B).',
  syllabusMapping: ['upsc-gs2-pol-parliament'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'intermediate',
  estimatedMinutes: 46,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'governance',
      rationale:
        'Judicial backlog, e-Courts Mission Mode Project, Gram Nyayalayas, Legal Aid (NALSA under Art 39A), and Lok Adalats directly determine access to justice and rule-of-law governance.',
    },
  ],
  importantFacts: [
    'Unlike the United States’ dual court system, India possesses a single integrated judicial system (borrowed from the GOI Act, 1935) enforcing both Central and State laws, with the Supreme Court at the apex (inaugurated 28 January 1950).',
    'The sanctioned strength of the Supreme Court stands at 34 judges (1 Chief Justice of India + 33 Judges) following the Supreme Court (Number of Judges) Amendment Act, 2019; retirement age is 65 years for SC judges and 62 years for HC judges (15th CAA, 1963).',
    'The Constitution prescribes NO minimum age for appointment as a Supreme Court or High Court judge, nor has any Supreme Court or High Court judge ever been removed by impeachment under Article 124(4)/217.',
    'In Supreme Court Advocates-on-Record Association v. Union of India (2015, Fourth Judges Case), a 5-judge bench struck down the 99th Constitutional Amendment Act, 2014 and NJAC Act (4:1) as violating Judicial Independence (Basic Structure), preserving the Collegium system.',
    'Under Article 143(2), the Supreme Court MUST tender its advisory opinion when the President refers a pre-Constitution treaty/agreement dispute (unlike Article 143(1) public-importance references, where the SC may decline).',
    'In L. Chandra Kumar v. Union of India (1997), a 7-judge bench held that Administrative and Statutory Tribunals (Arts 323A & 323B, inserted by 42nd CAA 1976) cannot exclude High Court writ/supervisory jurisdiction under Articles 226 and 227, which is part of the Basic Structure.',
  ],
  sections: [
    {
      id: 'jud-intro',
      heading: '1. Integrated Single Judicial Hierarchy & Constitutional Framework',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'jud-p1',
          text: 'The Constitution of India establishes a unified, pyramidal judicial system—distinct from the dual federal-state court model of the United States—to guarantee uniform interpretation of constitutional, civil, and criminal law across the federation. Part V, Chapter IV (Articles 124–147) governs the Supreme Court; Part VI, Chapter V (Articles 214–231) governs High Courts; Part VI, Chapter VI (Articles 233–237) governs Subordinate Courts; and Part XIVA (Articles 323A–323B) governs Tribunals.',
          keyPoint: true,
        },
        {
          id: 'jud-p2',
          text: 'Successive constitutional safeguards insulate judicial independence: security of tenure, salaries and pensions charged on the Consolidated Fund of India/States (non-votable, immune from reduction except under Financial Emergency Art 360), prohibition on post-retirement practice (Art 124(7) complete ban for SC judges; Art 220 bars permanent HC judges from pleading anywhere except SC and other HCs), power to punish for contempt (Arts 129 & 215), ban on parliamentary/legislative discussion of judicial conduct except on a removal motion (Arts 121 & 211), and separation of judiciary from executive (Art 50).',
        },
      ],
    },
    {
      id: 'jud-collegium',
      heading: '2. Appointment of Judges & Evolution of the Collegium System',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'jud-p3',
          text: 'Under Article 124(2), Supreme Court judges are appointed by the President after "consultation" with such SC and HC judges as the President deems necessary—with CJI consultation obligatory for appointing any other SC judge. Over four landmark "Judges Cases", the Supreme Court transformed "consultation" into binding "concurrence" through the Collegium system.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'jud-collegium-timeline',
          title: 'Evolution of Judicial Appointments: First to Fourth Judges Cases',
          items: [
            {
              yearOrPeriod: '1981',
              event: 'First Judges Case (S.P. Gupta v. Union of India)',
              significance:
                'SC held "consultation" does NOT mean "concurrence"; Executive held primacy in judicial appointments.',
            },
            {
              yearOrPeriod: '1993',
              event: 'Second Judges Case (SC Advocates-on-Record Assn. v. Union of India)',
              significance:
                '9-judge bench overruled S.P. Gupta: "consultation" means "concurrence"; CJI has primacy, advising President after consulting 2 senior-most SC judges (birth of Collegium).',
            },
            {
              yearOrPeriod: '1998',
              event: 'Third Judges Case (In re Special Reference 1 of 1998)',
              significance:
                'Clarified SC Collegium = CJI + 4 senior-most SC judges (if 2 object, recommendation drops); HC Collegium = CJI + 2 senior-most SC judges; CJI’s sole opinion invalid.',
            },
            {
              yearOrPeriod: '2014',
              event: '99th Constitutional Amendment Act & NJAC Act',
              significance:
                'Created 6-member National Judicial Appointments Commission (CJI, 2 senior SC judges, Union Law Minister, 2 eminent persons nominated by PM+CJI+LoP).',
            },
            {
              yearOrPeriod: '2015',
              event: 'Fourth Judges Case (SC Advocates-on-Record Assn. v. Union of India)',
              significance:
                'Struck down 99th CAA & NJAC (4:1) as infringing Independence of Judiciary (Basic Structure), reviving the Collegium while inviting Memorandum of Procedure (MoP) reforms.',
            },
          ],
        },
      ],
    },
    {
      id: 'jud-sc-structure',
      heading: '3. Supreme Court: Qualifications, Tenure, Removal & Special Benches',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'jud-p4',
          text: 'Qualifications (Art 124(3)): Citizen of India PLUS either (a) Judge of a High Court(s) for at least 5 years, OR (b) Advocate of a High Court(s) for at least 10 years, OR (c) a "distinguished jurist" in the opinion of the President (note: no distinguished jurist has yet been appointed to the SC, unlike High Courts which lack this category). Oath is administered by the President (or designate) per the Third Schedule.',
        },
        {
          id: 'jud-p5',
          text: 'Removal Procedure (Article 124(4) & Judges Enquiry Act, 1968): A judge holds office until age 65 and can be removed ONLY by Presidential order after an address by Parliament in the SAME session on two grounds—"proved misbehaviour" or "incapacity". Motion requires signatures of 100 Lok Sabha members OR 50 Rajya Sabha members; if admitted by Speaker/Chairman, a 3-member committee (CJI or SC judge + Chief Justice of a HC + distinguished jurist) investigates; if found guilty, BOTH Houses must pass the motion by Special Majority (>50% total strength + ≥2/3 present and voting).',
        },
      ],
      bulletPoints: [
        'Acting CJI (Art 126): Appointed by President when CJI office is vacant or CJI unable to act.',
        'Ad-hoc Judges (Art 127): Appointed by CJI (with President’s prior consent and consultation with respective HC Chief Justice) from qualified HC judges when quorum lacks.',
        'Retired Judges (Art 128): CJI (with President’s prior consent and judge’s consent) may request a retired SC or qualified HC judge to sit temporarily.',
        'Seat of Supreme Court (Art 130): Delhi, or such other place(s) as CJI may appoint with President’s approval (optional provision).',
        'Constitution Bench (Art 145(3)): Minimum 5 judges required to decide substantial questions of constitutional interpretation or Art 143 Presidential references.',
      ],
    },
    {
      id: 'jud-sc-jurisdiction',
      heading: '4. Jurisdictions & Powers of the Supreme Court (Arts 129–144)',
      kind: 'classification',
      paragraphs: [
        {
          id: 'jud-p6',
          text: 'The Supreme Court of India wields wider jurisdiction than virtually any apex court globally—combining federal umpire, fundamental rights protector, final court of appeal, advisory body, and court of equity.',
        },
      ],
      bulletPoints: [
        'Original & Exclusive Jurisdiction (Article 131): Federal disputes between Centre and State(s), or between States. EXCLUSIONS: Pre-Constitution treaties (Art 363), Inter-State Water Disputes (Art 262), Finance Commission matters, ordinary commercial disputes, and recovery of damages against Centre. Note: Presidential/VP election disputes are also exclusive & original under Art 71 (not Art 131).',
        'Writ Jurisdiction (Article 32): Original (NOT exclusive—High Courts share concurrent power under Art 226) for enforcing Fundamental Rights.',
        'Appellate Jurisdiction: Constitutional matters (Art 132—certificate from HC), Civil matters (Art 133—substantial question of law of general importance), Criminal matters (Art 134—HC reverses acquittal to death/10+ yrs, withdraws & convicts to death/10+ yrs, or certifies fitness), and Special Leave Petition (Art 136—discretionary plenary power against any judgment/order of any court or tribunal in India EXCEPT military tribunals/court-martials).',
        'Advisory Jurisdiction (Article 143): Two categories—143(1) any question of law or fact of public importance (SC MAY decline to answer, e.g., Ismail Faruqui / Ayodhya 1994); 143(2) pre-Constitution treaty/covenant disputes (SC MUST tender opinion). Opinions under Art 143 are advisory, NOT binding decrees.',
        'Court of Record (Art 129), Law Binding (Art 141), Review (Art 137), Curative Petition & Complete Justice (Art 142): SC’s declared law binds all Indian courts (Art 141); it can review its own judgments (Art 137) and entertain a post-review Curative Petition on natural justice/bias grounds (Rupa Ashok Hurra v. Ashok Hurra, 2002). Article 142 empowers SC to pass any order necessary for doing "complete justice" (e.g., Bhopal Gas, Ayodhya, Chandigarh Mayor election 2024).',
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'indian-judiciary-hierarchy',
          title: 'Integrated Hierarchy of the Indian Judiciary',
          root: {
            label: 'Supreme Court of India (Arts 124–147)',
            note: 'Apex Court (1 CJI + 33 Judges); Original (Art 131), Writ (Art 32), Appellate & SLP (Arts 132–136), Advisory (Art 143), Complete Justice (Art 142)',
            children: [
              {
                label: '25 High Courts (Arts 214–231)',
                note: 'Writ Jurisdiction (Art 226 — FRs + Legal Rights) & Superintendence over all courts/tribunals in territory (Art 227)',
                children: [
                  {
                    label: 'Subordinate / District Judiciary (Arts 233–237)',
                    note: 'District & Sessions Judge (Civil + Criminal apex at district); Civil Judges & Judicial Magistrates',
                  },
                  {
                    label: 'Specialized & Administrative Tribunals (Arts 323A–323B)',
                    note: 'CAT, NGT, NCLT, ITAT, Armed Forces Tribunal — subject to HC Art 226/227 review (L. Chandra Kumar 1997)',
                  },
                  {
                    label: 'Alternate Dispute Resolution (NALSA / Lok Adalats / Gram Nyayalayas)',
                    note: 'Legal Services Authorities Act 1987 (Art 39A); Permanent Lok Adalats; Gram Nyayalayas Act 2008',
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'jud-hc-subordinate',
      heading: '5. High Courts, Subordinate Courts & Alternate Dispute Resolution',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'jud-p7',
          text: 'Under Article 214, each State has a High Court, though the 7th CAA 1956 enabled a common High Court for two or more States/UTs (e.g., Bombay HC covers Maharashtra, Goa, Dadra & Nagar Haveli and Daman & Diu; Gauhati HC covers 4 NE States; Delhi and Jammu & Kashmir-Ladakh have dedicated UT HCs—totalling 25 High Courts). HC judges are appointed by the President after consulting CJI, State Governor, and HC Chief Justice (HC Collegium) and transferred under Article 222 after consulting CJI + 4 senior SC judges + concerned HC CJs.',
        },
        {
          id: 'jud-p8',
          text: 'Subordinate Courts (Arts 233–237): District Judges are appointed, posted, and promoted by the Governor in consultation with the High Court (Art 233; minimum 7 years’ advocate experience or judicial service promotion). Other judicial officers are appointed by the Governor after consulting the State Public Service Commission and the High Court (Art 234). Article 235 vests complete administrative control over subordinate judiciary in the High Court.',
        },
        {
          id: 'jud-p9',
          text: 'Access to Justice & ADR: Operationalizing Article 39A (42nd CAA 1976), the Legal Services Authorities Act, 1987 created NALSA, SLSAs, and Lok Adalats (whose awards are deemed civil court decrees, final and non-appealable, with zero court fee; Permanent Lok Adalats up to ₹1 crore for public utility services). The Gram Nyayalayas Act, 2008 establishes mobile village courts for summary civil and minor criminal trials.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'sc-vs-hc-table',
            caption: 'Constitutional Comparison: Supreme Court vs High Courts',
            headers: ['Parameter', 'Supreme Court (Part V)', 'High Court (Part VI)'],
            rows: [
              ['Qualification (Advocate/Judge)', '5 yrs HC Judge OR 10 yrs HC Advocate OR Distinguished Jurist', '10 yrs Judicial Office OR 10 yrs HC Advocate (NO Distinguished Jurist)'],
              ['Oath Administered By', 'President (or appointee)', 'Governor of State (or appointee)'],
              ['Retirement Age', '65 years (Art 124(2))', '62 years (Art 217(1), raised from 60 by 15th CAA 1963)'],
              ['Removal Authority & Mode', 'President on Parliamentary Special Majority address (Art 124(4))', 'President on Parliamentary Special Majority address (Art 217(1)(b) -> 124(4))'],
              ['Writ Jurisdiction', 'Art 32: ONLY Fundamental Rights (is itself a FR)', 'Art 226: Fundamental Rights + "Any other purpose" (Legal Rights)'],
              ['Administrative Superintendence', 'No explicit Art 227 superintendence over HCs (only judicial appeal)', 'Art 227: Supervisory jurisdiction over all subordinate courts & tribunals in State'],
              ['Post-Retirement Practice', 'Barred from pleading before ANY court/authority in India (Art 124(7))', 'Barred from pleading except in SC and other High Courts (Art 220)'],
            ],
          },
        },
      ],
    },
    {
      id: 'jud-review-pil',
      heading: '6. Judicial Review, Judicial Activism & Public Interest Litigation (PIL)',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'jud-p10',
          text: 'Although the exact phrase "Judicial Review" does not appear in the Constitution, Articles 13, 32, 131–136, 143, 226, 245, 246, and 372 explicitly confer it, and Minerva Mills (1980) declared it an unamendable Basic Structure feature. Judicial Review examines the constitutionality of legislative enactments and executive orders across three prongs: infringement of Fundamental Rights, lack of legislative competence (7th Schedule), or repugnancy to constitutional provisions.',
        },
        {
          id: 'jud-p11',
          text: 'Judicial Activism vs Judicial Overreach: Pioneered in the late 1970s–1980s by Justices V.R. Krishna Iyer and P.N. Bhagwati (Mumbai Kamgar Sabha 1976; Hussainara Khatoon 1979; S.P. Gupta 1981), Public Interest Litigation (PIL) relaxed traditional locus standi ("epistolary jurisdiction" treating letters as writ petitions) to deliver justice to bonded labourers, undertrials, and victims of environmental harm. While Judicial Activism fills genuine legislative-executive vacuums (e.g., Vishaka Guidelines 1997 against workplace sexual harassment; D.K. Basu arrest guidelines), critics warn against Judicial Overreach—crossing Separation of Powers into micro-managing policy (e.g., highway liquor bans, BS-IV cut-off orders, or committee-led forest administration).',
        },
      ],
    },
    {
      id: 'jud-tribunals',
      heading: '7. Administrative & Statutory Tribunals (Part XIVA: Arts 323A & 323B)',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'jud-p12',
          text: 'Inserted by the 42nd Constitutional Amendment Act, 1976 on the Swaran Singh Committee’s recommendation, Part XIVA enabled specialized quasi-judicial tribunals to decongest High Courts. Originally, Articles 323A(2)(d) and 323B(3)(d) excluded jurisdiction of all courts except Supreme Court SLPs (Art 136)—a bar struck down as unconstitutional in L. Chandra Kumar (1997), which held that tribunal decisions must be appealable before a Division Bench of the concerned High Court under Articles 226/227.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Article 323A (Administrative Tribunals): Covers ONLY public service recruitment and conditions of service; can be established ONLY by Parliament (enacted Administrative Tribunals Act, 1985 creating CAT and State Administrative Tribunals); follows a single hierarchy.',
        'Article 323B (Tribunals for Other Matters): Covers taxation, foreign exchange, industrial/labour disputes, land reforms, ceiling on urban property, elections to Parliament/State Legislatures (excluding judicial challenges per Art 329), foodstuffs, rent/tenancy; can be established by BOTH Parliament and State Legislatures within their competence; allows a hierarchy of tribunals.',
        'Tribunal Reforms Act, 2021 & Madras Bar Association Cases: Abolished 9 appellate tribunals (like FCAT, IPAB), transferring cases back to High Courts, and set 4-year tenures and minimum age 50—triggering ongoing SC scrutiny over executive dominance in Search-cum-Selection Committees and short tenures.',
      ],
    },
    {
      id: 'jud-challenges',
      heading: '8. Contemporary Challenges & Judicial Reform Agenda',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'jud-p13',
          text: 'Despite robust constitutional powers, the Indian judiciary faces acute structural bottlenecks affecting timely justice delivery.',
        },
      ],
      bulletPoints: [
        'Massive Pendency & Judge-Population Ratio: Over 5 crore cases are pending across District Courts, High Courts, and the Supreme Court (dominated by district judiciary backlog), driven by vacancies, frequent adjournments, and government being the largest litigant (~46% of cases).',
        'Collegium Opacity vs Executive Interference: Critics highlight lack of transparent objective criteria, regional/social diversity gaps, and Memorandum of Procedure delays between the Collegium and Union Law Ministry.',
        'Master of Roster & Regional Access: Debates over CJI’s exclusive administrative power to allocate sensitive Constitution Benches (Shanti Bhushan 2018), alongside Law Commission proposals for regional Cassation/SC benches outside Delhi.',
        'All-India Judicial Service (AIJS) Debate: Enabled under Article 312 (42nd CAA 1976, requiring Rajya Sabha 2/3 resolution) to standardize district judge recruitment—supported by NITI Aayog/Parliamentary Committees yet resisted by several High Courts and States over local language and Art 233 autonomy.',
      ],
    },
    {
      id: 'jud-exam',
      heading: '9. Exam Relevance & High-Yield Prelims Traps',
      kind: 'exam-relevance',
      paragraphs: [
        {
          id: 'jud-p14',
          text: 'UPSC Prelims consistently tests Art 131 exclusions, Art 143(1) vs (2), Art 323A vs 323B, retirement/removal differences between SC and HC judges, and High Court writ/superintendence powers.',
        },
      ],
      callout: {
        title: 'Critical Prelims Checkpoints',
        body: '1) SC Judge removal motion requires 100 LS or 50 RS signatures—and passes BOTH Houses in the SAME session by Special Majority; HC Judge removal uses the exact same Art 124(4) procedure (NOT State Legislature!). 2) HC salary is charged on State Consolidated Fund, while HC pension is charged on Consolidated Fund of INDIA! 3) Art 323A = Parliament ONLY + Public Services ONLY; Art 323B = Parliament OR States + diverse subjects. 4) SLP (Art 136) does NOT apply to Military Tribunals/Court-Martials.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'jud-summary',
      heading: '10. Quick Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'jud-p15',
          text: 'Consolidated judicial architecture at a glance:',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Collegium: 1st Judges (1981 Exec primacy) -> 2nd Judges (1993 CJI+2) -> 3rd Judges (1998 CJI+4) -> 4th Judges (2015 NJAC struck down).',
        'SC (Arts 124–147): 1+33 judges; age 65; Original (131), Writs (32), Appeals/SLP (132–136), Advisory (143), Complete Justice (142), Curative (Rupa Ashok Hurra).',
        'HC (Arts 214–231): 25 HCs; age 62; Writs (226 — FRs + legal rights), Superintendence (227); pension from CFI, salary from State Consolidated Fund.',
        'Tribunals (Arts 323A–323B): 42nd CAA 1976; subject to HC Arts 226/227 review per L. Chandra Kumar (1997).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-jud-coi',
      title: 'The Constitution of India — Part V Chapter IV (Arts 124–147), Part VI Chapters V–VI & Part XIVA',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Supreme Court, High Courts, Subordinate Courts & Tribunals',
      url: 'https://legislative.gov.in/constitution-of-india/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-jud-ncert',
      title: 'Indian Constitution at Work (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 6: Judiciary',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-jud-sci',
      title: 'Supreme Court of India — Constitution Bench Jurisprudence (NJAC, L. Chandra Kumar, Rupa Ashok Hurra)',
      institution: 'Supreme Court of India',
      chapterOrDocument: 'Official Judgments & Constitutional Practice',
      url: 'https://sci.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-pol-jud-1',
      topicId: 'pol-judiciary',
      subjectId: 'polity',
      question:
        'Which of the following disputes falls OUTSIDE the Original and Exclusive Jurisdiction of the Supreme Court under Article 131 of the Constitution?',
      options: [
        'A dispute between the Government of India and one or more States',
        'A dispute between two or more States regarding constitutional distribution of executive powers',
        'An inter-State river water sharing dispute referred under a Parliamentary law enacted pursuant to Article 262',
        'A dispute between the Government of India and a State on one side and one or more other States on the other side',
      ],
      correctIndex: 2,
      explanation:
        'Under Article 262(2), Parliament enacted the Inter-State Water Disputes Act, 1956, barring the Supreme Court (including under Art 131) and all other courts from exercising jurisdiction over inter-State river water disputes—which are adjudicated by specialized Water Disputes Tribunals.',
      incorrectOptionExplanations: {
        0: 'Disputes between the Government of India and one or more States form the core of Article 131(a).',
        1: 'Disputes between two or more States involving a legal right fall directly under Article 131(c).',
        3: 'Disputes between the Centre plus one/more States against other States fall under Article 131(b).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-jud-2',
      topicId: 'pol-judiciary',
      subjectId: 'polity',
      question:
        'Consider the following statements regarding High Courts in India:\n1. Both the salaries/allowances and the pensions of High Court Judges are charged on the Consolidated Fund of the State.\n2. A High Court Judge can be removed only by the President on an address of Parliament passed in the same manner as a Supreme Court Judge.\n3. The Constitution prescribes a minimum age of 45 years for appointment as a High Court Judge.\nWhich of the statements given above is/are correct?',
      options: ['2 only', '1 and 2 only', '2 and 3 only', '1, 2 and 3'],
      correctIndex: 0,
      explanation:
        'Only Statement 2 is correct. While salaries and allowances of HC Judges are charged on the Consolidated Fund of the State (Art 202(3)(d)), their PENSIONS are charged on the Consolidated Fund of INDIA (Art 112(3)(d)(iii)). Furthermore, the Constitution prescribes NO minimum age for appointment as an HC or SC Judge.',
      incorrectOptionExplanations: {
        1: 'Statement 1 is incorrect because High Court Judges’ pensions are charged on the Consolidated Fund of India, not the State.',
        2: 'Statement 3 is incorrect: neither HC nor SC judges have a constitutionally fixed minimum age.',
        3: 'Statements 1 and 3 are false.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-jud-3',
      topicId: 'pol-judiciary',
      subjectId: 'polity',
      question:
        'In L. Chandra Kumar v. Union of India (1997), a 7-judge Constitution Bench of the Supreme Court held that:',
      options: [
        'Administrative Tribunals established under Article 323A are unconstitutional as they violate Separation of Powers.',
        'Clauses in Articles 323A and 323B that totally exclude the writ and supervisory jurisdiction of High Courts under Articles 226 and 227 are unconstitutional.',
        'Appeals from the Central Administrative Tribunal lie directly and exclusively to the Supreme Court under Article 136, bypassing High Courts.',
        'State Legislatures are empowered to establish Administrative Tribunals under Article 323A.',
      ],
      correctIndex: 1,
      explanation:
        'In L. Chandra Kumar (1997), the Supreme Court held that judicial review under Articles 226/227 (High Courts) and Article 32 (SC) is an inviolable Basic Structure feature; therefore, clauses excluding High Court jurisdiction in Arts 323A(2)(d) and 323B(3)(d) were struck down, making tribunal decisions challengeable before a Division Bench of the concerned High Court.',
      incorrectOptionExplanations: {
        0: 'The Court upheld the existence of tribunals as supplemental forums, while striking down only the exclusion of HC judicial review.',
        2: 'Bypassing High Courts to go straight to SC under Art 136 was precisely what L. Chandra Kumar disallowed.',
        3: 'Only Parliament—never State Legislatures—can establish tribunals under Article 323A.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-jud-4',
      topicId: 'pol-judiciary',
      subjectId: 'polity',
      question:
        'With reference to the Advisory Jurisdiction of the Supreme Court under Article 143, which statement is accurate?',
      options: [
        'Under both Article 143(1) and Article 143(2), the Supreme Court is constitutionally bound to tender its opinion to the President.',
        'The advisory opinion rendered by the Supreme Court under Article 143 is legally binding on the President and all courts.',
        'Under Article 143(1) the Supreme Court may refuse to give an opinion on a question of public importance, whereas under Article 143(2) on pre-Constitution treaty disputes it is bound to tender its opinion.',
        'Advisory references under Article 143 may be heard by a two-judge division bench of the Supreme Court.',
      ],
      correctIndex: 2,
      explanation:
        'Article 143(1) uses "may" (SC may decline, as it did in the 1994 Ismail Faruqui Ayodhya reference), whereas Article 143(2) uses "shall" for disputes arising out of pre-Constitution treaties/agreements. In both cases, the opinion is advisory and not a binding judicial decree; under Art 145(3), it must be heard by at least 5 judges.',
      incorrectOptionExplanations: {
        0: 'Only Article 143(2) obligates the Court to tender its opinion; Article 143(1) is discretionary.',
        1: 'Advisory opinions under Article 143 are not binding decrees, though they carry high persuasive value.',
        3: 'Article 145(3) mandates a minimum 5-judge Constitution Bench for hearing Article 143 references.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-jud-5',
      topicId: 'pol-judiciary',
      subjectId: 'polity',
      question:
        'Which of the following correctly distinguishes Tribunals under Article 323A from Tribunals under Article 323B?',
      options: [
        'Article 323A tribunals can be set up by both Parliament and State Legislatures, whereas Article 323B tribunals can be set up only by Parliament.',
        'Article 323A deals exclusively with public service matters and can be established only by Parliament, whereas Article 323B covers taxation, land reforms, and other matters and can be established by both Parliament and State Legislatures.',
        'Article 323A was part of the original 1950 Constitution, whereas Article 323B was added by the 44th Amendment Act.',
        'Article 323A mandates a multi-tier hierarchy of tribunals, whereas Article 323B prohibits appellate hierarchies.',
      ],
      correctIndex: 1,
      explanation:
        'Both Articles 323A and 323B were inserted by the 42nd Amendment Act, 1976. Art 323A is limited to public service disputes and can be created ONLY by Parliament (with no internal hierarchy), whereas Art 323B covers diverse subjects (taxation, foreign exchange, industrial disputes, elections, etc.), can be created by Parliament or State Legislatures, and allows a hierarchy of tribunals.',
      incorrectOptionExplanations: {
        0: 'This reverses the legislative competence: Art 323A is Parliament-only; Art 323B allows both Parliament and States.',
        2: 'Both Articles were inserted together by the 42nd Constitutional Amendment Act, 1976.',
        3: 'It is the reverse: Art 323B permits a hierarchy of tribunals, whereas Art 323A envisages a single-tier central/state administrative tribunal.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default polJudiciary;
