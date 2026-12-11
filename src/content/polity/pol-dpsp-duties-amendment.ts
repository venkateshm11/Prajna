import type { StudyTopic } from '../../types/content';

export const polDpspDutiesAmendment: StudyTopic = {
  id: 'pol-dpsp-duties-amendment',
  subjectId: 'polity',
  unitId: 'pol-u1',
  unitTitle: 'Constitutional Foundations, Rights & Duties',
  chapterId: 'pol-c4',
  chapterTitle: 'Directive Principles, Fundamental Duties & Amendments',
  title: 'Directive Principles (DPSP), Fundamental Duties & Constitutional Amendment',
  description:
    'In-depth analysis of Part IV (Articles 36–51), Part IVA (Article 51A), and Part XX (Article 368), covering classification of DPSPs, judicial evolution of FR–DPSP harmony, Swaran Singh & Verma Committees, and the three procedures for amending the Constitution.',
  syllabusMapping: ['upsc-pre-pol-preamble'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'intermediate',
  estimatedMinutes: 44,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'Socialistic DPSPs (Arts 38, 39, 41, 43, 43A) provide the constitutional mandate for welfare economics, minimum wages, labour participation, and equitable resource distribution.',
    },
    {
      subjectId: 'environment',
      rationale:
        'Article 48A (DPSP) and Article 51A(g) (Fundamental Duty), inserted by the 42nd Amendment Act 1976, form the constitutional bedrock of Indian environmental protection.',
    },
    {
      subjectId: 'governance',
      rationale:
        'Articles 40 (Panchayats), 44 (Uniform Civil Code), 47 (Nutrition/Public Health), and 50 (Separation of Judiciary from Executive) guide statutory governance reforms.',
    },
  ],
  importantFacts: [
    'Part IV (Articles 36–51) was borrowed from the Irish Constitution (1937), which had copied it from the Spanish Constitution; Dr. B.R. Ambedkar termed DPSPs a "novel feature" of the Indian Constitution, resembling the "Instrument of Instructions" in the GOI Act, 1935.',
    'Article 37 declares that DPSPs are non-justiciable yet "fundamental in the governance of the country" and imposes a constitutional duty on the State to apply them in law-making.',
    'Four Amendments modified Part IV: 42nd CAA 1976 (Arts 39(f), 39A, 43A, 48A), 44th CAA 1978 (Art 38(2)), 86th CAA 2002 (substituting Art 45 for early childhood care below age 6), and 97th CAA 2011 (Art 43B on co-operative societies).',
    'Part IVA (Article 51A) was added by the 42nd CAA 1976 on the Swaran Singh Committee’s recommendation with 10 Fundamental Duties; the 11th Duty—Article 51A(k)—was inserted by the 86th CAA 2002.',
    'Under Article 368 (as amended by the 24th CAA 1971), a Constitutional Amendment Bill requires no prior Presidential permission, cannot be resolved by a Joint Sitting (Art 108), and the President MUST give assent.',
    'Amendments altering federal features listed in the proviso to Article 368(2) require a Special Majority in each House of Parliament PLUS ratification by at least half of the State Legislatures by a simple majority.',
  ],
  sections: [
    {
      id: 'dpsp-intro',
      heading: '1. Philosophy & Constitutional Status of Directive Principles (Part IV)',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'dpsp-p1',
          text: 'Part IV of the Constitution (Articles 36 to 51) embodies the socio-economic ideals of a Welfare State. Inspired by the Irish Constitution and shaped by the Sapru Committee Report (1945)—which distinguished justiciable individual rights from non-justiciable social directives—DPSPs direct both the legislature and executive on the positive goals of governance.',
          keyPoint: true,
        },
        {
          id: 'dpsp-p2',
          text: 'Article 36 incorporates the same broad definition of "the State" as Article 12. Article 37 clarifies two legal propositions: DPSPs are not enforceable by any court (non-justiciable), yet they are "fundamental in the governance of the country" and the State has a moral-constitutional duty to apply them in making laws. Together with Part III, Granville Austin famously termed Parts III and IV the "Conscience of the Constitution".',
        },
      ],
    },
    {
      id: 'dpsp-classification',
      heading: '2. Classification of DPSPs & Constitutional Amendments to Part IV',
      kind: 'classification',
      paragraphs: [
        {
          id: 'dpsp-p3',
          text: 'Although the Constitution itself does not classify DPSPs into categories, scholars conventionally group Articles 38–51 into three ideological strands—Socialistic, Gandhian, and Liberal-Intellectual—reflecting the synthesis achieved in the Constituent Assembly.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'dpsp-classification-table',
            caption: 'Ideological Classification of Directive Principles (Articles 38–51)',
            headers: ['Category', 'Articles & Substantive Directives', 'Amendments'],
            rows: [
              [
                'Socialistic Principles',
                'Art 38(1): Social order for welfare & social/economic/political justice; Art 38(2): Minimize inequalities in income, status, facilities, opportunities; Art 39: Livelihood (a), equitable distribution of material resources (b), prevent concentration of wealth (c), equal pay for equal work (d), health of workers/children (e), healthy development of children (f); Art 39A: Equal justice & free legal aid; Art 41: Right to work, education & public assistance; Art 42: Just & humane work conditions & maternity relief; Art 43: Living wage & decent standard of life; Art 43A: Workers’ participation in management; Art 47: Raise nutrition & public health.',
                '42nd CAA 1976: modified 39(f), added 39A, 43A.\n44th CAA 1978: added 38(2).',
              ],
              [
                'Gandhian Principles',
                'Art 40: Organize Village Panchayats as units of self-government; Art 43: Promote cottage industries on individual or co-operative basis; Art 43B: Promote voluntary formation, autonomous functioning & democratic control of co-operative societies; Art 46: Promote educational & economic interests of SCs, STs & weaker sections; Art 47: Prohibit intoxicating drinks & drugs injurious to health; Art 48: Prohibit slaughter of cows, calves & milch/draught cattle.',
                '97th CAA 2011: added Art 43B.',
              ],
              [
                'Liberal-Intellectual Principles',
                'Art 44: Uniform Civil Code (UCC) throughout India; Art 45: Early childhood care & education for all children until age 6; Art 48: Organize agriculture & animal husbandry on modern scientific lines; Art 48A: Protect & improve environment and safeguard forests & wildlife; Art 49: Protect monuments & places of artistic/historic interest; Art 50: Separate judiciary from executive in public services; Art 51: Promote international peace & security, just relations, respect for international law & arbitration.',
                '42nd CAA 1976: added Art 48A.\n86th CAA 2002: substituted Art 45 (originally covered up to age 14).',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'dpsp-outside-implementation',
      heading: '3. Directives Outside Part IV & Statutory Implementation',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'dpsp-p4',
          text: 'Besides Part IV, three important non-justiciable constitutional directives sit elsewhere in the Constitution: Article 335 (Part XVI — claims of SCs and STs to services and posts consistently with maintenance of efficiency of administration), Article 350A (Part XVII — instruction in mother tongue at the primary stage for linguistic minorities), and Article 351 (Part XVII — directive for development of the Hindi language).',
        },
        {
          id: 'dpsp-p5',
          text: 'Over seven decades, Parliament and State Legislatures have operationalized most DPSPs through landmark enactments: Panchayati Raj (73rd & 74th CAAs — Art 40), Legal Services Authorities Act 1987 & NALSA (Art 39A), Minimum Wages Act, Equal Remuneration Act 1976 & Maternity Benefit Act (Arts 39(d), 42, 43), MGNREGA 2005 (Art 41), Criminal Procedure Code 1973 / BNSS separating judicial and executive magistrates (Art 50), Wildlife Protection Act 1972 & Environment Protection Act 1986 (Art 48A), and Zamindari Abolition & Land Ceiling Acts (Art 39(b)–(c)).',
        },
      ],
    },
    {
      id: 'dpsp-fr-conflict',
      heading: '4. Conflict & Harmony Between Fundamental Rights and DPSPs',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'dpsp-p6',
          text: 'Because Fundamental Rights are justiciable and DPSPs are non-justiciable, early state efforts to enact agrarian reforms and affirmative reservations collided with Articles 14, 19, and 31—triggering a three-decade constitutional dialogue between Parliament and the Supreme Court.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'dpsp-fr-conflict-timeline',
          title: 'Evolution of Fundamental Rights vs DPSP Jurisprudence',
          items: [
            {
              yearOrPeriod: '1951',
              event: 'State of Madras v. Champakam Dorairajan',
              significance:
                'SC held that in any conflict, Fundamental Rights prevail over DPSPs; DPSPs must run subsidiary to Part III. Prompted 1st Amendment Act, 1951 (Art 15(4)).',
            },
            {
              yearOrPeriod: '1967',
              event: 'I.C. Golaknath v. State of Punjab',
              significance:
                'SC ruled Parliament could NOT abridge Fundamental Rights even to implement DPSPs.',
            },
            {
              yearOrPeriod: '1971',
              event: '25th Constitutional Amendment Act (Article 31C)',
              significance:
                'Inserted Art 31C giving laws implementing Arts 39(b) & 39(c) primacy over Arts 14, 19, and 31, and barred judicial review of legislative declarations.',
            },
            {
              yearOrPeriod: '1973',
              event: 'Kesavananda Bharati v. State of Kerala',
              significance:
                'Upheld first part of Art 31C (primacy of 39(b)/(c) over Arts 14 & 19), but struck down the second part barring judicial review as violating Basic Structure.',
            },
            {
              yearOrPeriod: '1976',
              event: '42nd Constitutional Amendment Act',
              significance:
                'Expanded Art 31C to subordinate Arts 14, 19, and 31 to ALL Directive Principles in Part IV.',
            },
            {
              yearOrPeriod: '1980',
              event: 'Minerva Mills v. Union of India',
              significance:
                'Struck down the 42nd CAA expansion of Art 31C; declared Indian Constitution rests on the "bedrock of balance" between Part III and Part IV ("two wheels of a chariot").',
            },
          ],
        },
      ],
      callout: {
        title: 'Current Constitutional Position (Post-Minerva Mills & 2024 Clarification)',
        body: 'Fundamental Rights generally enjoy supremacy over DPSPs. However, Parliament can amend Fundamental Rights to implement DPSPs without violating Basic Structure, and laws genuinely giving effect to Article 39(b) and 39(c) retain Article 31C protection against Articles 14 and 19 (reaffirmed in Property Owners Association v. State of Maharashtra, 2024, which also clarified that private property is not automatically a "material resource of the community" under Art 39(b)).',
        variant: 'concept',
      },
    },
    {
      id: 'dpsp-duties',
      heading: '5. Fundamental Duties (Part IVA, Article 51A)',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'dpsp-p7',
          text: 'The original 1950 Constitution contained no Fundamental Duties. Inspired by the Constitution of the USSR and Japanese practice, Parliament enacted the 42nd Constitutional Amendment Act, 1976 inserting Part IVA (Article 51A) with 10 Fundamental Duties following the Sardar Swaran Singh Committee report. Later, the 86th Constitutional Amendment Act, 2002 added the 11th Duty—Article 51A(k)—requiring parents or guardians to provide opportunities for education to their child/ward aged 6 to 14 years.',
          keyPoint: true,
        },
        {
          id: 'dpsp-p8',
          text: 'Note that Parliament did NOT accept three Swaran Singh Committee recommendations: (1) imposing penalties/punishments for non-compliance with duties, (2) insulating such punitive laws from judicial review/FR challenge, and (3) making payment of taxes a Fundamental Duty.',
        },
      ],
      bulletPoints: [
        'Scope & Character: Fundamental Duties apply ONLY to Indian citizens (not foreigners), are non-justiciable directly, yet guide courts in testing the "reasonableness" of restrictions under Art 19 (Mohan Kumar Singhania 1992; AIIMS Students Union 2001).',
        'Eleven Duties under Article 51A: (a) abide by Constitution and respect ideals, institutions, National Flag & Anthem; (b) cherish noble ideals of freedom struggle; (c) uphold sovereignty, unity & integrity; (d) defend country & render national service when called; (e) promote harmony, common brotherhood & renounce practices derogatory to women’s dignity; (f) value & preserve rich heritage of composite culture; (g) protect natural environment (forests, lakes, rivers, wildlife) & have compassion for living creatures; (h) develop scientific temper, humanism & spirit of inquiry and reform; (i) safeguard public property & abjure violence; (j) strive towards excellence in all spheres; (k) parent/guardian duty for education of child aged 6–14.',
        'Justice J.S. Verma Committee (1999): Identified existing statutes operationalizing Fundamental Duties, including Prevention of Insults to National Honour Act 1971, Wildlife (Protection) Act 1972, Forest (Conservation) Act 1980, Protection of Civil Rights Act 1955, and Unlawful Activities (Prevention) Act 1967.',
      ],
    },
    {
      id: 'dpsp-amendment-types',
      heading: '6. Constitutional Amendment Architecture: Three Procedures (Article 368 & Simple Majority)',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'dpsp-p9',
          text: 'Part XX contains a single Article—Article 368—inspired by the South African Constitution, empowering Parliament in its constituent capacity to amend the Constitution by way of addition, variation, or repeal. While Article 368 lays down two special procedures, numerous constitutional articles authorize Parliament to modify specific provisions by ordinary Simple Majority—which Article 368(2) and specific Articles explicitly exclude from being treated as amendments "under Article 368".',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'dpsp-sub-simple',
          heading: 'Type 1: Simple Majority Outside Article 368 (>50% of Present & Voting)',
          paragraphs: [
            {
              id: 'dpsp-p10',
              text: 'Used for dynamic territorial, administrative, and institutional adjustments that do not disturb the core federal compact:',
            },
          ],
          bulletPoints: [
            'Admission/establishment of new states (Art 2) and alteration of areas, boundaries, or names of existing states (Art 3–4).',
            'Abolition or creation of Legislative Councils in States (Art 169).',
            'Second Schedule (emoluments/allowances), Fifth Schedule (Scheduled Areas), Sixth Schedule (Tribal Areas), Quorum in Parliament (Art 100), Parliamentary Privileges (Art 105), Official Languages (Part XVII), Citizenship acquisition/termination (Art 11), Delimitation of constituencies, and Union Territories administration (Art 239A).',
          ],
        },
        {
          id: 'dpsp-sub-special',
          heading: 'Type 2: Special Majority Under Article 368',
          paragraphs: [
            {
              id: 'dpsp-p11',
              text: 'Requires a majority of the total membership of each House (>50% of total sanctioned strength, irrespective of vacancies/absentees) AND a majority of not less than two-thirds of the members of that House present and voting. Applies to Fundamental Rights (Part III), Directive Principles (Part IV), and all provisions not falling in Types 1 or 3.',
            },
          ],
        },
        {
          id: 'dpsp-sub-federal',
          heading: 'Type 3: Special Majority + Ratification by Half the States (Proviso to Art 368(2))',
          paragraphs: [
            {
              id: 'dpsp-p12',
              text: 'For amendments affecting the federal structure, the Bill must pass both Houses by Special Majority AND be ratified by the Legislatures of at least one-half of the States by a Simple Majority before presentation to the President. No time limit is fixed for State ratification.',
            },
          ],
          bulletPoints: [
            'Election of the President and its manner (Articles 54 & 55).',
            'Extent of executive power of the Union and States (Articles 73 & 162).',
            'Supreme Court and High Courts (Chapter IV of Part V & Chapter V of Part VI) and High Courts for UTs (Article 241).',
            'Distribution of legislative powers between Union and States (Chapter I of Part XI) and any of the Lists in the Seventh Schedule.',
            'Goods and Services Tax Council (Article 279A — inserted by 101st CAA, 2016).',
            'Representation of States in Parliament (Fourth Schedule) and Article 368 itself.',
          ],
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'art368-procedure-flow',
          title: 'Step-by-Step Procedure for Constitutional Amendment under Article 368',
          steps: [
            {
              step: 1,
              title: 'Introduction in Either House of Parliament',
              detail:
                'Introduced as a Bill in Lok Sabha or Rajya Sabha by a Minister or Private Member; NO prior recommendation of the President is required; cannot be introduced in a State Legislature.',
            },
            {
              step: 2,
              title: 'Passage by Special Majority in Each House Separately',
              detail:
                'Must pass both Houses separately (>50% total strength + ≥2/3 present & voting). In case of deadlock, NO Joint Sitting (Art 108) is permissible.',
            },
            {
              step: 3,
              title: 'State Ratification (If Federal Provision Affected)',
              detail:
                'Ratification by ≥50% of State Legislatures via Simple Majority resolution; no time limit prescribed; once ratified by half, assent process proceeds.',
            },
            {
              step: 4,
              title: 'Mandatory Presidential Assent (24th CAA 1971)',
              detail:
                'President MUST give assent—cannot withhold assent or return the Bill for reconsideration.',
            },
            {
              step: 5,
              title: 'Enactment & Basic Structure Review',
              detail:
                'Becomes a Constitutional Amendment Act, though still subject to judicial review by the Supreme Court if it violates the Basic Structure.',
            },
          ],
        },
      ],
    },
    {
      id: 'dpsp-comparison',
      heading: '7. Comparative Matrix: Fundamental Rights vs DPSPs vs Fundamental Duties',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'dpsp-p13',
          text: 'Distinguishing the legal character, source, and enforceability of Parts III, IV, and IVA clarifies how Indian constitutionalism blends liberal liberty with social obligation.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'fr-dpsp-fd-comparison',
            caption: 'Comparison of Fundamental Rights, DPSPs, and Fundamental Duties',
            headers: ['Dimension', 'Fundamental Rights (Part III)', 'DPSPs (Part IV)', 'Fundamental Duties (Part IVA)'],
            rows: [
              ['Constitutional Source', 'USA (Bill of Rights)', 'Ireland (Directive Principles)', 'USSR (Constitution of Soviet Union)'],
              ['Nature', 'Primarily negative restraints on State', 'Positive socio-economic mandates to State', 'Civic & moral obligations of citizens'],
              ['Justiciability', 'Justiciable (Arts 32 & 226)', 'Non-justiciable (Art 37)', 'Non-justiciable directly (enforced only via statutes)'],
              ['Beneficiaries / Bearers', 'Citizens (15,16,19,29,30) & all persons (others)', 'State (Union, States, local bodies)', 'ONLY Citizens of India'],
              ['Aim', 'Political democracy', 'Social & economic democracy (Welfare State)', 'Responsible citizenship & national unity'],
            ],
          },
        },
      ],
    },
    {
      id: 'dpsp-challenges',
      heading: '8. Debates & Limitations of DPSPs, Duties & Article 368',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'dpsp-p14',
          text: 'Constitutional commentators and commissions (including NCRWC, 2002) have identified structural gaps across these three pillars.',
        },
      ],
      bulletPoints: [
        'DPSPs Criticism: Dismissed by K.T. Shah as "a cheque on a bank payable at the convenience of the bank" and by T.T. Krishnamachari as a "veritable dustbin of sentiments"; recurring political debate over Uniform Civil Code (Art 44) and asymmetric implementation of prohibition (Art 47) or panchayat fiscal devolution (Art 40).',
        'Fundamental Duties Gaps: Absence of important duties such as voting, tax compliance, and family planning; lack of public awareness despite Verma Committee’s recommendations.',
        'Article 368 Critiques: State Legislatures cannot initiate constitutional amendments (unlike the US, where 2/3 of States can trigger a convention); no national referendum mechanism; no constitutional timeframe for States to ratify federal amendments; and absence of explicit distinction between constituent and legislative process on Money Bill overlaps.',
      ],
    },
    {
      id: 'dpsp-exam',
      heading: '9. Exam Relevance & High-Yield Traps (Prelims & Mains)',
      kind: 'exam-relevance',
      paragraphs: [
        {
          id: 'dpsp-p15',
          text: 'Prelims tests exact Amendment–Article pairings (42nd vs 44th vs 86th vs 97th CAA) and the exact list of provisions requiring State ratification under Article 368(2). Mains GS II frequently explores Article 44 (UCC), environmental constitutionalism (Arts 48A & 51A(g)), and Basic Structure constraints on Article 368.',
        },
      ],
      callout: {
        title: 'Must-Remember Prelims Traps',
        body: '1) Art 38(2) was added by the 44th CAA 1978 (NOT 42nd CAA!). 2) Art 45 originally covered ages up to 14; the 86th CAA 2002 shifted 6–14 to Art 21A, changed Art 45 to ages 0–6, and added Art 51A(k). 3) Fundamental Duties apply ONLY to citizens, NOT foreigners. 4) Abolition/creation of a State Legislative Council (Art 169) and altering State boundaries (Art 3) require ONLY Simple Majority—NOT Art 368 special majority!',
        variant: 'exam-tip',
      },
    },
    {
      id: 'dpsp-summary',
      heading: '10. Quick Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'dpsp-p16',
          text: 'Consolidate Parts IV, IVA, and XX at a glance:',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'DPSP Amendments: 42nd (39(f), 39A, 43A, 48A) | 44th (38(2)) | 86th (Art 45 0–6 yrs) | 97th (Art 43B cooperatives).',
        'FR–DPSP Jurisprudence: Champakam Dorairajan (1951) -> Golaknath (1967) -> 25th CAA Art 31C (1971) -> Kesavananda (1973) -> Minerva Mills (1980: harmony is Basic Structure).',
        'Fundamental Duties (Art 51A): 42nd CAA (Swaran Singh Committee -> 10 duties) + 86th CAA (51A(k) -> 11th duty); Verma Committee (1999) mapped statutory enforcement.',
        'Article 368: Simple Majority (outside 368) vs Special Majority (FRs/DPSPs) vs Special Majority + 50% State Ratification (Federal clauses + GST Council Art 279A); No joint sitting; Mandatory Presidential assent (24th CAA).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-dpsp-coi',
      title: 'The Constitution of India — Parts IV, IVA, and XX',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Directive Principles (Arts 36–51), Fundamental Duties (Art 51A), Amendment (Art 368)',
      url: 'https://legislative.gov.in/constitution-of-india/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-dpsp-ncert',
      title: 'Indian Constitution at Work (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 2 (Rights & DPSPs) & Chapter 9 (Constitution as a Living Document)',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-dpsp-ncrwc',
      title: 'Report of the National Commission to Review the Working of the Constitution (NCRWC)',
      institution: 'Ministry of Law, Justice and Company Affairs, Government of India',
      chapterOrDocument: 'Chapter 3 (Fundamental Rights, Directive Principles and Fundamental Duties)',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-pol-dpsp-1',
      topicId: 'pol-dpsp-duties-amendment',
      subjectId: 'polity',
      question:
        'Which of the following Directive Principles of State Policy was inserted by the 44th Constitutional Amendment Act, 1978 rather than the 42nd Constitutional Amendment Act, 1976?',
      options: [
        'Article 39A (Equal justice and free legal aid)',
        'Article 38(2) (Minimizing inequalities in income, status, facilities, and opportunities)',
        'Article 43A (Participation of workers in management of industries)',
        'Article 48A (Protection and improvement of environment and safeguarding forests and wildlife)',
      ],
      correctIndex: 1,
      explanation:
        'The 44th Constitutional Amendment Act, 1978 inserted Article 38(2) directing the State to strive to minimize inequalities in income and eliminate inequalities in status, facilities, and opportunities. Articles 39A, 43A, and 48A (along with modified 39(f)) were added by the 42nd CAA 1976.',
      incorrectOptionExplanations: {
        0: 'Article 39A was inserted by the 42nd Constitutional Amendment Act, 1976.',
        2: 'Article 43A was inserted by the 42nd Constitutional Amendment Act, 1976.',
        3: 'Article 48A was inserted by the 42nd Constitutional Amendment Act, 1976.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-dpsp-2',
      topicId: 'pol-dpsp-duties-amendment',
      subjectId: 'polity',
      question:
        'Consider the following statements regarding Fundamental Duties under Article 51A:\n1. They are enforceable against both Indian citizens and resident foreign nationals.\n2. The 86th Constitutional Amendment Act, 2002 added the eleventh Fundamental Duty under Article 51A(k).\n3. Following the Swaran Singh Committee’s recommendations, Parliament made non-compliance with Fundamental Duties punishable by fine.\nWhich of the statements given above is/are correct?',
      options: ['2 only', '1 and 2 only', '2 and 3 only', '1, 2 and 3'],
      correctIndex: 0,
      explanation:
        'Only Statement 2 is correct. Fundamental Duties apply exclusively to Indian citizens (not foreigners), and Parliament did NOT accept the Swaran Singh Committee’s recommendation to impose penalties or punishments directly in Article 51A.',
      incorrectOptionExplanations: {
        1: 'Statement 1 is incorrect because Article 51A begins "It shall be the duty of every citizen of India" and does not apply to foreigners.',
        2: 'Statement 3 is incorrect: the Swaran Singh Committee suggested penalties, but Parliament rejected that proposal while enacting the 42nd Amendment.',
        3: 'Both Statements 1 and 3 are incorrect; only Statement 2 is valid.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-dpsp-3',
      topicId: 'pol-dpsp-duties-amendment',
      subjectId: 'polity',
      question:
        'Which of the following constitutional amendments requires BOTH a Special Majority in Parliament AND ratification by at least half of the State Legislatures under Article 368(2)?',
      options: [
        'Creation or abolition of a Legislative Council in a State under Article 169',
        'Alteration of the boundary or name of an existing State under Article 3',
        'Amendment to the Representation of States in Parliament (Fourth Schedule) or Article 279A (GST Council)',
        'Amendment to Fundamental Rights under Part III of the Constitution',
      ],
      correctIndex: 2,
      explanation:
        'Changes to the Fourth Schedule (Representation of States in Rajya Sabha), Seventh Schedule Lists, GST Council (Art 279A), Presidential election, or Union/State Judiciary fall under the proviso to Article 368(2), requiring Special Majority in Parliament plus ratification by ≥50% of State Legislatures.',
      incorrectOptionExplanations: {
        0: 'Creation or abolition of a State Legislative Council under Article 169 requires only a Simple Majority in Parliament (after a Special Majority resolution of that State Assembly).',
        1: 'Alteration of State boundaries/names under Article 3–4 requires only a Simple Majority in Parliament and is outside Article 368.',
        3: 'Amending Part III (Fundamental Rights) requires Special Majority in each House of Parliament, without requiring State ratification.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-dpsp-4',
      topicId: 'pol-dpsp-duties-amendment',
      subjectId: 'polity',
      question:
        'Which of the following procedural rules accurately applies to a Constitutional Amendment Bill introduced under Article 368?',
      options: [
        'It can be introduced only in the Lok Sabha and only by a Union Minister.',
        'It requires the prior recommendation of the President before introduction.',
        'If there is a disagreement between the two Houses, the President can summon a Joint Sitting under Article 108.',
        'After being passed in accordance with Article 368, the President is constitutionally bound to give assent to the Bill.',
      ],
      correctIndex: 3,
      explanation:
        'Following the 24th Constitutional Amendment Act, 1971, Article 368(2) mandates that when presented, the President "shall give his assent" to a Constitutional Amendment Bill—leaving no pocket or suspensive veto.',
      incorrectOptionExplanations: {
        0: 'It can be introduced in EITHER House of Parliament, and by EITHER a Minister or a Private Member.',
        1: 'No prior recommendation of the President is required to introduce a Constitutional Amendment Bill under Article 368.',
        2: 'Joint Sitting under Article 108 is NOT available for Constitutional Amendment Bills; each House must pass the Bill separately.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-dpsp-5',
      topicId: 'pol-dpsp-duties-amendment',
      subjectId: 'polity',
      question:
        'Under the Constitution of India, which of the following directives appears OUTSIDE Part IV (Directive Principles of State Policy)?',
      options: [
        'Separation of the Judiciary from the Executive in the public services of the State',
        'Provision of facilities for instruction in mother-tongue at the primary stage to children belonging to linguistic minority groups',
        'Promotion of international peace and security',
        'Equal justice and free legal aid to the poor',
      ],
      correctIndex: 1,
      explanation:
        'Instruction in mother-tongue at the primary stage for linguistic minorities is provided under Article 350A (Part XVII — Official Language), outside Part IV. Articles 50, 51, and 39A are inside Part IV.',
      incorrectOptionExplanations: {
        0: 'Separation of Judiciary from Executive is Article 50 inside Part IV.',
        2: 'Promotion of international peace and security is Article 51 inside Part IV.',
        3: 'Equal justice and free legal aid is Article 39A inside Part IV.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default polDpspDutiesAmendment;
