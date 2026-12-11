import type { StudyTopic } from '../../types/content';

export const polFundamentalRights: StudyTopic = {
  id: 'pol-fundamental-rights',
  subjectId: 'polity',
  unitId: 'pol-u1',
  unitTitle: 'Constitutional Foundations, Rights & Duties',
  chapterId: 'pol-c3',
  chapterTitle: 'Fundamental Rights & Writ Jurisdiction',
  title: 'Fundamental Rights (Articles 12–35) & Writ Jurisdiction',
  description:
    'Exhaustive study of Part III of the Constitution: concept of "State" (Art 12), Judicial Review (Art 13), six Fundamental Rights categories (Arts 14–32), landmark SC rulings (Gopalan, Maneka Gandhi, Indra Sawhney, Puttaswamy), emergency suspension (Arts 358–359), and writ remedies (Arts 32 & 226).',
  syllabusMapping: ['upsc-gs2-pol-fr'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'intermediate',
  estimatedMinutes: 50,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'governance',
      rationale:
        'Right to Information (derived under Art 19(1)(a)), procedural fairness, and citizen-centric accountability stem directly from Part III jurisprudence.',
    },
    {
      subjectId: 'internal-security',
      rationale:
        'Preventive detention (Art 22), armed forces exceptions (Art 33), and martial law (Art 34) define the constitutional boundaries of national security statutes such as UAPA and NSA.',
    },
    {
      subjectId: 'indian-society',
      rationale:
        'Articles 15, 16, 17, 23, 24, 29, and 30 constitutionally address caste discrimination, untouchability, reservation, trafficking, child labour, and minority protection.',
    },
  ],
  importantFacts: [
    'Part III (Articles 12–35) originally guaranteed seven Fundamental Rights; the 44th Constitutional Amendment Act, 1978 deleted the Right to Property (Art 31 and Art 19(1)(f)) from Part III and relocated it as a constitutional legal right under Article 300A.',
    'Articles 15, 16, 19, 29, and 30 are available ONLY to Indian citizens, whereas Articles 14, 20, 21, 21A, 22, 23, 24, 25, 26, 27, and 28 protect all persons (citizens and foreigners, subject to enemy alien exceptions in Art 22).',
    'Under the 44th Amendment Act (1978), Articles 20 and 21 can NEVER be suspended during a National Emergency (Article 359), and Article 19 is automatically suspended under Article 358 ONLY on grounds of war or external aggression (not armed rebellion).',
    'Article 21A (Right to Free and Compulsory Education for children aged 6–14 years) was inserted by the 86th Constitutional Amendment Act, 2002 and operationalized by the RTE Act, 2009.',
    'The 103rd Constitutional Amendment Act, 2019 inserted Articles 15(6) and 16(6) enabling up to 10% reservation for Economically Weaker Sections (EWS), upheld 3:2 by the Supreme Court in Janhit Abhiyan v. Union of India (2022).',
    'Article 32 empowers the Supreme Court to issue five prerogative writs exclusively for enforcing Fundamental Rights; High Courts under Article 226 possess wider subject-matter writ jurisdiction covering both Fundamental Rights and ordinary legal rights ("for any other purpose").',
  ],
  sections: [
    {
      id: 'fr-intro',
      heading: '1. Nature, Scope & Philosophy of Part III (Articles 12–35)',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'fr-p1',
          text: 'Described as the "Magna Carta of India", Part III (Articles 12 to 35) enshrines Fundamental Rights—justiciable constitutional entitlements inspired by the US Bill of Rights and the Motilal Nehru Report (1928). Unlike ordinary legal rights created by statute, Fundamental Rights are guaranteed by the organic law of the land and cannot be abridged by ordinary legislation.',
          keyPoint: true,
        },
        {
          id: 'fr-p2',
          text: 'Most Fundamental Rights operate vertically as negative restraints on State power (e.g., Articles 14, 19, 21), preventing executive or legislative arbitrariness. However, several provisions operate horizontally against private individuals as well—notably Articles 15(2) (access to public places), 17 (untouchability), 23 (human trafficking/begar), and 24 (child labour)—and in Kaushal Kishor v. State of Uttar Pradesh (2023), the Supreme Court affirmed that Articles 19 and 21 can be enforced even against non-state actors via State’s positive duty to protect rights.',
        },
      ],
    },
    {
      id: 'fr-state-review',
      heading: '2. Definition of "State" (Article 12) & Judicial Review (Article 13)',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'fr-p3',
          text: 'Article 12 defines "the State" for Part III (and Part IV via Article 36) to include four categories: (1) Government and Parliament of India; (2) Government and Legislatures of each State; (3) all local authorities (municipalities, panchayats, district boards); and (4) "other authorities" within India or under the control of the Government of India.',
        },
        {
          id: 'fr-p4',
          text: 'In R.D. Shetty v. International Airport Authority (1979), Ajay Hasia v. Khalid Mujib (1981), and Pradeep Kumar Biswas (2002), the Supreme Court held that any statutory body, PSU, society, or corporation financially, functionally, and administratively dominated by or under pervasive control of the government is "State" under Article 12 (whereas BCCI was held not to be State in Zee Telefilms, 2005, though amenable to Art 226 when discharging public functions). Even private/unaided bodies performing public functions can be reached under Art 226.',
        },
        {
          id: 'fr-p5',
          text: 'Article 13 provides the explicit textual anchor for Judicial Review: Article 13(1) voids pre-constitutional laws to the extent of inconsistency with Part III (Doctrine of Eclipse: the law is not dead, merely dormant against citizens until FR is amended, Bhikaji Narain 1955); Article 13(2) prohibits the State from making any post-constitutional law abridging FRs (Doctrine of Severability: only offending separable clauses are struck down, R.M.D.C. 1957). Citizens also cannot waive their Fundamental Rights (Basheshar Nath, 1959). Under Article 13(4) (24th Amendment, 1971), Constitutional Amendments under Art 368 are not "law" under Art 13, though they remain subject to Basic Structure review.',
          keyPoint: true,
        },
      ],
      callout: {
        title: 'Is the Judiciary "State" under Article 12?',
        body: 'In Naresh Shridhar Mirajkar (1967) and Rupa Ashok Hurra (2002), the Supreme Court clarified that courts acting in their judicial capacity are NOT "State" under Article 12 (judicial orders cannot be challenged via Art 32 as FR violations—only appealed/reviewed), whereas courts acting in administrative or rule-making capacities ARE "State".',
        variant: 'concept',
      },
    },
    {
      id: 'fr-equality',
      heading: '3. Right to Equality (Articles 14–18)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'fr-p6',
          text: 'Articles 14 to 18 dismantle legal privilege, social hierarchy, and state-sponsored discrimination, balancing formal equality with substantive affirmative action.',
        },
      ],
      bulletPoints: [
        'Article 14 (Equality before Law & Equal Protection of Laws): Combines British negative concept ("equality before law" — absence of special privilege, Dicey’s Rule of Law) with American positive concept ("equal protection of laws" — like must be treated alike). Permits Reasonable Classification (intelligible differentia + rational nexus to statutory object), supplemented since E.P. Royappa (1974) by the New Doctrine of Non-Arbitrariness ("equality and arbitrariness are sworn enemies").',
        'Article 15 (Prohibition of Discrimination): Art 15(1) bars State discrimination against citizens ONLY on five grounds—religion, race, caste, sex, or place of birth (or any of them). Art 15(2) bars private/public exclusion from shops, wells, and public resorts. Exceptions: 15(3) women & children; 15(4) SEBCs/SC/ST (added by 1st CAA 1951 after Champakam Dorairajan); 15(5) private/aided educational institutions except minority institutions (93rd CAA 2005); 15(6) up to 10% EWS (103rd CAA 2019, upheld in Janhit Abhiyan 2022).',
        'Article 16 (Equality of Opportunity in Public Employment): Bars discrimination on seven grounds (adds descent and residence). Art 16(3) permits Parliament (not State Legislatures) to prescribe residence criteria; Art 16(4) allows reservation for backward classes not adequately represented; Art 16(4A) consequential seniority in promotions for SC/ST (77th & 85th CAAs, subject to M. Nagaraj 2006 & Jarnail Singh 2018); Art 16(4B) backlog carry-forward (81st CAA); Art 16(6) 10% EWS (103rd CAA). In Indra Sawhney (1992), SC upheld 27% OBC quota, excluded creamy layer, banned promotions quota (later reversed for SC/ST by 77th CAA), and set a 50% general ceiling.',
        'Article 17 (Abolition of Untouchability): Absolute horizontal and vertical prohibition. Term "untouchability" is undefined in the Constitution/Act; enforced via Protection of Civil Rights Act, 1955 and SC/ST (Prevention of Atrocities) Act, 1989.',
        'Article 18 (Abolition of Titles): Bars State from conferring titles except military or academic distinctions; bars citizens from accepting foreign titles. In Balaji Raghavan v. Union of India (1996), SC upheld National Awards (Bharat Ratna, Padma awards) as merit decorations, not "titles" under Art 18, provided they are not used as prefixes/suffixes.',
      ],
    },
    {
      id: 'fr-freedom',
      heading: '4. Right to Freedom (Articles 19–22) & Evolution of Article 21',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'fr-p7',
          text: 'Article 19 guarantees six freedoms exclusively to citizens (originally seven; Art 19(1)(f) Right to Property was deleted by the 44th CAA, 1978): (a) speech and expression; (b) peaceful, unarmed assembly; (c) associations, unions, and cooperative societies (added by 97th CAA 2011); (d) free movement across India; (e) residence and settlement anywhere in India; and (g) any profession, occupation, trade, or business. Each right is subject only to exhaustive "reasonable restrictions" in Arts 19(2)–19(6) (for 19(1)(a), 8 grounds: sovereignty & integrity, security of State, friendly relations with foreign states, public order, decency/morality, contempt of court, defamation, incitement to an offence). Landmark cases include Shreya Singhal (2015, invalidating Sec 66A IT Act) and Anuradha Bhasin (2020, internet access protected under Art 19(1)(a) & (g)).',
        },
        {
          id: 'fr-p8',
          text: 'Article 20 protects against arbitrary criminal prosecution (available to all persons): (1) No ex-post facto criminal law (applies only to criminal, not civil/tax liabilities); (2) No double jeopardy (prosecuted and punished more than once for the same offence in judicial courts, Maqbool Hussain 1953); (3) No self-incrimination (testimonial compulsion barred—in Selvi v. State of Karnataka 2010, involuntary narco-analysis, polygraph, and BEAP tests violate Art 20(3), though physical specimens/signatures under Kathi Kalu Oghad 1961 are permissible).',
        },
        {
          id: 'fr-p9',
          text: 'Article 21 ("No person shall be deprived of his life or personal liberty except according to procedure established by law") underwent a monumental doctrinal transformation from formal legality in A.K. Gopalan (1950) to substantive fairness in Maneka Gandhi (1978) and proportionality-based Privacy in K.S. Puttaswamy (2017). Article 21A (86th CAA 2002) guarantees free and compulsory education for ages 6–14.',
          keyPoint: true,
        },
        {
          id: 'fr-p10',
          text: 'Article 22 safeguards against arrest and detention in two parts: Clauses (1)–(2) cover punitive detention (right to be informed of grounds, consult legal practitioner, production before magistrate within 24 hours excluding travel time—inapplicable to enemy aliens and preventive detainees); Clauses (4)–(7) govern preventive detention (max 3 months unless an Advisory Board of HC-qualified judges approves; Parliament has exclusive power over defence/foreign affairs/national security preventive laws and concurrent power with States over public order/essential supplies). Note: the 44th CAA 1978 proposed reducing the 3-month period to 2 months, but that clause has never been notified into force.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'fr-art21-evolution-flow',
          title: 'Doctrinal Evolution of Article 21 (1950–2018)',
          steps: [
            {
              step: 1,
              title: 'A.K. Gopalan v. State of Madras (1950)',
              detail:
                'Narrow reading: "Procedure established by law" meant any duly enacted statute, even if unfair; Arts 19, 21, 22 treated as watertight silos.',
            },
            {
              step: 2,
              title: 'Maneka Gandhi v. Union of India (1978)',
              detail:
                '7-judge bench overruled Gopalan; established "Golden Triangle" (Arts 14, 19, 21) and required procedure to be "fair, just, and reasonable"—importing substantive Due Process.',
            },
            {
              step: 3,
              title: 'Expansion of Unenumerated Rights (1980s–2010s)',
              detail:
                'Art 21 expanded to cover livelihood (Olga Tellis), clean environment (Subhash Kumar), speedy trial (Hussainara Khatoon), shelter, health, and dignity.',
            },
            {
              step: 4,
              title: 'K.S. Puttaswamy v. Union of India (2017)',
              detail:
                '9-judge bench unanimously held Right to Privacy intrinsic to Art 21 and laid down the 3-fold restriction test: Legality (law), Legitimate State Aim, and Proportionality.',
            },
            {
              step: 5,
              title: 'Dignity & Autonomy Landmarks (2018)',
              detail:
                'Common Cause (passive euthanasia & living will), Navtej Singh Johar (decriminalizing Sec 377 consensual adult acts), and Shafin Jahan (right to choose partner).',
            },
          ],
        },
      ],
    },
    {
      id: 'fr-exploit-religion-culture',
      heading: '5. Exploitation, Freedom of Religion & Cultural-Educational Rights (Arts 23–30)',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'fr-p11',
          text: 'Articles 23–30 secure human dignity against economic bondage, safeguard India’s positive secularism, and protect linguistic and religious minorities from majoritarian assimilation.',
        },
      ],
      bulletPoints: [
        'Article 23: Prohibits traffic in human beings, begar (forced unpaid labour), and similar forms of forced labour (in PUDR v. Union of India 1982, paying less than statutory minimum wage constitutes forced labour). Exception: Art 23(2) allows State to impose compulsory public service without discrimination on religion, race, caste, or class.',
        'Article 24: Prohibits employment of children below 14 years in factories, mines, or hazardous occupations (Child and Adolescent Labour (Prohibition and Regulation) Amendment Act, 2016 bars employment of children <14 in all occupations except family enterprises after school hours and audio-visual/sports).',
        'Article 25: Guarantees freedom of conscience and right freely to profess, practice, and propagate (not forcibly convert — Rev. Stanislaus 1977) religion, subject to public order, morality, health, and other Part III rights. Includes Sikh wearing of kirpan; State may regulate secular aspects and throw open Hindu religious institutions to all classes. Courts apply the Essential Religious Practices test (Shirur Mutt 1954; Sabarimala 2018).',
        'Article 26: Grants every religious denomination right to establish/maintain religious-charitable institutions, manage own affairs in matters of religion, and own/administer property (subject to public order, morality, health—notice "other Part III provisions" is omitted here).',
        'Article 27: Prohibits compelling payment of taxes whose proceeds are specifically appropriated to promote/maintain any particular religion (allows "fees" for secular regulation of shrines).',
        'Article 28: Distinguishes 4 types of educational institutions: (a) wholly maintained by State (no religious instruction allowed); (b) administered by State but established under an endowment requiring religious instruction (permitted); (c) recognized by State or (d) receiving State aid (religious instruction/worship permitted only voluntarily with consent).',
        'Article 29: Protects any section of citizens (majority or minority) having a distinct language, script, or culture (29(1)), and bars denial of admission into State-maintained/aided educational institutions on religion, race, caste, or language (29(2)).',
        'Article 30: Grants religious and linguistic minorities (note: "minority" is undefined in Constitution; linguistic minorities are determined state-wise per T.M.A. Pai Foundation 2002) right to establish and administer educational institutions of their choice. Art 30(1A) (44th CAA) ensures fair compensation upon compulsory acquisition.',
      ],
    },
    {
      id: 'fr-remedies-writs',
      heading: '6. Right to Constitutional Remedies & Five Writs (Articles 32 & 226)',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'fr-p12',
          text: 'Dr. B.R. Ambedkar called Article 32 the "very soul of the Constitution and the very heart of it" because rights without an effective judicial remedy are empty declarations. Under Article 32(1), moving the Supreme Court to enforce Fundamental Rights is itself a guaranteed Fundamental Right—hence the SC cannot refuse a valid petition solely on convenience, though it often directs petitioners first to the High Court under Article 226 unless extraordinary issues arise.',
          keyPoint: true,
        },
        {
          id: 'fr-p13',
          text: 'Under Article 32(3), Parliament may empower any other court to issue writs within its local jurisdiction (none designated yet). Only the President under Article 359 can suspend enforcement of FRs during Emergency (never Arts 20 & 21).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'fr-writs-master-table',
            caption: 'Five Constitutional Writs & Comparison of Article 32 vs Article 226',
            headers: ['Writ', 'Literal Meaning', 'Scope, Target & Key Exceptions'],
            rows: [
              [
                'Habeas Corpus',
                'To have the body of',
                'Protects personal liberty against illegal detention by BOTH public authorities and private individuals. Not issued if detention is lawful, for contempt of legislature/court, or outside territorial jurisdiction.',
              ],
              [
                'Mandamus',
                'We command',
                'Commands a public official, corporation, tribunal, or government to perform a mandatory public duty it refused. Cannot lie against private individuals (unless discharging statutory duty), President/Governors (Art 361), or Chief Justice acting judicially.',
              ],
              [
                'Prohibition',
                'To forbid',
                'Preventive writ issued by higher court to lower court or quasi-judicial tribunal to stop it from exceeding jurisdiction or violating natural justice DURING ongoing proceedings. Not against legislative/executive bodies.',
              ],
              [
                'Certiorari',
                'To be certified / informed',
                'Preventive and curative writ quashing an order ALREADY passed by a lower court, tribunal, or administrative authority affecting rights (expanded in A.K. Kraipak 1969) for lack/excess of jurisdiction or error of law apparent on record.',
              ],
              [
                'Quo-Warranto',
                'By what authority or warrant',
                'Enquires into legality of a person’s claim to a substantive public office of permanent character created by statute or Constitution. Can be sought by ANY interested person (no personal grievance required); not applicable to ministerial/private offices.',
              ],
              [
                'Art 32 vs Art 226',
                'SC vs High Courts',
                'Art 32 is a FR itself (SC cannot refuse; covers ONLY FRs; all-India jurisdiction). Art 226 is discretionary (covers FRs + "any other purpose" i.e. legal rights; territorial jurisdiction tied to cause of action).',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'fr-exceptions-emergency',
      heading: '7. Saving Clauses, Armed Forces & Emergency Suspension (Arts 31A–35, 358–359)',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'fr-p14',
          text: 'Articles 31A, 31B, and 31C insulate agrarian, socio-economic, and public-welfare legislation from Part III challenges, while Articles 33–35 address military discipline, martial law, and parliamentary exclusivity, and Articles 358–359 govern Emergency suspensions.',
        },
      ],
      bulletPoints: [
        'Article 31A (1st CAA 1951): Saves 5 categories of laws (estate acquisition, corporate takeover, etc.) from challenge under Arts 14 and 19 (Governor-reserved State laws need Presidential assent).',
        'Article 31B & Ninth Schedule (1st CAA 1951): Originally insulated all listed Acts; per I.R. Coelho (2007), inclusions on or after 24 April 1973 are open to Basic Structure judicial review.',
        'Article 31C (25th CAA 1971): Saves laws implementing DPSPs under Art 39(b) & 39(c) from Arts 14 and 19 challenges. The 42nd CAA attempt to cover ALL DPSPs was struck down in Minerva Mills (1980). Note: in Property Owners Association v. State of Maharashtra (2024, 9-judge bench), SC affirmed Art 31C (original 25th CAA text post-Kesavananda) remains valid and clarified "material resources of the community" under Art 39(b) does not automatically encompass all private property.',
        'Article 33: Empowers Parliament alone (not State Legislatures) to restrict/abrogate FRs of armed forces, paramilitary, police, and intelligence agencies to ensure discipline and duty.',
        'Article 34: Allows Parliament to indemnify officials for acts done during Martial Law (undefined in Constitution; distinct from National Emergency under Art 352).',
        'Article 35: Confers exclusive legislative power on Parliament (not States) to enact laws implementing Arts 16(3), 32(3), 33, 34 and prescribing punishments under Arts 17 and 23.',
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'fr-358-359-table',
            caption: 'Suspension of Fundamental Rights During National Emergency (Art 358 vs Art 359)',
            headers: ['Feature', 'Article 358', 'Article 359'],
            rows: [
              ['Rights Covered', 'ONLY Article 19 (six freedoms)', 'All FRs specified in Presidential Order EXCEPT Articles 20 and 21 (44th CAA 1978)'],
              ['Trigger Ground', 'ONLY War or External Aggression (NOT Armed Rebellion — 44th CAA)', 'War, External Aggression, OR Armed Rebellion'],
              ['Mechanism', 'Automatic suspension upon proclamation; revives automatically when Emergency ends', 'Requires specific Presidential Order; suspends ENFORCEMENT (remedy), not the right itself'],
              ['Territorial Scope', 'Entire country', 'Entire country or specified part'],
              ['Legislative Protection', 'Laws/executive actions conflicting with Art 19 immune ONLY if containing explicit Emergency recital (44th CAA)', 'Same 44th CAA recital requirement applies to laws/executive actions under Art 359'],
            ],
          },
        },
      ],
    },
    {
      id: 'fr-challenges',
      heading: '8. Contemporary Debates & Constitutional Challenges',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'fr-p15',
          text: 'Part III jurisprudence remains dynamic as Indian courts balance individual liberty against welfare policy, national security, and digital governance.',
        },
      ],
      bulletPoints: [
        '50% Reservation Ceiling & EWS Quota: While Indra Sawhney (1992) fixed a 50% norm for Arts 15(4)/16(4), Janhit Abhiyan (2022) upheld 10% EWS outside the 50% cap (3:2), prompting ongoing debate over sub-categorization of SCs (State of Punjab v. Davinder Singh, 2024, 7-judge bench permitting sub-classification).',
        'Preventive Detention & Bail Jurisprudence: Stringent statutory bail thresholds under UAPA and PMLA face scrutiny against Art 21 speedy-trial guarantees (e.g., K.A. Najeeb, Manish Sisodia rulings).',
        'Free Speech vs Hate Speech & Digital Takedowns: Tension between Art 19(1)(a), IT Rules intermediary compliance, and colonial-era sedition (Section 124A IPC stayed by SC in 2022; recast as Section 152 BNS).',
        'Essential Religious Practices Test: Critics argue judges acting as "theologians" under Arts 25–26 risks inconsistent outcomes (e.g., Hijab split verdict, Sabarimala 9-judge reference).',
      ],
    },
    {
      id: 'fr-cross-links',
      heading: '9. Cross-Subject Linkages',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'fr-p16',
          text: 'Fundamental Rights serve as the normative foundation across multiple UPSC papers:',
        },
      ],
      bulletPoints: [
        'Governance (GS II): Right to Information Act 2005 operationalizes Art 19(1)(a); Citizen’s Charters and Digital Public Infrastructure implicate Art 21 privacy and Art 14 non-discrimination.',
        'Internal Security (GS III): Arts 22 and 33 regulate AFSPA, NIA, UAPA, and surveillance regimes under Puttaswamy proportionality.',
        'Environment (GS III): Right to clean air, water, and climate protection derived from Art 21 (M.C. Mehta; M.K. Ranjitsinh v. Union of India 2024 recognizing right against adverse impacts of climate change under Arts 14 & 21).',
      ],
    },
    {
      id: 'fr-exam',
      heading: '10. Exam Relevance & High-Yield Prelims Traps',
      kind: 'exam-relevance',
      paragraphs: [
        {
          id: 'fr-p17',
          text: 'UPSC Prelims consistently tests exact Article-by-Article distinctions—especially citizen vs foreigner availability, grounds of restriction under Art 15 vs Art 16 vs Art 19(2), and procedural nuances of writs and emergency suspensions.',
        },
      ],
      callout: {
        title: 'Critical Prelims Distinctions',
        body: '1) Citizen-only FRs = 15, 16, 19, 29, 30. 2) Art 15 bars 5 grounds; Art 16 bars 7 grounds (adds descent & residence); Art 29(2) bars 4 grounds (religion, race, caste, language—NOT sex or place of birth!). 3) Writ of Prohibition lies ONLY against judicial/quasi-judicial bodies, NEVER administrative/legislative bodies; Mandamus cannot lie against President or Governor.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'fr-summary',
      heading: '11. Quick Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'fr-p18',
          text: 'Master checklist for Part III (Articles 12–35):',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Arts 12–13: Broad "State" (R.D. Shetty / Ajay Hasia); Judicial Review, Eclipse, Severability, Non-waiver.',
        'Arts 14–18: Reasonable Classification + Non-Arbitrariness (14); 5 grounds + EWS 15(6) (15); Public employment + Indra Sawhney + 16(4A/4B/6) (16); Untouchability (17); Titles & Padma awards (18).',
        'Arts 19–22: 6 Freedoms (19); Ex-post facto, Double jeopardy, Self-incrimination (20); Golden Triangle & Privacy (21); RTE 6–14 yrs via 86th CAA (21A); Punitive vs Preventive detention (22).',
        'Arts 23–30: Anti-trafficking/begar (23); Child labour <14 (24); Conscience & ERP (25); Religious denominations (26); Tax bar (27); Schools (28); Culture/admissions (29); Minority institutions (30).',
        'Arts 32 & 226: Five writs; 44th CAA ensures Arts 20 & 21 never suspended under Art 359.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-fr-coi',
      title: 'The Constitution of India — Part III (Articles 12–35) & Part XVIII (Articles 358–359)',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Fundamental Rights and Emergency Suspension Provisions',
      url: 'https://legislative.gov.in/constitution-of-india/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-fr-ncert',
      title: 'Indian Constitution at Work (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 2: Rights in the Indian Constitution',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-fr-sci',
      title: 'Landmark Constitution Bench Judgments (Maneka Gandhi, Indra Sawhney, Puttaswamy, I.R. Coelho)',
      institution: 'Supreme Court of India',
      chapterOrDocument: 'Supreme Court Reports (SCR) Archive',
      url: 'https://sci.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-pol-fr-1',
      topicId: 'pol-fundamental-rights',
      subjectId: 'polity',
      question:
        'Which set of Fundamental Rights under Part III of the Constitution is guaranteed exclusively to Indian citizens and NOT to foreign nationals?',
      options: [
        'Articles 14, 20, 21, 23, and 25',
        'Articles 15, 16, 19, 29, and 30',
        'Articles 17, 21A, 24, and 32',
        'Articles 14, 19, 21, and 22',
      ],
      correctIndex: 1,
      explanation:
        'Articles 15 (non-discrimination), 16 (public employment), 19 (six freedoms), 29 (protection of language/culture), and 30 (minority educational institutions) apply exclusively to Indian citizens.',
      incorrectOptionExplanations: {
        0: 'Articles 14, 20, 21, 23, and 25 apply to both citizens and non-citizens ("any person").',
        2: 'Articles 17, 21A, 24, and 32 are available to both citizens and foreigners.',
        3: 'Only Article 19 in this set is citizen-only; Articles 14, 21, and 22 extend to foreigners as well (with enemy alien exclusions in Art 22).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-fr-2',
      topicId: 'pol-fundamental-rights',
      subjectId: 'polity',
      question:
        'Which constitutional writ is issued by a higher court to a lower court or quasi-judicial tribunal to quash an order already passed in excess of jurisdiction or for an error of law apparent on the record?',
      options: ['Prohibition', 'Mandamus', 'Certiorari', 'Quo-Warranto'],
      correctIndex: 2,
      explanation:
        'Prohibition is purely preventive (stopping ongoing proceedings), whereas Certiorari is both preventive and curative—quashing an order already rendered without jurisdiction or violating principles of natural justice.',
      incorrectOptionExplanations: {
        0: 'Prohibition is issued only while proceedings are pending to forbid a lower court/tribunal from continuing beyond jurisdiction.',
        1: 'Mandamus commands performance of an unperformed public duty rather than quashing a judicial/quasi-judicial order.',
        3: 'Quo-Warranto examines the legality of a holder’s claim to a substantive public office.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-fr-3',
      topicId: 'pol-fundamental-rights',
      subjectId: 'polity',
      question:
        'Consider the following statements regarding the suspension of Fundamental Rights during a National Emergency:\n1. Under Article 358, Article 19 is automatically suspended even if the National Emergency is proclaimed solely on the ground of "armed rebellion".\n2. Under Article 359, the President cannot suspend the right to move court for the enforcement of Articles 20 and 21.\nWhich of the statements given above is/are correct?',
      options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
      correctIndex: 1,
      explanation:
        'The 44th Constitutional Amendment Act, 1978 restricted automatic suspension of Article 19 under Article 358 ONLY to emergencies declared on grounds of war or external aggression (excluding "armed rebellion"), and prohibited suspending enforcement of Articles 20 and 21 under Article 359.',
      incorrectOptionExplanations: {
        0: 'Statement 1 is incorrect because the 44th Amendment excluded "armed rebellion" from triggering Article 358.',
        2: 'Statement 1 is false; only Statement 2 accurately reflects the 44th Amendment safeguard.',
        3: 'Statement 2 is fully accurate under Article 359(1) as amended in 1978.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-fr-4',
      topicId: 'pol-fundamental-rights',
      subjectId: 'polity',
      question:
        'Which of the following Supreme Court judgments established the "Golden Triangle" linking Articles 14, 19, and 21 and held that any procedure depriving life or personal liberty must be "fair, just, and reasonable"?',
      options: [
        'A.K. Gopalan v. State of Madras (1950)',
        'Maneka Gandhi v. Union of India (1978)',
        'K.S. Puttaswamy v. Union of India (2017)',
        'R.D. Shetty v. International Airport Authority (1979)',
      ],
      correctIndex: 1,
      explanation:
        'In Maneka Gandhi v. Union of India (1978), a 7-judge bench overruled A.K. Gopalan (1950), establishing that Articles 14, 19, and 21 are mutually reinforcing ("Golden Triangle") and any procedure under Article 21 must be fair, just, and reasonable.',
      incorrectOptionExplanations: {
        0: 'A.K. Gopalan (1950) had treated Articles 19, 21, and 22 as mutually exclusive compartments and read Article 21 narrowly.',
        2: 'K.S. Puttaswamy (2017) built upon Maneka Gandhi to recognize Right to Privacy as intrinsic to Article 21 and laid down the proportionality test.',
        3: 'R.D. Shetty (1979) formulated tests for determining when a corporation/agency qualifies as "State" under Article 12.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-fr-5',
      topicId: 'pol-fundamental-rights',
      subjectId: 'polity',
      question:
        'With reference to Article 29(2) of the Constitution of India, admission into any educational institution maintained by the State or receiving aid out of State funds cannot be denied on grounds ONLY of:',
      options: [
        'Religion, race, caste, sex, or place of birth',
        'Religion, race, caste, language, or any of them',
        'Religion, race, caste, descent, or residence',
        'Religion, caste, sex, or economic status',
      ],
      correctIndex: 1,
      explanation:
        'Article 29(2) prohibits denial of admission into State-maintained or State-aided educational institutions on grounds only of religion, race, caste, language, or any of them. Unlike Article 15, it omits "sex" and "place of birth" and includes "language".',
      incorrectOptionExplanations: {
        0: 'Those five grounds belong to Article 15(1) and 15(2), not Article 29(2).',
        2: 'Descent and residence are additional prohibited grounds under Article 16(2) for public employment, not Article 29(2).',
        3: 'Economic status is not a prohibited ground under Article 29(2); rather, Art 15(6) enables EWS reservations.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default polFundamentalRights;
