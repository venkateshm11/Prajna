import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'ir-foreign-policy-neighbourhood',
  subjectId: 'international-relations',
  unitId: 'ir-u1',
  unitTitle: 'Foreign Policy, Bilateral & Multilateral Order',
  chapterId: 'ir-c1',
  chapterTitle: 'India’s Foreign Policy & Neighbourhood Relations',
  title: 'Evolution of India’s Foreign Policy, Doctrines & Neighbourhood Relations',
  description:
    'Comprehensive MEA-grounded study of India’s foreign policy trajectory from Panchsheel and Non-Alignment to Multi-Alignment and Strategic Autonomy, the Gujral Doctrine, Neighbourhood First, Act East, SAGAR/MAHASAGAR, Indian Ocean diplomacy, and bilateral ties across South Asia.',
  syllabusMapping: ['upsc-gs2-ir-multilateral'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS II'],
  difficulty: 'intermediate',
  estimatedMinutes: 42,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'internal-security',
      rationale:
        'Cross-border terrorism, porous Himalayan/riverine frontiers, drug/arms trafficking, and maritime coastal security connect neighbourhood diplomacy directly with GS III Internal Security.',
    },
    {
      subjectId: 'geography',
      rationale:
        'Trans-boundary river basins (Indus, Ganga–Brahmaputra–Meghna, Teesta, Mahakali), Siliguri Corridor, and Indian Ocean chokepoints (Malacca, Hormuz, Bab el-Mandeb) shape strategic calculus.',
    },
  ],
  importantFacts: [
    'Panchsheel (Five Principles of Peaceful Coexistence) was formally articulated in the 1954 India–China Agreement on Tibet and later anchored the 1955 Bandung Conference and the Non-Aligned Movement (NAM, Belgrade 1961).',
    'The Gujral Doctrine (1996–97), articulated by I.K. Gujral, committed India to non-reciprocity in extending unilateral concessions in good faith to smaller neighbours (excluding Pakistan) while expecting neighbours not to allow their territory to be used against India’s security.',
    'India shares its longest international land border with Bangladesh (~4,096.7 km), resolved via the 100th Constitutional Amendment Act, 2015 (Land Boundary Agreement, swapping 111 Indian and 51 Bangladeshi enclaves).',
    'The Indus Waters Treaty (1960), brokered by the World Bank, allocates the three Eastern Rivers (Ravi, Beas, Sutlej) to India and the three Western Rivers (Indus, Jhelum, Chenab) predominantly to Pakistan, permitting India limited non-consumptive run-of-the-river hydroelectric use.',
    'India’s Look East Policy (1991) was upgraded to "Act East Policy" in 2014 to integrate Northeast India with ASEAN via multimodal corridors (Kaladan Multi-Modal Transit Transport Project, India–Myanmar–Thailand Trilateral Highway).',
    'Launched in 2015, SAGAR (Security and Growth for All in the Region)—expanded in recent MEA articulation as MAHASAGAR—anchors India as a "Net Security Provider" and "First Responder" across the Indian Ocean Region.',
  ],
  sections: [
    {
      id: 'ir-fp-intro',
      heading: '1. Core Principles & Constitutional Anchor of India’s Foreign Policy',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'ir-fp-p1',
          text: 'Article 51 of the Directive Principles of State Policy directs the Indian State to promote international peace and security, maintain just and honourable relations between nations, foster respect for international law and treaty obligations, and encourage settlement of international disputes by arbitration. Grounded in civilizational ethos (Vasudhaiva Kutumbakam—the world is one family) and anti-colonial solidarity, India’s external posture seeks to safeguard territorial sovereignty while accelerating domestic economic transformation.',
          keyPoint: true,
        },
        {
          id: 'ir-fp-p2',
          text: 'Over seven decades, India’s grand strategy has transitioned from Nehruvian idealism and Non-Alignment (preserving freedom of judgment during US–Soviet bipolarity), through post-1971 pragmatic realism (1971 Indo-Soviet Treaty, 1974 peaceful nuclear test), to post-1991 economic integration ("Look East") and contemporary Multi-Alignment / Strategic Autonomy ("Vishwa Mitra"—issue-based partnerships across competing poles without joining rigid military alliances).',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'indian-fp-timeline',
          title: 'Doctrinal Evolution of India’s Foreign Policy (1947–Present)',
          items: [
            {
              yearOrPeriod: '1947–1962',
              event: 'Nehruvian Idealism, Panchsheel & Non-Alignment',
              significance: 'Rejected Cold War military blocs (NATO/SEATO); co-founded NAM (1961); suffered strategic shock in the 1962 Sino-Indian border conflict.',
            },
            {
              yearOrPeriod: '1965–1990',
              event: 'Strategic Realism & Regional Primacy',
              significance: '1971 Liberation of Bangladesh, 1974 Pokhran-I, 1984 Siachen preemption, and Indira Doctrine asserting regional security primacy.',
            },
            {
              yearOrPeriod: '1991–2013',
              event: 'Post-Cold War Recalibration & Look East',
              significance: '1991 LPG opening, 1996–97 Gujral Doctrine of non-reciprocity, 1998 Pokhran-II nuclear status (No First Use doctrine), and 2008 India–US Civil Nuclear Deal.',
            },
            {
              yearOrPeriod: '2014–Present',
              event: 'Neighbourhood First, Act East, SAGAR & Multi-Alignment',
              significance: 'Proactive issue-based diplomacy (QUAD + BRICS + SCO), Vaccine Maitri / Global South leadership, and Digital Public Infrastructure (DPI) diplomacy.',
            },
          ],
        },
      ],
    },
    {
      id: 'ir-fp-doctrines',
      heading: '2. Key Doctrinal Pillars: Gujral, Neighbourhood First, Act East & SAGAR',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'ir-fp-p3',
          text: 'Four interlocking doctrines organize India’s regional engagement today, balancing asymmetrical geography (India accounts for ~70%+ of South Asia’s area, population, and GDP) with mutual economic benefit and security redlines.',
        },
      ],
      bulletPoints: [
        'Gujral Doctrine (1996): Five principles rooted in non-reciprocal generosity toward Bangladesh, Bhutan, Maldives, Nepal, and Sri Lanka; non-interference in internal affairs; territorial integrity; peaceful bilateral dispute resolution; and zero tolerance for anti-India militant sanctuaries.',
        'Neighbourhood First (2014): Prioritizes high-level political outreach, cross-border physical/energy/digital connectivity (BBIN Motor Vehicles Agreement, cross-border rail/power grids), Lines of Credit, and rapid Humanitarian Assistance and Disaster Relief (HADR).',
        'Act East Policy (2014): Expands economic, connectivity, and strategic ties with ASEAN, Japan, South Korea, and Australia—positioning Northeast India as a land-bridge to Southeast Asia.',
        'SAGAR (2015) & Indian Ocean Leadership: Integrates blue economy, maritime domain awareness (IFC-IOR Gurugram), hydrography, and anti-piracy/HADR patrols across littoral islands and East Africa.',
      ],
    },
    {
      id: 'ir-fp-nuclear',
      heading: '3. India’s Nuclear Doctrine & Strategic Autonomy',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'ir-fp-p4',
          text: 'Following the May 1998 Pokhran-II tests, India formalized its Nuclear Doctrine in January 2003 under the Nuclear Command Authority (Political Council chaired by the Prime Minister, Executive Council chaired by the NSA). Despite remaining outside the Nuclear Non-Proliferation Treaty (NPT—viewed by India as discriminatory between "nuclear haves and have-nots") and CTBT, India secured a clean 2008 Nuclear Suppliers Group (NSG) waiver and joined MTCR, Wassenaar Arrangement, and Australia Group due to an impeccable non-proliferation record.',
        },
      ],
      callout: {
        title: 'Pillars of India’s 2003 Nuclear Doctrine',
        body: '(1) Credible Minimum Deterrence; (2) No First Use (NFU)—nuclear weapons used only in retaliation against a nuclear attack on Indian territory or Indian forces anywhere; (3) Massive punitive retaliation; (4) Non-use against non-nuclear-weapon states (unless aligned with nuclear/CBW attack); (5) Strict civilian political control.',
        variant: 'concept',
      },
    },
    {
      id: 'ir-fp-neighbours',
      heading: '4. Bilateral Relations Across India’s Immediate Neighbourhood',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'ir-fp-p5',
          text: 'Because most South Asian states share borders solely with India and not with each other, India sits at the hub of regional stability, trans-boundary water sharing, and trade. At the same time, domestic regime transitions, debt diplomacy, and China’s Belt and Road Initiative (BRI) investments (ports, railways, power plants) create persistent diplomatic tests requiring agile economic and political engagement.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'neighbourhood-relations-table',
            caption: 'India’s Bilateral Matrix in South Asia: Cooperation Pillars vs Friction Points',
            headers: ['Neighbour', 'Key Cooperation & Connectivity Pillars', 'Primary Friction Points / Strategic Risks'],
            rows: [
              ['Bangladesh', '1971 liberation legacy; 2015 LBA; Padma/Akhaura–Agartala rail, Maitri power, Chittagong/Mongla transit, UPI/RuPay links.', 'Teesta water-sharing delay, irregular migration/NRC sensitivities, post-2024 political transition & minority security concerns.'],
              ['Nepal', '1950 Treaty of Peace & Friendship (open border), Arun-III/Phukot Karnali hydropower, Raxaul–Kathmandu rail, Motihari–Amlekhgunj pipeline.', 'Kalapani–Lipulekh–Limpiyadhura map dispute, EPG report backlog, Chinese BRI/infrastructure courtship, Agnipath/Gorkha recruitment queries.'],
              ['Bhutan', 'Exemplary 1949/2007 Friendship Treaty, Punatsangchhu/Mangdechhu hydropower, Gelephu Mindfulness City connectivity, RuPay/UPI integration.', 'Doklam tri-junction security sensitivity and China–Bhutan boundary negotiation dynamics.'],
              ['Sri Lanka', '2022–23 $4B+ emergency financial rescue, Trincomalee energy hub, power-grid/ferry links, Tamil reconciliation (13th Amendment).', 'Palk Bay bottom-trawling fishermen arrests, Chinese research vessels & Hambantota port presence.'],
              ['Maldives', 'Critical IOR chokepoint; HADR (Op Cactus 1988, Op Neer 2014), Greater Malé Connectivity Project, coastal radar & currency swaps.', '"India Out" domestic politics, 2024 military aviation personnel replacement by civilians, debt & Chinese defence pacts.'],
              ['Pakistan', 'Indus Waters Treaty (1960), Kartarpur Corridor (2019), cultural/people ties.', 'Cross-border terrorism, Kashmir/Article 370 freeze, Siachen/Sir Creek, trade suspension since 2019, CPEC traversing PoK.'],
              ['Myanmar & Afghanistan', 'Myanmar: Act East gateway (Kaladan, IMT Highway). Afghanistan: $3B+ development aid (Salma Dam, Parliament), Chabahar access.', 'Myanmar post-2021 civil war & refugee/insurgency spillovers (FMR review); Taliban regime non-recognition & women/minority rights in Afghanistan.'],
            ],
          },
        },
      ],
    },
    {
      id: 'ir-fp-china-factor',
      heading: '5. The "China Factor" & SAARC vs BIMSTEC Pivot',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ir-fp-p6',
          text: 'China’s deep-pocket infrastructure financing across South Asia—including CPEC in Pakistan, Hambantota and Colombo Port City in Sri Lanka, Payra/Padma projects in Bangladesh, and trans-Himalayan connectivity to Nepal—altered South Asia’s traditional strategic equilibrium. Smaller neighbours increasingly practice "hedging", leveraging Beijing for infrastructure capital while relying on New Delhi for geographic proximity, crisis bailouts, and HADR.',
        },
        {
          id: 'ir-fp-p7',
          text: 'Simultaneously, Pakistan’s obstructionism stalled the South Asian Association for Regional Cooperation (SAARC, stalled since 2014 Kathmandu Summit), prompting India to pivot sub-regional integration toward BIMSTEC (Bay of Bengal Initiative for Multi-Sectoral Technical and Economic Cooperation—linking Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka, and Thailand) and the BBIN Motor Vehicles corridor.',
        },
      ],
    },
    {
      id: 'ir-fp-diaspora',
      heading: '6. Soft Power, Diaspora & "First Responder" Diplomacy',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'ir-fp-p8',
          text: 'India’s ~35+ million-strong diaspora (NRIs and OCIs) acts as a strategic bridge generating remittances (~$120B+ annually, highest globally) and political goodwill. Combined with Digital Public Infrastructure exports (UPI, Aadhaar-inspired stacks), Yoga, Ayurveda, Nalanda/Buddhist heritage diplomacy, Vaccine Maitri, and rapid disaster rescues (Operation Maitri in Nepal, Operation Dost in Türkiye, Operation Sagar Bandhu), soft power amplifies India’s credibility as a voice of the Global South.',
        },
      ],
    },
    {
      id: 'ir-fp-challenges',
      heading: '7. Structural Challenges in Neighbourhood Diplomacy',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'ir-fp-p9',
          text: 'Key constraints hamper India’s neighbourhood leadership: (1) Delivery-speed gap—historically slow execution of Indian Lines of Credit projects compared to Chinese timelines; (2) Domestic politicization of bilateral ties in neighbouring elections ("India card" vs "China card"); (3) Intra-regional trade underperformance—South Asia remains one of the least economically integrated regions (<5–6% intra-regional trade vs ~25%+ in ASEAN); and (4) Climate and river-basin stress across the Hindu Kush Himalayas and Sundarbans.',
        },
      ],
    },
    {
      id: 'ir-fp-wayforward',
      heading: '8. Way Forward: Credible Delivery & Sub-Regional Connectivity',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'ir-fp-p10',
          text: 'Consolidating Neighbourhood First requires institutionalizing fast-track project monitoring (like MEA’s Project Monitoring Units), integrating power grids (SAARC/BIMSTEC energy market) and UPI digital payment corridors, insulating economic/people-to-people ties from domestic partisan swings in neighbouring capitals, resolving long-pending water/fisheries disputes empathetically, and strengthening border infrastructure alongside humane management.',
        },
      ],
    },
    {
      id: 'ir-fp-cross',
      heading: '9. Cross-Subject Linkages & Exam Application',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'ir-fp-p11',
          text: 'Link neighbourhood bilateral dossiers with GS III Border Management (FMR with Myanmar, Teesta/Indus water treaties, coastal radars) and GS I Geography (Indian Ocean chokepoints, Himalayan passes). In Mains answers, frame India’s policy around the shift from non-reciprocity (Gujral) to "security-calibrated connectivity and crisis first-responderism".',
        },
      ],
    },
    {
      id: 'ir-fp-revision',
      heading: '10. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'ir-fp-p12',
          text: 'India’s foreign policy blends Constitutional peace mandates (Art 51) and Strategic Autonomy with proactive neighbourhood connectivity, BIMSTEC integration, and Indian Ocean security leadership.',
        },
      ],
      bulletPoints: [
        'Doctrines: Panchsheel (1954), NAM (1961), Gujral Doctrine (1996 non-reciprocity), NFU Nuclear Doctrine (2003), Neighbourhood First & Act East (2014), SAGAR (2015).',
        'Key Treaties/Borders: Indus Waters Treaty (1960), 100th Amendment LBA Bangladesh (2015, 4,096.7 km border), Kaladan & IMT Highway.',
        'Regional Shift: SAARC paralysis → BIMSTEC & BBIN functional connectivity.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-ir-fp-mea',
      title: 'Annual Report & Neighbourhood First / Act East Policy Briefs',
      institution: 'Ministry of External Affairs (MEA), Government of India',
      chapterOrDocument: 'India and its Neighbours; Indian Ocean Region (SAGAR) Division',
      url: 'https://www.mea.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ir-fp-ncert',
      title: 'Politics in India Since Independence (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 4: India’s External Relations',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ir-fp-coi',
      title: 'The Constitution of India — Directive Principles of State Policy (Article 51) & 100th Amendment Act, 2015',
      institution: 'Legislative Department, Ministry of Law and Justice, Government of India',
      chapterOrDocument: 'Promotion of International Peace and Security; India–Bangladesh Land Boundary Agreement',
      url: 'https://legislative.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-ir-fp-1',
      topicId: 'ir-foreign-policy-neighbourhood',
      subjectId: 'international-relations',
      question:
        'What is the defining core tenet of the "Gujral Doctrine" (1996–97) in India’s neighbourhood diplomacy?',
      options: [
        'Strict quid-pro-quo reciprocity on all trade concessions with South Asian neighbours',
        'India offering unilateral concessions in good faith without demanding reciprocity from smaller neighbours, provided their territory is not used against India’s security',
        'Joining a formal collective military defence alliance led by the United States',
        'Replacing bilateral diplomacy with UN Security Council mediation on all South Asian disputes',
      ],
      correctIndex: 1,
      explanation:
        'Articulated by I.K. Gujral, the doctrine recognized India’s asymmetrical size in South Asia and pledged non-reciprocal generosity toward Bangladesh, Bhutan, Maldives, Nepal, and Sri Lanka alongside mutual respect for sovereignty and non-use of territory for hostile acts.',
      incorrectOptionExplanations: {
        0: 'The hallmark of the Gujral Doctrine was explicitly non-reciprocity, not strict quid-pro-quo.',
        2: 'India maintained non-alignment/strategic autonomy and did not join a US military alliance.',
        3: 'A core principle of the Gujral Doctrine is settling disputes bilaterally without external third-party interference.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-fp-2',
      topicId: 'ir-foreign-policy-neighbourhood',
      subjectId: 'international-relations',
      question:
        'Under the Indus Waters Treaty (1960), which set of rivers is allocated for unrestricted use by India?',
      options: [
        'Indus, Jhelum, and Chenab',
        'Ravi, Beas, and Sutlej',
        'Ganga, Yamuna, and Brahmaputra',
        'Indus, Ravi, and Teesta',
      ],
      correctIndex: 1,
      explanation:
        'Brokered by the World Bank in September 1960, the Indus Waters Treaty allocates the three Eastern Rivers (Ravi, Beas, Sutlej) to India and the three Western Rivers (Indus, Jhelum, Chenab) predominantly to Pakistan, with India allowed specified run-of-the-river hydroelectric and limited agricultural/domestic uses.',
      incorrectOptionExplanations: {
        0: 'Indus, Jhelum, and Chenab are the Western Rivers allocated predominantly to Pakistan.',
        2: 'Ganga–Brahmaputra belong to the eastern river system (India–Bangladesh–Nepal–Bhutan), outside the Indus Treaty.',
        3: 'Indus is a Western River and Teesta is part of the Brahmaputra basin.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-fp-3',
      topicId: 'ir-foreign-policy-neighbourhood',
      subjectId: 'international-relations',
      question:
        'Which Constitutional Amendment Act gave legal effect to the 1974 Land Boundary Agreement and its 2011 Protocol between India and Bangladesh?',
      options: [
        '97th Constitutional Amendment Act, 2011',
        '99th Constitutional Amendment Act, 2014',
        '100th Constitutional Amendment Act, 2015',
        '101st Constitutional Amendment Act, 2016',
      ],
      correctIndex: 2,
      explanation:
        'Because ceding Indian territory requires a constitutional amendment under Article 368 (per the 1960 Berubari ruling), Parliament passed the 100th Constitutional Amendment Act, 2015 to exchange 111 Indian enclaves for 51 Bangladeshi enclaves and settle adverse possessions.',
      incorrectOptionExplanations: {
        0: 'The 97th Amendment granted constitutional status to cooperative societies.',
        1: 'The 99th Amendment sought to establish the NJAC (later struck down by the Supreme Court).',
        3: 'The 101st Amendment introduced the Goods and Services Tax (GST).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-fp-4',
      topicId: 'ir-foreign-policy-neighbourhood',
      subjectId: 'international-relations',
      question:
        'Which pair of flagship connectivity projects anchors India’s "Act East Policy" linkage between Northeast India and Myanmar/Southeast Asia?',
      options: [
        'Chabahar Port and International North–South Transport Corridor (INSTC)',
        'Kaladan Multi-Modal Transit Transport Project and India–Myanmar–Thailand Trilateral Highway',
        'Baku–Tbilisi–Kars Railway and Northern Sea Route',
        'China–Pakistan Economic Corridor and Wakhan Corridor',
      ],
      correctIndex: 1,
      explanation:
        'The Kaladan project links Kolkata port via Sittwe port and Kaladan river/road to Mizoram, while the IMT Trilateral Highway connects Moreh (Manipur) through Myanmar to Mae Sot (Thailand).',
      incorrectOptionExplanations: {
        0: 'Chabahar and INSTC connect India westward to Iran, Afghanistan, Central Asia, and Russia.',
        2: 'These are Eurasian/Arctic corridors outside ASEAN Act East connectivity.',
        3: 'CPEC is a Belt and Road corridor linking China and Pakistan through PoK.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-fp-5',
      topicId: 'ir-foreign-policy-neighbourhood',
      subjectId: 'international-relations',
      question:
        'Which Article of the Constitution of India explicitly directs the State to promote international peace and security and foster respect for international law and treaty obligations?',
      options: ['Article 39A', 'Article 44', 'Article 51', 'Article 253'],
      correctIndex: 2,
      explanation:
        'Article 51 in Part IV (Directive Principles of State Policy) lays down the constitutional bedrock of India’s commitment to international peace, honourable relations, international law, and arbitration.',
      incorrectOptionExplanations: {
        0: 'Article 39A provides for equal justice and free legal aid.',
        1: 'Article 44 directs the State to endeavour to secure a Uniform Civil Code.',
        3: 'Article 253 empowers Parliament to enact domestic laws to implement international treaties, whereas Article 51 states the foreign-policy DPSP ideals.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
