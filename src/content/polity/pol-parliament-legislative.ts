import type { StudyTopic } from '../../types/content';

export const polParliamentLegislative: StudyTopic = {
  id: 'pol-parliament-legislative',
  subjectId: 'polity',
  unitId: 'pol-u2',
  unitTitle: 'Organs of Government, Federalism & Institutions',
  chapterId: 'pol-c6',
  chapterTitle: 'Parliament & State Legislatures',
  title: 'Parliament & State Legislatures: Composition, Powers & Procedures',
  description:
    'Comprehensive textbook treatise on Union Parliament (Articles 79–122) and State Legislatures (Articles 168–212): bicameral composition, disqualifications & Tenth Schedule, Presiding Officers, Parliamentary Privileges, sessions & bill-lapsing rules, Ordinary vs Money vs Financial Bills, Joint Sitting (Art 108), Budget enactment, and Parliamentary Committees.',
  syllabusMapping: ['upsc-gs2-pol-parliament'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'intermediate',
  estimatedMinutes: 50,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'Union Budget enactment (Art 112), Consolidated Fund vs Public Account vs Contingency Fund (Arts 266–267), Cut Motions, and PAC/Estimates scrutiny connect directly with Public Finance.',
    },
    {
      subjectId: 'governance',
      rationale:
        'Parliamentary oversight via Question Hour, Zero Hour, DRSCs, and legislative scrutiny shapes executive accountability and policy quality.',
    },
  ],
  importantFacts: [
    'Under Article 79, the Parliament of India consists of the President, the Council of States (Rajya Sabha), and the House of the People (Lok Sabha).',
    'Following the 104th Constitutional Amendment Act, 2019 (discontinuing Anglo-Indian nominations under Arts 331 & 333), the maximum strength of Lok Sabha is 550 (530 States + 20 UTs); the 106th Constitutional Amendment Act, 2023 (Nari Shakti Vandan Adhiniyam) provides 33% reservation for women in Lok Sabha and State Assemblies post-delimitation.',
    'Presently, six States have bicameral legislatures with a Legislative Council (Vidhan Parishad): Andhra Pradesh, Bihar, Karnataka, Maharashtra, Telangana, and Uttar Pradesh; Parliament can create or abolish a Council by simple majority under Article 169 after a State Assembly passes a special majority resolution.',
    'In Sita Soren v. Union of India (2024), a 7-judge Constitution Bench overruled P.V. Narasimha Rao (1998), holding that MPs and MLAs do NOT enjoy immunity under Articles 105(2)/194(2) against prosecution for bribery linked to legislative voting or speeches.',
    'A Money Bill (Article 110) can be introduced ONLY in Lok Sabha with prior Presidential recommendation; Rajya Sabha cannot amend or reject it and must return it within 14 days; Joint Sitting (Art 108) is NOT available for Money Bills or Constitutional Amendment Bills.',
    'At the State level, there is NO provision for a Joint Sitting of Vidhan Sabha and Vidhan Parishad; under Article 197, the Legislative Council can at most delay an ordinary bill for 4 months (3 months in the first instance + 1 month in the second).',
  ],
  sections: [
    {
      id: 'parl-intro',
      heading: '1. Constitutional Architecture of Union & State Legislatures',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'parl-p1',
          text: 'Part V, Chapter II (Articles 79–122) establishes the Parliament of India, while Part VI, Chapter III (Articles 168–212) governs State Legislatures. Unlike Britain’s sovereign Parliament—where an Act of Parliament cannot be invalidated by courts—India’s Parliament is non-sovereign, operating within a written Constitution bounded by Fundamental Rights, federal division of powers, and Basic Structure Judicial Review.',
          keyPoint: true,
        },
        {
          id: 'parl-p2',
          text: 'Under Article 79, Parliament comprises three organs: the President (who is not a member of either House yet summons, prorogues, dissolves Lok Sabha, addresses sessions under Arts 86–87, and assents to Bills under Art 111), the Rajya Sabha (Upper House representing States and UTs), and the Lok Sabha (Lower House directly elected by universal adult suffrage under Art 326).',
        },
      ],
    },
    {
      id: 'parl-composition',
      heading: '2. Composition of Rajya Sabha, Lok Sabha & State Legislatures',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'parl-p3',
          text: 'Rajya Sabha (Article 80): Maximum strength 250—238 representatives of States and UTs (elected indirectly by elected MLAs via PR-STV, open ballot since 2003, with seats allotted in the Fourth Schedule on population basis—NOT equal state representation as in the US Senate) and 12 nominated by the President for special knowledge or practical experience in literature, science, art, and social service. A permanent continuing chamber, one-third of members retire every two years (6-year term fixed by RPA 1951).',
        },
        {
          id: 'parl-p4',
          text: 'Lok Sabha (Article 81): Maximum strength 550 (530 from States + 20 from UTs) after the 104th CAA 2019 ended Anglo-Indian nominations (Art 331). Elected directly on First-Past-The-Post territorial constituencies. The 84th CAA (2001) froze total seat allocation based on the 1971 Census until the first Census published after 2026 (while the 87th CAA 2003 allowed intra-State boundary readjustment based on the 2001 Census). The 106th CAA (2023) inserted Articles 330A, 332A, and 239AA(2)(b) reserving one-third of seats for women for 15 years, taking effect after the next Census and delimitation.',
        },
        {
          id: 'parl-p5',
          text: 'State Legislatures (Articles 168–171): Every State has a Legislative Assembly (Vidhan Sabha; strength 60–500 under Art 170, with exceptions like Goa 40, Mizoram 40, Sikkim 32, Nagaland 46). Six States (AP, Bihar, Karnataka, Maharashtra, Telangana, UP) also have a Legislative Council (Vidhan Parishad; max 1/3 of Assembly strength and min 40 under Art 171). Council composition: 1/3 elected by MLAs, 1/3 by local bodies, 1/12 by graduates of 3+ years, 1/12 by secondary+ teachers of 3+ years, and 1/6 nominated by the Governor (adds "cooperative movement" to the 4 Rajya Sabha nomination fields).',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'parl-disqualification',
      heading: '3. Qualifications, Disqualifications & Anti-Defection Law (Tenth Schedule)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'parl-p6',
          text: 'Under Articles 84 and 173, a candidate must be an Indian citizen, subscribe to the Third Schedule oath, and be at least 25 years old for Lok Sabha/Assembly or 30 years old for Rajya Sabha/Legislative Council. Additional qualifications (such as electoral roll registration) are prescribed by the Representation of the People Act (RPA), 1951.',
        },
        {
          id: 'parl-p7',
          text: 'Disqualifications arise from three sources: (1) Constitutional grounds (Arts 102(1)/191(1)): holding an Office of Profit (undefined in Constitution; tested by control, remuneration, and power criteria in Jaya Bachchan 2006), unsound mind, undischarged insolvent, non-citizen; (2) Statutory grounds under RPA 1951: conviction for ≥2 years triggers immediate disqualification plus 6 years post-release (in Lily Thomas v. Union of India 2013, SC struck down Sec 8(4) protecting sitting MPs/MLAs during appeal); corrupt practices, failing to lodge election accounts; and (3) Defection under the Tenth Schedule (Arts 102(2)/191(2)). Note: On Art 102(1)/191(1) disqualifications, the President/Governor decides ONLY after obtaining the binding opinion of the Election Commission (Arts 103/192), whereas Tenth Schedule disqualifications are decided by the Presiding Officer.',
        },
      ],
      bulletPoints: [
        'Tenth Schedule (52nd CAA 1985 & 91st CAA 2003): Grounds for defection include (a) voluntarily giving up party membership (inferred from conduct even without formal resignation — Ravi S. Naik 1994), (b) voting/abstaining contrary to party whip without prior permission or 15-day condonation, (c) an independent member joining a political party, and (d) a nominated member joining a party AFTER 6 months.',
        '91st CAA 2003 Reform: Deleted the 1/3rd "split" exemption; today ONLY a merger where ≥2/3rds of a legislature party agrees to merge with another party protects members from disqualification.',
        'Judicial Review & Timelines: In Kihoto Hollohan v. Zachillhu (1992), SC upheld the Tenth Schedule (striking down para 7 barring judicial review) and held the Presiding Officer acts as a tribunal subject to judicial review under Arts 136/226/227. In Keisham Meghachandra Singh (2020), SC held Speakers must decide defection petitions normally within 3 months and recommended an independent permanent tribunal.',
      ],
    },
    {
      id: 'parl-officers-privileges',
      heading: '4. Presiding Officers & Parliamentary Privileges (Arts 89–98, 105, 194)',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'parl-p8',
          text: 'The Speaker of Lok Sabha (Art 93) maintains order, decides Points of Order, exercises a casting vote ONLY in a tie (Art 100), certifies Money Bills (Art 110(3)), presides over Joint Sittings (Art 108), chairs the Business Advisory, Rules, and General Purposes Committees, and adjudicates Tenth Schedule petitions. Elected by simple majority, the Speaker remains in office even after Lok Sabha dissolution until the first meeting of the new House, and is removed by an effective majority (majority of all then members) after 14 days’ notice (Art 94). The Deputy Speaker (Art 93) is not subordinate to the Speaker and automatically chairs any committee they sit on.',
        },
        {
          id: 'parl-p9',
          text: 'Parliamentary Privileges (Art 105 for Parliament; Art 194 for States) protect institutional autonomy: Collective Privileges (right to publish debates, exclude strangers, punish for contempt/breach of privilege) and Individual Privileges (freedom of speech inside the House immune from court proceedings; freedom from arrest in CIVIL cases 40 days before, during, and 40 days after session—NOT criminal/preventive detention). Crucially, in Sita Soren v. Union of India (2024), a 7-judge bench overruled P.V. Narasimha Rao (1998) and held that accepting a bribe to vote or speak in a legislature is NOT protected by Arts 105(2)/194(2).',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'parl-sessions-motions',
      heading: '5. Sessions, Parliamentary Devices & Bill-Lapsing Rules',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'parl-p10',
          text: 'Under Article 85, the President summons Parliament so that the gap between two sessions does not exceed 6 months (conventionally 3 sessions: Budget, Monsoon, Winter). Adjournment suspends a sitting for hours/days (done by Presiding Officer); Adjournment sine die terminates a sitting indefinitely; Prorogation terminates a session (done by President, does NOT lapse pending bills); Dissolution ends the life of the Lok Sabha (done by President under Art 85(2), Rajya Sabha being permanent). Quorum is 1/10th of total membership including Presiding Officer (Art 100(3)).',
        },
      ],
      bulletPoints: [
        'Question Hour (first hour): Starred questions (oral answer + supplementaries allowed), Unstarred (written answer, no supplementaries), Short Notice (<10 days’ notice, oral answer).',
        'Zero Hour: Informal Indian innovation since 1962 immediately after Question Hour to raise urgent matters without prior notice.',
        'Motions & Devices: Adjournment Motion (Lok Sabha only, interrupts business for urgent matter of public importance, requires 50 members’ support, carries element of censure); Calling Attention Motion (Indian innovation, draws ministerial attention); Privilege Motion; Cut Motions (Policy Cut = reduce demand to ₹1; Economy Cut = specific amount; Token Cut = ₹100 to ventilate specific grievance).',
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'bill-lapsing-and-motions-table',
            caption: 'Effect of Lok Sabha Dissolution on Pending Bills & Censure vs No-Confidence Motion',
            headers: ['Category / Motion', 'Constitutional / Procedural Rule'],
            rows: [
              ['Bill pending in Lok Sabha (originated in LS or transmitted from RS)', 'LAPSES upon Lok Sabha dissolution'],
              ['Bill passed by LS and pending in Rajya Sabha', 'LAPSES upon Lok Sabha dissolution'],
              ['Bill pending in Rajya Sabha and NOT passed by LS', 'DOES NOT LAPSE'],
              ['Bill passed by both Houses awaiting Presidential assent or returned by President', 'DOES NOT LAPSE'],
              ['Bill notified for Joint Sitting (Art 108) before dissolution', 'DOES NOT LAPSE'],
              ['Censure Motion vs No-Confidence Motion (LS only)', 'Censure: Must state specific reasons; can target individual minister or entire CoM; CoM need not resign if passed. No-Confidence (Rule 198): Needs NO grounds; requires 50 members’ support; targets entire CoM ONLY; CoM MUST resign if passed.'],
            ],
          },
        },
      ],
    },
    {
      id: 'parl-bills-comparison',
      heading: '6. Legislative Procedure: Ordinary, Money, Financial Bills & Joint Sitting (Art 108)',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'parl-p11',
          text: 'Every Ordinary Bill passes through three readings across five stages (Introduction/Gazette publication; General Discussion + Select/DRSC scrutiny + Clause-by-Clause voting; Third Reading passage; Second House consideration; and Presidential Assent under Art 111). Deadlock over an Ordinary Bill or Financial Bill (after rejection, 6-month delay, or disagreed amendments) may be resolved by a Joint Sitting (Art 108) summoned by the President and presided over by the Lok Sabha Speaker (or Deputy Speaker LS, or Deputy Chairman RS—NEVER the Chairman of RS, who is not a member of either House). Joint Sitting has been invoked only 3 times: Dowry Prohibition Bill (1961), Banking Service Commission (Repeal) Bill (1978), and POTA (2002).',
        },
        {
          id: 'parl-p12',
          text: 'Money Bills (Art 110) must deal EXCLUSIVELY with matters in Art 110(1)(a)–(g) (taxation, borrowing, Consolidated/Contingency Fund custody/appropriation, charged expenditure). Financial Bills Category I (Art 117(1)) contain Art 110 matters PLUS general legislation—requiring LS introduction & Presidential recommendation, yet passed like Ordinary Bills in RS (with Joint Sitting available). Financial Bills Category II (Art 117(3)) involve expenditure from CFI without Art 110 clauses—can originate in EITHER House without prior recommendation for introduction, needing Presidential recommendation ONLY at consideration stage.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'parl-bills-matrix',
            caption: 'Comprehensive Comparison of Bills in Parliament & State Legislatures',
            headers: ['Feature', 'Ordinary Bill (Art 107)', 'Money Bill (Art 110)', 'Financial Bill I (Art 117(1))', 'Financial Bill II (Art 117(3))', 'State Ordinary Bill (Art 197)'],
            rows: [
              ['Introduction House', 'Either LS or RS', 'Lok Sabha ONLY', 'Lok Sabha ONLY', 'Either LS or RS', 'Either Assembly or Council'],
              ['President/Governor Prior Recommendation', 'Not required (except Art 3 bills)', 'Required before introduction', 'Required before introduction', 'Required ONLY at consideration stage', 'Not required'],
              ['Upper House Power', 'Can amend or reject', 'Cannot amend/reject; 14-day return limit', 'Can amend or reject', 'Can amend or reject', 'Vidhan Parishad can delay max 4 months (3m + 1m), never block'],
              ['Joint Sitting', 'Available (Art 108)', 'NOT available', 'Available (Art 108)', 'Available (Art 108)', 'NO Joint Sitting in States'],
              ['Assent (Art 111 / 200)', 'Assent, withhold, or return once', 'Assent or withhold (cannot return)', 'Assent, withhold, or return once', 'Assent, withhold, or return once', 'Governor can also reserve for President (Art 200/201)'],
            ],
          },
        },
      ],
    },
    {
      id: 'parl-budget',
      heading: '7. Budgetary Process & Public Funds (Arts 112–117, 266–267)',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'parl-p13',
          text: 'The Constitution refers to the Budget as the "Annual Financial Statement" (Art 112), separating expenditure "charged" on the Consolidated Fund of India (non-votable—such as salaries/allowances of President, Judges, CAG, UPSC, debt charges—though open to discussion) from expenditure "made" from the CFI (votable Demands for Grants in Lok Sabha only). No tax can be levied or collected except by authority of law (Art 265), and no money can be withdrawn from CFI without an Appropriation Act (Art 114/266(3)).',
        },
        {
          id: 'parl-p14',
          text: 'Three Public Funds: (1) Consolidated Fund of India (Art 266(1)): all revenues, loans, loan recoveries—Parliamentary law required for withdrawal; (2) Public Account of India (Art 266(2)): provident funds, judicial deposits, small savings—operated by executive action; (3) Contingency Fund of India (Art 267): placed at President’s disposal (corpus raised to ₹30,000 crore in Finance Act 2021) for unforeseen expenditure pending Parliamentary authorization. Additionally, Arts 115–116 provide Supplementary, Additional, Excess, Vote of Credit, Exceptional, and Token Grants, while Vote on Account (Art 116) supplies advance funds before budget passage.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'union-budget-six-stages',
          title: 'Six Constitutional Stages of Union Budget Enactment',
          steps: [
            {
              step: 1,
              title: 'Presentation of Budget (Art 112)',
              detail:
                'Finance Minister presents Annual Financial Statement in Lok Sabha (1 February since 2017; Railway Budget merged into General Budget); laid in Rajya Sabha.',
            },
            {
              step: 2,
              title: 'General Discussion',
              detail:
                'Both Houses discuss broad fiscal policy and budget principles for 3–4 days without voting or cut motions.',
            },
            {
              step: 3,
              title: 'Scrutiny by Departmental Standing Committees (DRSCs)',
              detail:
                'Houses adjourn for ~3–4 weeks while 24 DRSCs examine Demands for Grants of ministries and submit detailed reports.',
            },
            {
              step: 4,
              title: 'Voting on Demands for Grants (Lok Sabha ONLY)',
              detail:
                'Lok Sabha debates and votes on votable demands (with Cut Motions); unvoted demands are put to vote together on the last day ("Guillotine").',
            },
            {
              step: 5,
              title: 'Passage of Appropriation Bill (Art 114)',
              detail:
                'Authorizes withdrawal of charged and voted sums from the Consolidated Fund of India; no amendment altering amount/destination can be moved.',
            },
            {
              step: 6,
              title: 'Passage of Finance Bill (Art 110 / Art 117)',
              detail:
                'Legalizes revenue/taxation proposals for the upcoming financial year (to be enacted within 75 days under Provisional Collection of Taxes Act).',
            },
          ],
        },
      ],
    },
    {
      id: 'parl-committees-rs',
      heading: '8. Exclusive Federal Powers of Rajya Sabha & Parliamentary Committees',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'parl-p15',
          text: 'Although Rajya Sabha sits subordinate on Money Bills and No-Confidence Motions, it exercises three vital exclusive/special powers: (1) authorizing Parliament by 2/3 present-and-voting resolution to legislate on a State List subject in national interest (Art 249, valid 1 year at a time); (2) authorizing creation of new All-India Services (Art 312, 2/3 present & voting); (3) initiating removal of the Vice-President (Art 67(b)); and approving Proclamations of Emergency when Lok Sabha is dissolved.',
        },
      ],
      bulletPoints: [
        'Public Accounts Committee (PAC, est. 1921): 22 members (15 LS + 7 RS, 1-year term, PR-STV, Ministers barred); audits CAG reports on appropriation, finance accounts, and public undertakings; since 1967, Chairperson is conventionally from Opposition.',
        'Estimates Committee (est. 1950 on John Mathai’s recommendation): 30 members EXCLUSIVELY from Lok Sabha ("continuous economy committee"); suggests administrative economies and alternative policies.',
        'Committee on Public Undertakings (CoPU, est. 1964 on Krishna Menon Committee recommendation): 22 members (15 LS + 7 RS); examines reports and accounts of PSUs.',
        '24 Departmentally Related Standing Committees (DRSCs — expanded from 17 in 2004): Each has 31 members (21 LS + 10 RS; 16 under LS Speaker, 8 under RS Chairman); scrutinize Demands for Grants, Bills, and annual reports.',
      ],
    },
    {
      id: 'parl-challenges',
      heading: '9. Parliamentary Decline & Legislative Reform Imperatives',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'parl-p16',
          text: 'Contemporary legislative reviews (PRS Legislative Research, NCRWC, and Vice-President/Speaker conferences) highlight structural challenges eroding deliberative quality.',
        },
      ],
      bulletPoints: [
        'Declining Sittings & Committee Scrutiny: Average annual sitting days have fallen from ~120+ in the 1950s to ~60–70 days; the share of bills referred to DRSCs dropped significantly in recent Lok Sabhas, resulting in hurried voice-vote passages.',
        'Money Bill Route Controversies: Certifying substantive regulatory laws (such as Aadhaar Act 2016 or Finance Act 2017 tribunal amendments) as Money Bills under Art 110(3) bypasses Rajya Sabha scrutiny—pending review before a 7-judge SC bench (Rojer Mathew 2019).',
        'Anti-Defection Rigidity & Speaker Neutrality: Strict party whips stifle independent MP deliberation on non-confidence votes; Speakers retaining party allegiance prompt calls for UK-style resignation from party upon election or an independent Tenth Schedule tribunal (Keisham Meghachandra 2020).',
      ],
    },
    {
      id: 'parl-exam',
      heading: '10. Exam Relevance & High-Yield Prelims Traps',
      kind: 'exam-relevance',
      paragraphs: [
        {
          id: 'parl-p17',
          text: 'Parliament is consistently the single highest-weightage chapter in UPSC Prelims Polity. Focus intensely on bill lapsing rules, Art 108 Presiding Officer hierarchy, Art 197 State Council limits, and exact committee memberships.',
        },
      ],
      callout: {
        title: 'Classic UPSC Prelims Traps',
        body: '1) Chairman of Rajya Sabha NEVER presides over a Joint Sitting (order: Speaker LS -> Deputy Speaker LS -> Deputy Chairman RS). 2) Estimates Committee has 30 members ALL from Lok Sabha (0 from RS). 3) A bill pending in Rajya Sabha and NOT passed by Lok Sabha does NOT lapse on LS dissolution. 4) Speaker’s decision on Money Bill vs Tenth Schedule: Money Bill certification is "final" under Art 110(3) (though challenged on mala fides/constitutionality), whereas Tenth Schedule decisions are fully subject to judicial review (Kihoto Hollohan 1992).',
        variant: 'exam-tip',
      },
    },
    {
      id: 'parl-summary',
      heading: '11. Quick Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'parl-p18',
          text: 'Consolidated snapshot of Union & State Legislatures:',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Strengths: RS max 250 (238+12); LS max 550 (530+20 post-104th CAA); 6 States have Legislative Councils (AP, Bihar, Karnataka, Maharashtra, Telangana, UP).',
        'Disqualifications: Art 102/191 decided by President/Governor on binding ECI advice; 10th Schedule decided by Presiding Officer (2/3 merger rule post-91st CAA; 3-month guideline).',
        'Privileges: Sita Soren (2024) removed bribery immunity under Arts 105(2)/194(2).',
        'Bills: Money (Art 110 — LS only, 14 days RS, no Art 108); Financial I (Art 117(1) — LS only, Art 108 yes); Financial II (Art 117(3) — either House, Art 108 yes); State Council max delay = 4 months (no Joint Sitting).',
        'Committees: PAC (15+7), Estimates (30 LS only), CoPU (15+7), 24 DRSCs (21 LS + 10 RS).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-parl-coi',
      title: 'The Constitution of India — Part V Chapter II (Arts 79–122) & Part VI Chapter III (Arts 168–212)',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Parliament, State Legislatures, Tenth Schedule & Public Funds (Arts 266–267)',
      url: 'https://legislative.gov.in/constitution-of-india/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-parl-kaul',
      title: 'Practice and Procedure of Parliament',
      institution: 'Lok Sabha Secretariat (M.N. Kaul & S.L. Shakdher)',
      chapterOrDocument: 'Legislative Procedure, Parliamentary Committees, Motions & Financial Business',
      url: 'https://sansad.in/ls',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-parl-ncert',
      title: 'Indian Constitution at Work (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 5: Legislature',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-pol-parl-1',
      topicId: 'pol-parliament-legislative',
      subjectId: 'polity',
      question:
        'Which of the following Bills DO NOT lapse upon the dissolution of the Lok Sabha?\n1. A Bill pending in the Rajya Sabha but not passed by the Lok Sabha\n2. A Bill passed by the Lok Sabha and pending in the Rajya Sabha\n3. A Bill passed by both Houses in respect of which the President has notified his intention to summon a Joint Sitting\n4. A Bill returned by the President for reconsideration of the Houses',
      options: ['1 and 2 only', '1, 3 and 4 only', '2, 3 and 4 only', '1, 2, 3 and 4'],
      correctIndex: 1,
      explanation:
        'A Bill pending in Rajya Sabha (not passed by LS), a Bill awaiting Joint Sitting notified by the President before dissolution, and a Bill returned by the President for reconsideration do NOT lapse upon dissolution of Lok Sabha. Only Bills pending in LS or passed by LS and pending in RS lapse.',
      incorrectOptionExplanations: {
        0: 'Item 2 LAPSES on dissolution of Lok Sabha because it was passed by the outgoing Lok Sabha; items 3 and 4 do not lapse.',
        2: 'Item 2 lapses, whereas item 1 does not lapse.',
        3: 'Item 2 lapses upon Lok Sabha dissolution.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-parl-2',
      topicId: 'pol-parliament-legislative',
      subjectId: 'polity',
      question:
        'Which of the following accurately differentiates a Financial Bill Category I (Article 117(1)) from a Money Bill (Article 110)?',
      options: [
        'A Financial Bill I can be introduced in either House of Parliament, whereas a Money Bill can be introduced only in the Lok Sabha.',
        'A Financial Bill I does not require the prior recommendation of the President, whereas a Money Bill does.',
        'The Rajya Sabha can amend or reject a Financial Bill I and a Joint Sitting under Article 108 can be summoned to resolve a deadlock, whereas neither is possible for a Money Bill.',
        'The President cannot return a Financial Bill I for reconsideration, whereas a Money Bill can be returned once.',
      ],
      correctIndex: 2,
      explanation:
        'Both Money Bills and Financial Bills Category I can be introduced ONLY in Lok Sabha and ONLY with the President’s prior recommendation. However, thereafter a Financial Bill I follows the Ordinary Bill procedure—so Rajya Sabha can amend or reject it, a Joint Sitting (Art 108) is available, and the President can return it once.',
      incorrectOptionExplanations: {
        0: 'Like a Money Bill, a Financial Bill Category I can be introduced ONLY in the Lok Sabha (it is Financial Bill Category II under Art 117(3) that can originate in either House).',
        1: 'Both Money Bills and Financial Bills Category I require prior Presidential recommendation before introduction.',
        3: 'It is the reverse: the President CANNOT return a Money Bill for reconsideration, whereas a Financial Bill I can be returned once.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-parl-3',
      topicId: 'pol-parliament-legislative',
      subjectId: 'polity',
      question:
        'With reference to State Legislatures under the Constitution of India, what is the maximum period for which a State Legislative Council (Vidhan Parishad) can delay an Ordinary Bill passed by the State Legislative Assembly?',
      options: ['14 days', '3 months', '4 months', '6 months'],
      correctIndex: 2,
      explanation:
        'Under Article 197, if a Legislative Council rejects, delays, or passes unacceptable amendments to an Ordinary Bill, it can hold it for at most 3 months in the first instance; if the Assembly passes it again and sends it back, the Council can hold it for at most 1 more month—totalling 4 months. Unlike Parliament, there is NO Joint Sitting in States.',
      incorrectOptionExplanations: {
        0: '14 days is the limit for a Money Bill in both Rajya Sabha and State Legislative Council.',
        1: '3 months applies only to the first passage; an additional 1 month applies on second passage (total 4 months).',
        3: '6 months is the delay threshold for triggering a Joint Sitting in Parliament under Article 108, not State Legislatures.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-parl-4',
      topicId: 'pol-parliament-legislative',
      subjectId: 'polity',
      question:
        'In Sita Soren v. Union of India (2024), a 7-judge Constitution Bench of the Supreme Court ruled that:',
      options: [
        'Members of Parliament enjoy absolute immunity under Article 105(2) even if they accept bribes to vote in a particular way in Parliament.',
        'Disqualification petitions under the Tenth Schedule must be decided by an independent judicial tribunal rather than the Speaker.',
        'Parliamentary privileges under Articles 105(2) and 194(2) do NOT shield MPs and MLAs from prosecution for bribery connected to voting or making speeches in the legislature.',
        'The Speaker’s certification of a Money Bill under Article 110(3) is completely immune from judicial review.',
      ],
      correctIndex: 2,
      explanation:
        'In Sita Soren v. Union of India (2024), a 7-judge bench unanimously overruled P.V. Narasimha Rao v. State (1998), holding that bribery is an independent completed offence unrelated to essential legislative functions and enjoys no immunity under Articles 105(2) or 194(2).',
      incorrectOptionExplanations: {
        0: 'This was the 1998 P.V. Narasimha Rao holding, which Sita Soren (2024) explicitly overruled.',
        1: 'The recommendation for an independent tribunal under the Tenth Schedule was made in Keisham Meghachandra Singh (2020), not Sita Soren (2024).',
        3: 'Money Bill certification review was referred to a 7-judge bench in Rojer Mathew (2019), unrelated to Sita Soren.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-parl-5',
      topicId: 'pol-parliament-legislative',
      subjectId: 'polity',
      question:
        'Which Parliamentary Financial Committee consists exclusively of 30 members drawn from the Lok Sabha, with zero representation from the Rajya Sabha?',
      options: [
        'Public Accounts Committee (PAC)',
        'Committee on Public Undertakings (CoPU)',
        'Estimates Committee',
        'Departmentally Related Standing Committee on Finance',
      ],
      correctIndex: 2,
      explanation:
        'The Estimates Committee consists of 30 members elected annually by the Lok Sabha from amongst its own members; Rajya Sabha has no representation on it. Both PAC and CoPU have 22 members (15 LS + 7 RS), and each DRSC has 31 members (21 LS + 10 RS).',
      incorrectOptionExplanations: {
        0: 'PAC has 22 members: 15 from Lok Sabha and 7 from Rajya Sabha.',
        1: 'CoPU has 22 members: 15 from Lok Sabha and 7 from Rajya Sabha.',
        3: 'Each of the 24 DRSCs (including Finance) has 31 members: 21 from Lok Sabha and 10 from Rajya Sabha.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default polParliamentLegislative;
