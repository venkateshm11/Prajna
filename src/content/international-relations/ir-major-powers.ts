import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'ir-major-powers',
  subjectId: 'international-relations',
  unitId: 'ir-u1',
  unitTitle: 'Foreign Policy, Bilateral & Multilateral Order',
  chapterId: 'ir-c2',
  chapterTitle: 'Bilateral Relations with Major Global Powers',
  title: 'India’s Bilateral Relations with Major Powers: USA, Russia, China, EU, Japan & West Asia',
  description:
    'In-depth analysis of India’s multi-aligned major-power diplomacy: India–US Comprehensive Global Strategic Partnership (iCET, Foundational Defence Pacts), India–Russia Special and Privileged Strategic Partnership, India–China border/trade competition, India–Japan & EU/France strategic vectors, and West Asia’s "Look West" / IMEC architecture.',
  syllabusMapping: ['upsc-gs2-ir-multilateral'],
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
        'Trade deficits with China, FTAs/TEPA (EFTA, India–EU negotiations), energy security from Russia and the Gulf, and semiconductor/iCET investments link directly to India’s external sector.',
    },
    {
      subjectId: 'science-technology',
      rationale:
        'Civil nuclear cooperation, iCET quantum/AI/space partnerships, and indigenous defence indigenization shape strategic tech diplomacy.',
    },
  ],
  importantFacts: [
    'India and the United States have signed all four "Foundational Defence Agreements": GSOMIA (2002), LEMOA (2016), COMCASA (2018), and BECA (2020), alongside the 2023 initiative on Critical and Emerging Technology (iCET).',
    'Following the 2020 Galwan Valley clash along the Line of Actual Control (LAC), India reiterated that bilateral ties with China cannot be normal without peace and tranquillity on the border ("disengagement and de-escalation"), alongside a bilateral trade deficit exceeding $85 billion.',
    'India–Russia relations are anchored by the 2000 Strategic Partnership (upgraded to "Special and Privileged Strategic Partnership" in 2010), spanning BrahMos, Kudankulam nuclear reactors, S-400 air defence, INSTC, and discounted crude oil imports post-2022.',
    'India and Japan share a Special Strategic and Global Partnership featuring the Mumbai–Ahmedabad High-Speed Rail, Acquisition and Cross-Servicing Agreement (ACSA, 2020), and the Supply Chain Resilience Initiative (SCRI with Australia).',
    'In March 2024, India signed the Trade and Economic Partnership Agreement (TEPA) with the 4-nation EFTA bloc (Switzerland, Norway, Iceland, Liechtenstein), securing a $100 billion investment commitment over 15 years.',
    'Announced at the 2023 New Delhi G20 Summit, the India–Middle East–Europe Economic Corridor (IMEC) envisions ship-to-rail multimodal links connecting India, UAE, Saudi Arabia, Jordan, Israel, and Europe.',
  ],
  sections: [
    {
      id: 'ir-mp-intro',
      heading: '1. Strategic Autonomy & Multi-Alignment in a Multipolar World',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'ir-mp-p1',
          text: 'The contemporary international order is marked by US–China strategic rivalry, Russia–West rupture over Ukraine, supply-chain weaponization ("friend-shoring"), and West Asian instability. Rather than joining formal Cold War-style treaty alliances, India practises "multi-alignment" (External Affairs Minister S. Jaishankar’s "India Way"): deepening defence and technology convergence with the United States, Europe, and Japan while preserving legacy defence, energy, and Eurasian balancing ties with Russia and engaging China bilaterally on trade and border stabilization.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'ir-mp-usa',
      heading: '2. India–United States: Comprehensive Global Strategic Partnership',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ir-mp-p2',
          text: 'Transformed from "estranged democracies" during the Cold War to a Comprehensive Global Strategic Partnership, India–US ties pivoted on the 2005–2008 Civil Nuclear Deal (which ended India’s technology-denial isolation) and converged around a Free and Open Indo-Pacific. Today the US is India’s largest or top trading partner (especially in IT services and goods surplus for India), backed by a ~5 million Indian-American diaspora.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'ir-mp-sub-us-pillars',
          heading: 'Defence, iCET Technology & Bilateral Frictions',
          paragraphs: [
            {
              id: 'ir-mp-p3',
              text: 'Designated a Major Defense Partner (2016) with Strategic Trade Authorization Tier-1 (STA-1) status, India signed all four US foundational pacts—LEMOA (logistics exchange), COMCASA (encrypted communications), BECA (geospatial intelligence), and GSOMIA—and launched the 2023 iCET framework (jet-engine co-production GE F414, semiconductors, space, AI, and quantum).',
            },
          ],
          bulletPoints: [
            'Divergences & Frictions: US tariff/GSP trade disputes, H-1B visa restrictions, India’s refusal to join Western sanctions on Russia (S-400 CAATSA waiver tension), and differences over India’s domestic regulatory/human-rights commentary and allegations involving diaspora extremists.',
          ],
        },
      ],
    },
    {
      id: 'ir-mp-russia',
      heading: '3. India–Russia: Special & Privileged Strategic Partnership',
      kind: 'pros-cons',
      paragraphs: [
        {
          id: 'ir-mp-p4',
          text: 'Rooted in the 1971 Indo-Soviet Treaty of Peace, Friendship and Cooperation, Moscow remains an indispensable pillar of India’s strategic calculus—historically supplying ~60%+ of legacy Indian military hardware (T-90s, Su-30MKI, Vikramaditya, S-400, Arihant technical cooperation, BrahMos joint venture), UNSC veto backing on Kashmir, and Kudankulam nuclear reactors.',
        },
        {
          id: 'ir-mp-p5',
          text: 'Post-2022 Ukraine conflict dynamics reshaped ties: India called diplomatically for dialogue ("this is not an era of war"), abstained on punitive UN resolutions, and scaled Russian crude imports sharply to shield domestic inflation. Yet structural anxieties grow around Russia’s deepening "no-limits" economic/military dependence on China, Rupee–Ruble payment imbalances, and defence spare-part delays prompting India to diversify procurement toward France, the US, Israel, and domestic "Atmanirbhar" manufacturing.',
        },
      ],
    },
    {
      id: 'ir-mp-china',
      heading: '4. India–China: Cooperation, Competition & Border Containment',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'ir-mp-p6',
          text: 'Since the 1962 war, India–China ties rested on a delicate modus vivendi (1988 Rajiv Gandhi visit; 1993 and 1996 border agreements): expanding trade while keeping the 3,488 km Line of Actual Control (LAC) peaceful. That compact fractured during Doklam (2017) and the deadly 2020 Galwan Valley clashes in Eastern Ladakh.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Territorial & Hydrological Disputes: Overlapping LAC claims across Western (Aksai Chin), Middle, and Eastern Sectors (Arunachal Pradesh); Chinese stapled visas; upstream Brahmaputra (Yarlung Tsangpo) mega-dam worries; and CPEC sovereignty violation in PoK.',
        'Asymmetric Economic Dependence: Despite banning Chinese apps (2020) and tightening FDI scrutiny (Press Note 3 of 2020), India imports critical APIs (pharma), solar modules, electronics, and telecom machinery from China—creating an ~$85B+ annual trade deficit.',
        '2024 Disengagement & Guarded Diplomacy: October 2024 patrolling agreements at Depsang and Demchok reopened dialogue, yet structural mistrust persists over China’s Indian Ocean naval footprint and NSG/UNSC 1267 terror-listing vetoes.',
      ],
    },
    {
      id: 'ir-mp-matrix',
      heading: '5. Comparative Matrix of India’s Major-Power Partnerships',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'ir-mp-p7',
          text: 'Beyond Washington, Moscow, and Beijing, middle and regional powers—especially Japan, France/EU, and Gulf monarchies—provide critical strategic diversification, green capital, and defence co-development.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'major-powers-table',
            caption: 'Strategic Profile of India’s Relations with Major Global Powers & Regions',
            headers: ['Partner', 'Core Strategic Pillars', 'Key Challenges / Watchpoints'],
            rows: [
              ['United States', '2+2 Dialogue, iCET, Foundational Pacts (LEMOA/COMCASA/BECA), QUAD, $190B+ trade & services.', 'CAATSA/Russia ties, tariffs/GSP, visa bottlenecks, extraterritorial legal frictions.'],
              ['Russia', 'Defence co-production (BrahMos, AK-203), nuclear (Kudankulam), energy security, INSTC, Chennai–Vladivostok corridor.', 'Deepening Moscow–Beijing alignment, defence supply delays, payment settlement bottlenecks.'],
              ['China', 'BRICS/SCO/AIIB engagement, $130B+ bilateral trade volume, boundary Special Representatives dialogue.', 'LAC militarization, ~$85B+ trade deficit, BRI/CPEC in PoK, Indian Ocean encirclement ("String of Pearls").'],
              ['Japan', 'QUAD, SCRI, Mumbai–Ahmedabad HSR, Act East infrastructure in NE India, ACSA defence logistics.', 'Modest bilateral trade volume compared to potential; sensitive domestic agricultural/FTA hurdles.'],
              ['EU & France', 'France: Rafale, Scorpène, Indo-Pacific pillar, nuclear (Jaitapur). EU: Trade & Tech Council (TTC), IMEC, India–EU FTA talks.', 'EU Carbon Border Adjustment Mechanism (CBAM), EUDR deforestation rules, data-adequacy & agri tariff gaps.'],
              ['West Asia (UAE, Saudi, Israel, Iran)', '9M+ Indian diaspora & remittances; UAE CEPA (2022); I2U2; IMEC; Israel agri-defence tech; Iran Chabahar Port.', 'Gaza conflict & Red Sea Houthi shipping disruptions straining IMEC & Arab–Israel balance.'],
            ],
          },
        },
      ],
    },
    {
      id: 'ir-mp-japan-eu',
      heading: '6. Indo-Pacific & European Vectors: Japan, France, EU & EFTA',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'ir-mp-p8',
          text: 'Japan is India’s closest Asian strategic partner—pioneering the "Free and Open Indo-Pacific" concept (Shinzo Abe’s 2007 "Confluence of the Two Seas" address to Indian Parliament) and investing heavily in Delhi Metro, Dedicated Freight Corridors, and Northeast connectivity. In Europe, France serves as India’s most reliable strategic partner (consistent defence transfers without intrusive sanctions, joint Indo-Pacific patrols from Réunion), while the India–EU Trade and Technology Council (TTC) and the 2024 India–EFTA TEPA ($100B FDI pledge) signal deeper regulatory and green-tech alignment, even as EU’s CBAM carbon tariff creates friction.',
        },
      ],
    },
    {
      id: 'ir-mp-westasia',
      heading: '7. West Asia ("Look West" / Link West) & Africa Outreach',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'ir-mp-p9',
          text: 'India’s West Asia policy executes a delicate "de-hyphenation" balancing three rival regional poles: Gulf Arab states (UAE, Saudi Arabia—key energy suppliers, sovereign-wealth investors, and hosts to ~9 million Indian workers), Israel (precision defence, water/drip-irrigation, cyber partnerships), and Iran (Chabahar Port—10-year operation contract signed in 2024 bypassing Pakistan to reach Central Asia via INSTC).',
        },
        {
          id: 'ir-mp-p10',
          text: 'Concurrently, India champions African agency—securing African Union permanent membership in the G20 during the 2023 New Delhi Summit, expanding Lines of Credit, e-VidyaBharati/e-ArogyaBharati tele-education/medicine, and critical-mineral/solar partnerships under the International Solar Alliance (ISA).',
        },
      ],
    },
    {
      id: 'ir-mp-challenges',
      heading: '8. Strategic Risks: Navigating Bipolar Tensions & Supply Dependencies',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'ir-mp-p11',
          text: 'Maintaining multi-alignment grows harder as US–China and Russia–West polarization sharpens: secondary Western sanctions threaten Russian/Iranian connectivity corridors (Chabahar/INSTC); EU climate trade rules (CBAM) raise costs for Indian steel/aluminium exporters; and heavy Chinese import dependence in electronics and APIs constrains India’s strategic leverage unless domestic PLI manufacturing succeeds.',
        },
      ],
      callout: {
        title: 'Foundational India–US Defence Pacts Acronym Key',
        body: 'GSOMIA (2002: military info security) → LEMOA (2016: reciprocal base fuel/logistics replenishment) → COMCASA (2018: encrypted tactical communications) → BECA (2020: precision geospatial/satellite mapping).',
        variant: 'exam-tip',
      },
    },
    {
      id: 'ir-mp-cross',
      heading: '9. Cross-Subject Linkages & Exam Application',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'ir-mp-p12',
          text: 'Connect major-power partnerships with GS III Economy (CEPA/TEPA FTAs, CBAM, PLI supply-chain resilience) and Science & Tech (iCET, Chandrayaan/NISAR space collaboration, SMR nuclear tech). For Mains GS II, distinguish India’s transactional flexibility ("multi-alignment") from old Cold War neutrality.',
        },
      ],
    },
    {
      id: 'ir-mp-revision',
      heading: '10. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'ir-mp-p13',
          text: 'India balances major powers through selective issue-based partnerships—anchoring defence/tech deterrence with the US, Japan, and France while preserving energy/Eurasian autonomy with Russia and Arab/Iranian West Asia partners.',
        },
      ],
      bulletPoints: [
        'US: 4 Foundational Pacts + iCET (2023) + STA-1.',
        'Russia: Special & Privileged Strategic Partnership, BrahMos, S-400, Kudankulam, discounted crude, INSTC.',
        'China: LAC Galwan crisis (2020) + ~$85B+ trade deficit + Press Note 3 FDI rules.',
        'Europe & West Asia: EFTA TEPA ($100B pledge), EU TTC vs CBAM, UAE CEPA, IMEC, Chabahar Port.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-ir-mp-mea',
      title: 'Annual Report & Bilateral Relations Briefs (USA, Russia, China, Europe, Gulf & East Asia)',
      institution: 'Ministry of External Affairs (MEA), Government of India',
      chapterOrDocument: 'Bilateral Divisions & Joint Statements (iCET, IMEC, LAC Disengagement)',
      url: 'https://www.mea.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ir-mp-commerce',
      title: 'India’s Free Trade Agreements & Trade Statistics (UAE CEPA, EFTA TEPA, Major Partners)',
      institution: 'Department of Commerce, Ministry of Commerce and Industry, Government of India',
      chapterOrDocument: 'Trade Agreements & Merchandise Trade Deficit Reports',
      url: 'https://commerce.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-ir-mp-1',
      topicId: 'ir-major-powers',
      subjectId: 'international-relations',
      question:
        'Which of the following is the correct chronological sequence in which India signed the four "Foundational Defence Agreements" with the United States?',
      options: [
        'BECA → COMCASA → LEMOA → GSOMIA',
        'GSOMIA → LEMOA → COMCASA → BECA',
        'LEMOA → GSOMIA → BECA → COMCASA',
        'COMCASA → BECA → GSOMIA → LEMOA',
      ],
      correctIndex: 1,
      explanation:
        'India signed GSOMIA in 2002, LEMOA in 2016, COMCASA in 2018, and BECA in 2020—completing all four foundational logistics, encrypted communication, and geospatial sharing frameworks.',
      incorrectOptionExplanations: {
        0: 'This reverses the actual chronological order.',
        2: 'GSOMIA preceded LEMOA by 14 years (2002 vs 2016).',
        3: 'COMCASA (2018) and BECA (2020) followed GSOMIA (2002) and LEMOA (2016).',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-mp-2',
      topicId: 'ir-major-powers',
      subjectId: 'international-relations',
      question:
        'With which European trade bloc did India sign the Trade and Economic Partnership Agreement (TEPA) in March 2024 featuring a $100 billion investment target over 15 years?',
      options: [
        'European Union (27-member bloc)',
        'European Free Trade Association (EFTA: Switzerland, Norway, Iceland, Liechtenstein)',
        'Mercosur',
        'Visegrád Group',
      ],
      correctIndex: 1,
      explanation:
        'In March 2024, India concluded TEPA with the four-nation EFTA bloc (Switzerland, Norway, Iceland, Liechtenstein)—the first modern FTA linking tariff reductions to a binding $100 billion FDI and 1 million jobs target.',
      incorrectOptionExplanations: {
        0: 'India–EU FTA negotiations remain separate from EFTA TEPA.',
        2: 'Mercosur is a South American trade bloc (Brazil, Argentina, Uruguay, Paraguay).',
        3: 'The Visegrád Group is a Central European political alliance inside the EU (Poland, Hungary, Czechia, Slovakia).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-mp-3',
      topicId: 'ir-major-powers',
      subjectId: 'international-relations',
      question:
        'Why is Iran’s Chabahar Port (Shahid Beheshti Terminal) strategically vital to India’s Eurasian connectivity?',
      options: [
        'It provides India’s sole maritime access to the Strait of Malacca.',
        'It offers India direct sea–land access to Afghanistan and Central Asia via the INSTC while bypassing Pakistan.',
        'It serves as the western terminus of the China–Pakistan Economic Corridor (CPEC).',
        'It replaces the Suez Canal for India–UK shipping.',
      ],
      correctIndex: 1,
      explanation:
        'Located on Iran’s Makran coast in the Gulf of Oman outside the Strait of Hormuz, Chabahar enables India to ship cargo to Afghanistan and Central Asia via the International North–South Transport Corridor (INSTC) without transiting Pakistan.',
      incorrectOptionExplanations: {
        0: 'Strait of Malacca lies between Sumatra and the Malay Peninsula in Southeast Asia.',
        2: 'Gwadar Port in Pakistan—not Chabahar—is CPEC’s maritime terminus.',
        3: 'Chabahar connects India to Iran/Central Asia, not the Mediterranean via Suez.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-mp-4',
      topicId: 'ir-major-powers',
      subjectId: 'international-relations',
      question:
        'Which three countries partnered to launch the Supply Chain Resilience Initiative (SCRI) in 2021 to reduce Indo-Pacific over-dependence on single-country manufacturing?',
      options: [
        'India, China, and Russia',
        'India, Japan, and Australia',
        'India, Brazil, and South Africa',
        'India, France, and Germany',
      ],
      correctIndex: 1,
      explanation:
        'Trade Ministers of India, Japan, and Australia formally launched SCRI in April 2021 to diversify regional supply chains in semiconductors, pharmaceuticals, and clean energy.',
      incorrectOptionExplanations: {
        0: 'China is the concentration risk SCRI seeks to diversify away from.',
        2: 'India, Brazil, and South Africa form IBSA, not SCRI.',
        3: 'France and Germany are not founding SCRI members.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-mp-5',
      topicId: 'ir-major-powers',
      subjectId: 'international-relations',
      question:
        'What is the primary policy friction between India and the European Union regarding the EU’s Carbon Border Adjustment Mechanism (CBAM)?',
      options: [
        'CBAM bans all Indian IT software professionals from entering EU Schengen states.',
        'CBAM imposes carbon-border tariffs on imported carbon-intensive goods (steel, aluminium, cement, fertilizers) based on EU carbon prices, potentially penalizing developing-country exports despite Common But Differentiated Responsibilities (CBDR).',
        'CBAM eliminates all tariffs on Indian agricultural products.',
        'CBAM requires India to join NATO.',
      ],
      correctIndex: 1,
      explanation:
        'India argues CBAM acts as a unilateral green trade barrier penalizing developing economies whose decarbonization timelines differ under UNFCCC’s CBDR–RC principle.',
      incorrectOptionExplanations: {
        0: 'CBAM targets embedded carbon emissions in traded goods, not Schengen services visas.',
        2: 'CBAM imposes compliance/border charges on covered industrial goods rather than lifting agri tariffs.',
        3: 'CBAM is an EU climate-trade instrument, unrelated to NATO.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
