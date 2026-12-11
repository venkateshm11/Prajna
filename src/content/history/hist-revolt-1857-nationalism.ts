import type { StudyTopic } from '../../types/content';

export const histRevolt1857Nationalism: StudyTopic = {
  id: 'hist-revolt-1857-nationalism',
  subjectId: 'history',
  unitId: 'hist-u2',
  unitTitle: 'Modern India, Post-Independence & World History',
  chapterId: 'hist-c6',
  chapterTitle: 'British Expansion, Reform Movements & Revolt of 1857',
  title: 'British Expansion, 19th-Century Reform Movements, Revolt of 1857 & Early Nationalism',
  description:
    'Comprehensive study of East India Company territorial expansion (Plassey, Buxar, Subsidiary Alliance, Doctrine of Lapse), colonial land revenue systems and de-industrialization, 19th-century socio-religious reform movements, pre-1857 peasant-tribal uprisings, the Revolt of 1857 and its consequences (1858 Act), and pre-Congress political associations.',
  syllabusMapping: ['upsc-gs1-hist-1857'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 65,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale:
        'The Government of India Act 1858, Secretary of State for India, and Indian Councils Act 1861 inaugurated direct British Crown constitutional governance.',
    },
    {
      subjectId: 'indian-society',
      rationale:
        '19th-century debates over Sati, widow remarriage, caste disabilities, and female education shaped modern Indian social reform and anti-caste mobilization.',
    },
  ],
  importantFacts: [
    'The Battles of Plassey (1757) and Buxar (1764) converted the English East India Company into a territorial power via the Treaty of Allahabad (1765), granting Diwani rights over Bengal, Bihar, and Odisha.',
    'Lord Wellesley’s Subsidiary Alliance (1798, first accepted by the Nizam of Hyderabad) and Lord Dalhousie’s Doctrine of Lapse (Satara 1848, Nagpur 1853, Jhansi 1854, plus Awadh annexation in 1856) dismantled indigenous sovereignty.',
    'Colonial land tenure diverged into three major systems: Permanent Settlement/Zamindari (1793, ~19% area), Ryotwari (1820, ~51% area), and Mahalwari (1822, ~30% area).',
    'The 19th-century Indian Renaissance spanned Brahmo Samaj (Raja Ram Mohan Roy, 1828), Satyashodhak Samaj (Jyotirao Phule, 1873), Arya Samaj (Swami Dayananda Saraswati, 1875), Ramakrishna Mission (Vivekananda, 1897), and Aligarh Movement (Sir Syed Ahmad Khan).',
    'The Revolt of 1857 erupted at Meerut on 10 May 1857 (after Mangal Pandey’s protest at Barrackpore on 29 March) and proclaimed Bahadur Shah Zafar II as symbolic Emperor in Delhi.',
    'The Government of India Act 1858 ended Company rule, created the Secretary of State for India with a 15-member Council, designated Lord Canning as first Viceroy, and introduced Queen Victoria’s Proclamation (1 November 1858).',
    'Following the Peel Commission, the British restructured the Indian Army by increasing European troop ratios, monopolizing artillery in European hands, and shifting recruitment toward "martial races".',
  ],
  sections: [
    {
      id: 'exp-intro',
      heading: '1. Introduction: From Mercantile Factory to Colonial Empire',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'exp-intro-p1',
          text: 'The century from the Battle of Plassey (1757) to the Great Uprising of 1857 witnessed the complete subjugation of the Indian subcontinent by the English East India Company, the dismantling of pre-colonial agrarian and artisanal economies, intense ideological debates over social reform, and a chain of peasant, tribal, and sepoy rebellions culminating in 1857.',
          keyPoint: true,
        },
        {
          id: 'exp-intro-p2',
          text: 'Understanding this century requires integrating three parallel processes: military-diplomatic conquest, economic restructuring (revenue extraction and one-way free trade), and the emergence of modern socio-political consciousness among both traditional elites and an emerging Western-educated middle class.',
        },
      ],
    },
    {
      id: 'exp-conquest',
      heading: '2. British Territorial Expansion & Instruments of Subjugation (1757–1856)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'exp-con-p1',
          text: 'After neutralizing French rivalry in the three Carnatic Wars (1746–1763, culminating at Wandiwash 1760), the Company conquered Bengal through Robert Clive’s conspiracy at Plassey (1757, against Siraj-ud-Daulah) and Hector Munro’s decisive victory at Buxar (1764) against the triple alliance of Mir Qasim, Shuja-ud-Daulah of Awadh, and Mughal Emperor Shah Alam II. The Treaty of Allahabad (1765) granted Diwani (revenue collection) of Bengal, Bihar, and Odisha to the Company, ushering in Clive’s Dual Government (1765–1772) that drained Bengal’s wealth during the catastrophic 1770 famine.',
        },
        {
          id: 'exp-con-p2',
          text: 'Subsequent expansion combined direct warfare—four Anglo-Mysore Wars (Haider Ali and Tipu Sultan, ending at Seringapatam 1799), three Anglo-Maratha Wars (ending Peshwaship in 1818), conquest of Sindh (1843), and two Anglo-Sikh Wars (annexing Punjab in 1849)—with two potent diplomatic instruments: Lord Wellesley’s Subsidiary Alliance (forcing rulers to maintain British troops at their expense, surrender foreign affairs, and host a British Resident) and Lord Dalhousie’s Doctrine of Lapse (refusing adopted heirs in dependent states).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'british-expansion-timeline',
          title: 'Milestones of British Colonial Conquest & 1857–1885 Transition',
          items: [
            {
              yearOrPeriod: '1757 & 1764',
              event: 'Plassey & Buxar',
              significance:
                'Established Company hegemony in Bengal; Treaty of Allahabad (1765) conferred Diwani rights.',
            },
            {
              yearOrPeriod: '1793 & 1798',
              event: 'Permanent Settlement & Subsidiary Alliance',
              significance:
                'Cornwallis fixed Bengal revenue; Wellesley bound Hyderabad (1798), Mysore (1799), Awadh (1801), and Marathas (Bassein 1802) into subsidiary treaties.',
            },
            {
              yearOrPeriod: '1813 & 1833',
              event: 'Charter Acts',
              significance:
                'Ended Company’s India trade monopoly (1813, opening India to Lancashire textiles) and abolished commercial functions altogether (1833).',
            },
            {
              yearOrPeriod: '1848–1856',
              event: 'Dalhousie’s Annexations',
              significance:
                'Doctrine of Lapse annexed Satara (1848), Jaitpur-Sambalpur (1849), Baghat (1850), Udaipur (1852), Jhansi (1853/54), Nagpur (1854); Awadh annexed on "misgovernance" (1856).',
            },
            {
              yearOrPeriod: '1857–1858',
              event: 'The Great Revolt & Crown Takeover',
              significance:
                'Uprising across North/Central India; Government of India Act 1858 and Queen’s Proclamation transferred rule to the British Crown.',
            },
            {
              yearOrPeriod: '1876–1885',
              event: 'Rise of Organized Nationalism',
              significance:
                'Indian Association (1876), Ilbert Bill controversy (1883), and founding of Indian National Congress (December 1885).',
            },
          ],
        },
      ],
    },
    {
      id: 'exp-economy',
      heading: '3. Colonial Land Revenue Systems & Economic Restructuring',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'exp-ec-p1',
          text: 'To finance Company administration, military conquests, and the "Investment" (purchasing Indian goods using Indian tax revenues until 1813), the British instituted three rigid land revenue regimes. Unlike pre-colonial flexible assessments adjusted to harvest failure, colonial demands were fixed in cash with uncompromising deadlines, turning land into a saleable commodity and driving peasants into chronic debt to moneylenders (Sahukars).',
          keyPoint: true,
        },
        {
          id: 'exp-ec-p2',
          text: 'Simultaneously, the Charter Act of 1813 opened India to duty-free British machine-made textiles while Britain erected prohibitive tariffs against Indian cloth, triggering severe de-industrialization (collapse of urban centres like Dhaka, Murshidabad, and Surat) and forced ruralization. Commercialization of agriculture (indigo, cotton, opium, tea) enriched colonial planters and intermediaries while leaving cultivators vulnerable to global price swings and recurring famines.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'land-revenue-systems-table',
            caption: 'Comparison of the Three Colonial Land Revenue Systems',
            headers: ['System', 'Architects & Year', 'Geographical Coverage (~% British India)', 'Core Mechanism & Social Impact'],
            rows: [
              [
                'Permanent Settlement (Zamindari)',
                'Lord Cornwallis & John Shore (1793)',
                'Bengal, Bihar, Odisha, Varanasi, N. Karnataka (~19%)',
                'Zamindars made hereditary proprietors; revenue fixed permanently (10/11th state, 1/11th zamindar) under harsh Sunset Law. Tenants reduced to unprotected tenants-at-will until Bengal Tenancy Act 1885.',
              ],
              [
                'Ryotwari System',
                'Alexander Read & Thomas Munro (1820)',
                'Madras, Bombay, Assam, Coorg (~51%)',
                'Direct settlement with individual cultivator (Ryot) without zamindari intermediaries; periodic revision (20–30 yrs) at exorbitant rates (~45–55% gross/net produce), causing widespread peasant indebtedness (Deccan Riots 1875).',
              ],
              [
                'Mahalwari System',
                'Holt Mackenzie (1822) & R.M. Bird (1833)',
                'North-Western Provinces, Central India, Punjab (~30%)',
                'Settlement made collectively with village estate (Mahal) through headman (Lambardar); periodic revision; heavy assessments triggered peasant alienation.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'exp-reforms',
      heading: '4. 19th-Century Socio-Religious Reform Movements',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'exp-ref-p1',
          text: 'Confronted with colonial critiques of Indian society and armed with rationalist, humanist, and indigenous scriptural reasoning, 19th-century reformers initiated wide-ranging socio-religious renewal. Historians classify these into reformist movements (seeking to modernize practices using reason and universalism, e.g., Brahmo Samaj, Prarthana Samaj, Aligarh) and revivalist movements (appealing to a purified golden past to challenge Western cultural hegemony and orthodoxy alike, e.g., Arya Samaj, Deoband).',
          keyPoint: true,
        },
        {
          id: 'exp-ref-p2',
          text: 'Crucially, reform was not confined to upper-caste Hindu circles. Anti-caste pioneers like Jyotirao Phule (Satyashodhak Samaj), Sri Narayana Guru (Aruvippuram/SNDP), and Sikh, Parsi (Rahnumai Mazdayasnan Sabha), and Muslim reformers tackled caste oppression, women’s subjugation, and educational backwardness.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'reform-movements-table',
            caption: 'Key 19th-Century Socio-Religious Reformers, Organizations & Milestones',
            headers: ['Leader & Organization', 'Year / Region', 'Key Texts & Core Reforms'],
            rows: [
              [
                'Raja Ram Mohan Roy — Atmiya Sabha / Brahmo Samaj',
                '1815 / 1828 (Bengal)',
                'Tuhfat-ul-Muwahhidin, Precepts of Jesus, Sambad Kaumudi; monotheism, campaign resulting in Sati abolition (Regulation XVII, 1829 under Bentinck); split later into Adi Brahmo (Debendranath) & Brahmo Samaj of India (Keshab Chandra Sen).',
              ],
              [
                'Henry Vivian Derozio — Young Bengal',
                '1820s–30s (Calcutta)',
                'Radical rationalism at Hindu College; championed press freedom, women’s rights, and free thought.',
              ],
              [
                'Ishwar Chandra Vidyasagar',
                '1850s (Bengal)',
                'Sanskrit College Principal; spearheaded Hindu Widows’ Remarriage Act (1856), opposed child marriage/polygamy, opened 35+ girls’ schools.',
              ],
              [
                'Atmaram Pandurang, M.G. Ranade — Prarthana Samaj',
                '1867 (Bombay)',
                'Linked to Paramahansa Mandali; four-point social agenda: caste disapproval, widow remarriage, women’s education, raising marriage age.',
              ],
              [
                'Jyotirao Phule & Savitribai Phule — Satyashodhak Samaj',
                '1873 (Pune)',
                'Gulamgiri, Sarvajanik Satyadharma; anti-caste mobilization for Shudras/Ati-Shudras, opened India’s first girls’ school in Pune (1848).',
              ],
              [
                'Swami Dayananda Saraswati — Arya Samaj',
                '1875 (Bombay / Lahore)',
                'Satyarth Prakash; "Back to the Vedas", rejected idol worship, caste by birth, and untouchability; Shuddhi movement & DAV schools.',
              ],
              [
                'Swami Vivekananda — Ramakrishna Mission',
                '1897 (Belur)',
                'Neo-Vedanta, 1893 Chicago Parliament of Religions; service to humanity (Daridra Narayana) and national self-confidence.',
              ],
              [
                'Sir Syed Ahmad Khan — Aligarh Movement',
                '1875 (MAO College, Aligarh)',
                'Tahzib-ul-Akhlaq; rationalist Quranic interpretation, modern scientific education for Muslims, opposed purdah/polygamy.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'exp-pre1857',
      heading: '5. Pre-1857 Civil, Peasant & Tribal Uprisings',
      kind: 'types',
      paragraphs: [
        {
          id: 'exp-pre-p1',
          text: 'Far from passive submission prior to 1857, Company rule faced continuous localized resistance across India. Dispossessed zamindars, peasants crushed by revenue demands, artisans, and forest tribes whose communal land (Khuntkatti) and forest rights were encroached upon by colonial outsiders (Dikus) rose repeatedly.',
        },
      ],
      bulletPoints: [
        'Civil & Military Precursors: Sanyasi-Fakir Rebellion (Bengal, 1763–1800, immortalized in Bankim’s Anandamath), Poligar Rebellions (Tamil Nadu, Veerapandiya Kattabomman), Vellore Mutiny (1806, dress-code/religious grievances), Paika Rebellion (1817, Odisha under Bakshi Jagabandhu), and Ramosi Uprising (Maharashtra, Chittur Singh).',
        'Peasant & Socio-Religious Rebellions: Pagal Panthis (Bengal, Karam Shah & Tipu), Faraizi Movement (East Bengal, Haji Shariatullah & Dudu Miyan), Wahabi Movement (Syed Ahmad Barelvi), Moplah Uprisings (Malabar), and Indigo Revolt (1859–60, Digambar & Bishnu Biswas, immediately post-1857).',
        'Tribal Revolts: Tilka Manjhi (1784), Bhil Uprisings (1817–31), Kol Mutiny (1831–32, Buddho Bhagat), Khond Uprising (Chakra Bisoi), and the massive Santhal Hul (1855–56, led by Sidhu and Kanhu Murmu against Diku landlords and moneylenders, leading to creation of Santhal Pargana district).',
      ],
    },
    {
      id: 'exp-1857-course',
      heading: '6. The Revolt of 1857: Multi-Causal Origins, Course & Leadership',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'exp-57-p1',
          text: 'The Revolt of 1857 erupted from the convergence of elite, agrarian, and military grievances. Politically, the Doctrine of Lapse, the annexation of Awadh (1856, alienating both taluqdars and the Bengal Army’s Awadh sepoys), and announcements terminating Bahadur Shah’s imperial title after his death alarmed traditional rulers. Economically, oppressive land taxes, summary eviction of taluqdars, and artisanal collapse united peasants and sepoys ("peasants in uniform"). Socio-religiously, the Religious Disabilities Act (Lex Loci, 1850), missionary zeal, and reforms appeared as state-backed threats to caste and faith.',
          keyPoint: true,
        },
        {
          id: 'exp-57-p2',
          text: 'Within the Bengal Army, sepoys faced racial discrimination in pay and promotion, loss of foreign-service allowance (Bhatta) in Sindh/Punjab, and the General Service Enlistment Act (1856) mandating overseas service (seen as threatening caste loss). The immediate spark—rumours that cartridges for the new Enfield Pattern 1853 rifle were greased with cow and pig tallow—triggered Mangal Pandey’s defiance at Barrackpore (29 March 1857) and the full mutiny at Meerut on 10 May 1857. Marching overnight to Delhi, sepoys proclaimed Bahadur Shah Zafar II Shahenshah-i-Hindustan, turning a military mutiny into a sweeping civil-political rebellion across the Gangetic plain and central India.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'revolt-1857-centres-table',
            caption: 'Major Centres, Indian Leaders, and British Suppressors (1857–1858)',
            headers: ['Centre', 'Indian Leadership', 'British Commanders & Outcome'],
            rows: [
              ['Delhi', 'Bahadur Shah Zafar II (symbolic), General Bakht Khan (Bareilly brigade)', 'John Nicholson, Archdale Wilson, William Hodson; recaptured Sept 1857, Zafar exiled to Rangoon.'],
              ['Kanpur', 'Nana Sahib (Dhondu Pant), Tantia Tope, Azimullah Khan', 'Hugh Wheeler surrendered; Havelock & Colin Campbell reoccupied Kanpur.'],
              ['Lucknow (Awadh)', 'Begum Hazrat Mahal, Birjis Qadr, Maulvi Ahmadullah Shah (Faizabad)', 'Henry Lawrence killed; Havelock, Outram, Colin Campbell recaptured Lucknow (March 1858).'],
              ['Jhansi & Gwalior', 'Rani Lakshmibai, Tantia Tope', 'Sir Hugh Rose; Lakshmibai fell fighting in June 1858; Tantia Tope betrayed and executed (1859).'],
              ['Arrah / Jagdishpur (Bihar)', 'Kunwar Singh & Amar Singh', 'William Taylor & Vincent Eyre; Kunwar Singh waged brilliant guerrilla campaign across Bihar-UP.'],
              ['Bareilly (Rohilkhand)', 'Khan Bahadur Khan', 'Colin Campbell suppressed Rohilkhand resistance.'],
              ['Baghpat / Singhbhum', 'Shah Mal (Jat peasant leader in Baraut) & Gonoo (Kol tribal leader)', 'Localized popular resistance crushed by British columns.'],
            ],
          },
        },
      ],
    },
    {
      id: 'exp-failure-nature',
      heading: '7. Causes of Failure & Historiographical Debate on 1857',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'exp-fail-p1',
          text: 'Despite extraordinary heroism, the revolt was suppressed by mid-1858 due to structural asymmetries: (1) Limited territorial and social base—southern India, Bombay, Punjab, and eastern Bengal remained largely quiet, while Western-educated Bengalis and major princes (Scindia of Gwalior, Holkar, Nizam of Hyderabad, Patiala, Nabha, and Nepal’s Jung Bahadur) actively aided the British ("breakwaters in a storm", as Canning noted); (2) Absence of unified central leadership, strategic coordination, or a forward-looking national blueprint beyond restoring feudal-Mughal authority; and (3) Superior British military logistics—modern Enfield rifles, electric telegraph, railway/steam mobility, and global imperial reinforcements after the Crimean War.',
        },
      ],
      callout: {
        title: 'Historiographical Debate: Mutiny vs National War',
        body: 'Colonial writers (John Lawrence, J.R. Seeley) dismissed 1857 as a mere "sepoy mutiny". V.D. Savarkar (1909) hailed it as the "First War of Indian Independence". R.C. Majumdar countered that it was "neither first, nor national, nor a war of independence" given regional confinement and feudal aims. S.N. Sen noted it began as a fight for religion and ended as a war of independence. Modern historians (Eric Stokes, Rudrangshu Mukherjee, Irfan Habib) emphasize its profound popular peasant base in Awadh and Bundelkhand and remarkable Hindu-Muslim unity against firangi rule.',
        variant: 'dispute',
      },
    },
    {
      id: 'exp-1858-consequences',
      heading: '8. Constitutional, Administrative & Military Consequences (1858)',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'exp-58-p1',
          text: 'The Revolt fundamentally restructured British imperial governance. Parliament enacted the Government of India Act 1858 ("Act for the Better Government of India"), abolishing the East India Company’s rule and Court of Directors/Board of Control, vesting sovereignty in the British Crown exercised by a Cabinet-level Secretary of State for India assisted by a 15-member Council of India, and redesignating Governor-General Lord Canning as the first Viceroy.',
          keyPoint: true,
        },
        {
          id: 'exp-58-p2',
          text: 'At a durbar in Allahabad on 1 November 1858, Canning read Queen Victoria’s Proclamation promising to abandon the Doctrine of Lapse and territorial annexation of princely states, guarantee religious non-interference, and grant equal legal protection—effectively forging a conservative alliance with princes and zamindars while retreating from earlier British social reform activism. Militarily, the Peel Commission overhauled the army: European-to-Indian troop ratios were raised (1:2 in Bengal, 2:5 in Madras/Bombay), artillery was reserved strictly for Europeans, regiments were segregated along caste/community lines ("divide and rule"), and recruitment shifted from Bengal/Awadh to Punjab, Nepal, and the North-West ("martial races").',
        },
      ],
    },
    {
      id: 'exp-early-associations',
      heading: '9. Pre-Congress Political Associations & Rise of Organized Nationalism (1858–1885)',
      kind: 'characteristics',
      paragraphs: [
        {
          id: 'exp-ea-p1',
          text: 'In the decades after 1858, modern transport (railways, postal-telegraph links), English and vernacular newspapers (Amrita Bazar Patrika, The Hindu, Kesari, Bengalee), and reactionary imperial policies catalyzed political associations led by educated professionals and progressive landlords: Bangabhasha Prakasika Sabha (1836), Landholders’ Society (1838), British Indian Association (1851), East India Association (London, 1866, Dadabhai Naoroji), Poona Sarvajanik Sabha (1870, M.G. Ranade & G.V. Joshi), Indian League (1875, Sisir Kumar Ghosh), Indian Association of Calcutta (1876, Surendranath Banerjea & Ananda Mohan Bose), Madras Mahajana Sabha (1884), and Bombay Presidency Association (1885, Pherozeshah Mehta, K.T. Telang, Badruddin Tyabji).',
        },
        {
          id: 'exp-ea-p2',
          text: 'Lord Lytton’s viceroyalty (1876–1880) deeply alienated Indian opinion through the Delhi Durbar of 1877 amid a devastating famine, lowering the ICS maximum age from 21 to 19 (1876), the Vernacular Press Act (1878, "Gagging Act"), the Arms Act (1878), and abolition of cotton import duties. When Lord Ripon’s Ilbert Bill (1883)—seeking to empower Indian magistrates to try European British subjects—was watered down by ferocious European "White Mutiny" agitation, Indian leaders recognized the urgent necessity of an all-India political platform, culminating in the Indian National Congress in 1885.',
        },
      ],
    },
    {
      id: 'exp-revision',
      heading: '10. Exam Relevance & Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'exp-rev-p1',
          text: 'For Prelims, keep exact dates and pairings sharp: Subsidiary Alliance (1798, Hyderabad first) vs Doctrine of Lapse (Satara 1848 first); Permanent Settlement (1793) vs Ryotwari (1820) vs Mahalwari (1822); Regulation XVII (1829 Sati), Widow Remarriage Act (1856), Age of Consent Act (1891); and regional 1857 leaders vs British suppressors.',
        },
        {
          id: 'exp-rev-p2',
          text: 'For Mains GS-I, trace the direct structural arc linking colonial revenue/de-industrialization to pre-1857 tribal/peasant revolts and 1857, and analyze how 1858 transformed imperial policy toward princes, army caste-balancing, and reactionary conservatism.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-1857-ncert',
      title: 'Themes in Indian History Part III (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 9 & 10: Colonialism and the Countryside; Rebels and the Raj — The Revolt of 1857',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-1857-chandra',
      title: 'India’s Struggle for Independence',
      institution: 'Bipan Chandra, Mridula Mukherjee, Aditya Mukherjee, K.N. Panikkar, Sucheta Mahajan / Penguin Books',
      chapterOrDocument: 'Chapters 1–5: The First Major Challenge (1857), Civil Rebellions & Tribal Uprisings, Socio-Religious Reforms, Foundation of INC',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-1857-bandyopadhyay',
      title: 'From Plassey to Partition and After: A History of Modern India',
      institution: 'Sekhar Bandyopadhyay / Orient BlackSwan',
      chapterOrDocument: 'Chapters 2–4: British Empire in India, Early Indian Responses & Reform, The Revolt of 1857',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-1857-1',
      topicId: 'hist-revolt-1857-nationalism',
      subjectId: 'history',
      question:
        'Which of the following statements accurately describes the Ryotwari Land Revenue System introduced in Madras and Bombay Presidencies?',
      options: [
        'Revenue was permanently fixed with hereditary zamindars under a Sunset Law.',
        'Settlement was made directly with individual peasant cultivators (Ryots) without intermediaries, subject to periodic revision.',
        'Revenue was assessed collectively on entire village communities through the village headman (Lambardar).',
        'It covered roughly 19% of British India, confined exclusively to Bengal and Bihar.',
      ],
      correctIndex: 1,
      explanation:
        'Pioneered by Alexander Read and Thomas Munro (1820), the Ryotwari system eliminated zamindari middlemen and assessed individual cultivators (Ryots) directly, though high rates and periodic upward revisions triggered severe agrarian distress.',
      incorrectOptionExplanations: {
        0: 'This describes Cornwallis’s Permanent Settlement (Zamindari) of 1793.',
        2: 'This describes the Mahalwari system introduced by Holt Mackenzie (1822) in the North-Western Provinces and Punjab.',
        3: 'Permanent Settlement covered ~19% of British India; Ryotwari covered roughly 51%.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-1857-2',
      topicId: 'hist-revolt-1857-nationalism',
      subjectId: 'history',
      question:
        'Which of the following pairs of 19th-century socio-religious reformers and their literary works/institutions are correctly matched?\n1. Jyotirao Phule — Gulamgiri and Satyashodhak Samaj\n2. Swami Dayananda Saraswati — Satyarth Prakash and Arya Samaj\n3. Raja Ram Mohan Roy — Tuhfat-ul-Muwahhidin and Brahmo Samaj\nSelect the correct answer using the code given below:',
      options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
      correctIndex: 3,
      explanation:
        'All three pairs are exact: Jyotirao Phule founded Satyashodhak Samaj (1873) and wrote Gulamgiri; Dayananda Saraswati founded Arya Samaj (1875) and authored Satyarth Prakash; Raja Ram Mohan Roy authored Tuhfat-ul-Muwahhidin (1803–04) and founded Brahmo Samaj (1828).',
      incorrectOptionExplanations: {
        0: 'Pair 3 is also correct; Tuhfat-ul-Muwahhidin was Raja Ram Mohan Roy’s Persian treatise advocating monotheism.',
        1: 'Pair 1 is also correct; Phule authored Gulamgiri in 1873.',
        2: 'Pair 2 is also correct; Dayananda Saraswati authored Satyarth Prakash in 1875.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-1857-3',
      topicId: 'hist-revolt-1857-nationalism',
      subjectId: 'history',
      question:
        'Following the Revolt of 1857, which structural reorganization was recommended by the Peel Commission for the British Indian Army?',
      options: [
        'Increasing the proportion of Indian artillery units and reducing European regiments',
        'Raising the European-to-Indian troop ratio, reserving artillery exclusively for Europeans, and recruiting heavily from designated "martial races"',
        'Abolishing caste and regional distinctions to create uniformly mixed all-India regiments',
        'Dissolving the Punjab and Gurkha contingents in favour of Awadh Brahmins',
      ],
      correctIndex: 1,
      explanation:
        'The Peel Commission instituted strict counter-insurgency checks: raising European ratios (1:2 in Bengal, 2:5 in Madras/Bombay), monopolizing artillery and high-tech arms in British hands, segregating regiments by caste/region, and shifting recruitment away from Awadh/Bihar toward Punjab, Gurkhas, and Pathans.',
      incorrectOptionExplanations: {
        0: 'The Commission did the exact opposite—removing artillery from Indian troops.',
        2: 'The British deliberately promoted caste, regional, and communal counterpoise ("divide and rule") inside regiments.',
        3: 'Awadh and Bihar recruits were reduced precisely because they formed the core of the 1857 Bengal Army mutiny.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-1857-4',
      topicId: 'hist-revolt-1857-nationalism',
      subjectId: 'history',
      question:
        'Why did the Ilbert Bill controversy of 1883 under Lord Ripon mark a turning point in early Indian nationalism?',
      options: [
        'It proposed immediate independence for the Bengal Presidency.',
        'It revealed fierce European racial hostility against granting Indian judges jurisdiction over European British subjects, demonstrating the need for organized all-India political unity.',
        'It introduced universal adult franchise in municipal boards across India.',
        'It repealed the Permanent Settlement across Bengal and Bihar.',
      ],
      correctIndex: 1,
      explanation:
        'C.P. Ilbert’s bill sought to abolish judicial race-privilege by allowing senior Indian magistrates/sessions judges to try European British subjects. The furious "White Mutiny" by Anglo-Indians forced Ripon into a compromise, teaching Indian nationalists the power of organized agitation.',
      incorrectOptionExplanations: {
        0: 'The Ilbert Bill dealt with criminal trial jurisdiction, not political independence.',
        2: 'Ripon’s 1882 Local Self-Government Resolution expanded municipal/district boards with limited property-based franchise, separate from the Ilbert Bill.',
        3: 'The Ilbert Bill had no connection to land revenue settlements.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-1857-5',
      topicId: 'hist-revolt-1857-nationalism',
      subjectId: 'history',
      question:
        'Consider the following pre-1857 rebellions and their leaders:\n1. Santhal Hul (1855–56) — Sidhu and Kanhu Murmu\n2. Paika Rebellion (1817) — Bakshi Jagabandhu\n3. Kol Uprising (1831–32) — Buddho Bhagat\nWhich of the pairs given above are correctly matched?',
      options: ['1 only', '1 and 2 only', '2 and 3 only', '1, 2 and 3'],
      correctIndex: 3,
      explanation:
        'All three pairs are exact: Sidhu and Kanhu Murmu led the 1855–56 Santhal Hul in Rajmahal hills; Bakshi Jagabandhu Vidyadhar led the 1817 Paika militia uprising in Khurda (Odisha); and Buddho Bhagat led the 1831–32 Kol insurrection in Chotanagpur.',
      incorrectOptionExplanations: {
        0: 'Pairs 2 and 3 are also correctly matched.',
        1: 'Pair 3 is also correctly matched.',
        2: 'Pair 1 is also correctly matched.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
