import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'soc-diversity-social-structure',
  subjectId: 'indian-society',
  unitId: 'soc-u1',
  unitTitle: 'Social Structure, Demographics & Empowerment',
  chapterId: 'soc-c1',
  chapterTitle: 'Indian Diversity, Caste, Tribe, Secularism & Regionalism',
  title: 'Salient Features of Indian Society: Diversity, Caste, Tribe, Secularism & Regionalism',
  description:
    'Comprehensive sociological analysis of India’s linguistic, religious, and cultural pluralism, the caste–class–tribe continuum, family and kinship transformations, communalism, positive secularism, and regionalism.',
  syllabusMapping: ['upsc-gs1-soc-demographics'],
  examTags: ['UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale:
        'Articles 15, 16, 17, 25–30, 341–342, Fifth/Sixth Schedules, and the SR Bommai ruling institutionalize equality, secularism, and tribal autonomy.',
    },
    {
      subjectId: 'history',
      rationale:
        'Social reform movements (Phule, Ambedkar, Periyar, Narayana Guru) and colonial ethnography reshaped caste, communal, and regional identities.',
    },
  ],
  importantFacts: [
    'According to Census 2011, Scheduled Castes constitute 16.6% and Scheduled Tribes constitute 8.6% of India’s total population; India recognizes 22 languages in the Eighth Schedule.',
    'Sociologist M.N. Srinivas conceptualized "Sanskritization" (upward positional mobility by adopting upper-caste rituals) and "Dominant Caste" (numerical strength, land ownership, and political power in a locality).',
    'G.S. Ghurye identified six classic features of the traditional caste system: segmental division, hierarchy, restrictions on feeding/social intercourse, civil/religious disabilities and privileges, lack of unrestricted choice of occupation, and endogamy.',
    'The Xaxa Committee (High-Level Committee on Socio-Economic, Health and Educational Status of Tribal Communities, 2014) examined Panchsheel principles and fifth/sixth schedule governance gaps.',
    'In S.R. Bommai v. Union of India (1994), a nine-judge Supreme Court bench held Secularism to be part of the Basic Structure of the Constitution.',
    'Rajni Kothari observed in "Caste in Indian Politics" (1970) that democracy politicizes caste while caste mobilizes democratic participation, producing "caste associations" rather than erasing caste.',
  ],
  sections: [
    {
      id: 'soc-div-intro',
      heading: '1. Unity in Diversity & Pluralistic Architecture of Indian Society',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'soc-div-p1',
          text: 'Indian society represents a civilizational synthesis shaped over millennia by geographic isolation behind the Himalayas, internal ecological variation, and sustained migrations and cultural exchanges across Eurasia and the Indian Ocean. Sociologically, diversity in India is not mere coexistence of atomized groups ("salad bowl" or segregated pluralism) but an interlocking web of linguistic, religious, sectarian, caste, tribal, and regional identities.',
          keyPoint: true,
        },
        {
          id: 'soc-div-p2',
          text: 'Anthropological and Census records capture this scale: Census 2011 recorded 121 major languages (with 22 scheduled in the Eighth Schedule and over 19,500 raw mother-tongue returns), six major religious communities (Hinduism 79.8%, Islam 14.2%, Christianity 2.3%, Sikhism 1.7%, Buddhism 0.7%, Jainism 0.4% alongside indigenous tribal faiths), and over 700 Scheduled Tribes and 1,200+ Scheduled Castes.',
        },
      ],
      bulletPoints: [
        'Linguistic Pluralism: Indo-Aryan, Dravidian, Austroasiatic (Munda, Khasi), and Tibeto-Burman language families; linguistic reorganization of states (1956) turned potential secessionist pressures into administrative federalism.',
        'Religious Syncretism: Bhakti and Sufi movements, shared sacred spaces, and vernacular devotional literature created composite cultural idioms (Ganga–Jamuni Tehzeeb) alongside distinct doctrinal traditions.',
        'Ecological–Cultural Zones: Physiographic diversity (mountains, alluvial plains, Deccan plateau, arid deserts, islands) produced distinct agrarian calendars, cuisines, and kinship norms.',
      ],
    },
    {
      id: 'soc-div-caste',
      heading: '2. Caste System: Conceptual Foundations, Continuity & Change',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'soc-div-p3',
          text: 'Whereas the textual Varna model (Brahmin, Kshatriya, Vaishya, Shudra) presents a fourfold ritual hierarchy, lived social reality operates through Jati—thousands of endogamous, region-specific birth groups linked historically to hereditary occupations and localized status rankings. As NCERT Class XII Sociology emphasizes, colonial censuses (notably Herbert Risley’s 1901 Census) rigidified fluid local rankings by attempting to enumerate and rank castes nationally.',
          keyPoint: true,
        },
        {
          id: 'soc-div-p4',
          text: 'Modernization, urbanization, constitutional abolition of untouchability (Article 17), affirmative action, and land reforms weakened ritual purity–pollution norms in urban public spaces, yet caste endures through endogamy, political mobilization, social capital networks, and occupational segmentation—especially in sanitation and informal labour.',
        },
      ],
      subtopics: [
        {
          id: 'soc-div-sub-srinivas',
          heading: 'Key Sociological Processes: Sanskritization, Westernization & Dominant Caste',
          paragraphs: [
            {
              id: 'soc-div-p5',
              text: 'M.N. Srinivas explained that caste was never completely static. Through Sanskritization, lower or middle castes adopted vegetarianism, teetotalism, and Brahmanical rituals over one or two generations to claim higher positional status—though this altered a group’s rank without dismantling hierarchy itself. Conversely, Westernization introduced secular education, legal equality, and bureaucratic careers that often advantaged upper castes early on ("cumulative inequality").',
            },
          ],
          bulletPoints: [
            'Dominant Caste: A caste wielding decisive local influence via numerical preponderance, arable land ownership, and political patronage (e.g., Marathas, Jats, Patidars, Lingayats, Vokkaligas, Yadavs, Reddys).',
            'Politicization of Caste (Rajni Kothari): Universal adult franchise incentivized horizontal aggregation into caste federations, transforming caste into an interest-group bargaining vehicle.',
            'Caste and Class Nexus (Andre Beteille): In traditional villages, caste, class, and power overlapped ("closed stratification"); post-independence markets introduced divergence, though Dalit and Adivasi households still disproportionately occupy lower-income quintiles.',
          ],
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'caste-continuity-change-table',
            caption: 'Structural Continuity vs Transformation in India’s Caste System',
            headers: ['Dimension', 'Traditional / Colonial Order', 'Contemporary Post-1991 Reality'],
            rows: [
              ['Commensality & Public Space', 'Strict ritual pollution taboos on shared dining, wells, and temples.', 'Largely eroded in urban transit, workplaces, and commercial spaces; persists covertly in rural pockets.'],
              ['Marriage (Endogamy)', 'Strict Jati endogamy enforced by caste panchayats.', 'Remains overwhelmingly endogamous (IHDS/NFHS data show <6% inter-caste marriages); matrimonial portals modernize endogamy.'],
              ['Occupation', 'Hereditary Jati-linked trades and Jajmani reciprocity.', 'Decoupled in formal/service sectors; persists in manual scavenging, sanitation, and informal artisanal clusters.'],
              ['Politics & Identity', 'Vertical deference to ritual elites.', 'Horizontal caste associations, OBC/SC/ST electoral mobilization, and competitive demands for backward-class status.'],
            ],
          },
        },
      ],
    },
    {
      id: 'soc-div-tribe',
      heading: '3. Tribal Communities: Classification, Panchsheel & Integration Debates',
      kind: 'classification',
      paragraphs: [
        {
          id: 'soc-div-p6',
          text: 'Scheduled Tribes (notified under Article 342) constitute 8.6% of India’s population (10.43 crore in Census 2011) and exhibit extraordinary internal heterogeneity across geography, language, and livelihood—ranging from Particularly Vulnerable Tribal Groups (75 PVTGs) to settled agriculturalists in Central India and literate, Christian-majority societies in the Northeast.',
        },
        {
          id: 'soc-div-p7',
          text: 'During the 1940s–1950s, a classic anthropological debate pitted Verrier Elwin’s early "isolationist" proposal (protecting tribes from exploitative moneylenders and cultural erosion) against G.S. Ghurye’s "assimilationist" view ("Backward Hindus"). Jawaharlal Nehru synthesized a middle path in the 1958 Tribal Panchsheel: development along lines of tribal genius, respect for land and forest rights, training local cadres, avoiding over-administration, and measuring outcomes by human character rather than money spent.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Central Indian Belt (~85% of ST population across MP, Chhattisgarh, Jharkhand, Odisha, Maharashtra, Rajasthan, Gujarat): Faces acute land alienation, mining displacement, deforestation, and LWE vulnerability.',
        'North-Eastern Belt (~12% of ST population): Protected under Sixth Schedule Autonomous District Councils (Assam, Meghalaya, Tripura, Mizoram) and Inner Line Permit / Article 371A & 371G safeguards.',
        'Statutory Protection: PESA Act, 1996 (Gram Sabha consent in Fifth Schedule areas) and Forest Rights Act, 2006 (individual and community forest rights).',
      ],
      callout: {
        title: 'Xaxa Committee (2014) Diagnostic',
        body: 'The Virginius Xaxa High-Level Committee highlighted five critical tribal deficits: poor implementation of PESA and FRA, involuntary displacement without consent, educational/health gaps, criminalization through forest/excise laws, and weak functioning of Tribal Advisory Councils.',
        variant: 'concept',
      },
    },
    {
      id: 'soc-div-family-kinship',
      heading: '4. Family, Marriage & Kinship Transformations',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'soc-div-p8',
          text: 'Sociologists such as Irawati Karve mapped India’s contrasting kinship zones: North Indian kinship emphasizes village exogamy, hypergamy, and patrilocal joint households, whereas South Indian kinship permits cross-cousin and maternal uncle–niece marriages, fostering closer natal-family support for women. Matrilineal pockets persist among the Khasis, Garos (Meghalaya), and historical Nayar Tarawads (Kerala).',
        },
        {
          id: 'soc-div-p9',
          text: 'Rather than a simple linear shift from "joint" to "nuclear" families, A.M. Shah and Pauline Kolenda showed that nuclearization often reflects demographic life-cycle stages and urban migration while "functional jointness" persists—extended kin share financial remittances, eldercare, festival rituals, and crisis support across cities and villages.',
        },
      ],
    },
    {
      id: 'soc-div-secularism',
      heading: '5. Secularism vs Communalism: Indian Model & Challenges',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'soc-div-p10',
          text: 'Indian secularism differs fundamentally from Western/French (Laïcité) models of strict wall-of-separation. As political theorist Rajeev Bhargava explains, India practises "principled distance": the State has no official religion, guarantees equal freedom of conscience (Articles 25–28), and intervenes selectively in religious practices to advance constitutional reform (e.g., temple entry under Article 25(2)(b), abolition of triple talaq) while offering non-discriminatory support to minority institutions (Article 30).',
          keyPoint: true,
        },
        {
          id: 'soc-div-p11',
          text: 'Communalism, as defined by historian Bipan Chandra, is an ideology asserting that followers of a religion necessarily share secular political and economic interests, progressing through three stages: mild community consciousness, liberal/competitive communalism, and extreme/antagonistic communalism. Communal polarization threatens constitutional fraternity and internal security.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'secularism-models-table',
            caption: 'Western Secularism vs Indian Positive Secularism (Principled Distance)',
            headers: ['Feature', 'Western Model (US / France)', 'Indian Model (Constitutional)'],
            rows: [
              ['Church–State Boundary', 'Strict mutual exclusion / non-interference.', 'Principled distance; State may engage or regulate to uphold equality and dignity.'],
              ['Focus of Rights', 'Primarily individual religious liberty.', 'Both individual freedom (Art 25) and group/minority rights (Arts 26, 29, 30).'],
              ['Public Expression', 'Privatization of religious symbols in public institutions (especially France).', 'Equal public respect (Sarva Dharma Sambhava); state holidays and non-preferential recognition.'],
              ['Social Reform Power', 'Limited state intervention in internal religious doctrine.', 'Explicit power under Art 25(2) for social welfare, reform, and throwing open public temples.'],
            ],
          },
        },
      ],
    },
    {
      id: 'soc-div-regionalism',
      heading: '6. Regionalism: Forms, Drivers & Accommodation Mechanisms',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'soc-div-p12',
          text: 'Regionalism denotes attachment to a sub-national territory defined by language, history, ethnicity, or economic grievance. In India, regionalism has operated both constructively—deepening federal democracy through statehood movements (Andhra, Maharashtra, Punjab, Jharkhand, Chhattisgarh, Uttarakhand, Telangana)—and disruptively when manifested as "sons-of-the-soil" nativism (Myron Weiner) or armed secessionism.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'regionalism-timeline',
          title: 'Evolution of Linguistic & Regional Accommodation in India',
          items: [
            {
              yearOrPeriod: '1948–1955',
              event: 'Dhar Commission, JVP Committee & Fazl Ali Commission',
              significance: 'Initially cautious on linguistic provinces; Fazl Ali Commission (1955) endorsed linguistic reorganization balanced with national unity and administrative viability.',
            },
            {
              yearOrPeriod: '1956',
              event: 'States Reorganisation Act & 7th Constitutional Amendment',
              significance: 'Created 14 States and 6 UTs largely along linguistic boundaries, defusing linguistic unrest and stabilizing federal politics.',
            },
            {
              yearOrPeriod: '1963–1967',
              event: 'Official Languages Act & Three-Language Formula',
              significance: 'Retained English alongside Hindi indefinitely for Union official work, reassuring non-Hindi southern states.',
            },
            {
              yearOrPeriod: '2000 & 2014',
              event: 'Creation of Chhattisgarh, Jharkhand, Uttarakhand & Telangana',
              significance: 'Shifted state reorganization rationale from pure language to tribal identity, developmental neglect, and administrative efficiency.',
            },
          ],
        },
      ],
    },
    {
      id: 'soc-div-constitutional',
      heading: '7. Constitutional & Statutory Safeguards for Pluralism',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'soc-div-p13',
          text: 'The Constitution embeds structural protections against majoritarian assimilation and historical social exclusion through Fundamental Rights, Directive Principles, special schedules, and statutory enforcement acts.',
        },
      ],
      bulletPoints: [
        'Articles 14–18: Substantive equality, ban on caste/religion/sex/place-of-birth discrimination (Art 15), enabling reservations (Arts 15(4)–(6), 16(4)–(6)), and abolition of untouchability (Art 17).',
        'Articles 25–30 & 350A/350B: Freedom of religion, minority educational rights, mother-tongue primary instruction, and Special Officer for Linguistic Minorities.',
        'SC/ST (Prevention of Atrocities) Act, 1989 (amended 2015, 2018) and Protection of Civil Rights Act, 1955 penalize caste-based violence and untouchability.',
        'Fifth Schedule (Scheduled Areas across 10 states) and Sixth Schedule (ADCs in Assam, Meghalaya, Tripura, Mizoram) safeguard tribal land and customary law.',
      ],
    },
    {
      id: 'soc-div-challenges',
      heading: '8. Contemporary Structural Challenges & Way Forward',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'soc-div-p14',
          text: 'Despite constitutional safeguards, Indian social cohesion faces persistent frictions: caste-based atrocities and honour killings driven by strict endogamy; competitive sub-categorization demands within OBCs/SCs (addressed by Rohini Commission on OBC sub-categorization and the 2024 Supreme Court 7-judge bench ruling in State of Punjab v. Davinder Singh permitting sub-classification of SCs); digital echo chambers amplifying communal rumours; and inter-state migration tensions testing portable welfare and local job quotas.',
        },
        {
          id: 'soc-div-p15',
          text: 'Strengthening social solidarity requires pairing legal enforcement with socio-economic integration: universalizing quality public schooling (reducing segregated schooling), enforcing PESA/FRA and urban migrant portability (One Nation One Ration Card), regulating algorithmic hate speech, and fostering inter-community civic institutions.',
        },
      ],
    },
    {
      id: 'soc-div-cross',
      heading: '9. Cross-Subject Linkages & Exam Application',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'soc-div-p16',
          text: 'In UPSC Mains GS I, questions frequently ask how caste is changing in contemporary India (continuity vs transformation), whether regionalism threatens or strengthens Indian federalism, or how Indian secularism differs from Western models. Link sociological concepts (Srinivas, Kothari, Beteille) directly with Polity provisions (Arts 15–17, 25–30, Schedules V & VI) and Economic data (PLFS, NFHS, Census) to craft high-scoring answers.',
        },
      ],
      callout: {
        title: 'Mains Answer Framework Tip',
        body: 'Never treat caste, communalism, or regionalism as one-dimensional evils; contrast pathological manifestations (untouchability, riots, violent nativism) with democratic/positive forms (affirmative mobilization, cultural pluralism, linguistic federalism).',
        variant: 'exam-tip',
      },
    },
    {
      id: 'soc-div-revision',
      heading: '10. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'soc-div-p17',
          text: 'Indian society balances deep-rooted diversity with institutional unity through constitutional federalism, positive secularism, and targeted social justice, even as caste endogamy, tribal marginalization, and communal polarization remain active policy challenges.',
        },
      ],
      bulletPoints: [
        'Census 2011: SC 16.6%, ST 8.6%; 22 Eighth Schedule languages.',
        'Sociologists: Ghurye (6 caste features), Srinivas (Sanskritization, Dominant Caste), Kothari (Politicization of Caste), Karve (Kinship zones), Beteille (Caste–Class–Power).',
        'Tribal Policy: Nehru’s 1958 Panchsheel, Fifth/Sixth Schedules, PESA 1996, FRA 2006, Xaxa Committee 2014.',
        'Secularism: Principled distance (Arts 25–30), S.R. Bommai (1994) Basic Structure.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-soc-div-ncert12',
      title: 'Indian Society (Class XII) & Social Change and Development in India (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters on Social Institutions (Caste, Tribe, Family) & Cultural Change',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-soc-div-census',
      title: 'Census of India 2011 — Primary Census Abstract & Language / Religion Tables',
      institution: 'Office of the Registrar General & Census Commissioner, India (MHA)',
      chapterOrDocument: 'Scheduled Castes, Scheduled Tribes, Religion & Language Data',
      url: 'https://censusindia.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-soc-div-xaxa',
      title: 'Report of the High Level Committee on Socio-Economic, Health and Educational Status of Tribal Communities of India',
      institution: 'Ministry of Tribal Affairs, Government of India',
      chapterOrDocument: 'Xaxa Committee Report (2014)',
      url: 'https://tribal.nic.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-soc-div-1',
      topicId: 'soc-diversity-social-structure',
      subjectId: 'indian-society',
      question:
        'In M.N. Srinivas’s sociological framework, what distinguishes "Sanskritization" from structural dismantling of the caste hierarchy?',
      options: [
        'Sanskritization replaces birth-based Jati with class-based meritocracy across India.',
        'Sanskritization enables positional upward mobility for a middle/lower caste within the hierarchy without altering the hierarchical system itself.',
        'Sanskritization refers exclusively to the legal abolition of untouchability under Article 17.',
        'Sanskritization occurs only through conversion out of Hinduism.',
      ],
      correctIndex: 1,
      explanation:
        'M.N. Srinivas emphasized that Sanskritization involves positional change—not structural change: a caste moves up by adopting upper-caste rituals and lifestyle, while the unequal caste order itself remains intact.',
      incorrectOptionExplanations: {
        0: 'Sanskritization operates within the caste framework rather than replacing caste with pure economic class.',
        2: 'Article 17 is a constitutional legal prohibition, not the cultural process studied by Srinivas.',
        3: 'Srinivas also noted Sanskritization among tribes and sects, not exclusively via religious conversion.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-div-2',
      topicId: 'soc-diversity-social-structure',
      subjectId: 'indian-society',
      question:
        'Which of the following is NOT one of the three criteria used by M.N. Srinivas to define a "Dominant Caste" in rural India?',
      options: [
        'Numerical preponderance in the locality',
        'Control over arable land and economic resources',
        'Highest ritual ranking in the textual Varna hierarchy',
        'Access to local political power and patronage',
      ],
      correctIndex: 2,
      explanation:
        'Srinivas showed that a Dominant Caste need not occupy the highest ritual Varna (Brahmin); peasant castes holding land, numbers, and political clout—and not ranked at the very bottom ritually—frequently dominate village life.',
      incorrectOptionExplanations: {
        0: 'Numerical strength is a key element of Srinivas’s Dominant Caste concept.',
        1: 'Ownership of cultivable land underpins economic dominance in rural India.',
        3: 'Local political influence and patronage are core attributes of a Dominant Caste.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-div-3',
      topicId: 'soc-diversity-social-structure',
      subjectId: 'indian-society',
      question:
        'How does India’s constitutional model of secularism ("principled distance") differ from the French model of Laïcité?',
      options: [
        'Indian secularism bans all religious educational institutions from receiving state recognition.',
        'Indian secularism allows non-discriminatory state engagement and social reform legislation (such as Article 25(2)) while guaranteeing minority group rights under Articles 29–30.',
        'French Laïcité recognizes a state religion alongside minority personal laws.',
        'Indian secularism enforces a strict wall prohibiting the state from regulating temple entry or religious endowments.',
      ],
      correctIndex: 1,
      explanation:
        'Unlike strict separation in French Laïcité, Indian positive secularism combines equal respect for all faiths with principled state intervention for social reform (e.g., Art 25(2)(b)) and protection of minority cultural/educational rights (Arts 29–30).',
      incorrectOptionExplanations: {
        0: 'Article 30 explicitly protects the right of religious and linguistic minorities to establish and administer educational institutions without discrimination in state aid.',
        2: 'France has no state religion and enforces strict separation in public institutions.',
        3: 'Article 25(2) explicitly empowers the Indian state to regulate secular aspects of religion and throw open Hindu religious institutions of a public character.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-div-4',
      topicId: 'soc-diversity-social-structure',
      subjectId: 'indian-society',
      question:
        'The Sixth Schedule of the Constitution of India provides Autonomous District Councils (ADCs) specifically for tribal areas in which four states?',
      options: [
        'Jharkhand, Chhattisgarh, Odisha, and Madhya Pradesh',
        'Assam, Meghalaya, Tripura, and Mizoram',
        'Nagaland, Manipur, Arunachal Pradesh, and Sikkim',
        'Rajasthan, Gujarat, Maharashtra, and Telangana',
      ],
      correctIndex: 1,
      explanation:
        'Under Articles 244(2) and 275(1), the Sixth Schedule establishes Autonomous District and Regional Councils in Assam, Meghalaya, Tripura, and Mizoram.',
      incorrectOptionExplanations: {
        0: 'These states have Fifth Schedule Scheduled Areas, not Sixth Schedule ADCs.',
        2: 'Nagaland and Arunachal Pradesh have special constitutional provisions (e.g., Art 371A) or Inner Line regimes rather than Sixth Schedule ADCs.',
        3: 'These states fall under the Fifth Schedule for Scheduled Areas.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-soc-div-5',
      topicId: 'soc-diversity-social-structure',
      subjectId: 'indian-society',
      question:
        'Which thesis did sociologist A.M. Shah establish regarding family structure in modernizing India?',
      options: [
        'Urbanization has completely eliminated joint-family sentiment and extended-kin reciprocity.',
        'Small or nuclear residential households often coexist with strong "functional jointness" across economic, ritual, and caregiving ties.',
        'Joint families existed only after the 1991 economic reforms.',
        'Matrilineal kinship is uniform across all northern Indian states.',
      ],
      correctIndex: 1,
      explanation:
        'A.M. Shah demonstrated from historical and census data that small household size was always common in India and that residentially nuclear households maintain strong functional jointness with extended kin.',
      incorrectOptionExplanations: {
        0: 'Field studies show extended-kin remittances, eldercare, and ritual obligations persist strongly despite separate urban residences.',
        2: 'Joint-family ideals and multi-generational households predate 1991 by centuries.',
        3: 'Northern India is predominantly patrilineal and patrilocal; matrilineal systems are concentrated in Meghalaya (Khasi, Garo) and historical Kerala.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
