import type { StudyTopic } from '../../types/content';

export const polPreambleBasicStructure: StudyTopic = {
  id: 'pol-preamble-basic-structure',
  subjectId: 'polity',
  unitId: 'pol-u1',
  unitTitle: 'Constitutional Foundations, Rights & Duties',
  chapterId: 'pol-c2',
  chapterTitle: 'Preamble, Salient Features & Basic Structure',
  title: 'Preamble, Salient Features & Basic Structure Doctrine',
  description:
    'Exhaustive constitutional analysis of the Preamble, its philosophical keywords, salient structural features and all twelve Schedules of the Constitution, judicial evolution on amendability, and the Basic Structure Doctrine.',
  syllabusMapping: ['upsc-pre-pol-preamble'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'foundation',
  estimatedMinutes: 38,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'history',
      rationale:
        'The Preamble traces its roots to the Objectives Resolution (1946) and draws philosophical inspiration from the American, French, and Russian Revolutions.',
    },
    {
      subjectId: 'indian-society',
      rationale:
        'Secularism, social justice, fraternity, and minority safeguards in the Preamble and Schedules shape India’s pluralistic social compact.',
    },
  ],
  importantFacts: [
    'The Preamble is based on the Objectives Resolution moved by Jawaharlal Nehru on 13 December 1946 and unanimously adopted by the Constituent Assembly on 22 January 1947.',
    'The Preamble specifies 26 November 1949 as the date of adoption, enactment, and giving to ourselves the Constitution.',
    'The 42nd Constitutional Amendment Act, 1976 amended the Preamble once—inserting three terms: "Socialist", "Secular", and "Integrity" (changing "unity of the Nation" to "unity and integrity of the Nation").',
    'In Kesavananda Bharati v. State of Kerala (1973), a 13-judge Supreme Court bench ruled by 7:6 majority that the Preamble is an integral part of the Constitution and Parliament’s amending power under Article 368 cannot alter its "Basic Structure".',
    'The Preamble is neither a source of substantive power to the legislature nor a prohibition upon legislative powers, and is non-justiciable on its own—yet courts use it as an interpretive compass.',
    'In I.R. Coelho v. State of Tamil Nadu (2007), a 9-judge bench held that laws placed in the Ninth Schedule after 24 April 1973 (the date of Kesavananda Bharati) are open to judicial review if they violate the Basic Structure.',
  ],
  sections: [
    {
      id: 'pre-intro',
      heading: '1. Origin, Text & Constitutional Status of the Preamble',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'pre-p1',
          text: 'A preamble is an introductory statement setting out a statute’s guiding philosophy, source of authority, and overarching goals. Inspired by the Constitution of the United States (the first written constitution to open with a preamble), India’s Preamble was drafted on the anvil of the Objectives Resolution (1946). N.A. Palkhivala hailed it as the "identity card of the Constitution", Sir Alladi Krishnaswami Ayyar said it expressed "what we had thought or dreamt so long", and Pandit Thakur Das Bhargava described it as the "soul of the Constitution" and a "yardstick" to evaluate constitutional worth.',
          keyPoint: true,
        },
        {
          id: 'pre-p2',
          text: 'Procedurally, the Constituent Assembly voted on the Preamble after enacting every other Article so that the text of the Preamble would conform strictly to the enacted Constitution. Opening with "We, the People of India", the Preamble establishes popular sovereignty—affirming that constitutional legitimacy flows directly from the Indian citizenry rather than from an Act of the British Parliament or princely treaties.',
        },
        {
          id: 'pre-p3',
          text: 'The Preamble reveals four essential components: (1) Source of authority (the People of India); (2) Nature of the Indian State (Sovereign, Socialist, Secular, Democratic, Republic); (3) Constitutional objectives (Justice, Liberty, Equality, Fraternity); and (4) Date of adoption (26 November 1949).',
        },
      ],
    },
    {
      id: 'pre-nature-state',
      heading: '2. Nature of the Indian State: Five Foundational Keywords',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'pre-p4',
          text: 'Each descriptor of the Indian polity carries precise constitutional content shaped by Constituent Assembly debates, constitutional amendments, and Supreme Court jurisprudence.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'preamble-nature-table',
            caption: 'Five Attributes Defining the Nature of the Indian State',
            headers: ['Keyword', 'Constitutional Scope, Amendments & Case Law'],
            rows: [
              [
                'Sovereign',
                'India is neither a dependency nor a dominion of any external power; it conducts internal and external affairs autonomously. Voluntary membership of the Commonwealth (ratified May 1949) or the UN does not abridge sovereignty. India can acquire foreign territory or cede territory via constitutional amendment (Berubari Union, 1960).',
              ],
              [
                'Socialist',
                'Inserted by the 42nd Amendment Act, 1976 (though implicit earlier in DPSPs like Arts 38, 39(b), 39(c)). Denotes "democratic socialism" within a mixed economy rather than state-monopoly communism. In D.S. Nakara v. Union of India (1983), SC held democratic socialism aims to eliminate inequality of income, status, and standard of living.',
              ],
              [
                'Secular',
                'Inserted by the 42nd Amendment Act, 1976 (already anchored in Arts 14, 15, 16, 25–28, 325). India follows positive secularism (Sarva Dharma Sambhava)—no official state religion, equal respect and protection to all faiths—distinct from Western strict separation. Declared Basic Structure in S.R. Bommai (1994).',
              ],
              [
                'Democratic',
                'Representative parliamentary democracy resting on popular sovereignty, universal adult franchise (Art 326, lowered from 21 to 18 by 61st Amendment 1988), periodic free elections, rule of law, and independent judiciary. Encompasses political, social, and economic democracy (Ambedkar’s 25 Nov 1949 speech).',
              ],
              [
                'Republic',
                'Head of State (President) is elected indirectly for a fixed 5-year term (Art 54), not a hereditary monarch; vesting of political sovereignty in the people; absence of privileged classes and equal eligibility for all public offices.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'pre-objectives',
      heading: '3. Four Core Objectives: Justice, Liberty, Equality & Fraternity',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'pre-p5',
          text: 'The Preamble enumerates four interlocking aspirations that bridge individual autonomy with collective social transformation.',
        },
      ],
      bulletPoints: [
        'Justice (Social, Economic, and Political — inspired by the Russian Revolution, 1917): Social justice bars discrimination based on caste, religion, race, sex, or birth (Arts 15, 17); Economic justice seeks equitable distribution of wealth and absence of glaring income disparities (Arts 38, 39); Political justice guarantees equal political voice and universal suffrage (Arts 325, 326).',
        'Liberty (of thought, expression, belief, faith, and worship — inspired by the French Revolution, 1789): Protected via Article 19 and Articles 25–28. Liberty is not absolute licence; it operates within reasonable constitutional restrictions to safeguard public order, sovereignty, and rights of others.',
        'Equality (of status and of opportunity): Civic equality (Arts 14–18), Political equality (Arts 325, 326), and Economic equality (Art 39(d) equal pay for equal work).',
        'Fraternity (assuring the dignity of the individual and the unity and integrity of the Nation): Promoted through single citizenship (Arts 5–11) and Fundamental Duties (Art 51A(e)). The word "integrity" was inserted by the 42nd Amendment Act, 1976; K.M. Munshi stressed that "dignity of the individual" means the personality of every human being is sacred.',
      ],
    },
    {
      id: 'pre-salient-features',
      heading: '4. Salient Structural Features of the Constitution of India',
      kind: 'characteristics',
      paragraphs: [
        {
          id: 'pre-p6',
          text: 'Beyond its philosophical preface, the Constitution of India exhibits distinctive institutional architecture tailored to a continental, diverse, post-colonial society.',
        },
      ],
      bulletPoints: [
        'Lengthiest Written Constitution: Originally 395 Articles, 22 Parts, and 8 Schedules; now comprises 25 Parts, 12 Schedules, and over 470 Articles due to vast territory, federal detail (Centre and States in one document), administrative provisions (ECI, CAG, UPSC), and historical continuity from the GOI Act 1935.',
        'Blend of Rigidity and Flexibility: Unlike the rigid US Constitution or flexible unwritten UK Constitution, Article 368 combines special majority and state-ratification routes with simple-majority provisions outside Article 368.',
        'Federal System with Unitary Bias: Combines federal traits (dual polity, written supreme constitution, division of powers, independent judiciary, bicameralism) with unitary safeguards (single citizenship, integrated judiciary, All-India Services, Governor appointment, Art 352–360 emergencies). Described by K.C. Wheare as "quasi-federal", Morris Jones as "bargaining federalism", and Granville Austin as "cooperative federalism".',
        'Synthesis of Parliamentary Sovereignty & Judicial Supremacy: Rejects pure British parliamentary supremacy and pure American judicial supremacy; Parliament can amend the Constitution under Art 368, while SC can invalidate unconstitutional statutes/amendments via Art 13 and Basic Structure review.',
        'Parliamentary Form of Government & Three-Tier Decentralization: Collective responsibility of Executive to Lok Sabha (Art 75(3)); uniquely strengthened in 1992 by the 73rd and 74th Amendments adding Panchayats (Part IX) and Municipalities (Part IXA), and by the 97th Amendment (2011) adding Cooperative Societies (Part IXB).',
      ],
    },
    {
      id: 'pre-schedules',
      heading: '5. The Twelve Schedules of the Constitution',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'pre-p7',
          text: 'Originally eight in number, the Schedules now stand at twelve following the 1st (1951), 52nd (1985), 73rd (1992), and 74th (1992) Constitutional Amendment Acts. They function as operational appendices to substantive Articles.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'schedules-master-table',
            caption: 'Summary of All Twelve Schedules of the Constitution of India',
            headers: ['Schedule', 'Subject Matter', 'Key Articles & Amending Acts'],
            rows: [
              ['First', 'Names & territorial jurisdiction of States and Union Territories', 'Arts 1 & 4'],
              ['Second', 'Emoluments, allowances, and privileges of President, Governors, Speakers, Judges & CAG', 'Arts 59, 65, 75, 97, 125, 148, 158, 164, 186, 221'],
              ['Third', 'Forms of Oaths or Affirmations for MPs, Ministers, Judges, CAG, MLAs (NOT President, VP, or Governor)', 'Arts 75, 84, 99, 124, 146, 173, 188, 219'],
              ['Fourth', 'Allocation of seats in the Rajya Sabha to States and UTs', 'Arts 4 & 80'],
              ['Fifth', 'Administration and control of Scheduled Areas and Scheduled Tribes (10 States)', 'Art 244(1)'],
              ['Sixth', 'Administration of Tribal Areas in Assam, Meghalaya, Tripura, and Mizoram (AMTM)', 'Arts 244(2) & 275(1)'],
              ['Seventh', 'Division of legislative powers: Union, State & Concurrent Lists', 'Art 246'],
              ['Eighth', '22 Languages recognized by the Constitution (originally 14)', 'Arts 344(1) & 351 (21st, 71st, 92nd CAAs)'],
              ['Ninth', 'Land reform & agrarian Acts insulated from FR challenge (subject to 24 Apr 1973 Basic Structure cut-off)', 'Art 31B (Added by 1st CAA, 1951)'],
              ['Tenth', 'Disqualification of MPs/MLAs on ground of defection (Anti-Defection Law)', 'Arts 102(2) & 191(2) (52nd CAA 1985; 91st CAA 2003)'],
              ['Eleventh', '29 functional subjects devolved to Panchayats', 'Art 243G (Added by 73rd CAA, 1992)'],
              ['Twelfth', '18 functional subjects devolved to Municipalities', 'Art 243W (Added by 74th CAA, 1992)'],
            ],
          },
        },
      ],
    },
    {
      id: 'pre-judicial-evolution',
      heading: '6. Judicial Evolution: Is the Preamble Part of the Constitution & Amendable?',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'pre-p8',
          text: 'For over a decade after commencement, Supreme Court jurisprudence treated the Preamble as an external interpretive aid rather than an enforceable or amendable component of the Constitution—a position dramatically reversed in 1973.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'preamble-cases-timeline',
          title: 'Evolution of Preamble & Amending Power Jurisprudence',
          items: [
            {
              yearOrPeriod: '1960',
              event: 'In re Berubari Union Case',
              significance:
                'SC held that the Preamble is a "key to the minds of the framers" for interpreting ambiguity, but is NOT part of the Constitution and confers no substantive powers.',
            },
            {
              yearOrPeriod: '1967',
              event: 'I.C. Golaknath v. State of Punjab',
              significance:
                'An 11-judge bench (6:5) overruled Shankari Prasad (1951) and Sajjan Singh (1965), holding constitutional amendments are "law" under Art 13(2) and cannot abridge Fundamental Rights.',
            },
            {
              yearOrPeriod: '1971',
              event: '24th Constitutional Amendment Act',
              significance:
                'Inserted Art 13(4) and Art 368(3) to declare that Art 13 does not apply to Art 368 amendments, and made Presidential assent mandatory for Amendment Bills.',
            },
            {
              yearOrPeriod: '1973',
              event: 'Kesavananda Bharati v. State of Kerala',
              significance:
                '13-judge bench (7:6) upheld the 24th CAA and overruled Berubari: Preamble IS an integral part of the Constitution and can be amended under Art 368, provided the "Basic Structure" is not destroyed.',
            },
            {
              yearOrPeriod: '1980',
              event: 'Minerva Mills v. Union of India',
              significance:
                'Struck down Art 368(4) & (5) (inserted by 42nd CAA 1976); affirmed that limited amending power and judicial review are themselves part of the Basic Structure.',
            },
            {
              yearOrPeriod: '1994–1995',
              event: 'S.R. Bommai (1994) & LIC of India (1995)',
              significance:
                'Bommai declared Secularism, Federalism, and Democracy Basic Structure; LIC reiterated the Preamble is an integral part of the Constitution (still non-justiciable independently).',
            },
          ],
        },
      ],
    },
    {
      id: 'pre-basic-structure',
      heading: '7. The Basic Structure Doctrine: Meaning, Scope & Recognized Elements',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'pre-p9',
          text: 'The phrase "Basic Structure" appears nowhere in the Constitution. Originating in Justice H.R. Khanna’s pivotal opinion in Kesavananda Bharati (1973)—drawing partly on German jurist Dietrich Conrad’s theory of implied limitations on amending power—the doctrine draws a bright line between "amendment" (modifying provisions within the constitutional framework) and "abrogation" (destroying the Constitution’s core identity).',
          keyPoint: true,
        },
        {
          id: 'pre-p10',
          text: 'The Supreme Court deliberately left the catalogue open-ended, identifying Basic Structure features incrementally across subsequent Constitution Bench verdicts.',
        },
      ],
      bulletPoints: [
        'Kesavananda Bharati (1973): Supremacy of Constitution, Republican & Democratic form, Secular character, Separation of Powers, Federal character, Dignity of individual, Unity & integrity of the Nation, Parliamentary system.',
        'Indira Nehru Gandhi v. Raj Narain (1975): Rule of Law, Judicial Review, Free and fair elections, Sovereign Democratic Republic status (struck down 39th CAA clause 4 validating PM’s election).',
        'Minerva Mills (1980): Limited power of Parliament to amend the Constitution, Harmony and balance between Fundamental Rights and DPSPs.',
        'Waman Rao (1981) & I.R. Coelho (2007): Applied Basic Structure prospectively from 24 April 1973 to Ninth Schedule laws and tested them against the "Golden Triangle" (Arts 14, 19, 21).',
        'Kihoto Hollohan (1992) & L. Chandra Kumar (1997): Judicial review of Speaker’s Tenth Schedule orders and High Courts’ supervisory writ jurisdiction (Arts 226/227).',
        'S.R. Bommai (1994) & SC Advocates-on-Record (2015, NJAC): Federalism, Secularism, and Independence of the Judiciary.',
      ],
    },
    {
      id: 'pre-debates',
      heading: '8. Constitutional Debates, Critiques & Contemporary Relevance',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'pre-p11',
          text: 'While the Basic Structure Doctrine prevented authoritarian constitutional subversion during the 1970s, scholars and parliamentary leaders periodically debate its democratic legitimacy and scope.',
        },
      ],
      bulletPoints: [
        'Counter-Majoritarian Critique: Critics argue that unelected judges defining an unenumerated "Basic Structure" can override elected supermajorities; defenders counter that majoritarianism is distinct from constitutionalism and that Art 368 cannot become a suicide pact.',
        '42nd Amendment Debate on "Socialist" & "Secular": Petitioners have periodically questioned adding these words during the 1975–77 Emergency; the Supreme Court has held (including in Dr. Subramanian Swamy / Balram Singh proceedings, 2024) that Parliament’s 1976 clarification aligned with existing Parts III and IV and that Indian "socialism" permits liberalization and welfare coexistence.',
        'Ninth Schedule Immunity Limits: After I.R. Coelho (2007), placing reservation statutes exceeding 50% or politically sensitive enactments into the Ninth Schedule no longer shields them from Basic Structure scrutiny.',
      ],
    },
    {
      id: 'pre-exam',
      heading: '9. Exam Relevance: Prelims Precision & Mains Analytical Framing',
      kind: 'exam-relevance',
      paragraphs: [
        {
          id: 'pre-p12',
          text: 'Prelims tests exact sequencing of keywords in the Preamble ("Sovereign, Socialist, Secular, Democratic, Republic"; "Justice: social, economic, political"; "Liberty of thought, expression, belief, faith, worship"), Schedule contents (especially 3rd Schedule exclusions and 5th vs 6th Schedule states), and case-to-doctrine matching.',
        },
      ],
      callout: {
        title: 'High-Yield Prelims Checkpoints',
        body: '1) Third Schedule oaths do NOT cover the President (Art 60), Vice-President (Art 69), or Governor (Art 159). 2) Preamble was amended ONLY once (42nd CAA 1976). 3) Ninth Schedule cut-off date is 24 April 1973 (Kesavananda Bharati verdict date). 4) "Equality" in the Preamble covers "status and of opportunity"—NOT economic equality explicitly.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'pre-summary',
      heading: '10. Quick Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'pre-p13',
          text: 'Key anchors to recall before examination day:',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Origin: Objectives Resolution (13 Dec 1946 -> 22 Jan 1947); Adoption: 26 Nov 1949; Only amendment: 42nd CAA 1976 (+Socialist, +Secular, +Integrity).',
        'Status: Berubari (1960) = Not part -> Kesavananda Bharati (1973) = Integral part, amendable subject to Basic Structure -> LIC (1995) = Integral part, non-justiciable independently.',
        'Schedules: 8 original + 4 added (9th by 1st CAA, 10th by 52nd CAA, 11th by 73rd CAA, 12th by 74th CAA).',
        'Basic Structure landmarks: Kesavananda (1973), Indira Gandhi (1975), Minerva Mills (1980), Bommai (1994), L. Chandra Kumar (1997), I.R. Coelho (2007), NJAC (2015).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-pre-coi',
      title: 'The Constitution of India (Official Text)',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Preamble, Schedules I–XII, and Part XX (Article 368)',
      url: 'https://legislative.gov.in/constitution-of-india/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-pre-ncert',
      title: 'Indian Constitution at Work (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 9 (Constitution as a Living Document) & Chapter 10 (The Philosophy of the Constitution)',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-pre-sci',
      title: 'Kesavananda Bharati v. State of Kerala (1973) & Minerva Mills v. Union of India (1980)',
      institution: 'Supreme Court of India',
      chapterOrDocument: 'Constitution Bench Judgments Archive',
      url: 'https://sci.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-pol-pre-1',
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      question:
        'Which of the following combinations of words was inserted into the Preamble by the 42nd Constitutional Amendment Act, 1976?',
      options: [
        'Sovereign, Democratic, Republic',
        'Socialist, Secular, Integrity',
        'Secular, Fraternity, Liberty',
        'Socialist, Federal, Equality',
      ],
      correctIndex: 1,
      explanation:
        'The 42nd Constitutional Amendment Act, 1976 amended the Preamble once: it replaced "Sovereign Democratic Republic" with "Sovereign, Socialist, Secular, Democratic Republic" and replaced "unity of the Nation" with "unity and integrity of the Nation".',
      incorrectOptionExplanations: {
        0: 'Sovereign, Democratic, and Republic were all present in the original Preamble adopted on 26 November 1949.',
        2: 'Fraternity and Liberty were original Preamble terms; only Secular was added in 1976.',
        3: 'The word "Federal" does not appear anywhere in the Preamble or the Constitution; Equality was present originally.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-pre-2',
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      question:
        'Regarding the legal status of the Preamble to the Constitution of India, which statement is constitutionally accurate?',
      options: [
        'It is not part of the Constitution and cannot be amended under Article 368.',
        'It is an integral part of the Constitution and its provisions are directly enforceable by writs independent of other Articles.',
        'It is an integral part of the Constitution, can be amended without damaging the Basic Structure, and has no independent enforceable legal force on its own.',
        'It overrides explicit Articles of Part III when a conflict arises.',
      ],
      correctIndex: 2,
      explanation:
        'Following Kesavananda Bharati (1973) and LIC of India (1995), the Preamble is an integral part of the Constitution and amendable subject to the Basic Structure Doctrine, while remaining non-justiciable independently.',
      incorrectOptionExplanations: {
        0: 'This reflects the overruled Berubari Union (1960) position, which Kesavananda Bharati (1973) explicitly rejected.',
        1: 'The Preamble is non-justiciable; no writ can be issued solely to enforce a Preamble phrase without anchoring it to an enforceable Article.',
        3: 'The Preamble is an interpretive aid where enacted text is ambiguous; it cannot override clear, unambiguous constitutional provisions.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-pre-3',
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      question:
        'In which landmark case did the Supreme Court strike down clauses (4) and (5) of Article 368 and affirm that harmony and balance between Fundamental Rights and Directive Principles form part of the Basic Structure?',
      options: [
        'Berubari Union Case (1960)',
        'I.C. Golaknath v. State of Punjab (1967)',
        'Minerva Mills v. Union of India (1980)',
        'I.R. Coelho v. State of Tamil Nadu (2007)',
      ],
      correctIndex: 2,
      explanation:
        'In Minerva Mills v. Union of India (1980), the Supreme Court struck down clauses (4) and (5) of Article 368 (added by the 42nd CAA 1976) and ruled that limited amending power, judicial review, and the balance between Part III and Part IV are Basic Structure.',
      incorrectOptionExplanations: {
        0: 'Berubari Union (1960) dealt with cession of territory to Pakistan and held the Preamble was not part of the Constitution.',
        1: 'Golaknath (1967) held Parliament could not amend Fundamental Rights under Art 368, before the Basic Structure doctrine was coined in 1973.',
        3: 'I.R. Coelho (2007) held that Ninth Schedule laws enacted after 24 April 1973 are subject to Basic Structure review.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-pre-4',
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      question:
        'Oaths or affirmations for which of the following constitutional functionaries are NOT prescribed in the Third Schedule of the Constitution of India?',
      options: [
        'Union Ministers and Members of Parliament',
        'Judges of the Supreme Court and High Courts',
        'Comptroller and Auditor General of India',
        'President, Vice-President, and Governors of States',
      ],
      correctIndex: 3,
      explanation:
        'The Third Schedule prescribes oaths for Union/State Ministers, MPs/MLAs, candidates for elections, SC/HC Judges, and the CAG. The oaths of the President (Article 60), Vice-President (Article 69), and Governor (Article 159) are set out directly inside those respective Articles.',
      incorrectOptionExplanations: {
        0: 'Forms I, II, III, VII, and VIII of the Third Schedule cover Union Ministers and Parliamentarians/candidates.',
        1: 'Forms IV and VIII of the Third Schedule contain the oaths for Supreme Court and High Court Judges.',
        2: 'Form IV of the Third Schedule explicitly prescribes the oath for the Comptroller and Auditor General of India.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-pre-5',
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      question:
        'Consider the following statements regarding the Ninth Schedule of the Constitution:\n1. It was inserted by the First Constitutional Amendment Act, 1951 along with Article 31B.\n2. Every law placed in the Ninth Schedule enjoys absolute immunity from judicial review even if it violates Fundamental Rights.\nWhich of the statements given above is/are correct?',
      options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
      correctIndex: 0,
      explanation:
        'Statement 1 is correct: the 1st Amendment (1951) added Article 31B and the Ninth Schedule. Statement 2 is incorrect because in I.R. Coelho (2007), the Supreme Court held that laws inserted into the Ninth Schedule on or after 24 April 1973 do not enjoy blanket immunity and can be struck down if they damage the Basic Structure (tested via Arts 14, 19, and 21).',
      incorrectOptionExplanations: {
        1: 'Statement 1 is factually correct, whereas Statement 2 ignores the I.R. Coelho (2007) and Waman Rao (1981) rulings.',
        2: 'Blanket immunity ended after Kesavananda Bharati (24 April 1973), as clarified in Waman Rao and I.R. Coelho.',
        3: 'Statement 1 accurately states the origin of the Ninth Schedule in the First Amendment Act, 1951.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default polPreambleBasicStructure;
