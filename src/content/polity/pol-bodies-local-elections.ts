import type { StudyTopic } from '../../types/content';

export const polBodiesLocalElections: StudyTopic = {
  id: 'pol-bodies-local-elections',
  subjectId: 'polity',
  unitId: 'pol-u2',
  unitTitle: 'Organs of Government, Federalism & Institutions',
  chapterId: 'pol-c9',
  chapterTitle: 'Constitutional/Statutory Bodies, Local Government & Elections',
  title: 'Constitutional & Statutory Bodies, Local Self-Government & Electoral System',
  description:
    'Exhaustive study of Constitutional Bodies (ECI Art 324, CAG Art 148, UPSC/SPSC Arts 315–323, Finance Commission Art 280, NCSC/NCST/NCBC Arts 338–338B, Linguistic Minorities Art 350B), Key Statutory Bodies (NHRC, CVC, CIC, Lokpal), 73rd & 74th Constitutional Amendments, PESA 1996, and India’s Electoral System (RPA 1950/1951, Delimitation, Electoral Bonds verdict).',
  syllabusMapping: ['upsc-gs2-pol-parliament'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'intermediate',
  estimatedMinutes: 54,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'governance',
      rationale:
        'RTI/CIC, CVC, Lokpal & Lokayuktas, CAG social/performance audits, and decentralized Panchayati Raj service delivery sit at the heart of Governance.',
    },
    {
      subjectId: 'economics',
      rationale:
        'Finance Commission (Art 280) and State Finance Commissions (Arts 243I/243Y) govern intergovernmental fiscal transfers down to the third tier.',
    },
  ],
  importantFacts: [
    'Members of a State Public Service Commission (SPSC) are appointed by the Governor, but can be removed ONLY by the President after an inquiry by the Supreme Court under Article 317 (the Governor has NO power to remove an SPSC member).',
    'Under the Chief Election Commissioner and Other Election Commissioners (Appointment, Conditions of Service and Term of Office) Act, 2023 (enacted after Anoop Baranwal v. Union of India, 2023), the CEC and ECs are appointed by the President on the recommendation of a Selection Committee comprising the Prime Minister, Leader of Opposition in Lok Sabha, and a Union Cabinet Minister nominated by the PM.',
    'In Association for Democratic Reforms v. Union of India (2024), a 5-judge Constitution Bench unanimously struck down the Electoral Bonds Scheme (2018) and related amendments to the RPA 1951, Companies Act 2013, and Income Tax Act as violating voters’ Right to Information under Article 19(1)(a).',
    'The 73rd Constitutional Amendment Act, 1992 (Part IX, Arts 243–243O, 11th Schedule with 29 subjects, effective 24 April 1993) and 74th CAA, 1992 (Part IXA, Arts 243P–243ZG, 12th Schedule with 18 subjects, effective 1 June 1993) gave constitutional status to Rural and Urban Local Self-Government.',
    'The PESA Act, 1996 (Provisions of the Panchayats (Extension to the Scheduled Areas) Act) extends Part IX to Fifth Schedule tribal areas across 10 States, vesting ownership of minor forest produce, land alienation prevention, and social-sector consultation in the Gram Sabha.',
    'The 102nd Constitutional Amendment Act, 2018 accorded constitutional status to the National Commission for Backward Classes (NCBC) under Article 338B (later clarified by the 105th CAA, 2021 restoring States’ power to maintain their own SEBC/OBC lists).',
  ],
  sections: [
    {
      id: 'bod-intro',
      heading: '1. Institutional Architecture: Constitutional, Statutory & Decentralized Bodies',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'bod-p1',
          text: 'Beyond the three classical branches of government, the Indian Constitution embeds independent referee and accountability institutions—Election Commission (Art 324), Comptroller and Auditor General (Arts 148–151), Public Service Commissions (Arts 315–323), Finance Commission (Art 280), and Commissions for SCs, STs, BCs, and Linguistic Minorities (Arts 338–338B, 350B). Parliament has supplemented them with statutory watchdogs (NHRC, CVC, CIC, Lokpal).',
          keyPoint: true,
        },
        {
          id: 'bod-p2',
          text: 'At the grassroots, India’s 1992 constitutional amendments transformed a two-tier federation into a three-tier federal democracy by institutionalizing Panchayati Raj Institutions (PRIs) and Urban Local Bodies (ULBs) across more than 2.6 lakh rural and urban local governments.',
        },
      ],
    },
    {
      id: 'bod-eci',
      heading: '2. Election Commission of India (Art 324) & Recent Legal Shifts',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bod-p3',
          text: 'Article 324 vests superintendence, direction, and control of elections to Parliament, State Legislatures, and offices of President and Vice-President in the Election Commission of India (ECI)—NOT local body elections, which are conducted by State Election Commissions under Arts 243K & 243ZA. Since October 1993, ECI has operated as a 3-member body (1 Chief Election Commissioner + 2 Election Commissioners) enjoying equal voting power (decision by majority; T.N. Seshan case 1995).',
        },
        {
          id: 'bod-p4',
          text: 'Tenure, Removal & 2023 Selection Law: 6 years or age 65 (whichever earlier). Crucially, the CEC enjoys removal protection identical to a Supreme Court judge, whereas other ECs/Regional Commissioners can be removed only on the CEC’s recommendation. Following Anoop Baranwal v. Union of India (2023)—which temporarily instituted a PM + LoP + CJI panel—Parliament enacted the CEC and Other Election Commissioners Act, 2023 establishing a Search Committee (Cabinet Secretary + 2 Secretaries) and a Selection Committee (PM + LoP in LS + a Union Cabinet Minister).',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Constitutional Electoral Guarantees: Art 325 (single general electoral roll—no religion/race/caste/sex exclusion); Art 326 (universal adult suffrage—lowered from 21 to 18 by 61st CAA 1988); Art 329 (bars courts from interfering in delimitation or ongoing elections except via an Election Petition after results).',
        'Key Functions: Delimitation, electoral rolls, party recognition & symbol allotment (Para 15 of Election Symbols Order 1968), enforcing Model Code of Conduct (non-statutory consensus code), VVPATs & EVMs, and advising President/Governor on MP/MLA disqualifications (Arts 103 & 192).',
      ],
    },
    {
      id: 'bod-cag-fc-upsc',
      heading: '3. CAG (Arts 148–151), Finance Commission (Art 280) & UPSC/SPSC (Arts 315–323)',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bod-p5',
          text: 'Comptroller and Auditor General (Arts 148–151): Called by Dr. Ambedkar "the most important officer under the Constitution" ("guardian of the public purse"), CAG audits ALL receipts and expenditure of the Union and States (Consolidated Funds, Contingency Funds, Public Accounts), Government companies (under Companies Act), and bodies substantially financed from public revenue. Tenure: 6 years or age 65; removed like an SC judge; ineligible for ANY further Central/State government office after retirement. Note: Unlike Britain’s CAG, India’s CAG is purely an auditor (not a "comptroller" blocking treasury withdrawals before spending). CAG submits 3 reports to the President/Governor (Appropriation, Finance, and Public Undertakings accounts), examined by the PAC.',
        },
        {
          id: 'bod-p6',
          text: 'Finance Commission (Art 280): Quasi-judicial body constituted every 5 years (or earlier) by the President—1 Chairperson + 4 members (Finance Commission Act 1951 qualifications). Recommends vertical tax devolution (41% under 15th FC), horizontal criteria across States, Art 275 grants-in-aid, and measures to augment State Consolidated Funds for Panchayats/Municipalities based on SFC reports. The 16th Finance Commission (constituted Dec 2023, chaired by Dr. Arvind Panagariya) covers 2026–2031.',
        },
        {
          id: 'bod-p7',
          text: 'UPSC, SPSC & JPSC (Arts 315–323): UPSC (Union) and SPSCs (States) are "watchdogs of the merit system" (advisory on recruitment, disciplinary matters, transfers—consultations directory, not mandatory per Art 320). JPSC (for two+ States) is statutory, created by Parliament on State Legislatures’ request, with members appointed by the President. Tenure: 6 yrs / 65 yrs (UPSC); 6 yrs / 62 yrs (SPSC/JPSC). Critically, SPSC members are appointed by the Governor (suspended by Governor during inquiry), but removed ONLY by the President on SC inquiry for misbehaviour (Art 317).',
        },
      ],
    },
    {
      id: 'bod-commissions-statutory',
      heading: '4. National Commissions (Arts 338–338B, 350B) & Key Statutory Watchdogs',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bod-p8',
          text: 'Social justice commissions evolved from a single Commissioner under Art 338 -> multi-member NCSC/ST (65th CAA 1990) -> separate NCSC (Art 338) and NCST (Art 338A) via 89th CAA 2003 -> constitutional NCBC (Art 338B) via 102nd CAA 2018. Meanwhile, Special Officer for Linguistic Minorities (Art 350B) was added by the 7th CAA 1956. All enjoy civil-court powers while investigating complaints.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'bodies-master-table',
            caption: 'Master Reference: Constitutional vs Key Statutory Bodies of India',
            headers: ['Body', 'Basis & Year', 'Composition, Tenure & Removal / Reappointment'],
            rows: [
              ['ECI', 'Constitutional (Art 324)', 'CEC + ECs; 6/65 yrs; CEC removed like SC Judge; 2023 Act PM+LoP+Minister panel.'],
              ['CAG', 'Constitutional (Arts 148–151)', 'Single head; 6/65 yrs; removed like SC Judge; barred from post-retirement govt office.'],
              ['UPSC / SPSC', 'Constitutional (Arts 315–323)', 'UPSC: President appoints/removes, 6/65. SPSC: Governor appoints, ONLY President removes (Art 317), 6/62.'],
              ['Finance Commission', 'Constitutional (Art 280)', 'Chair + 4 members appointed by President every 5 yrs; quasi-judicial advisory body.'],
              ['NCSC / NCST / NCBC', 'Constitutional (Arts 338, 338A, 338B)', 'Chair + Vice-Chair + 3 members each; 3-yr tenure; civil-court powers; reports laid before Parliament.'],
              ['NHRC', 'Statutory (PHRA 1993 + 2019 Amend.)', 'Chair (retired CJI OR SC Judge) + 5 members; 3/70 yrs; 6-member selection panel headed by PM.'],
              ['CVC', 'Statutory (2003 Act; Santhanam Comm.)', 'CVC + ≤2 VCs; 4/65 yrs; selected by PM + Home Minister + LoP; barred from govt reappointment.'],
              ['CIC', 'Statutory (RTI Act 2005 + 2019 Amend.)', 'CIC + ≤10 ICs; tenure/salaries prescribed by Centre (3 yrs notified under 2019 Rules); max age 65.'],
              ['Lokpal', 'Statutory (2013 Act)', 'Chair (CJI/SC Judge/eminent) + ≤8 members (≥50% judicial; ≥50% SC/ST/OBC/Minority/Women); 5/70 yrs; PM+Speaker+LoP+CJI+eminent jurist panel.'],
            ],
          },
        },
      ],
    },
    {
      id: 'bod-local-history',
      heading: '5. Evolution of Local Self-Government & Constitutionalization (1957–1993)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'bod-p9',
          text: 'Operationalizing Article 40 (Gandhian DPSP), independent India launched Community Development Programme (1952) and National Extension Service (1953), followed by six landmark committees culminating in the 73rd and 74th Constitutional Amendments (1992).',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'local-govt-committees-timeline',
          title: 'Committees & Constitutionalization of Local Self-Government',
          items: [
            {
              yearOrPeriod: '1957–1959',
              event: 'Balwantrai Mehta Committee & Nagaur Launch',
              significance:
                'Recommended 3-tier "democratic decentralization" (Gram Panchayat, Panchayat Samiti, Zila Parishad). Rajasthan became first state to launch PRIs (Nagaur, 2 Oct 1959), followed by Andhra Pradesh.',
            },
            {
              yearOrPeriod: '1977–1978',
              event: 'Ashok Mehta Committee',
              significance:
                'Recommended 2-tier system (Zila Parishad + Mandal Panchayat), open participation of political parties, and constitutional recognition.',
            },
            {
              yearOrPeriod: '1985–1988',
              event: 'G.V.K. Rao (1985), L.M. Singhvi (1986), Thungon & Gadgil (1988)',
              significance:
                'G.V.K. Rao warned of "grass without roots" bureaucratization; L.M. Singhvi first strongly urged constitutional status and Nyaya Panchayats.',
            },
            {
              yearOrPeriod: '1992–1993',
              event: '73rd & 74th Constitutional Amendment Acts',
              significance:
                '73rd CAA (Part IX, 11th Schedule, effective 24 April 1993 — National Panchayati Raj Day) & 74th CAA (Part IXA, 12th Schedule, effective 1 June 1993).',
            },
            {
              yearOrPeriod: '1996',
              event: 'PESA Act (Bhuria Committee)',
              significance:
                'Extended Part IX with tribal self-rule modifications to Fifth Schedule areas across 10 States.',
            },
          ],
        },
      ],
    },
    {
      id: 'bod-73rd-pesa',
      heading: '6. 73rd Amendment Act (Panchayats) & PESA Act, 1996',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'bod-p10',
          text: 'Part IX (Articles 243–243O) establishes a uniform 3-tier Panchayati Raj architecture (Village, Intermediate/Block, and District levels—with States under 20 lakh population permitted to omit the intermediate tier under Art 243B). At the base sits the Gram Sabha (Art 243A)—all registered voters in the village panchayat area.',
          keyPoint: true,
        },
        {
          id: 'bod-p11',
          text: 'Under PESA Act, 1996, in Fifth Schedule areas of 10 States, State legislation must align with customary tribal law: Gram Sabha must be consulted before land acquisition/rehabilitation and owns minor forest produce, controls minor water bodies, regulates moneylending/intoxicants, and approves local plans/beneficiaries.',
        },
      ],
      bulletPoints: [
        'Compulsory Provisions of 73rd CAA: Gram Sabha (243A); 3-tier structure (except <20 lakh); direct election to ALL seats at all 3 levels; indirect election of Chairperson at Block & District levels; minimum age 21 years; reservation for SC/ST proportional to population; ≥1/3rd reservation for Women (including chairperson seats; 20+ States raised it to 50%); fixed 5-year term & fresh elections within 6 months of dissolution; State Election Commission (243K); State Finance Commission every 5 years (243I).',
        'Voluntary Provisions (State Discretion): Representation of MPs/MLAs/MLCs in Panchayats; OBC reservation; mode of election of Village Panchayat Chairperson; devolution of 29 Eleventh Schedule functions & taxation powers (Art 243G/243H).',
        'Exclusions (Art 243M): Part IX does NOT apply to Nagaland, Meghalaya, Mizoram, Sixth Schedule tribal areas, Hill areas of Manipur with District Councils, and Darjeeling Gorkha Hill Council area (though Parliament extended it to 5th Schedule via PESA 1996).',
      ],
    },
    {
      id: 'bod-74th-comparison',
      heading: '7. 74th Amendment Act (Municipalities) & Local Governance Comparison',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'bod-p12',
          text: 'Part IXA (Articles 243P–243ZG) constitutionalizes three categories of Urban Local Bodies under Article 243Q: Nagar Panchayat (transitional rural-to-urban area), Municipal Council (smaller urban area), and Municipal Corporation (larger urban area). Wards Committees must be constituted in municipalities with population ≥3 lakh (Art 243S). Both PRIs and ULBs share the same State Election Commission (Art 243K/243ZA) and State Finance Commission (Art 243I/243Y).',
        },
        {
          id: 'bod-p13',
          text: 'Spatial Planning Committees: Article 243ZD mandates a District Planning Committee (DPC) in every district to consolidate Panchayat and Municipality plans (4/5th of members elected by and from District Panchayat and Municipal members); Article 243ZE mandates a Metropolitan Planning Committee (MPC) in metropolitan areas (population ≥10 lakh, 2/3rd elected by and from municipal members and panchayat chairpersons).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'pri-vs-ulb-table',
            caption: '73rd CAA (Panchayats) vs 74th CAA (Municipalities)',
            headers: ['Dimension', '73rd Amendment (Part IX)', '74th Amendment (Part IXA)'],
            rows: [
              ['Articles & Schedule', 'Arts 243–243O; 11th Schedule (29 functional items)', 'Arts 243P–243ZG; 12th Schedule (18 functional items)'],
              ['Tiers / Types', 'Gram Panchayat, Panchayat Samiti, Zila Parishad (3 tiers)', 'Nagar Panchayat, Municipal Council, Municipal Corporation'],
              ['Minimum Age & Term', '21 years; 5-year term (6-month election on dissolution)', '21 years; 5-year term (6-month election on dissolution)'],
              ['Reservations', 'SC/ST proportional to population; ≥1/3rd Women; OBC voluntary', 'SC/ST proportional to population; ≥1/3rd Women; OBC voluntary'],
              ['Planning Bodies', 'District Planning Committee (Art 243ZD — 4/5th elected)', 'Metropolitan Planning Committee (Art 243ZE — 2/3rd elected)'],
              ['Independent Commissions', 'State Election Commission (243K) & State Finance Commission (243I)', 'Shared SEC (243ZA) & SFC (243Y)'],
            ],
          },
        },
      ],
    },
    {
      id: 'bod-elections',
      heading: '8. Electoral System, RPA 1950 & 1951, Delimitation & Electoral Reforms',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'bod-p14',
          text: 'India employs First-Past-The-Post (FPTP) plurality voting for Lok Sabha, State Assemblies, and local bodies, and Proportional Representation with Single Transferable Vote (PR-STV) for President, Vice-President, Rajya Sabha, and Legislative Councils. Two foundational statutes govern elections: Representation of the People Act, 1950 (allocation of seats, delimitation, voter registration/electoral rolls) and Representation of the People Act, 1951 (actual conduct of elections, candidate qualifications/disqualifications, political party registration under Sec 29A, corrupt practices under Sec 123, and Election Petitions before High Courts).',
        },
        {
          id: 'bod-p15',
          text: 'Delimitation Commission (Article 82 & 170): Statutory independent body (SC retired/serving Judge + CEC + State EC; orders have force of law and cannot be questioned in any court) constituted 4 times: 1952, 1963, 1973, and 2002 (2001 Census boundaries without changing state seat totals per 84th & 87th CAAs).',
        },
      ],
      bulletPoints: [
        'Landmark Electoral Reforms & Judgments: 61st CAA 1988 (voting age 21 -> 18); NOTA (PUCL v. Union of India 2013); VVPAT roll-out (Subramanian Swamy 2013); Mandatory criminal/asset/educational disclosure (ADR 2002 & PUCL 2003); Immediate disqualification on ≥2-yr conviction (Lily Thomas 2013); Electoral Bonds invalidated (ADR v. Union of India 2024); Committee on Simultaneous Elections (Ram Nath Kovind High-Level Committee, 2024).',
        'Reform Committees: Tarkunde (1974), Dinesh Goswami (1990 — state funding in kind, EVMs), Indrajit Gupta (1998 — partial state funding), Law Commission 170th & 255th Reports.',
      ],
    },
    {
      id: 'bod-challenges',
      heading: '9. Grassroots & Institutional Challenges',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'bod-p16',
          text: 'Both oversight bodies and third-tier governments confront persistent operational constraints.',
        },
      ],
      bulletPoints: [
        'The "3Fs" Deficit in Local Government: Most States have devolved functions on paper without commensurate Funds (own tax revenues <10% of municipal/panchayat budgets; delayed SFC constitution/action-taken reports) and Functionaries (dual loyalty of state-deputed staff), alongside parallel parastatal agencies and "Sarpanch Pati" proxy governance.',
        'Oversight Independence Concerns: Removal of CJI from ECI Selection Panel (2023 Act), executive discretion over CIC tenure/pay (RTI Amendment 2019), "caged parrot" critiques of investigating agencies, and non-binding advisory status of NHRC ("toothless tiger" critique due to 1-year limitation & military exclusion).',
        'Electoral System Challenges: Rising criminalization of politics (~46% MPs in 18th Lok Sabha facing declared cases per ADR), opaque campaign financing post-Electoral Bonds, paid news/social media disinformation, and FPTP vote-seat disproportionality.',
      ],
    },
    {
      id: 'bod-exam',
      heading: '10. Exam Relevance & High-Yield Prelims Traps',
      kind: 'exam-relevance',
      paragraphs: [
        {
          id: 'bod-p17',
          text: 'Prelims routinely pairs Constitutional vs Statutory bodies, 73rd CAA compulsory vs voluntary provisions, DPC vs MPC elected ratios, and SPSC/CAG removal/reappointment rules.',
        },
      ],
      callout: {
        title: 'Must-Remember Prelims Traps',
        body: '1) SPSC members are appointed by Governor, removed ONLY by President after SC inquiry (Art 317). 2) CAG audits receipts & expenditure AFTER spend (not pre-audit comptroller) and is barred from ANY further govt office; UPSC Chair/members also face post-retirement bars. 3) 73rd CAA: OBC reservation & MP/MLA membership are VOLUNTARY; 1/3 women reservation, SC/ST quota, 21-yr age, SEC, SFC, 5-yr term are COMPULSORY. 4) DPC = 4/5th elected (Art 243ZD); MPC = 2/3rd elected (Art 243ZE). 5) Electoral rolls & delimitation = RPA 1950; Election Petitions & party registration = RPA 1951.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'bod-summary',
      heading: '11. Quick Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bod-p18',
          text: 'Rapid recap of Bodies, Local Government & Elections:',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Constitutional Watchdogs: ECI (Art 324, 2023 Selection Act), CAG (Arts 148–151, 6/65), Finance Commission (Art 280, 16th FC), UPSC/SPSC (Arts 315–323), NCSC/NCST/NCBC (Arts 338/338A/338B), Linguistic Minorities (Art 350B).',
        'Statutory Bodies: NHRC (PHRA 1993/2019, 3/70), CVC (2003 Act, 4/65), CIC (RTI 2005/2019), Lokpal (2013 Act, 5/70).',
        'Local Govt: 73rd CAA (Part IX, 11th Sch 29 items, 24 Apr 1993) + PESA 1996 (10 States); 74th CAA (Part IXA, 12th Sch 18 items, 1 Jun 1993); DPC (4/5) & MPC (2/3); SEC & SFC.',
        'Elections: RPA 1950 vs 1951; Art 325/326/329; Delimitation (4 times, frozen till post-2026); Electoral Bonds struck down (ADR 2024).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-bod-coi',
      title: 'The Constitution of India — Parts IX, IXA, XIV, XV & XVI',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Panchayats, Municipalities, Public Service Commissions, Elections & Special Commissions',
      url: 'https://legislative.gov.in/constitution-of-india/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-bod-ncert',
      title: 'Indian Constitution at Work (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 3 (Election and Representation) & Chapter 8 (Local Governments)',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-bod-eci',
      title: 'Election Commission of India — Compendium of Election Laws & Electoral Reforms',
      institution: 'Election Commission of India',
      chapterOrDocument: 'Representation of the People Acts (1950 & 1951) and Constitutional Mandate (Art 324)',
      url: 'https://www.eci.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-pol-bod-1',
      topicId: 'pol-bodies-local-elections',
      subjectId: 'polity',
      question:
        'With reference to a State Public Service Commission (SPSC) under Articles 315–323 of the Constitution, which statement is accurate?',
      options: [
        'Its Chairperson and members are appointed by the Governor and removed by the Governor on a resolution of the State Legislative Assembly.',
        'Its Chairperson and members are appointed by the President and removed by the Governor.',
        'Its Chairperson and members are appointed by the Governor, but can be removed only by the President after an inquiry by the Supreme Court under Article 317.',
        'Its members hold office for a term of 6 years or until they attain the age of 65 years.',
      ],
      correctIndex: 2,
      explanation:
        'Under Articles 316 and 317, the Chairperson and members of an SPSC are appointed by the Governor (who may suspend them during an inquiry), but they can be removed ONLY by the President on the ground of misbehaviour after an inquiry by the Supreme Court (or directly by the President for insolvency, outside employment, or infirmity).',
      incorrectOptionExplanations: {
        0: 'The Governor has NO constitutional power to remove SPSC members.',
        1: 'The President appoints UPSC and Joint PSC members; SPSC members are appointed by the Governor and removed by the President.',
        3: 'The retirement age for SPSC members is 62 years (65 years applies to UPSC).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-bod-2',
      topicId: 'pol-bodies-local-elections',
      subjectId: 'polity',
      question:
        'Which of the following are COMPULSORY provisions under the 73rd Constitutional Amendment Act, 1992 (Part IX)?\n1. Reservation of seats for Scheduled Castes and Scheduled Tribes in proportion to their population\n2. Reservation of seats for Backward Classes (OBCs)\n3. Constitution of a State Finance Commission every five years\n4. Minimum age of 21 years for contesting Panchayat elections',
      options: ['1 and 3 only', '1, 3 and 4 only', '2, 3 and 4 only', '1, 2, 3 and 4'],
      correctIndex: 1,
      explanation:
        'SC/ST proportional reservation (Art 243D), ≥1/3rd women reservation, State Finance Commission (Art 243I), State Election Commission (Art 243K), and minimum contesting age of 21 years (Art 243F) are COMPULSORY provisions. Providing reservation for Backward Classes (Art 243D(6)) is VOLUNTARY at State Legislature discretion.',
      incorrectOptionExplanations: {
        0: 'Minimum age of 21 years (Item 4) is also a mandatory constitutional norm under Article 243F.',
        2: 'OBC reservation (Item 2) is a voluntary/discretionary provision under Article 243D(6), not compulsory.',
        3: 'Item 2 is voluntary; only 1, 3, and 4 are compulsory.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-bod-3',
      topicId: 'pol-bodies-local-elections',
      subjectId: 'polity',
      question:
        'Under Articles 243ZD and 243ZE of the Constitution, what proportion of members of a District Planning Committee (DPC) and a Metropolitan Planning Committee (MPC) respectively must be elected by, and from amongst, the elected local body representatives?',
      options: [
        'One-half in DPC and two-thirds in MPC',
        'Four-fifths in DPC and two-thirds in MPC',
        'Two-thirds in DPC and four-fifths in MPC',
        'Three-fourths in both DPC and MPC',
      ],
      correctIndex: 1,
      explanation:
        'Article 243ZD(3) requires not less than four-fifths (4/5) of DPC members to be elected by and from elected members of the District Panchayat and Municipalities, whereas Article 243ZE(3) requires not less than two-thirds (2/3) of MPC members to be elected by and from municipal members and panchayat chairpersons in the metropolitan area.',
      incorrectOptionExplanations: {
        0: 'One-half does not match Article 243ZD (which mandates 4/5th).',
        2: 'This reverses the ratios between DPC (4/5th) and MPC (2/3rd).',
        3: 'Three-fourths applies to neither DPC nor MPC.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-bod-4',
      topicId: 'pol-bodies-local-elections',
      subjectId: 'polity',
      question:
        'In Association for Democratic Reforms v. Union of India (2024), the Supreme Court struck down the Electoral Bonds Scheme primarily on the ground that anonymous corporate political funding violated:',
      options: [
        'Article 324 (Independence of the Election Commission)',
        'Article 19(1)(a) (Voters’ Right to Information about political funding)',
        'Article 265 (No tax without authority of law)',
        'Article 326 (Universal Adult Suffrage)',
      ],
      correctIndex: 1,
      explanation:
        'A 5-judge Constitution Bench unanimously invalidated the Electoral Bonds Scheme (along with unlimited anonymous corporate donations) primarily for infringing voters’ Right to Information guaranteed under Article 19(1)(a), failing the proportionality standard since less restrictive transparent alternatives (e.g., Electoral Trusts) existed.',
      incorrectOptionExplanations: {
        0: 'Article 324 was not the primary ground; the judgment centred on citizens’ right to know political funding sources under Article 19(1)(a) and Article 14 arbitrariness.',
        2: 'Article 265 relates to taxation authority, unrelated to voluntary political donations.',
        3: 'Article 326 governs adult suffrage eligibility, not donor transparency.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-bod-5',
      topicId: 'pol-bodies-local-elections',
      subjectId: 'polity',
      question:
        'Which of the following matters is governed by the Representation of the People Act, 1950 rather than the Representation of the People Act, 1951?',
      options: [
        'Actual conduct of elections to Parliament and State Legislatures',
        'Disqualification of MPs and MLAs upon conviction for criminal offences',
        'Preparation of electoral rolls, allocation of seats, and delimitation of constituencies',
        'Trial of Election Petitions and corrupt electoral practices',
      ],
      correctIndex: 2,
      explanation:
        'The Representation of the People Act, 1950 covers allocation of seats in Lok Sabha and State Legislatures, delimitation of constituencies, qualifications of voters, and preparation of electoral rolls. The RPA, 1951 governs the actual conduct of elections, candidate qualifications/disqualifications, registration of political parties, corrupt practices, and election disputes.',
      incorrectOptionExplanations: {
        0: 'Actual conduct of elections is governed by the Representation of the People Act, 1951.',
        1: 'Criminal conviction disqualifications (Section 8) fall under the RPA, 1951.',
        3: 'Election Petitions (High Courts) and corrupt practices (Section 123) belong to the RPA, 1951.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default polBodiesLocalElections;
