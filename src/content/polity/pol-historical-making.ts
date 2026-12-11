import type { StudyTopic } from '../../types/content';

export const polHistoricalMaking: StudyTopic = {
  id: 'pol-historical-making',
  subjectId: 'polity',
  unitId: 'pol-u1',
  unitTitle: 'Constitutional Foundations, Rights & Duties',
  chapterId: 'pol-c1',
  chapterTitle: 'Historical Evolution & Making of the Constitution',
  title: 'Historical Evolution of Indian Constitution & Constituent Assembly',
  description:
    'Comprehensive textbook analysis of constitutional evolution from the Regulating Act 1773 to the Indian Independence Act 1947, along with the composition, committees, debates, borrowings, and enactment of the Constitution by the Constituent Assembly.',
  syllabusMapping: ['upsc-pre-pol-preamble'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'foundation',
  estimatedMinutes: 42,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'history',
      rationale:
        'British parliamentary statutes (1773–1947), Round Table Conferences, Cripps Mission, Cabinet Mission, and nationalist constitutional drafts like the Nehru Report (1928) overlap directly with Modern Indian History.',
    },
    {
      subjectId: 'governance',
      rationale:
        'Administrative centralization, Public Service Commissions, portfolio governance, and financial devolution trace their institutional roots to colonial Acts of 1861, 1919, and 1935.',
    },
  ],
  importantFacts: [
    'The Regulating Act of 1773 laid the foundation of central administration in India, designating the Governor of Bengal as the Governor-General of Bengal (Lord Warren Hastings) and establishing a Supreme Court at Calcutta in 1774.',
    'The Charter Act of 1833 made Lord William Bentinck the first Governor-General of India and attempted (unsuccessfully, due to Court of Directors opposition) to introduce open competition for civil services under Section 87.',
    'The Indian Councils Act of 1861 introduced the Portfolio System (legally recognizing Lord Canning’s 1859 practice), restored legislative powers to Bombay and Madras, and empowered the Viceroy to issue ordinances during emergencies.',
    'The Government of India Act of 1935 provided for an All-India Federation (which never materialized), abolished provincial dyarchy in favour of Provincial Autonomy, introduced bicameralism in 6 of 11 provinces, and established the Federal Court (1937) and Reserve Bank of India (1935).',
    'M.N. Roy first put forward the idea of a Constituent Assembly for India in 1934; the Indian National Congress officially demanded it in 1935, and the British accepted it in principle in the August Offer of 1940.',
    'The Constituent Assembly held its first sitting on 9 December 1946 with Dr. Sachchidananda Sinha as temporary Chairman, took 2 years, 11 months, and 18 days across 11 sessions, and adopted the Constitution on 26 November 1949.',
    'The elephant was adopted as the symbol (seal) of the Constituent Assembly, Sir B.N. Rau served as Constitutional Advisor, and Prem Behari Narain Raizada was the calligrapher of the original English Constitution.',
  ],
  sections: [
    {
      id: 'hist-mak-intro',
      heading: '1. Constitutional Evolution & Indigenous Constitutionalism',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'hist-mak-p1',
          text: 'The Constitution of India did not emerge in a historical vacuum on 26 January 1950. It evolved through two parallel streams: first, a series of British Parliamentary statutes passed between 1773 and 1947 that created the institutional scaffolding of a centralized state, legislative councils, federal lists, and judicial bodies; and second, an indigenous nationalist tradition that articulated popular sovereignty, fundamental rights, and universal adult franchise.',
          keyPoint: true,
        },
        {
          id: 'hist-mak-p2',
          text: 'British constitutional legislation is conventionally divided into two phases: Company Rule (1773–1858), which progressively subordinated the East India Company to Parliamentary oversight and centralized legislative authority, and Crown Rule (1858–1947), which shifted from bureaucratic autocracy toward controlled representative councils, communal electorates, provincial dyarchy, and eventually full transfer of power.',
        },
        {
          id: 'hist-mak-p3',
          text: 'Simultaneously, Indian nationalist thinkers drafted visionary constitutional blueprints—beginning with the Constitution of India Bill (1895, attributed to Bal Gangadhar Tilak’s circle), Annie Besant’s Commonwealth of India Bill (1925), the Motilal Nehru Report (1928, proposing Dominion Status, 19 Fundamental Rights, and joint electorates with reservation), and the Karachi Congress Resolution (1931) on Fundamental Rights and National Economic Programme.',
        },
      ],
      callout: {
        title: 'Dual Continuity Thesis',
        body: 'Granville Austin and constitutional historians note that while the administrative machinery of independent India borrowed heavily from the Government of India Act, 1935, its moral core—Fundamental Rights, Adult Suffrage, and Secularism—derived from the Indian Freedom Struggle.',
        variant: 'concept',
      },
    },
    {
      id: 'hist-mak-company',
      heading: '2. Company Rule (1773–1858): From Commercial Charter to Centralization',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'hist-mak-p4',
          text: 'Following the Battle of Buxar (1764) and grant of Diwani rights (1765), the East India Company’s financial insolvency and administrative abuses prompted Parliament to regulate its political functions through the Regulating Act of 1773. Over the next eight decades, successive Charter Acts stripped the Company of its commercial monopolies and transformed it into an administrative trustee for the British Crown.',
        },
      ],
      bulletPoints: [
        'Regulating Act, 1773: First parliamentary control over EIC; Governor of Bengal became Governor-General of Bengal (Lord Warren Hastings) assisted by a 4-member Executive Council; Bombay and Madras Presidencies subordinated to Bengal; Supreme Court established at Calcutta (1774, Sir Elijah Impey as Chief Justice); prohibited private trade and bribes by Company servants.',
        'Amending Act of 1781 (Act of Settlement): Exempted the Governor-General, Council, and revenue matters from Supreme Court jurisdiction and clarified that personal laws (Hindu/Muslim) would govern natives.',
        'Pitt’s India Act, 1784: Distinguished commercial and political functions; established a 6-member Board of Control in Britain for political/military affairs while the Court of Directors retained commercial matters (system of Double Government); first explicitly termed Company territories "British possessions in India".',
        'Charter Act, 1813: Abolished Company’s trade monopoly in India except in tea and trade with China; asserted Crown’s sovereignty over Company territories; allotted ₹1 lakh annually for education and permitted Christian missionaries.',
        'Charter Act, 1833: Peak of legislative centralization—Governor-General of Bengal became Governor-General of India (Lord William Bentinck) with exclusive legislative powers over all British India; ended Company’s commercial activities altogether; added a 4th Law Member (Lord Macaulay) to the Governor-General’s Council; Section 87 barred discrimination based on religion, place of birth, descent, or colour in Company employment.',
        'Charter Act, 1853: Separated legislative and executive functions of the Governor-General’s Council for the first time by adding 6 Legislative Councillors (forming an Indian/Central Legislative Council as a "mini-Parliament"); introduced open competition for civil services (Macaulay Committee, 1854); introduced local representation (4 of 6 members appointed by Madras, Bombay, Bengal, and Agra provincial governments); renewed Company rule indefinitely without a fixed 20-year term.',
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'hist-mak-timeline-acts',
          title: 'Milestone Constitutional Statutes (1773–1947)',
          items: [
            {
              yearOrPeriod: '1773–1784',
              event: 'Regulating Act (1773) & Pitt’s India Act (1784)',
              significance:
                'Initiated parliamentary oversight of EIC, created Governor-General of Bengal and Board of Control (Double Government).',
            },
            {
              yearOrPeriod: '1833–1853',
              event: 'Charter Acts of 1833 & 1853',
              significance:
                'Achieved legislative centralization under Governor-General of India (1833) and separated legislative from executive council functions (1853).',
            },
            {
              yearOrPeriod: '1858–1861',
              event: 'GOI Act 1858 & Indian Councils Act 1861',
              significance:
                'Abolished EIC, transferred power to Crown (Secretary of State & Viceroy), initiated Portfolio System, ordinance power, and legislative devolution.',
            },
            {
              yearOrPeriod: '1909–1919',
              event: 'Morley-Minto (1909) & Montagu-Chelmsford (1919) Acts',
              significance:
                'Introduced communal separate electorates (1909) and provincial dyarchy, central bicameralism, and direct elections (1919).',
            },
            {
              yearOrPeriod: '1935',
              event: 'Government of India Act, 1935',
              significance:
                'Blueprinted All-India Federation, Provincial Autonomy, three legislative lists, Federal Court, and RBI; became the structural backbone of the 1950 Constitution.',
            },
            {
              yearOrPeriod: '1947',
              event: 'Indian Independence Act, 1947',
              significance:
                'Partitioned British India into two independent Dominions and vested Constituent Assemblies with plenary sovereign legislative power.',
            },
          ],
        },
      ],
    },
    {
      id: 'hist-mak-crown-early',
      heading: '3. Crown Rule & Early Councils (1858–1909): Association and Communal Electorates',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'hist-mak-p5',
          text: 'The Revolt of 1857 ended the East India Company’s rule through the Government of India Act, 1858 ("Act for the Good Government of India"). It abolished the Board of Control and Court of Directors, created the office of Secretary of State for India (a British Cabinet minister assisted by a 15-member Council of India), and redesignated the Governor-General as Viceroy of India (Lord Canning).',
        },
        {
          id: 'hist-mak-p6',
          text: 'Recognizing that exclusion of Indians from law-making had contributed to the 1857 crisis, the British Parliament enacted three Indian Councils Acts (1861, 1892, 1909) that gradually expanded legislative councils while carefully preserving official majorities and introducing divisive communal representation.',
        },
      ],
      bulletPoints: [
        'Indian Councils Act, 1861: Initiated association of Indians with law-making—Lord Canning nominated 3 Indians (Raja of Benaras, Maharaja of Patiala, Sir Dinkar Rao) in 1862; reversed centralization by restoring legislative powers to Bombay and Madras; established new Legislative Councils for Bengal (1862), North-Western Provinces (1886), and Punjab (1897); granted statutory recognition to the Portfolio System; empowered the Viceroy to issue ordinances valid for 6 months.',
        'Indian Councils Act, 1892: Increased non-official members in Central and Provincial Councils while retaining official majorities; empowered councils to discuss the Budget and address questions to the Executive (without supplementary questions or voting); introduced limited indirect nomination on recommendations of municipalities, universities, zamindars, and chambers of commerce.',
        'Indian Councils Act, 1909 (Morley-Minto Reforms): Enlarged Central Legislative Council from 16 to 60 members; retained official majority at Centre but permitted non-official majority in provinces; allowed supplementary questions and budget resolutions; inducted first Indian into Viceroy’s Executive Council (Satyendra Prasad Sinha as Law Member); institutionalized separate electorates for Muslims (earning Lord Minto the label "Father of Communal Electorate").',
      ],
    },
    {
      id: 'hist-mak-1919-1935',
      heading: '4. Responsible Government Milestones: GOI Acts of 1919 & 1935',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'hist-mak-p7',
          text: 'Following Edwin Montagu’s August Declaration (20 August 1917) promising "gradual development of self-governing institutions", Parliament passed the Government of India Act, 1919 (Montagu-Chelmsford Reforms), which came into force in 1921. Its hallmark was Dyarchy in the provinces and bicameralism at the Centre.',
          keyPoint: true,
        },
        {
          id: 'hist-mak-p8',
          text: 'After the Simon Commission (1927), three Round Table Conferences (1930–1932), the Communal Award (1932), and the Poona Pact (1932), Parliament enacted the massive Government of India Act, 1935—containing 321 Sections and 10 Schedules—which later supplied nearly two-thirds of the structural provisions of the Indian Constitution.',
        },
      ],
      subtopics: [
        {
          id: 'hist-mak-sub-1919',
          heading: 'Key Features of the Government of India Act, 1919',
          paragraphs: [
            {
              id: 'hist-mak-p9',
              text: 'The 1919 Act demarcated Central and Provincial subjects and bifurcated provincial subjects into "Transferred" (administered by the Governor with ministers responsible to the Legislative Council) and "Reserved" (administered by the Governor and Executive Council without legislative accountability)—a dual scheme termed Dyarchy.',
            },
          ],
          bulletPoints: [
            'Replaced the Indian Legislative Council with a bicameral Central Legislature: Council of State (Upper House) and Legislative Assembly (Lower House), with direct elections on a narrow property/tax/education franchise.',
            'Required 3 of the 6 members of the Viceroy’s Executive Council (excluding Commander-in-Chief) to be Indians.',
            'Extended separate electorates to Sikhs, Indian Christians, Anglo-Indians, and Europeans.',
            'Created the office of High Commissioner for India in London, separated Provincial Budgets from the Central Budget, and provided for a Central Public Service Commission (set up in 1926 on the Lee Commission’s recommendation).',
          ],
        },
        {
          id: 'hist-mak-sub-1935',
          heading: 'Key Features of the Government of India Act, 1935',
          paragraphs: [
            {
              id: 'hist-mak-p10',
              text: 'The 1935 Act envisioned an All-India Federation combining British Indian Provinces and Princely States, though the federation never came into operation because princely rulers refused to sign Instruments of Accession. Provincial Autonomy, however, took effect in April 1937.',
            },
          ],
          bulletPoints: [
            'Divided powers into three lists: Federal List (59 items), Provincial List (54 items), and Concurrent List (36 items), with residuary powers vested in the Viceroy.',
            'Abolished Dyarchy in provinces and introduced Provincial Autonomy (responsible government); proposed Dyarchy at the Centre (never implemented).',
            'Introduced bicameralism in 6 of 11 provinces: Bengal, Bombay, Madras, Bihar, Assam, and the United Provinces.',
            'Extended separate electorates to Depressed Classes (Scheduled Castes), women, and labour; extended franchise to roughly 10–14% of the population.',
            'Abolished the Council of India (1858); established the Reserve Bank of India (1935), Federal Court (1937), and Federal, Provincial, and Joint Public Service Commissions.',
          ],
        },
      ],
    },
    {
      id: 'hist-mak-transfer',
      heading: '5. Road to Transfer of Power (1940–1947) & Independence Act',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'hist-mak-p11',
          text: 'World War II forced Britain to concede the demand for an Indian-framed constitution. The August Offer (1940) accepted that framing a new constitution should be primarily the responsibility of Indians, while the Cripps Mission (1942) offered Dominion Status and a Constituent Assembly after the war—rejected by the Congress as a "post-dated cheque" and by the Muslim League for not conceding Pakistan.',
        },
        {
          id: 'hist-mak-p12',
          text: 'The decisive breakthrough came with the Cabinet Mission Plan (May 1946—Lord Pethick-Lawrence, Sir Stafford Cripps, and A.V. Alexander). It rejected a sovereign Pakistan but proposed a loose three-tier federal Union (handling Defence, Foreign Affairs, and Communications) with provinces grouped into three sections (A, B, and C) and a 389-member Constituent Assembly.',
        },
        {
          id: 'hist-mak-p13',
          text: 'Following the Mountbatten Plan (3 June 1947), the British Parliament passed the Indian Independence Act, 1947 (effective 15 August 1947), which ended British rule, partitioned India into the Dominions of India and Pakistan, abolished the office of Secretary of State, terminated British paramountcy over Princely States, and converted the Constituent Assembly into a fully sovereign legislature capable of repealing any British Act, including the Independence Act itself.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'hist-mak-assembly',
      heading: '6. Composition, Functioning & Dual Role of the Constituent Assembly',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'hist-mak-p14',
          text: 'Constituted in November 1946 under the Cabinet Mission scheme, the Constituent Assembly originally had 389 seats: 296 allotted to British India (292 from 11 Governors’ Provinces + 4 from Chief Commissioners’ Provinces: Delhi, Ajmer-Merwara, Coorg, British Baluchistan) and 93 to Princely States. Each province and princely state received seats roughly in proportion to its population (1 seat per million).',
        },
        {
          id: 'hist-mak-p15',
          text: 'Seats allocated to each province were divided among three principal communities—Muslims, Sikhs, and General—in proportion to their population, and filled through indirect election by members of the respective Provincial Legislative Assemblies using proportional representation by means of single transferable vote (PR-STV). Princely state representatives were nominated by their rulers.',
        },
        {
          id: 'hist-mak-p16',
          text: 'After the Muslim League boycotted the Assembly and Partition occurred, the Assembly’s total strength fell from 389 to 299 (229 from Indian Provinces + 70 from Princely States). Under the Independence Act 1947, the Assembly performed two distinct functions on separate days: as a constitution-making body chaired by Dr. Rajendra Prasad, and as the Dominion Parliament (provisional legislature) chaired by G.V. Mavalankar until 26 November 1949.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        '9 December 1946: First meeting (211 members attended; Muslim League boycotted); Dr. Sachchidananda Sinha elected temporary President following French practice.',
        '11 December 1946: Dr. Rajendra Prasad elected permanent President; H.C. Mukherjee and V.T. Krishnamachari served as Vice-Presidents.',
        '13 December 1946: Jawaharlal Nehru moved the historic Objectives Resolution, adopted unanimously on 22 January 1947—forming the philosophical blueprint of the Preamble.',
        'Non-constitutional milestones: Ratified India’s Commonwealth membership (May 1949), adopted the National Flag (22 July 1947), and adopted the National Anthem, National Song, and elected Dr. Rajendra Prasad as the first President of India (24 January 1950).',
      ],
    },
    {
      id: 'hist-mak-committees',
      heading: '7. Committees of the Constituent Assembly & the Drafting Committee',
      kind: 'classification',
      paragraphs: [
        {
          id: 'hist-mak-p17',
          text: 'The Constituent Assembly worked through 8 major committees and over a dozen minor committees to examine every dimension of constitutional design. Sir B.N. Rau (Constitutional Advisor) prepared the initial Draft Constitution in October 1947 based on comparative constitutional precedents and committee reports.',
        },
        {
          id: 'hist-mak-p18',
          text: 'Set up on 29 August 1947, the 7-member Drafting Committee chaired by Dr. B.R. Ambedkar scrutinized B.N. Rau’s draft and published the first Draft Constitution in February 1948 (allowing 8 months for public comments) and a revised second draft in October 1948. Dr. Ambedkar introduced the final Draft Constitution on 4 November 1948.',
        },
      ],
      bulletPoints: [
        'Members of the Drafting Committee (7): Dr. B.R. Ambedkar (Chairman), N. Gopalaswami Ayyangar, Alladi Krishnaswami Ayyar, Dr. K.M. Munshi, Syed Mohammad Saadullah, N. Madhava Rau (replaced B.L. Mitter who resigned due to ill health), and T.T. Krishnamachari (replaced D.P. Khaitan who died in 1948).',
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'hist-mak-committees-table',
            caption: 'Major & Key Minor Committees of the Constituent Assembly',
            headers: ['Committee Name', 'Chairperson', 'Core Mandate'],
            rows: [
              ['Union Powers Committee', 'Jawaharlal Nehru', 'Defined federal subjects and Centre’s jurisdiction'],
              ['Union Constitution Committee', 'Jawaharlal Nehru', 'Framed architecture of Union Executive, Parliament & Judiciary'],
              ['States Committee (Negotiating)', 'Jawaharlal Nehru', 'Negotiated terms of integration with Princely States'],
              ['Provincial Constitution Committee', 'Sardar Vallabhbhai Patel', 'Designed structure of State Executives and Legislatures'],
              [
                'Advisory Committee on Fundamental Rights, Minorities, Tribal & Excluded Areas',
                'Sardar Vallabhbhai Patel',
                'Oversaw sub-committees on FRs (J.B. Kripalani), Minorities (H.C. Mukherjee), NE Frontier Tribal Areas (Gopinath Bordoloi), and Excluded Areas (A.V. Thakkar)',
              ],
              ['Rules of Procedure & Steering Committees', 'Dr. Rajendra Prasad', 'Conduct of business, order of debates, and administrative oversight'],
              ['Drafting Committee (29 Aug 1947)', 'Dr. B.R. Ambedkar', 'Prepared the Draft Constitution of India from committee reports'],
              ['Order of Business Committee', 'Dr. K.M. Munshi', 'Structured agenda and sequencing of constitutional motions'],
              ['House Committee', 'B. Pattabhi Sitaramayya', 'Members’ accommodation and logistical arrangements'],
            ],
          },
        },
      ],
    },
    {
      id: 'hist-mak-enforcement-borrowings',
      heading: '8. Enactment, Commencement & Comparative Constitutional Borrowings',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'hist-mak-p19',
          text: 'The Draft Constitution underwent three readings: First Reading (4–9 November 1948), Second Reading or clause-by-clause consideration (15 November 1948 – 17 October 1949, during which 7,635 amendments were tabled and 2,473 were actually moved), and Third Reading (14–26 November 1949). On 26 November 1949, 284 members present signed the Constitution (containing a Preamble, 395 Articles, and 8 Schedules).',
        },
        {
          id: 'hist-mak-p20',
          text: 'Fifteen transitional provisions—Articles 5, 6, 7, 8, 9 (Citizenship), 60 (President’s oath), 324 (Election Commission), 366, 367, 379, 380, 388, 391, 392, and 393—came into force immediately on 26 November 1949. The remaining bulk of the Constitution commenced on 26 January 1950 (commemorating the Purna Swaraj resolution adopted at the Lahore Congress session on 26 January 1930), repealing the Indian Independence Act 1947 and GOI Act 1935 (while preserving the Privy Council Jurisdiction Abolition Act 1949).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'hist-mak-borrowings-table',
            caption: 'Major Constitutional Sources & Borrowed Institutional Features',
            headers: ['Source', 'Key Borrowed Features'],
            rows: [
              [
                'Government of India Act, 1935',
                'Federal scheme, office of Governor, Judiciary, Public Service Commissions, Emergency provisions (administrative framework), and Three-List distribution',
              ],
              [
                'United Kingdom (British)',
                'Parliamentary government, Rule of Law, legislative procedure, Single Citizenship, Cabinet system, Prerogative Writs, Parliamentary Privileges, Bicameralism',
              ],
              [
                'United States (USA)',
                'Fundamental Rights, Independence of Judiciary, Judicial Review, Impeachment of President, Removal of SC/HC Judges, Post of Vice-President',
              ],
              [
                'Ireland',
                'Directive Principles of State Policy (DPSPs), Nomination of members to Rajya Sabha, Method of Election of President (STV-PR)',
              ],
              [
                'Canada',
                'Federation with a strong Centre, Vesting of residuary powers in Centre, Appointment of State Governors by Centre, Advisory jurisdiction of SC',
              ],
              [
                'Australia',
                'Concurrent List, Freedom of trade, commerce and intercourse, Joint Sitting of both Houses of Parliament',
              ],
              ['Weimar Constitution (Germany)', 'Suspension of Fundamental Rights during Emergency'],
              [
                'Soviet Union (USSR)',
                'Fundamental Duties (added via 42nd CAA 1976) and ideals of Justice (social, economic, political) in the Preamble',
              ],
              ['France', 'Republic and ideals of Liberty, Equality, and Fraternity in the Preamble'],
              ['South Africa', 'Procedure for Amendment of the Constitution and election of Rajya Sabha members'],
              ['Japan', 'Procedure established by law (Article 21)'],
            ],
          },
        },
      ],
    },
    {
      id: 'hist-mak-debates',
      heading: '9. Critiques, Constituent Assembly Debates & Defence by the Framers',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'hist-mak-p21',
          text: 'Both contemporary critics and modern political theorists have raised five major criticisms against the Constituent Assembly and its product. Examining these critiques alongside Dr. Ambedkar’s and Granville Austin’s responses illuminates the deliberate compromises embedded in Indian constitutionalism.',
        },
      ],
      bulletPoints: [
        'Not a Directly Elected Sovereign Body: Critics noted indirect election on a limited 1935 franchise and initial Cabinet Mission origin. Counter: Direct elections amid 1946–47 communal turmoil were logistically impossible; Assembly included stalwarts across ideological lines (Shyama Prasad Mookerjee, K.T. Shah, H.N. Kunzru, Somnath Lahiri, Frank Anthony, Begum Aizaz Rasul) and worked by consensus rather than whip.',
        'One-Party Dominance: Granville Austin called the Assembly "a one-party body in an essentially one-party country". Counter: Congress itself was an umbrella coalition that actively inducted non-Congress legal experts (Ambedkar, Ayyar, Ayyangar, Matthai) and accommodated diverse regional and minority voices.',
        'Carbon Copy of the 1935 Act ("Elephantine Size"): Critics like Sir Ivor Jennings called it overly bulky and imitative. Dr. Ambedkar replied in the Assembly (4 November 1948) that there is no copyright on institutional mechanics—only administrative details from 1935 were retained to stabilize a newly independent state facing Partition and princely integration.',
        'Lawyer’s Paradise: Complex legal phrasing (e.g., preventive detention, repugnancy, writ exceptions) invited litigation. Counter: Written federal constitutions require textual precision to protect minority rights and demarcate Union-State competence.',
        'Un-Gandhian Character: Critics noted the absence of village republic decentralization in the draft. Counter: Compromise inserted Article 40 (Organization of Village Panchayats) in Part IV, later fulfilled by the 73rd and 74th Constitutional Amendments (1992).',
      ],
    },
    {
      id: 'hist-mak-exam',
      heading: '10. Exam Relevance & High-Yield Traps (UPSC Prelims & Mains)',
      kind: 'exam-relevance',
      paragraphs: [
        {
          id: 'hist-mak-p22',
          text: 'In UPSC Prelims, questions frequently test exact statutory attributions—particularly distinguishing the Charter Acts of 1833 vs 1853, the Indian Councils Acts of 1861 vs 1892 vs 1909, and the GOI Acts of 1919 vs 1935. Mains GS II questions link the Constituent Assembly debates to contemporary issues such as federalism, judicial review, or uniform civil code.',
        },
      ],
      callout: {
        title: 'Common UPSC Prelims Traps to Avoid',
        body: '1) Open competition for civil services was attempted in Charter Act 1833 (failed) and actually introduced in Charter Act 1853. 2) Dyarchy in provinces = 1919 Act; Provincial Autonomy + Dyarchy at Centre = 1935 Act. 3) Bicameralism at Centre = 1919 Act; Bicameralism in 6 provinces = 1935 Act. 4) Dr. Rajendra Prasad chaired Rules & Steering Committees, NOT Drafting Committee; Sardar Patel chaired Advisory Committee on FRs & Minorities.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'hist-mak-summary',
      heading: '11. Quick Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'hist-mak-p23',
          text: 'Consolidate the constitutional journey into three core anchors: British legislative landmarks, Constituent Assembly chronology, and structural borrowings.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        '1773 (GG Bengal + SC Calcutta) -> 1784 (Board of Control) -> 1833 (GG India + Law Member + commercial monopoly ended) -> 1853 (Legislative/Executive separation + ICS open competition).',
        '1858 (Crown + Secretary of State + Viceroy) -> 1861 (Portfolio + Ordinance + Bombay/Madras restoration) -> 1892 (Budget discussion) -> 1909 (Muslim separate electorates + S.P. Sinha).',
        '1919 (Provincial Dyarchy + Central Bicameralism + PSC) -> 1935 (Provincial Autonomy + 3 Lists + Federal Court + RBI) -> 1947 (Two Dominions + Sovereign Constituent Assembly).',
        'Constituent Assembly: 389 -> 299 seats; 9 Dec 1946 first sitting; 13 Dec 1946 Objectives Resolution (adopted 22 Jan 1947); 29 Aug 1947 Drafting Committee; 26 Nov 1949 adoption (15 Articles immediate); 26 Jan 1950 commencement.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-hist-coi',
      title: 'The Constitution of India (Official Text & Historical Note)',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Preamble & Part XXII (Short Title, Commencement and Repeals — Articles 393–395)',
      url: 'https://legislative.gov.in/constitution-of-india/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-hist-ncert',
      title: 'Indian Constitution at Work (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 1: Constitution: Why and How? & Chapter 10: The Philosophy of the Constitution',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-hist-cad',
      title: 'Constituent Assembly Debates (Official Proceedings)',
      institution: 'Lok Sabha Secretariat / Parliament of India',
      chapterOrDocument: 'Volumes I–XII (1946–1950), Objectives Resolution & Draft Constitution Motion (4 Nov 1948)',
      url: 'https://sansad.in/ls',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-pol-hist-1',
      topicId: 'pol-historical-making',
      subjectId: 'polity',
      question:
        'Which of the following British Parliamentary Acts separated the legislative and executive functions of the Governor-General’s Council for the first time and introduced an open competition system for selection of civil servants?',
      options: [
        'Charter Act of 1833',
        'Charter Act of 1853',
        'Government of India Act, 1858',
        'Indian Councils Act, 1861',
      ],
      correctIndex: 1,
      explanation:
        'The Charter Act of 1853 separated legislative and executive functions of the Governor-General’s Council by adding six Legislative Councillors (forming a "mini-Parliament") and instituted open competition for the Indian Civil Service based on the Macaulay Committee (1854).',
      incorrectOptionExplanations: {
        0: 'The Charter Act of 1833 attempted to introduce open competition under Section 87, but the proposal was negated after opposition from the Court of Directors.',
        2: 'The GOI Act 1858 transferred power from the East India Company to the British Crown and created the office of Secretary of State for India.',
        3: 'The Indian Councils Act 1861 initiated association of Indians as non-officials and legally recognized the Portfolio System, rather than separating legislative/executive wings or opening ICS.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-hist-2',
      topicId: 'pol-historical-making',
      subjectId: 'polity',
      question:
        'Consider the following features introduced in British India:\n1. Abolition of Dyarchy in the provinces\n2. Introduction of bicameralism at the Centre\n3. Establishment of a Federal Court\n4. Separation of Provincial Budgets from the Central Budget\nWhich of the above were introduced by the Government of India Act, 1935?',
      options: ['1 and 3 only', '2 and 4 only', '1, 2 and 3 only', '1, 3 and 4 only'],
      correctIndex: 0,
      explanation:
        'The GOI Act 1935 abolished provincial dyarchy (replacing it with Provincial Autonomy) and provided for the Federal Court (established in 1937). Bicameralism at the Centre and separation of Provincial from Central Budgets were introduced earlier by the GOI Act 1919.',
      incorrectOptionExplanations: {
        1: 'Features 2 and 4 belong to the Government of India Act, 1919 (Montagu-Chelmsford Reforms), not the 1935 Act.',
        2: 'Central bicameralism was introduced by the GOI Act 1919; the 1935 Act extended bicameralism to 6 of 11 provinces.',
        3: 'Provincial budgets were separated from the Central budget by the GOI Act 1919, not 1935.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-hist-3',
      topicId: 'pol-historical-making',
      subjectId: 'polity',
      question:
        'With reference to the Constituent Assembly of India, which of the following statements is INCORRECT?',
      options: [
        'Members from British Indian provinces were elected indirectly by members of the Provincial Legislative Assemblies.',
        'Sir B.N. Rau served as the Constitutional Advisor to the Constituent Assembly.',
        'Following the Indian Independence Act, 1947, the Assembly functioned exclusively as a constitution-making body and never as a legislature.',
        'Dr. Rajendra Prasad headed both the Rules of Procedure Committee and the Steering Committee.',
      ],
      correctIndex: 2,
      explanation:
        'Under the Indian Independence Act, 1947, the Constituent Assembly became the first Parliament of free India (Dominion Legislature). It met on separate days: chaired by Dr. Rajendra Prasad when drafting the Constitution and by G.V. Mavalankar when enacting ordinary legislation.',
      incorrectOptionExplanations: {
        0: 'Under the Cabinet Mission Plan, provincial seats were filled indirectly by Provincial Legislative Assemblies using PR-STV.',
        1: 'Sir B.N. Rau was indeed appointed Constitutional Advisor and prepared the initial October 1947 draft.',
        3: 'Dr. Rajendra Prasad chaired both the Rules of Procedure Committee and the Steering Committee.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-hist-4',
      topicId: 'pol-historical-making',
      subjectId: 'polity',
      question:
        'Who among the following replaced B.L. Mitter and D.P. Khaitan respectively on the seven-member Drafting Committee of the Constituent Assembly?',
      options: [
        'Alladi Krishnaswami Ayyar and K.M. Munshi',
        'N. Madhava Rau and T.T. Krishnamachari',
        'N. Gopalaswami Ayyangar and Syed Mohammad Saadullah',
        'H.C. Mukherjee and V.T. Krishnamachari',
      ],
      correctIndex: 1,
      explanation:
        'N. Madhava Rau replaced B.L. Mitter (who resigned due to ill health), and T.T. Krishnamachari replaced D.P. Khaitan (who passed away in 1948) on the Drafting Committee chaired by Dr. B.R. Ambedkar.',
      incorrectOptionExplanations: {
        0: 'Alladi Krishnaswami Ayyar and Dr. K.M. Munshi were original members of the Drafting Committee.',
        2: 'N. Gopalaswami Ayyangar and Syed Mohammad Saadullah were original members from the committee’s formation on 29 August 1947.',
        3: 'H.C. Mukherjee and V.T. Krishnamachari served as Vice-Presidents of the Constituent Assembly, not replacements on the Drafting Committee.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-pol-hist-5',
      topicId: 'pol-historical-making',
      subjectId: 'polity',
      question:
        'Which provision of the Constitution of India came into force immediately upon its adoption on 26 November 1949 rather than waiting for 26 January 1950?',
      options: [
        'Fundamental Rights under Part III (Articles 12–35)',
        'Provisions relating to Citizenship (Articles 5–9) and the Election Commission (Article 324)',
        'Supreme Court’s Writ Jurisdiction under Article 32',
        'Directive Principles of State Policy under Part IV',
      ],
      correctIndex: 1,
      explanation:
        'Under Article 394, Articles 5, 6, 7, 8, 9 (citizenship), 60, 324 (Election Commission), 366, 367, 379, 380, 388, 391, 392, 393, and 394 itself came into force immediately on 26 November 1949; all other provisions took effect on 26 January 1950.',
      incorrectOptionExplanations: {
        0: 'Part III (Fundamental Rights) commenced on 26 January 1950, not 26 November 1949.',
        2: 'Article 32, being part of Part III, took effect on 26 January 1950.',
        3: 'Part IV (DPSPs) came into force on the date of commencement (26 January 1950).',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default polHistoricalMaking;
