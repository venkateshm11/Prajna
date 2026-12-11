import type { StudyTopic } from '../../types/content';

export const polUnionStateExecutive: StudyTopic = {
  id: 'pol-union-state-executive',
  subjectId: 'polity',
  unitId: 'pol-u2',
  unitTitle: 'Organs of Government, Federalism & Institutions',
  chapterId: 'pol-c5',
  chapterTitle: 'Union & State Executive',
  title: 'Union & State Executive: President, PM, Governor, CM & Councils',
  description:
    'Exhaustive constitutional analysis of Part V (Articles 52–78) and Part VI (Articles 153–167): election, impeachment, veto, pardoning and ordinance powers of the President; Vice-President; Prime Minister, Council of Ministers & Cabinet Committees; Governor’s discretionary powers (Art 163 & 200); Chief Minister; and Attorney/Advocate General.',
  syllabusMapping: ['upsc-gs2-pol-fr'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'intermediate',
  estimatedMinutes: 48,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'governance',
      rationale:
        'Cabinet Committees, Council of Ministers accountability, ministerial responsibility, and Governor-State government friction directly shape executive governance.',
    },
    {
      subjectId: 'international-relations',
      rationale:
        'The President executes international treaties and appoints ambassadors on the aid and advice of the Union Council of Ministers under Articles 53 and 73.',
    },
  ],
  importantFacts: [
    'The President’s Electoral College (Art 54) comprises ONLY elected members of both Houses of Parliament and elected MLAs of States + Delhi and Puducherry (70th CAA, 1992); nominated MPs/MLAs and members of State Legislative Councils (MLCs) do NOT vote in the Presidential election.',
    'In contrast, the Electoral College for the Vice-President (Art 66) consists of ALL members (both elected and nominated) of Lok Sabha and Rajya Sabha, with NO participation of State Legislatures.',
    'Article 74(1) (as amended by 42nd CAA 1976 and 44th CAA 1978) binds the President to act in accordance with the aid and advice of the Council of Ministers, permitting the President to return such advice ONCE for reconsideration.',
    'The 91st Constitutional Amendment Act, 2003 capped the total strength of the Union Council of Ministers (including PM) at 15% of Lok Sabha strength (Art 75(1A)), and State Council of Ministers (including CM) at 15% of Assembly strength with a minimum of 12 ministers (Art 164(1A)).',
    'In Krishna Kumar Singh v. State of Bihar (2017), a 7-judge Constitution Bench held that re-promulgation of ordinances without legislative scrutiny is a fraud on the Constitution and that laying an ordinance before the legislature under Arts 123/213 is mandatory.',
    'While the President can pardon death sentences and court-martial sentences (Art 72), a Governor (Art 161) CANNOT pardon a court-martial sentence and CANNOT grant absolute pardon in a death sentence (though a Governor may commute/suspend/remit a death sentence under state law).',
  ],
  sections: [
    {
      id: 'exec-intro',
      heading: '1. Parliamentary Executive Architecture (Parts V & VI)',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'exec-p1',
          text: 'India’s Constitution adopts the Westminster parliamentary executive at both the Union (Part V, Articles 52–78) and State (Part VI, Articles 153–167) levels. As the Supreme Court affirmed in Rai Sahib Ram Jawaya Kapur v. State of Punjab (1955) and Shamsher Singh v. State of Punjab (1974), the President and Governors are constitutional (nominal/titular) heads of state, while real executive authority vests in the Council of Ministers headed by the Prime Minister or Chief Minister, responsible to the directly elected lower House.',
          keyPoint: true,
        },
        {
          id: 'exec-p2',
          text: 'The Union Executive comprises five components: the President, Vice-President, Prime Minister, Council of Ministers, and the Attorney General of India (Art 76). Correspondingly, the State Executive comprises the Governor, Chief Minister, State Council of Ministers, and Advocate General of the State (Art 165).',
        },
      ],
    },
    {
      id: 'exec-president-election',
      heading: '2. President of India: Election, Tenure & Impeachment (Arts 52–62)',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'exec-p3',
          text: 'Under Article 52, there shall be a President of India, in whom Union executive power vests (Art 53). The President is elected indirectly for a 5-year term (eligible for re-election without term limits under Art 57) by Proportional Representation by means of the Single Transferable Vote (PR-STV) and secret ballot (Art 55)—ensuring parity between the Union and all States collectively as well as uniformity among States.',
        },
        {
          id: 'exec-p4',
          text: 'Qualifications (Art 58): Citizen of India, completed 35 years of age, qualified for election as a Lok Sabha member, and holding no office of profit (President, VP, Governor, and Union/State Ministers are exempt). Nomination requires 50 proposers and 50 seconders from the Electoral College plus ₹15,000 security deposit. Election disputes are adjudicated EXCLUSIVELY by the Supreme Court (Art 71).',
        },
        {
          id: 'exec-p5',
          text: 'Impeachment (Article 61): The President may be removed ONLY for "violation of the Constitution" (undefined in text). Charges may be initiated in EITHER House signed by at least 1/4th of its total members after giving 14 days’ written notice. Each House must pass the resolution by a special majority of NOT LESS THAN TWO-THIRDS OF ITS TOTAL MEMBERSHIP (the toughest threshold in the Constitution). Critically, nominated MPs participate in impeachment (though excluded from election), while State MLAs do NOT participate in impeachment.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'presidential-vote-formulas',
          title: 'Presidential Electoral College Vote Value Formulas (Article 55)',
          formulas: [
            {
              name: 'Value of Vote of an Elected MLA',
              expression: 'MLA Vote Value = (Total Population of State / Total Elected MLAs in State) ÷ 1000',
              variables: 'Population = 1971 Census figures (frozen by 84th CAA 2001 until post-2026 Census)',
              interpretation:
                'Ensures proportionality to State population; larger States have higher per-MLA vote value (e.g., UP highest, Sikkim lowest).',
            },
            {
              name: 'Value of Vote of an Elected MP',
              expression: 'MP Vote Value = Total Value of Votes of All Elected MLAs of All States & UTs / Total Number of Elected MPs (LS + RS)',
              variables: 'Numerator = Sum of all States/Delhi/Puducherry MLA votes; Denominator = Elected LS + RS MPs',
              interpretation:
                'Ensures exact parity (1:1 weightage) between all elected MPs combined and all elected MLAs combined across the federation.',
            },
            {
              name: 'Electoral Quota for Victory',
              expression: 'Quota = [Total Valid Votes Polled / (1 + 1)] + 1',
              variables: 'Single seat election under PR-STV',
              interpretation:
                'Requires an absolute majority (>50%) of valid vote value through preference transfers if no candidate crosses the quota in Round 1.',
            },
          ],
        },
      ],
    },
    {
      id: 'exec-president-powers',
      heading: '3. Powers of the President: Pardoning (Art 72), Veto (Art 111) & Ordinances (Art 123)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'exec-p6',
          text: 'Beyond executive appointments (PM, Ministers, AG, CAG, CEC/ECs, UPSC, Governors, SC/HC Judges, Finance Commission), military supreme command (Art 53(2)), diplomatic treaties, and emergency powers (Arts 352, 356, 360), three presidential powers carry intense constitutional significance: Pardoning, Veto, and Ordinance-making.',
        },
      ],
      bulletPoints: [
        'Pardoning Power (Article 72): Covers offences against Union law, court-martial sentences, and ALL death sentences. Five modalities: Pardon (complete absolution of guilt and sentence), Commutation (substitution of harsher punishment by lighter form, e.g., death -> rigorous imprisonment), Remission (reducing period without changing character), Respite (awarding lesser sentence due to special facts like pregnancy/disability), and Reprieve (temporary stay of execution). Exercised on Ministerial advice (Maru Ram 1980) and subject to limited judicial review for arbitrariness/mala fides (Epuru Sudhakar 2006).',
        'Veto Powers (Article 111): For an Ordinary Bill, President has three options: Assent, Withhold Assent (Absolute Veto—e.g. PEPSU Appropriation Bill 1954; private member bills), or Return once for reconsideration (Suspensive Veto—overridden if Parliament re-passes by simple majority). By taking no action indefinitely (Pocket Veto—no constitutional deadline, unlike US 10-day limit), President Zail Singh stalled the Indian Post Office (Amendment) Bill, 1986. For Money Bills (Art 111 proviso), President can assent or withhold, NEVER return; for Constitutional Amendment Bills (24th CAA 1971), President MUST assent.',
        'Ordinance-Making Power (Article 123): Legislative power exercised when BOTH Houses (or either House) are not in session and immediate action is necessary. Same subject limits as Parliament; must be laid before both Houses upon reassembly and ceases after 6 weeks from reassembly unless approved (max theoretical life = 6 months + 6 weeks). Judicial review applies to President’s "satisfaction" (Cooper 1970 / 44th CAA), repetitive re-promulgation is unconstitutional (D.C. Wadhwa 1987), and laying before Parliament is mandatory (Krishna Kumar Singh 2017).',
      ],
    },
    {
      id: 'exec-vp',
      heading: '4. Vice-President of India (Articles 63–71)',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'exec-p7',
          text: 'Modeled on the US Vice-President, the Vice-President is the second highest constitutional office (Art 63) and serves ex-officio as Chairman of the Rajya Sabha (Art 64). Unlike the US Vice-President—who succeeds to the Presidency for the remainder of the term—India’s Vice-President acts as President ONLY during a temporary vacancy (for up to 6 months until a fresh Presidential election is held under Art 62/65), drawing the President’s salary and immunities during that period.',
        },
        {
          id: 'exec-p8',
          text: 'Key Differences from President: Elected by ALL MPs (elected + nominated) of both Houses (no State MLAs), requires 20 proposers + 20 seconders, must be qualified for Rajya Sabha (not Lok Sabha), and is removed (Art 67(b)) by a Rajya Sabha resolution passed by an effective majority (majority of all then members) and agreed to by Lok Sabha with a simple majority after 14 days’ notice—with NO constitutional ground specified.',
        },
      ],
    },
    {
      id: 'exec-pm-com',
      heading: '5. Prime Minister, Union Council of Ministers & Cabinet Committees (Arts 74, 75, 78)',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'exec-p9',
          text: 'In India’s cabinet system, the Prime Minister is primus inter pares ("first among equals")—actually "the sun around which other planets revolve" (Ivor Jennings). Appointed by the President (Art 75(1)), the PM must command majority confidence in the Lok Sabha; if no single party holds a majority, the President exercises situational discretion in inviting a leader who can prove majority on the floor within a stipulated time.',
          keyPoint: true,
        },
        {
          id: 'exec-p10',
          text: 'Article 74(1) mandates a Council of Ministers headed by the PM to aid and advise the President, who "shall" act in accordance with such advice (42nd CAA), subject to one-time return for reconsideration (44th CAA). Under Art 74(2), courts cannot inquire into what advice was tendered by Ministers to the President.',
        },
      ],
      bulletPoints: [
        'Three Categories of Ministers: Cabinet Ministers (attend Cabinet meetings, head key ministries), Ministers of State (independent charge or attached to Cabinet Ministers), and Deputy Ministers (assist senior ministers; never independent charge). Note: "Cabinet" appears explicitly in the Constitution ONLY in Article 352 (inserted by 44th CAA 1978).',
        'Collective vs Individual Responsibility: Art 75(3) establishes Collective Responsibility to the LOK SABHA ("swim and sink together"—even Rajya Sabha ministers are collectively accountable to Lok Sabha); Art 75(2) establishes Individual Responsibility to the President (dismissal on PM’s advice).',
        '6-Month Rule & 91st CAA 2003: A non-MP can become Minister/PM for up to 6 consecutive months (Art 75(5)). The 91st CAA 2003 capped CoM at 15% of Lok Sabha strength (Art 75(1A)) and barred defectors disqualified under the 10th Schedule from ministerial office (Art 75(1B)).',
        'PM’s Duties (Article 78): Communicate all CoM decisions relating to administration and legislative proposals to the President, furnish information called for, and submit for CoM consideration any matter decided by a single minister without Cabinet deliberation.',
        'Cabinet Committees: Extra-constitutional bodies under Transaction of Business Rules 1961 (notably Appointments Committee of Cabinet, Cabinet Committee on Security, Economic Affairs, Political Affairs [often called "Super-Cabinet"], Parliamentary Affairs, Investment & Growth, Employment & Skill Development, Accommodation). All except Parliamentary Affairs and Accommodation are chaired by the PM.',
      ],
    },
    {
      id: 'exec-governor',
      heading: '6. Governor: Dual Role, Tenure & Discretionary Powers (Arts 153–167, 200, 213)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'exec-p11',
          text: 'Under Article 153 (amended by 7th CAA 1956 to permit one person as Governor of two or more States), the Governor serves a dual role: constitutional head of the State AND vital federal link/agent of the Centre. Appointed by the President by warrant under hand and seal (Art 155, Canadian model) for a 5-year term (Art 156), the Governor holds office "during the pleasure of the President".',
        },
        {
          id: 'exec-p12',
          text: 'In B.P. Singhal v. Union of India (2010), a 5-judge bench ruled that "pleasure of the President" cannot be exercised arbitrarily, whimsically, or merely due to a change in central government—valid compelling reasons must exist, subject to limited judicial review.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Constitutional Discretion (Explicit under Art 163): Unlike Art 74 for the President, Art 163(1) expressly recognizes areas where the Governor acts "in his discretion", and Art 163(2) makes the Governor’s decision final on whether a matter falls within discretion—though Nabam Rebia v. Deputy Speaker (2016) curtailed Art 163(2), holding discretion is strictly bounded to constitutional exceptions and CANNOT override Council of Ministers on summoning/proroguing the Assembly.',
        'Key Constitutional Discretions: Reserving a bill for the President’s consideration (Art 200—mandatory if it endangers High Court’s position); recommending President’s Rule (Art 356); administering an adjoining UT if designated Administrator; determining royalty amounts in 6th Schedule tribal districts (Assam, Meghalaya, Tripura, Mizoram); seeking CM’s administrative/legislative information (Art 167); special responsibilities under Arts 371–371J.',
        'Situational Discretions: Appointing CM in a hung assembly; dismissing a Council of Ministers that has lost majority and refuses to resign; dissolving the State Assembly when CoM lacks majority (S.R. Bommai 1994 mandates floor test as sole constitutionally valid test of majority).',
        'Bill Assent under Articles 200 & 201: Four options on State Bills (assent, withhold, return once if non-Money Bill, or reserve for President under Art 201). In State of Punjab v. Principal Secretary to the Governor (2023), SC held a Governor cannot indefinitely sit on bills ("withholding" under Art 200 requires returning the bill to the Assembly "as soon as possible" if not assenting, and if re-passed, the Governor CANNOT withhold assent).',
      ],
    },
    {
      id: 'exec-comparison',
      heading: '7. Comparative Constitutional Matrix: President vs Governor',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'exec-p13',
          text: 'Comparing Union and State constitutional heads highlights deliberate federal asymmetries in selection, legislative vetoes, pardoning scope, and discretion.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'president-vs-governor-table',
            caption: 'Constitutional Comparison: President of India vs State Governor',
            headers: ['Parameter', 'President (Union)', 'Governor (State)'],
            rows: [
              ['Mode of Selection', 'Indirect election by Electoral College (Art 54)', 'Appointed by President (Art 155; nominated)'],
              ['Removal', 'Impeachment by Parliament for violation of Constitution (Art 61)', 'Holds office during President’s pleasure (Art 156; B.P. Singhal limits)'],
              ['Discretionary Scope', 'No explicit constitutional discretion in Art 74 (only situational)', 'Explicit constitutional discretion in Art 163 + situational discretion'],
              ['Bill Assent / Reservation', 'Art 111: Assent, withhold, or return once (no reservation)', 'Art 200: Assent, withhold, return once, OR reserve for President (Art 201)'],
              ['Ordinance Power (Arts 123 vs 213)', 'Cannot issue on State List unless Emergency/President’s Rule', 'Needs prior Presidential instructions on matters requiring Art 200 reservation/assent'],
              ['Pardoning Power (Arts 72 vs 161)', 'Can pardon death sentences AND court-martial sentences', 'Cannot pardon court-martial sentences; cannot grant absolute pardon for death sentence'],
              ['Emergency / Diplomatic / Military', 'Exclusive Military, Diplomatic & Emergency powers (Arts 352–360)', 'No diplomatic/military powers; only recommends President’s Rule (Art 356)'],
            ],
          },
        },
      ],
    },
    {
      id: 'exec-cm-law-officers',
      heading: '8. Chief Minister, State CoM, Attorney General (Art 76) & Advocate General (Art 165)',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'exec-p14',
          text: 'Articles 163, 164, and 167 mirror Articles 74, 75, and 78 at the State level: the Chief Minister is appointed by the Governor (Art 164(1)), State CoM is capped at 15% of Assembly strength with a minimum of 12 ministers (91st CAA 2003), and Madhya Pradesh, Chhattisgarh, Jharkhand, and Odisha must mandatorily have a Minister for Tribal Welfare (Art 164(1) proviso, modified by 94th CAA 2006).',
        },
        {
          id: 'exec-p15',
          text: 'The Attorney General of India (Art 76) is the highest law officer of the country—appointed by the President, qualified to be a Supreme Court Judge, holding office during the President’s pleasure (no fixed tenure or removal procedure). Under Article 88, the AG has the right to speak and participate in proceedings of BOTH Houses and Parliamentary Committees, WITHOUT a right to vote, and enjoys Parliamentary privileges (Art 105(4)). The AG is NOT a full-time government servant and may engage in private legal practice (except against the Government of India). Analogously, the Advocate General (Art 165) is the State’s highest law officer (HC Judge qualification, right to speak in State Legislature under Art 177 without voting).',
        },
      ],
    },
    {
      id: 'exec-challenges',
      heading: '9. Federal Friction, Commissions & Contemporary Executive Debates',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'exec-p16',
          text: 'Institutional friction between elected State Governments and Governors—alongside centralizing executive practices—remains a central focus of UPSC Mains GS II.',
        },
      ],
      bulletPoints: [
        'Governor’s Office Controversies: Delays in assenting to State Bills under Art 200 (Punjab, Tamil Nadu, Kerala cases), withholding assent to Vice-Chancellor appointments, summoning/proroguing disputes, and partisan use of Art 356.',
        'Sarkaria (1988) & Punchhi (2010) Reforms: Sarkaria recommended appointing eminent non-partisan figures from outside the State after consulting the CM; Punchhi recommended a fixed 5-year tenure, abolishing the "pleasure" doctrine in favour of State Assembly impeachment, removing Chancellorship of universities from Governors, and a 6-month limit on Presidential/Gubernatorial decisions on reserved bills.',
        'Ordinance Raj: Frequent re-promulgation of ordinances bypasses legislative debate—curbed judicially in D.C. Wadhwa (1987) and Krishna Kumar Singh (2017).',
      ],
    },
    {
      id: 'exec-exam',
      heading: '10. Exam Relevance & High-Yield Prelims Traps',
      kind: 'exam-relevance',
      paragraphs: [
        {
          id: 'exec-p17',
          text: 'Prelims routinely contrasts the President vs Vice-President electoral colleges, President vs Governor pardoning/veto/ordinance powers, and Attorney General privileges.',
        },
      ],
      callout: {
        title: 'Critical Prelims Checkpoints',
        body: '1) Presidential Electoral College excludes nominated MPs/MLAs and all MLCs; Impeachment (Art 61) INCLUDES nominated MPs and EXCLUDES all MLAs. 2) Vice-President’s removal starts ONLY in Rajya Sabha (effective majority) + LS simple majority; President’s impeachment can start in EITHER House (2/3 of total membership in both). 3) Art 75(3): CoM is collectively responsible to LOK SABHA, NOT Parliament. 4) Attorney General enjoys Art 105 privileges and right to speak in Parliamentary Committees under Art 88, without voting.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'exec-summary',
      heading: '11. Quick Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'exec-p18',
          text: 'Core constitutional Articles and doctrines for Union and State Executive:',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'President (Arts 52–62, 72, 111, 123): Elected MPs + Elected MLAs (States + Delhi/Puducherry); Impeachment Art 61 (1/4 notice 14d, 2/3 total membership both Houses); Veto (Absolute, Suspensive, Pocket); Ordinance max 6m+6w (Krishna Kumar Singh 2017).',
        'VP (Arts 63–71): All MPs (elected+nominated); ex-officio RS Chairman; acting President max 6 months.',
        'PM & CoM (Arts 74, 75, 78): Binding advice + 1-time return (42nd/44th CAAs); 15% cap + defection bar (91st CAA); Collective responsibility to LS.',
        'Governor & CM (Arts 153–167, 200, 213): Pleasure doctrine checked (B.P. Singhal 2010); Floor test mandatory (Bommai 1994); Art 163 bounded (Nabam Rebia 2016); Art 200 cannot sit indefinitely (Punjab Governor case 2023).',
        'Law Officers: AG (Art 76/88, SC Judge qual.) & Advocate General (Art 165/177, HC Judge qual.).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-exec-coi',
      title: 'The Constitution of India — Part V Chapter I (Arts 52–78) & Part VI Chapter II (Arts 153–167)',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Union Executive, State Executive, Legislative Powers (Arts 123, 200, 213)',
      url: 'https://legislative.gov.in/constitution-of-india/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-exec-ncert',
      title: 'Indian Constitution at Work (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 4: Executive',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-exec-punchhi',
      title: 'Report of the Commission on Centre-State Relations (Punchhi Commission)',
      institution: 'Inter-State Council Secretariat, Ministry of Home Affairs, Government of India',
      chapterOrDocument: 'Volume II: Constitutional Governance and the Management of Centre-State Relations (Role of Governor)',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-pol-exec-1',
      topicId: 'pol-union-state-executive',
      subjectId: 'polity',
      question:
        'Who among the following participate in the impeachment of the President of India under Article 61, even though they do NOT participate in the election of the President under Article 54?',
      options: [
        'Elected members of State Legislative Assemblies',
        'Nominated members of both Houses of Parliament',
        'Elected members of State Legislative Councils',
        'Elected MLAs of the National Capital Territory of Delhi and Puducherry',
      ],
      correctIndex: 1,
      explanation:
        'Nominated members of Lok Sabha (none after 104th CAA, though provision existed earlier) and Rajya Sabha (12 members) do NOT vote in the Presidential election (Art 54), but they DO participate in Presidential impeachment under Article 61. Conversely, elected MLAs of States, Delhi, and Puducherry vote in the election but have no role in impeachment.',
      incorrectOptionExplanations: {
        0: 'Elected MLAs of States participate in the Presidential election, NOT in impeachment.',
        2: 'Members of State Legislative Councils (MLCs) participate in neither the election nor the impeachment of the President.',
        3: 'Elected MLAs of Delhi and Puducherry vote in the Presidential election (70th CAA 1992), NOT in impeachment.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-exec-2',
      topicId: 'pol-union-state-executive',
      subjectId: 'polity',
      question:
        'With reference to the Attorney General of India (Article 76), consider the following statements:\n1. He must be qualified to be appointed a Judge of the Supreme Court.\n2. He has the right to speak and take part in proceedings of both Houses of Parliament and vote on Ordinary Bills.\n3. He is barred from private legal practice during his tenure.\nWhich of the statements given above is/are correct?',
      options: ['1 only', '1 and 2 only', '2 and 3 only', '1, 2 and 3'],
      correctIndex: 0,
      explanation:
        'Only Statement 1 is correct. Under Article 88, the Attorney General has the right to speak and take part in proceedings of either House, joint sittings, and any parliamentary committee of which he is named a member, WITHOUT a right to vote. Moreover, he is not a full-time government servant and is NOT debarred from private legal practice (subject to conflict-of-interest rules).',
      incorrectOptionExplanations: {
        1: 'Statement 2 is wrong because Article 88 explicitly denies the Attorney General the right to vote in Parliament.',
        2: 'Both Statements 2 and 3 are incorrect regarding voting rights and private practice.',
        3: 'Only Statement 1 is accurate.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-exec-3',
      topicId: 'pol-union-state-executive',
      subjectId: 'polity',
      question:
        'Which of the following statements accurately distinguishes the pardoning power of the President (Article 72) from that of a State Governor (Article 161)?',
      options: [
        'Neither the President nor the Governor can pardon a sentence inflicted by a Court Martial.',
        'The Governor can grant absolute pardon for a death sentence, whereas the President can only commute it.',
        'The President can pardon sentences inflicted by a Court Martial and death sentences, whereas the Governor cannot pardon a Court Martial sentence and cannot grant an absolute pardon in respect of a death sentence.',
        'The President exercises pardoning power independently of ministerial advice, whereas the Governor is bound by the Chief Minister’s advice.',
      ],
      correctIndex: 2,
      explanation:
        'Under Article 72, the President’s pardoning power extends to Court-Martial sentences and all death sentences. Under Article 161, a Governor has no jurisdiction over Court-Martial sentences and cannot grant an absolute pardon for a death sentence (though a Governor may suspend, remit, or commute a death sentence if the offence falls within State executive power).',
      incorrectOptionExplanations: {
        0: 'Article 72(1)(a) explicitly grants the President power to pardon Court-Martial sentences.',
        1: 'It is the reverse: only the President can grant a full pardon of a death sentence.',
        3: 'Both the President (Maru Ram, 1980) and the Governor act on the aid and advice of their respective Councils of Ministers.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-exec-4',
      topicId: 'pol-union-state-executive',
      subjectId: 'polity',
      question:
        'Under the 91st Constitutional Amendment Act, 2003, what is the constitutionally mandated cap on the size of a State Council of Ministers (including the Chief Minister)?',
      options: [
        '10% of the total strength of the State Legislative Assembly, with no minimum limit',
        '15% of the total strength of the State Legislative Assembly, subject to a minimum of 12 ministers',
        '15% of the combined strength of the Legislative Assembly and Legislative Council',
        '20% of the total strength of the State Legislative Assembly, subject to a minimum of 10 ministers',
      ],
      correctIndex: 1,
      explanation:
        'Article 164(1A), inserted by the 91st CAA 2003, mandates that the total number of Ministers, including the Chief Minister, in the Council of Ministers in a State shall not exceed 15% of the total number of members of the Legislative Assembly of that State, provided that the number of Ministers (including CM) shall not be less than 12.',
      incorrectOptionExplanations: {
        0: 'The ceiling is 15% (not 10%), and there is a constitutional floor of 12 ministers for smaller States.',
        2: 'The 15% cap is calculated strictly on the total strength of the Legislative Assembly (lower House), not the combined bicameral strength.',
        3: 'Neither 20% nor a minimum of 10 matches Article 164(1A).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-exec-5',
      topicId: 'pol-union-state-executive',
      subjectId: 'polity',
      question:
        'In which of the following Supreme Court judgments did a 7-judge Constitution Bench hold that laying an ordinance before the legislature under Articles 123/213 is mandatory and that repeated re-promulgation without legislative placement is a "fraud on the Constitution"?',
      options: [
        'S.R. Bommai v. Union of India (1994)',
        'B.P. Singhal v. Union of India (2010)',
        'Nabam Rebia v. Deputy Speaker (2016)',
        'Krishna Kumar Singh v. State of Bihar (2017)',
      ],
      correctIndex: 3,
      explanation:
        'In Krishna Kumar Singh v. State of Bihar (2017), a 7-judge bench reinforced D.C. Wadhwa (1987), holding that placing ordinances before Parliament/State Legislature is mandatory—not optional—and re-promulgating ordinances repeatedly without legislative scrutiny subverts parliamentary democracy.',
      incorrectOptionExplanations: {
        0: 'S.R. Bommai (1994) dealt with President’s Rule under Article 356, floor tests, secularism, and federalism.',
        1: 'B.P. Singhal (2010) restricted arbitrary removal of Governors under the "pleasure of the President" doctrine (Article 156).',
        2: 'Nabam Rebia (2016) curtailed the Governor’s discretionary power under Article 163 regarding summoning/proroguing the Assembly and Speaker disqualification notices.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default polUnionStateExecutive;
