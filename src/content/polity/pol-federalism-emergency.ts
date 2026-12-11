import type { StudyTopic } from '../../types/content';

export const polFederalismEmergency: StudyTopic = {
  id: 'pol-federalism-emergency',
  subjectId: 'polity',
  unitId: 'pol-u2',
  unitTitle: 'Organs of Government, Federalism & Institutions',
  chapterId: 'pol-c8',
  chapterTitle: 'Federalism, Centre-State Relations & Emergency Provisions',
  title: 'Indian Federalism, Centre-State Relations & Emergency Provisions',
  description:
    'Exhaustive study of India’s quasi-federal/cooperative architecture: Legislative (Arts 245–255), Administrative & Inter-State (Arts 256–263, Zonal Councils, GST Council), and Financial Relations (Arts 268–293, Finance Commission); Sarkaria & Punchhi Commissions; National, State & Financial Emergencies (Arts 352–360); and Asymmetric Federalism (Arts 370–371J, 5th & 6th Schedules).',
  syllabusMapping: ['upsc-gs2-pol-parliament'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'advanced',
  estimatedMinutes: 52,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'GST Council (Art 279A), Finance Commission vertical/horizontal devolution (Art 280), non-shareable cesses/surcharges (Art 271), and State borrowing limits (Art 293) underpin Fiscal Federalism.',
    },
    {
      subjectId: 'internal-security',
      rationale:
        'Armed rebellion under Art 352, President’s Rule under Art 356, Centre’s deployment of Central Armed Police Forces, and 5th/6th Schedule tribal autonomy intersect directly with internal security management.',
    },
  ],
  importantFacts: [
    'Article 1 describes India as a "Union of States" (not "Federation of States"), signifying—as Dr. Ambedkar explained—that the Union is NOT the result of an agreement among States and NO State has the right to secede ("an indestructible Union of destructible States").',
    'The 42nd Constitutional Amendment Act, 1976 transferred five subjects from the State List to the Concurrent List: Education, Forests, Weights & Measures, Protection of Wild Animals & Birds, and Administration of Justice (constitution/organization of all courts except SC and HCs).',
    'While the Inter-State Council (Art 263, set up in 1990 on Sarkaria Commission’s recommendation) is a constitutional body, the five Zonal Councils (1956) and North Eastern Council (1971) are STATUTORY bodies chaired by the Union Home Minister.',
    'The 44th Constitutional Amendment Act, 1978 replaced "internal disturbance" with "armed rebellion" in Article 352, mandated written Cabinet advice before declaring National Emergency, shortened Parliamentary approval from 2 months to 1 month (by Special Majority), and enabled Lok Sabha alone (simple majority) to revoke it.',
    'In S.R. Bommai v. Union of India (1994), a 9-judge bench held Federalism is part of the Basic Structure, made Article 356 proclamations subject to judicial review, barred dissolving State Assemblies prior to Parliamentary approval, and mandated Floor Tests for testing majority.',
    'Financial Emergency (Article 360) has NEVER been proclaimed in India; once approved by Parliament within 2 months by simple majority, it continues indefinitely without periodic renewal until revoked by the President.',
  ],
  sections: [
    {
      id: 'fed-intro',
      heading: '1. Nature of Indian Federalism: "Union of States" & Basic Structure',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'fed-p1',
          text: 'The Constitution of India establishes a federal polity without using the word "Federation". Article 1(1) declares "India, that is Bharat, shall be a Union of States." Modeled structurally on the Canadian federation rather than the US "coming together" model, India combines federal pillars (written supreme Constitution, rigid amendment of federal clauses under Art 368, Seventh Schedule division of powers, independent judiciary, bicameral Parliament) with strong centripetal safeguards (single citizenship, single Constitution, integrated judiciary, All-India Services, Governor appointment, Art 3 territorial flexibility, and Emergency powers).',
          keyPoint: true,
        },
        {
          id: 'fed-p2',
          text: 'Scholars characterize this synthesis diversely: K.C. Wheare called it "quasi-federal" ("unitary state with subsidiary federal features"), Granville Austin termed it "cooperative federalism", Morris Jones "bargaining federalism", and Ivor Jennings "a federation with a strong centralizing tendency". Crucially, in S.R. Bommai v. Union of India (1994), the Supreme Court affirmed that States are not mere appendages of the Centre and that Federalism forms an unamendable Basic Structure feature.',
        },
      ],
    },
    {
      id: 'fed-legislative',
      heading: '2. Legislative Relations (Part XI, Chapter I: Articles 245–255)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'fed-p3',
          text: 'Territorial Jurisdiction (Art 245): Parliament legislates for the whole or any part of India and enjoys exclusive extra-territorial legislative competence; State Legislatures legislate for the whole or part of the State (extraterritorial laws invalid unless sufficient territorial nexus exists). Note: Parliament’s laws do not automatically apply in specific Schedule V/VI areas or to regulations made by the President for certain UTs (Art 240).',
        },
        {
          id: 'fed-p4',
          text: 'Subject-Matter Distribution (Art 246 & Seventh Schedule): Union List (List I — 100 items, originally 97: defence, foreign affairs, banking, railways, atomic energy, currency); State List (List II — 61 items, originally 66: public order, police, public health, agriculture, local government); Concurrent List (List III — 52 items, originally 47 after 42nd CAA shifted 5 items: criminal law/procedure, marriage, forests, education, electricity). Residuary powers vest exclusively in Parliament (Art 248 + Entry 97). In case of conflict (repugnancy) on a Concurrent subject, Central law prevails (Art 254), EXCEPT if the State law was reserved for and received Presidential assent—though Parliament can still override it subsequently.',
        },
      ],
      bulletPoints: [
        'Five Extraordinary Situations Where Parliament Legislates on State List Subjects:',
        '1) Article 249: Rajya Sabha passes a resolution by ≥2/3 of members present and voting declaring it necessary in national interest (remains valid 1 year at a time; ceases 6 months after expiry).',
        '2) Article 250: During a Proclamation of National Emergency (Art 352); ceases 6 months after Emergency ends.',
        '3) Article 252: When two or more State Legislatures pass resolutions requesting Parliament to legislate on a State matter (e.g., Wildlife Protection Act 1972, Transplantation of Human Organs Act 1994); only Parliament can amend/repeal such an Act.',
        '4) Article 253: For implementing international treaties, agreements, or conventions (e.g., Geneva Conventions Act, Environment Protection Act 1986, TRIPS/WTO laws).',
        '5) Article 356: During President’s Rule in a State (laws continue in force until altered/repealed by the restored State Legislature).',
      ],
    },
    {
      id: 'fed-administrative',
      heading: '3. Administrative & Inter-State Relations (Articles 256–263)',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'fed-p5',
          text: 'Executive power generally mirrors legislative power (Arts 73 & 162), though on Concurrent matters executive authority normally rests with States unless Parliament specifically vests it in the Union. Articles 256 and 257 empower the Union to issue binding directions to States to ensure compliance with Parliamentary laws, non-impediment of Union executive power, and maintenance of national/military communication and railways—backed by the coercive sanction of Article 365 (failure to comply justifies invoking Art 356).',
        },
        {
          id: 'fed-p6',
          text: 'Cooperative Mechanisms: Articles 258 and 258A enable mutual delegation of executive functions between the President and State Governors; Article 261 mandates Full Faith and Credit to public acts, records, and judicial proceedings; and Article 312 creates unified All-India Services (IAS, IPS, IFoS) recruited and trained by the Union while serving under State cadres.',
        },
      ],
      bulletPoints: [
        'Inter-State Water Disputes (Article 262): Empowers Parliament to provide for adjudication of river-water disputes and bar Supreme Court jurisdiction (Inter-State River Water Disputes Act, 1956 & River Boards Act, 1956).',
        'Inter-State Council (Article 263): Constitutional recommendatory body established in 1990 on Sarkaria Commission’s advice; chaired by the Prime Minister with all CMs, UT Administrators, and 6 Union Cabinet Ministers.',
        'Zonal Councils (Statutory — NOT Constitutional): Five Zonal Councils (Northern, Central, Eastern, Western, Southern) created by the States Reorganisation Act, 1956 + North Eastern Council (1971 Act, amended 2002 to include Sikkim); chaired by the Union Home Minister.',
        'NITI Aayog (2015): Extra-constitutional executive think-tank replacing Planning Commission; Governing Council brings PM and all CMs/LGs together for cooperative federalism.',
      ],
    },
    {
      id: 'fed-financial',
      heading: '4. Financial Relations, GST Council (Art 279A) & Finance Commission (Art 280)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'fed-p7',
          text: 'Part XII (Articles 268–293) allocates taxing powers strictly (no concurrent taxing power except GST under Art 246A). Following the 80th Amendment (2000) and 101st Amendment (2016, introducing Goods and Services Tax), Union tax revenues—excluding duties under Arts 268–269 and earmarked cesses/surcharges under Art 271—form a single divisible pool under Article 270 distributed between the Union and States on the Finance Commission’s recommendation (41% vertical devolution recommended by 15th Finance Commission; 16th FC chaired by Dr. Arvind Panagariya for 2026–31).',
          keyPoint: true,
        },
        {
          id: 'fed-p8',
          text: 'GST Architecture (101st CAA, 2016): Article 246A confers simultaneous taxing power on Parliament and State Legislatures for GST (Parliament has exclusive power over inter-State IGST under Art 269A). Article 279A establishes the GST Council chaired by the Union Finance Minister (1/3rd voting weightage to Centre; 2/3rd weightage to all States combined; 3/4th weighted majority required for decisions). In Union of India v. Mohit Minerals (2022), SC clarified GST Council recommendations have persuasive constitutional value rather than absolute binding compulsion over legislatures.',
        },
      ],
      bulletPoints: [
        'Grants-in-Aid: Statutory Grants (Art 275 — charged on CFI, recommended by Finance Commission for States in need & tribal welfare) vs Discretionary Grants (Art 282 — both Centre and States can make grants for any public purpose outside legislative lists, enabling Centrally Sponsored Schemes).',
        'Borrowing Powers (Arts 292–293): Union may borrow within India or abroad; States can borrow ONLY within India and need Central consent if any prior Central loan/guarantee remains outstanding (Art 293(3)).',
        'Mutual Tax Immunity (Arts 285 & 289): Union property is immune from State taxation (Art 285); State property and income are immune from Union taxation EXCEPT commercial operations if Parliament so provides (Art 289).',
      ],
    },
    {
      id: 'fed-commissions',
      heading: '5. Sarkaria & Punchhi Commissions on Centre-State Reform',
      kind: 'committees-reports',
      paragraphs: [
        {
          id: 'fed-p9',
          text: 'Two landmark Union Commissions—Justice R.S. Sarkaria Commission (1983–1988) and Justice M.M. Punchhi Commission (2007–2010)—audited Indian federalism (alongside Tamil Nadu’s Rajamannar Committee, 1969, and the Anandpur Sahib Resolution, 1973).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'sarkaria-punchhi-table',
            caption: 'Key Recommendations: Sarkaria Commission (1988) vs Punchhi Commission (2010)',
            headers: ['Area', 'Sarkaria Commission (1983–88)', 'Punchhi Commission (2007–10)'],
            rows: [
              ['Governor’s Appointment & Tenure', 'Eminent outsider consulted with CM; secure 5-year term normally.', 'Fixed 5-year tenure; remove "pleasure" doctrine and allow impeachment by State Assembly; end University Chancellor role.'],
              ['Article 356 (President’s Rule)', 'Use strictly as "last resort" after warning & floor test; include reasons in Proclamation.', 'Localize emergency to affected district/area rather than entire State; codify S.R. Bommai safeguards.'],
              ['Concurrent List & Bills', 'Centre should consult States via Inter-State Council before legislating on Concurrent List.', '6-month deadline for Governor/President on reserved bills (Arts 200/201); restraint on Concurrent legislation.'],
              ['Inter-State Institutions', 'Set up permanent Inter-State Council under Art 263 (implemented 1990).', 'Empower Inter-State Council with auditing/dispute-resolution secretariat; strengthen Zonal Councils & equal Rajya Sabha seats debate.'],
            ],
          },
        },
      ],
    },
    {
      id: 'fed-art352',
      heading: '6. National Emergency (Article 352) & 44th Amendment Safeguards',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'fed-p10',
          text: 'Under Article 352, the President can proclaim a National Emergency if the security of India or any part thereof is threatened by war, external aggression ("External Emergency"), or armed rebellion ("Internal Emergency"—44th CAA 1978 substituted "armed rebellion" for "internal disturbance" and allowed proclamation even on imminent danger). Following the 44th CAA, the President can act ONLY on the WRITTEN recommendation of the Union Cabinet (Art 352(3)).',
          keyPoint: true,
        },
        {
          id: 'fed-p11',
          text: 'Approval, Duration & Revocation: Must be approved by BOTH Houses within ONE month (reduced from 2 months by 44th CAA) by a Special Majority (>50% total strength + ≥2/3 present and voting); if LS is dissolved, survives until 30 days from first sitting of newly elected LS provided RS approved it. Once approved, lasts 6 months and can be extended indefinitely by 6 months at a time. Revoked either by subsequent Presidential Proclamation (no Parliamentary approval needed) OR if Lok Sabha passes a disapproval resolution by SIMPLE majority (44th CAA; if 1/10th LS members give written notice, special sitting must be held within 14 days). Invoked 3 times: 1962 (China), 1971 (Pakistan), 1975 (Internal Disturbance).',
        },
      ],
      bulletPoints: [
        'Effects of Art 352: Centre can give executive directions to States on ANY matter; Parliament can legislate on State List (valid 6 months post-Emergency); President can modify Art 268–279 financial distribution till financial year end; Lok Sabha and State Assemblies can be extended by 1 year at a time (up to 6 months post-Emergency); Arts 358 & 359 govern FR suspension (Arts 20–21 never suspended).',
      ],
    },
    {
      id: 'fed-art356',
      heading: '7. President’s Rule (Articles 356 & 365) & S.R. Bommai Guidelines',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'fed-p12',
          text: 'Under Article 355, the Union must protect every State against external aggression and internal disturbance and ensure State governance complies with the Constitution. If the President (on Governor’s report or otherwise) is satisfied that State constitutional machinery has failed (Art 356), or a State fails to comply with Union directions (Art 365), President’s Rule may be imposed.',
        },
        {
          id: 'fed-p13',
          text: 'Approval & Maximum Duration: Requires approval of BOTH Houses within TWO months by Simple Majority; runs for 6 months at a time up to a maximum of 3 years. Critically, under the 44th CAA 1978, extension beyond ONE year is permissible ONLY if (a) a National Emergency (Art 352) is in force in India/that State AND (b) the Election Commission certifies that Assembly elections cannot be held due to difficulties.',
        },
      ],
      callout: {
        title: 'S.R. Bommai v. Union of India (1994) — Nine-Judge Safeguards on Art 356',
        body: '1) Presidential Proclamation under Art 356 IS subject to judicial review on mala fides or wholly irrelevant grounds (overturning Rajasthan 1977 blanket immunity); 2) Assembly can ONLY be suspended—NEVER dissolved—until both Houses of Parliament approve the Proclamation; 3) Floor of the House is the ONLY valid test of majority (not Governor’s Raj Bhavan headcount); 4) Secularism is Basic Structure—a State government sabotaging secularism invites Art 356; 5) If SC strikes down Art 356, it can restore the dismissed State Government and Assembly.',
        variant: 'concept',
      },
    },
    {
      id: 'fed-art360-matrix',
      heading: '8. Financial Emergency (Article 360) & Comparative Emergency Matrix',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'fed-p14',
          text: 'Under Article 360, if financial stability or credit of India or any part is threatened, the President may proclaim a Financial Emergency (satisfaction made subject to judicial review by 44th CAA 1978, reversing 38th CAA). Approved within 2 months by Simple Majority, it continues INDEFINITELY without repeated 6-month renewals and can be revoked by Presidential proclamation anytime. Effects include Union directions on financial propriety, reserving State Money/Financial Bills for President, and reducing salaries/allowances of ALL Union/State servants INCLUDING Supreme Court and High Court Judges. Never invoked in India.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'emergency-comparison-matrix',
            caption: 'Comparative Constitutional Matrix: Articles 352, 356, and 360',
            headers: ['Feature', 'National Emergency (Art 352)', 'President’s Rule (Art 356)', 'Financial Emergency (Art 360)'],
            rows: [
              ['Grounds', 'War, External Aggression, or Armed Rebellion (44th CAA)', 'Failure of constitutional machinery in State (+ Art 365)', 'Threat to financial stability or credit of India/part'],
              ['Cabinet Written Advice', 'Mandatory (Art 352(3) via 44th CAA)', 'Not explicitly required in text', 'Not explicitly required in text'],
              ['Approval Deadline & Majority', '1 month (44th CAA); Special Majority in BOTH Houses', '2 months; Simple Majority in BOTH Houses', '2 months; Simple Majority in BOTH Houses'],
              ['Maximum Duration', 'Indefinite (renewed every 6 months)', 'Max 3 years (beyond 1 yr needs Art 352 + ECI certificate)', 'Indefinite once approved (NO periodic renewal needed)'],
              ['Revocation', 'President OR Lok Sabha simple majority resolution', 'President alone (no Parliamentary vote required)', 'President alone'],
              ['Effect on High Court / FRs', 'HC unaffected; Arts 358/359 affect FRs (never 20–21)', 'HC powers completely untouched; FRs unaffected', 'SC/HC judge salaries may be reduced; FRs unaffected'],
            ],
          },
        },
      ],
    },
    {
      id: 'fed-asymmetric',
      heading: '9. Asymmetric Federalism: Article 370, Article 371 Series & Schedules V–VI',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'fed-p15',
          text: 'Indian federalism incorporates deliberate asymmetric arrangements under Part XXI (Articles 370–371J) and the Fifth and Sixth Schedules to accommodate historical integration terms, distinct tribal customary institutions, and regional developmental imbalances.',
        },
      ],
      bulletPoints: [
        'Article 370 (Jammu & Kashmir): Temporary provision enacted in 1950; abrogated/modified via Constitution (Application to Jammu and Kashmir) Order, 2019 (C.O. 272 & 273) alongside the J&K Reorganisation Act, 2019 (creating UTs of J&K with legislature and Ladakh without legislature). In In re: Article 370 of the Constitution (2023), a 5-judge Constitution Bench unanimously upheld C.O. 272/273, holding Art 370 was temporary and J&K retained no internal sovereignty upon accession.',
        'Article 371 Series: 371 (Maharashtra & Gujarat development boards), 371A (Nagaland — Naga religious/social practices, customary law, land/resources protected unless Assembly resolves), 371B (Assam tribal committee), 371C (Manipur hill areas committee), 371D–E (Andhra Pradesh & Telangana — employment/education parity & Central University), 371F (Sikkim — 36th CAA 1975), 371G (Mizoram — customary law/land), 371H (Arunachal Pradesh — Governor law & order responsibility), 371I (Goa — min 30 Assembly seats), 371J (Karnataka — 98th CAA 2012 Hyderabad-Karnataka board).',
        'Fifth vs Sixth Schedule (Art 244): Fifth Schedule covers Scheduled Areas in 10 States (AP, Telangana, Chhattisgarh, Gujarat, HP, Jharkhand, MP, Maharashtra, Odisha, Rajasthan) with Governor’s special report & Tribes Advisory Council (20 members, 3/4 ST MLAs). Sixth Schedule covers Tribal Areas ONLY in 4 NE States—Assam, Meghalaya, Tripura, Mizoram (AMTM)—establishing Autonomous District Councils (ADCs) and Regional Councils with legislative, judicial, and taxing powers (up to 30 members, 4 nominated by Governor).',
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'asymmetric-federalism-map',
          title: 'Asymmetric Federal Architecture in India',
          root: {
            label: 'Indian Asymmetric Federalism',
            note: 'Tailored constitutional accommodations beyond uniform 7th Schedule',
            children: [
              {
                label: 'Part XXI Special State Provisions (Arts 371–371J)',
                note: 'Customary law shields (Nagaland 371A, Mizoram 371G) & regional development boards (371, 371D, 371J)',
              },
              {
                label: 'Fifth Schedule (Art 244(1)) — 10 States',
                note: 'Governor’s regulation power + Tribes Advisory Council + PESA Act 1996 extension',
              },
              {
                label: 'Sixth Schedule (Art 244(2)) — AMTM (4 States)',
                note: 'Autonomous District Councils (Assam, Meghalaya, Tripura, Mizoram) with quasi-legislative & judicial autonomy',
              },
              {
                label: 'Union Territories Special Models (Arts 239AA & 239A)',
                note: 'NCT Delhi (69th CAA 1991: Land, Police, Public Order reserved with Centre) & Puducherry',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'fed-debates-exam',
      heading: '10. Contemporary Federal Debates & Exam Relevance',
      kind: 'exam-relevance',
      paragraphs: [
        {
          id: 'fed-p16',
          text: 'Contemporary UPSC GS II questions centre on fiscal federalism (rising share of non-shareable cesses/surcharges shrinking the Art 270 divisible pool; 16th Finance Commission horizontal equity vs demographic efficiency weights), post-2026 Delimitation anxieties between northern and southern states, NCT Delhi vs LG governance (GNCTD v. Union of India 2023 & Services Ordinance/Act), and Art 356/Governor accountability.',
        },
      ],
      callout: {
        title: 'High-Yield Prelims Checkpoints',
        body: '1) Zonal Councils are STATUTORY (1956 Act), whereas Inter-State Council (Art 263) and GST Council (Art 279A) are CONSTITUTIONAL. 2) Approval deadlines: Art 352 = 1 month (Special Majority); Art 356 = 2 months (Simple Majority); Art 360 = 2 months (Simple Majority). 3) During Art 356 President’s Rule, High Court powers are NEVER suspended or assumed by President/Parliament! 4) Fifth Schedule covers 10 states; Sixth Schedule covers ONLY Assam, Meghalaya, Tripura, and Mizoram (NOT Manipur, Nagaland, or Arunachal!).',
        variant: 'exam-tip',
      },
    },
    {
      id: 'fed-summary',
      heading: '11. Quick Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'fed-p17',
          text: 'Core federal and emergency checkpoints:',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Legislative (Arts 245–255): 7th Schedule (42nd CAA moved 5 subjects to Concurrent List); Art 248 residuary with Centre; State List override under Arts 249, 250, 252, 253, 356.',
        'Inter-State & Fiscal: Art 262 (Water Disputes, excludes SC), Art 263 (Inter-State Council), Zonal Councils (statutory, Home Minister chairs), Art 279A (GST Council, Mohit Minerals 2022), Art 280 (Finance Commission), Art 271 (cesses/surcharges not shared).',
        'Emergencies: Art 352 (1m, Special Maj, Cabinet written advice, LS simple maj revocation); Art 356 (2m, Simple Maj, max 3 yrs, Bommai 1994); Art 360 (2m, Simple Maj, indefinite, never used).',
        'Asymmetry: In re Art 370 (2023); Arts 371–371J; 5th Schedule (10 states, TAC) vs 6th Schedule (AMTM, ADCs).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-fed-coi',
      title: 'The Constitution of India — Parts XI, XII, XVIII & XXI and Schedules V, VI & VII',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Centre-State Relations, Emergency Provisions & Special Provisions for States',
      url: 'https://legislative.gov.in/constitution-of-india/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-fed-ncert',
      title: 'Indian Constitution at Work (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 7: Federalism',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-fed-isc',
      title: 'Sarkaria Commission (1988) & Punchhi Commission (2010) Reports on Centre-State Relations',
      institution: 'Inter-State Council Secretariat, Ministry of Home Affairs, Government of India',
      chapterOrDocument: 'Legislative, Administrative, Financial Relations & Emergency Provisions',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-pol-fed-1',
      topicId: 'pol-federalism-emergency',
      subjectId: 'polity',
      question:
        'Which of the following bodies is/are CONSTITUTIONAL bodies rather than statutory or extra-constitutional bodies?\n1. Inter-State Council\n2. Zonal Councils\n3. Goods and Services Tax (GST) Council\n4. NITI Aayog',
      options: ['1 and 3 only', '1, 2 and 3 only', '2 and 4 only', '1, 3 and 4 only'],
      correctIndex: 0,
      explanation:
        'The Inter-State Council (Article 263) and GST Council (Article 279A, inserted by 101st CAA 2016) are Constitutional bodies. Zonal Councils are statutory bodies created under the States Reorganisation Act, 1956 (and North Eastern Council Act, 1971), while NITI Aayog is an extra-constitutional executive body.',
      incorrectOptionExplanations: {
        1: 'Zonal Councils (Item 2) are statutory bodies under the States Reorganisation Act, 1956, not constitutional bodies.',
        2: 'Zonal Councils are statutory and NITI Aayog is an executive body; neither is constitutional.',
        3: 'NITI Aayog (Item 4) was established by a Union Cabinet resolution, not by a constitutional Article.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-fed-2',
      topicId: 'pol-federalism-emergency',
      subjectId: 'polity',
      question:
        'Under the 44th Constitutional Amendment Act, 1978, a proclamation of President’s Rule under Article 356 can be extended beyond ONE year up to a maximum of three years ONLY if:',
      options: [
        'The Governor of the State recommends extension with the Chief Minister’s concurrence.',
        'Both Houses of Parliament pass the extension resolution by a two-thirds Special Majority.',
        'A National Emergency (Article 352) is in operation in India or the State AND the Election Commission certifies that general elections to the State Legislative Assembly cannot be held due to difficulties.',
        'The Supreme Court grants prior judicial clearance under Article 143.',
      ],
      correctIndex: 2,
      explanation:
        'To curb prolonged President’s Rule, the 44th CAA 1978 added Article 356(5): beyond 1 year, a proclamation can be extended (6 months at a time, up to 3 years max) ONLY if a National Emergency under Art 352 is in operation in India/that State AND the Election Commission certifies that holding Assembly elections is difficult.',
      incorrectOptionExplanations: {
        0: 'During President’s Rule, there is no Chief Minister in office, and no such concurrence condition exists.',
        1: 'President’s Rule approvals and extensions require only a Simple Majority in both Houses, not Special Majority.',
        3: 'No prior Supreme Court clearance is required to extend Article 356.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-fed-3',
      topicId: 'pol-federalism-emergency',
      subjectId: 'polity',
      question:
        'The Sixth Schedule of the Constitution of India contains special provisions for the administration of Tribal Areas in which exact group of States?',
      options: [
        'Assam, Manipur, Nagaland, and Tripura',
        'Assam, Meghalaya, Tripura, and Mizoram',
        'Arunachal Pradesh, Meghalaya, Mizoram, and Nagaland',
        'Assam, Arunachal Pradesh, Manipur, and Sikkim',
      ],
      correctIndex: 1,
      explanation:
        'Under Article 244(2), the Sixth Schedule applies exclusively to Tribal Areas in four North-Eastern States: Assam, Meghalaya, Tripura, and Mizoram (AMTM), establishing Autonomous District Councils (ADCs).',
      incorrectOptionExplanations: {
        0: 'Manipur and Nagaland are NOT Sixth Schedule states (Nagaland is protected under Art 371A and Manipur hill areas under Art 371C).',
        2: 'Arunachal Pradesh and Nagaland are NOT covered by the Sixth Schedule.',
        3: 'Arunachal Pradesh, Manipur, and Sikkim are NOT Sixth Schedule states.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-fed-4',
      topicId: 'pol-federalism-emergency',
      subjectId: 'polity',
      question:
        'Which of the following statements regarding a Proclamation of National Emergency under Article 352 is INCORRECT?',
      options: [
        'The President can issue a proclamation only after receiving a written recommendation from the Union Cabinet.',
        'The proclamation must be approved by both Houses of Parliament within one month by a Special Majority.',
        'A resolution disapproving the continuation of a National Emergency can be passed by the Lok Sabha alone by a Simple Majority.',
        'The Constitution fixes a maximum cumulative duration of three years for a National Emergency.',
      ],
      correctIndex: 3,
      explanation:
        'Unlike President’s Rule (Art 356, capped at 3 years), a National Emergency under Article 352 has NO maximum duration—once approved, it lasts 6 months and can be extended indefinitely by Parliament every 6 months.',
      incorrectOptionExplanations: {
        0: 'Article 352(3), added by the 44th CAA 1978, mandates written Cabinet communication.',
        1: 'The 44th CAA shortened the approval window from 2 months to 1 month and raised the threshold to Special Majority.',
        2: 'Under Article 352(7)–(8) (44th CAA), Lok Sabha alone can pass a disapproval resolution by Simple Majority, forcing immediate revocation.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-fed-5',
      topicId: 'pol-federalism-emergency',
      subjectId: 'polity',
      question:
        'In which case did the Supreme Court rule that while the Goods and Services Tax (GST) Council’s recommendations carry persuasive constitutional weight in cooperative federalism, they are NOT strictly binding on Parliament and State Legislatures under Article 246A?',
      options: [
        'S.R. Bommai v. Union of India (1994)',
        'Union of India v. Mohit Minerals Pvt. Ltd. (2022)',
        'In re: Article 370 of the Constitution (2023)',
        'GNCTD v. Union of India (2023)',
      ],
      correctIndex: 1,
      explanation:
        'In Union of India v. Mohit Minerals (2022), the Supreme Court held that Article 246A vests simultaneous legislative competence in Parliament and State Legislatures, and GST Council recommendations under Article 279A are not unconditionally binding mandates that strip legislative autonomy.',
      incorrectOptionExplanations: {
        0: 'S.R. Bommai (1994) predated GST by over two decades and dealt with Article 356 President’s Rule.',
        2: 'In re: Article 370 (2023) upheld the 2019 Presidential Orders abrogating special status of Jammu & Kashmir.',
        3: 'GNCTD v. Union of India (2023) interpreted Article 239AA on legislative/executive control over civil services in NCT Delhi.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default polFederalismEmergency;
