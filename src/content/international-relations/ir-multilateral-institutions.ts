import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'ir-multilateral-institutions',
  subjectId: 'international-relations',
  unitId: 'ir-u1',
  unitTitle: 'Foreign Policy, Bilateral & Multilateral Order',
  chapterId: 'ir-c3',
  chapterTitle: 'IMF, World Bank, WTO & United Nations Reform',
  title: 'Multilateral Institutions: United Nations Reform, IMF, World Bank Group & WTO',
  description:
    'Authoritative Master Topic integrating IR, Economics, and RBI Grade B ESI: UN Charter, UNSC reform (G4 vs Coffee Club) & Peacekeeping; IMF quotas, 5-currency SDR basket & lending facilities; World Bank Group’s 5 arms (IBRD, IDA, IFC, MIGA, ICSID); WTO agreements (GATT, GATS, TRIPS, AoA), Bali Peace Clause & Appellate Body crisis; and NDB/AIIB.',
  syllabusMapping: ['upsc-gs2-ir-multilateral', 'rbi-esi-intl-inst'],
  examTags: [
    'UPSC Prelims',
    'UPSC Mains GS II',
    'UPSC Mains GS III',
    'RBI Grade B Phase I',
    'RBI Grade B ESI',
  ],
  difficulty: 'intermediate',
  estimatedMinutes: 45,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'IMF BoP crisis lending, SDR reserve liquidity, World Bank concessional development finance, and WTO tariff/subsidy rules directly govern India’s external sector.',
    },
    {
      subjectId: 'environment',
      rationale:
        'Multilateral Development Bank (MDB) reform and climate finance facilities (IMF Resilience and Sustainability Trust, World Bank Evolution Roadmap) intersect with Paris Agreement NDCs.',
    },
  ],
  importantFacts: [
    'The 1944 Bretton Woods Conference created the IMF and IBRD; the United Nations Charter was signed in San Francisco on 26 June 1945 (effective 24 October 1945).',
    'The IMF’s Special Drawing Right (SDR) is valued against a basket of five currencies: US Dollar, Euro, Chinese Renminbi (added Oct 2016), Japanese Yen, and British Pound Sterling.',
    'The World Bank Group comprises five institutions: IBRD, IDA, IFC, MIGA, and ICSID; India is a member of the first four and is NOT a member of ICSID.',
    'The World Trade Organization (WTO) began operations on 1 January 1995 via the 1994 Marrakesh Agreement, replacing the 1947 General Agreement on Tariffs and Trade (GATT).',
    'The WTO’s Appellate Body has been paralyzed since December 2019 due to blocked judge appointments, stalling binding two-tier trade dispute settlement.',
    'India’s IMF quota stands at ~2.75% (voting share ~2.63%, 8th largest), whereas the US holds ~16.5% voting share—conferring a unilateral US veto over major IMF decisions requiring an 85% supermajority.',
    'India is one of the largest cumulative troop-contributing countries to UN Peacekeeping operations and co-leads the G4 grouping (India, Brazil, Germany, Japan) demanding permanent UNSC expansion.',
  ],
  sections: [
    {
      id: 'ir-mi-intro',
      heading: '1. Crisis of the Post-1945 Multilateral Order',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'ir-mi-p1',
          text: 'The post-World War II liberal international architecture—anchored politically in the United Nations (San Francisco, 1945), monetarily and developmentally in the Bretton Woods Twins (IMF and World Bank, 1944), and commercially in GATT/WTO (1947/1995)—delivered unprecedented decolonization, trade expansion, and crisis management. Yet by the 2020s, geopolitical polarization, under-representation of the Global South, sovereign debt distress, and protectionism have plunged this architecture into a "crisis of legitimacy and effectiveness".',
          keyPoint: true,
        },
        {
          id: 'ir-mi-p2',
          text: 'India champions "Reformed Multilateralism"—rejecting wholesale abandonment of rules-based order while insisting that global institutions reflect 21st-century demographic, economic, and multipolar realities rather than 1945 victor hierarchies.',
        },
      ],
    },
    {
      id: 'ir-mi-un',
      heading: '2. United Nations Architecture, Peacekeeping & UNSC Reform',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'ir-mi-p3',
          text: 'The UN comprises six principal organs: General Assembly (UNGA—universal 193-member deliberative body, one-country-one-vote), Security Council (UNSC—15 members: 5 permanent veto-holding P5 [US, UK, France, Russia, China] + 10 elected non-permanent members for 2-year terms), ECOSOC, Secretariat, International Court of Justice (ICJ, The Hague), and the largely dormant Trusteeship Council.',
        },
      ],
      subtopics: [
        {
          id: 'ir-mi-sub-unsc',
          heading: 'UNSC Reform Deadlock: G4 vs Uniting for Consensus',
          paragraphs: [
            {
              id: 'ir-mi-p4',
              text: 'Requiring an amendment to the UN Charter (two-thirds UNGA vote plus ratification by two-thirds of members INCLUDING all five P5 members under Article 108), UNSC reform has remained deadlocked for decades despite universal recognition that Africa, Latin America, and South Asia lack permanent seats.',
            },
          ],
          bulletPoints: [
            'G4 Nations (India, Brazil, Germany, Japan): Support each other’s bids for permanent UNSC seats alongside permanent African representation (Ezulwini Consensus).',
            'Uniting for Consensus ("Coffee Club"—Pakistan, Italy, Spain, South Korea, Mexico, Türkiye): Opposes expanding permanent seats; proposes adding only longer-term non-permanent/semi-permanent seats.',
            'UN Peacekeeping & Counter-Terrorism: India has contributed over 275,000 peacekeepers across ~50 missions (including the first all-female Formed Police Unit in Liberia, 2007) and urges UNSC/UNGA to adopt India’s Comprehensive Convention on International Terrorism (CCIT, proposed 1996) and reform UNSC 1267 Sanctions Committee transparency.',
          ],
        },
      ],
    },
    {
      id: 'ir-mi-imf',
      heading: '3. International Monetary Fund (IMF): Quotas, SDRs & Surveillance',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ir-mi-p5',
          text: 'Established at Bretton Woods (1944; operational 1945, HQ Washington, D.C.), the IMF promotes international monetary cooperation, exchange stability, and temporary Balance of Payments (BoP) crisis financing. Each member is assigned a Quota (denominated in SDRs) based on a weighted formula blending GDP (50%—60% market exchange rate, 40% PPP), openness (30%), economic variability (15%), and international reserves (5%).',
          keyPoint: true,
        },
        {
          id: 'ir-mi-p6',
          text: 'Quotas determine four critical parameters simultaneously: (1) financial subscription paid to the IMF (~25% in SDRs/hard currency, ~75% in domestic currency), (2) voting power, (3) access limits to IMF loans, and (4) share in general SDR allocations. Notably, in December 2023 the IMF Board of Governors concluded the 16th General Review of Quotas with an equiproportional 50% quota increase—failing to realign quota shares toward fast-growing emerging economies like India and China.',
        },
      ],
      bulletPoints: [
        'Special Drawing Rights (SDR): Created in 1969 as an international reserve asset ("paper gold") supplementing official reserves; valued daily against USD, EUR, CNY, JPY, and GBP.',
        'Lending Facilities: Stand-By Arrangement (SBA—short-term BoP), Extended Fund Facility (EFF—medium-term structural BoP, used by Sri Lanka/Pakistan), Rapid Financing Instrument (RFI), Poverty Reduction and Growth Trust (PRGT—zero-interest for LICs), and Resilience and Sustainability Trust (RST—climate/pandemic long-term transition).',
        'Surveillance: Annual bilateral Article IV Consultations and flagship publications—World Economic Outlook (WEO) and Global Financial Stability Report (GFSR).',
      ],
    },
    {
      id: 'ir-mi-wb',
      heading: '4. World Bank Group: Five Arms & "Evolution Roadmap"',
      kind: 'classification',
      paragraphs: [
        {
          id: 'ir-mi-p7',
          text: 'Headquartered in Washington, D.C. and historically led by a US-nominated President (opposite the IMF’s European Managing Director under the informal "gentlemen’s agreement"), the World Bank Group comprises five specialized agencies targeting sovereign infrastructure, concessional poverty relief, private investment, political risk guarantees, and investor arbitration.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'world-bank-five-arms-table',
            caption: 'Five Institutions of the World Bank Group & India’s Membership Status',
            headers: ['Institution', 'Established', 'Core Function & Instruments', 'India Status'],
            rows: [
              ['IBRD (International Bank for Reconstruction & Development)', '1944', 'Lends on market-linked terms to middle-income and creditworthy low-income governments; issues AAA bonds.', 'Founding Member (major borrower & Evolution partner)'],
              ['IDA (International Development Association)', '1960', 'Concessional 0%/low-interest long-maturity credits & grants to poorest nations ("Soft Loan Window").', 'Member (graduated from IDA recipient status in 2014; now contributor)'],
              ['IFC (International Finance Corporation)', '1956', 'Finances private-sector enterprises in developing countries via equity, loans, and green bonds.', 'Member (major investment destination)'],
              ['MIGA (Multilateral Investment Guarantee Agency)', '1988', 'Provides political risk insurance (expropriation, currency transfer, war/civil disturbance) to cross-border FDI.', 'Member (joined 1994)'],
              ['ICSID (International Centre for Settlement of Investment Disputes)', '1966', 'Administers binding international arbitration between foreign investors and host states.', 'NOT a member (views rules as overly investor-tilted vs domestic courts)'],
            ],
          },
        },
      ],
      callout: {
        title: 'World Bank "Evolution Roadmap" & G20 MDB Reform',
        body: 'Prompted by the 2023 G20 Independent Expert Group (Summers–Singh Report), the World Bank expanded its mission to "end extreme poverty and boost shared prosperity on a livable planet", unlocking billions in additional lending headroom via balance-sheet optimization (Capital Adequacy Framework) without diluting core poverty focus.',
        variant: 'concept',
      },
    },
    {
      id: 'ir-mi-wto',
      heading: '5. World Trade Organization (WTO): Principles, Boxes & Disputes',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'ir-mi-p8',
          text: 'Created by the 1994 Marrakesh Agreement (Uruguay Round) and headquartered in Geneva, the WTO oversees rules-based multilateral trade across Goods (GATT), Services (GATS), Intellectual Property (TRIPS), Agriculture (AoA), Sanitary/Phytosanitary rules (SPS), and Trade Facilitation (TFA, 2017). The Biennial Ministerial Conference is its highest decision-making organ, operating by consensus.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'ir-mi-sub-wto-rules',
          heading: 'Core Pillars, Agricultural Subsidy Boxes & Key Impasse Areas',
          paragraphs: [
            {
              id: 'ir-mi-p9',
              text: 'WTO jurisprudence rests on two non-discrimination principles—Most-Favoured-Nation (MFN, equal treatment across trading partners, with Article XXIV carve-out for FTAs) and National Treatment (equal internal treatment for imported and domestic goods)—alongside Special and Differential Treatment (S&DT) for developing and Least Developed Countries.',
            },
          ],
          bulletPoints: [
            'AoA Subsidy Boxes: Green Box (non-distorting: R&D, decoupled income support, disaster aid—unlimited), Blue Box (production-limiting subsidies), and Amber Box (trade-distorting price supports/input subsidies—capped under Aggregate Measurement of Support [AMS] de minimis limits: 10% for developing vs 5% for developed countries).',
            'Public Stockholding (PSH) & Bali Peace Clause (2013): India defends MSP-backed food procurement for NFSA; because AoA uses outdated 1986–88 reference prices, developing nations rely on the interim Peace Clause pending a permanent solution.',
            'TRIPS & Public Health: Doha Declaration (2001) affirmed Compulsory Licensing flexibility; India & South Africa led calls for COVID-19 vaccine TRIPS waivers (yielding a narrow 2022 Ministerial decision).',
            'Appellate Body Crisis (since Dec 2019): US vetoes on appointing Appellate Body judges froze two-tier binding dispute appeals ("appealing into the void"); ~25+ members formed the interim MPIA, while India pushes for full restoration of the two-tier Dispute Settlement Body.',
            'E-Commerce Moratorium & Fisheries Subsidies: India questions extending the customs duty moratorium on electronic transmissions (citing tariff revenue losses in the Global South) and seeks fair transition periods for artisanal fishers under the 2022 Fisheries Subsidies Agreement.',
          ],
        },
      ],
    },
    {
      id: 'ir-mi-comparison',
      heading: '6. Comparative Overview: IMF, World Bank, WTO & New MDBs (NDB / AIIB)',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'ir-mi-p10',
          text: 'Frustration with slow Bretton Woods quota reform catalyzed emerging-market Multilateral Development Banks: the BRICS-led New Development Bank (NDB, 2014, Shanghai—equal initial shareholding among founding members) and China-initiated Asian Infrastructure Investment Bank (AIIB, 2016, Beijing—India is the second-largest shareholder after China).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'imf-wb-wto-comparison-table',
            caption: 'Comparative Architecture of IMF, World Bank, WTO, NDB & AIIB',
            headers: ['Institution', 'HQ / Founded', 'Voting / Governance Model', 'Core Focus & Flagship Reports'],
            rows: [
              ['IMF', 'Washington, D.C. / 1944', 'Quota-weighted voting (US ~16.5% veto on 85% supermajority decisions).', 'BoP stability, SDRs, Article IV surveillance; World Economic Outlook (WEO).'],
              ['World Bank (IBRD/IDA)', 'Washington, D.C. / 1944', 'Shareholding weighted by capital subscriptions; IDA replenishment votes.', 'Long-term development & poverty loans; World Development Report (WDR).'],
              ['WTO', 'Geneva / 1995', 'One-member-one-vote consensus at Ministerial Conference.', 'Binding trade rules (GATT/GATS/TRIPS/AoA) & Dispute Settlement Body.'],
              ['NDB (BRICS Bank)', 'Shanghai / 2014', 'Equal founding shares (Brazil, Russia, India, China, SA); no single-country veto.', 'Infrastructure & sustainable development in emerging economies; local-currency lending.'],
              ['AIIB', 'Beijing / 2016', 'Regional-member majority (75% Asian); China ~26.5% vote, India ~7.6% (2nd largest).', 'Asian transport, energy, digital & urban infrastructure financing.'],
            ],
          },
        },
      ],
    },
    {
      id: 'ir-mi-challenges',
      heading: '7. Structural Critiques & Global South Reform Agenda',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'ir-mi-p11',
          text: 'Key structural critiques unite developing countries: (1) Outdated IMF/World Bank quota formulas underweight PPP GDP; (2) Pro-cyclical IMF austerity conditionalities often hurt social spending during crises; (3) WTO plurilateral Joint Statement Initiatives (JSIs) risk bypassing consensus multilateralism; (4) Developed nations’ repeated failure to deliver the promised $100B+ annual climate finance and NCQG grants forces vulnerable nations into debt; and (5) Weaponization of SWIFT and sovereign reserves undermines neutral monetary trust.',
        },
      ],
    },
    {
      id: 'ir-mi-cross',
      heading: '8. Cross-Subject Linkages & Exam Application',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'ir-mi-p12',
          text: 'This Master Topic directly serves UPSC Prelims (SDR basket, ICSID non-membership, WTO Boxes), Mains GS II (UNSC/UN reform, WTO negotiations), GS III (MSP Peace Clause, TRIPS, CBAM), and RBI Grade B Phase I & ESI (IMF quota formula, SDRs, WDR/WEO reports, NDB/AIIB).',
        },
      ],
    },
    {
      id: 'ir-mi-revision',
      heading: '9. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'ir-mi-p13',
          text: 'Reforming post-1945 multilateralism—from UNSC expansion and IMF quota realignment to restoring the WTO Appellate Body and scaling MDB climate capital—is central to India’s Global South diplomacy.',
        },
      ],
      bulletPoints: [
        'UNSC Reform: Art 108 requires 2/3rd UNGA + P5 ratification; G4 vs Coffee Club (Uniting for Consensus).',
        'IMF: Quotas set subscription, vote, borrowing & SDR share; 5-currency SDR basket (USD, EUR, CNY, JPY, GBP).',
        'World Bank: 5 arms (IBRD, IDA, IFC, MIGA, ICSID)—India is NOT in ICSID; graduated from IDA recipient in 2014.',
        'WTO: Marrakesh 1995; MFN + National Treatment + S&DT; AoA Amber/Blue/Green Boxes; Bali Peace Clause; Appellate Body frozen since Dec 2019.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-ir-mi-imf',
      title: 'IMF Quotas, Special Drawing Rights (SDR) & Lending Factsheets',
      institution: 'International Monetary Fund (IMF)',
      chapterOrDocument: '16th General Review of Quotas, SDR Valuation Basket & Facilities',
      url: 'https://www.imf.org/en/About/Factsheets',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ir-mi-wb',
      title: 'The World Bank Group Overview & Evolution Roadmap',
      institution: 'World Bank Group',
      chapterOrDocument: 'IBRD, IDA, IFC, MIGA, ICSID & Capital Adequacy Framework',
      url: 'https://www.worldbank.org/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ir-mi-wto',
      title: 'Understanding the WTO & Ministerial Conference Briefing Notes',
      institution: 'World Trade Organization (WTO)',
      chapterOrDocument: 'Principles of the Trading System, Agriculture Boxes, TRIPS & Dispute Settlement',
      url: 'https://www.wto.org/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-ir-mi-1',
      topicId: 'ir-multilateral-institutions',
      subjectId: 'international-relations',
      question:
        'Which five currencies currently constitute the valuation basket of the IMF’s Special Drawing Rights (SDR)?',
      options: [
        'USD, Euro, Swiss Franc, Japanese Yen, Indian Rupee',
        'USD, Euro, Chinese Renminbi, Japanese Yen, British Pound Sterling',
        'USD, Euro, Canadian Dollar, Australian Dollar, British Pound Sterling',
        'USD, Euro, Chinese Renminbi, Russian Ruble, Japanese Yen',
      ],
      correctIndex: 1,
      explanation:
        'Effective October 2016, the Chinese Renminbi joined the US Dollar, Euro, Japanese Yen, and British Pound Sterling in the IMF SDR valuation basket (reviewed every five years).',
      incorrectOptionExplanations: {
        0: 'Neither the Swiss Franc nor the Indian Rupee is in the five-currency SDR basket.',
        2: 'Canadian and Australian Dollars are not part of the SDR basket.',
        3: 'The Russian Ruble is not part of the SDR basket.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-mi-2',
      topicId: 'ir-multilateral-institutions',
      subjectId: 'international-relations',
      question:
        'Among the five institutions of the World Bank Group, India is NOT a member of:',
      options: [
        'International Finance Corporation (IFC)',
        'Multilateral Investment Guarantee Agency (MIGA)',
        'International Development Association (IDA)',
        'International Centre for Settlement of Investment Disputes (ICSID)',
      ],
      correctIndex: 3,
      explanation:
        'India is a member of IBRD, IDA, IFC, and MIGA, but has declined to sign/ratify the ICSID Convention due to concerns that its investor–state arbitration rules favour foreign investors over domestic sovereign judicial remedies.',
      incorrectOptionExplanations: {
        0: 'India is a founding/active member of IFC and a major recipient of IFC private-sector financing.',
        1: 'India joined MIGA in 1994.',
        2: 'India is a founding member of IDA (receiving concessional credits until 2014 and now contributing as a donor).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-mi-3',
      topicId: 'ir-multilateral-institutions',
      subjectId: 'international-relations',
      question:
        'In WTO Agreement on Agriculture (AoA) terminology, how are subsidies classified into the "Green Box" vs the "Amber Box"?',
      options: [
        'Green Box subsidies are banned immediately; Amber Box subsidies are unlimited.',
        'Green Box covers minimally or non-trade-distorting support (e.g., R&D, disaster relief, environmental programs) with no spending caps; Amber Box covers trade-distorting price/input supports subject to Aggregate Measurement of Support limits.',
        'Green Box applies exclusively to fossil fuels; Amber Box applies to digital services.',
        'Amber Box subsidies are permitted only for developed OECD members.',
      ],
      correctIndex: 1,
      explanation:
        'Under the WTO AoA, Green Box subsidies (research, extension, pest control, decoupled direct payments) are exempt from reduction commitments, whereas Amber Box subsidies (MSP price supports, power/fertilizer input subsidies tied to production) face de minimis caps (10% for developing, 5% for developed countries).',
      incorrectOptionExplanations: {
        0: 'Red/prohibited export subsidies are banned; Green Box subsidies are permitted without caps.',
        2: 'The AoA boxes govern agricultural domestic support, not fossil fuels or digital services.',
        3: 'De minimis Amber Box rules apply across both developed (5%) and developing (10%) WTO members.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-mi-4',
      topicId: 'ir-multilateral-institutions',
      subjectId: 'international-relations',
      question:
        'Why is the 2013 WTO Bali "Peace Clause" critical for India’s domestic food security policy?',
      options: [
        'It permanently abolishes all WTO tariffs on Indian basmati rice exports.',
        'It protects developing countries’ public stockholding programs for food security (such as MSP-backed procurement) from legal challenge under Amber Box subsidy ceilings pending a permanent solution.',
        'It exempts India from the TRIPS Agreement on pharmaceuticals.',
        'It transfers IMF voting shares directly to the WTO.',
      ],
      correctIndex: 1,
      explanation:
        'Because AoA calculates price support against outdated 1986–88 external reference prices, India’s MSP-backed food procurement could breach its 10% Amber Box ceiling; the Bali Peace Clause (reaffirmed at Nairobi 2015) shields such food-security programs from WTO dispute challenges subject to notification and anti-export-distortion safeguards.',
      incorrectOptionExplanations: {
        0: 'The Peace Clause concerns domestic public stockholding for food security, not export tariff abolition.',
        2: 'Pharmaceutical flexibilities stem from the 2001 Doha Declaration on TRIPS and Public Health, not the Bali Peace Clause.',
        3: 'IMF quotas and WTO agriculture rules are completely separate institutional regimes.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II', 'UPSC Mains GS III', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ir-mi-5',
      topicId: 'ir-multilateral-institutions',
      subjectId: 'international-relations',
      question:
        'What procedural requirement under Article 108 of the UN Charter has historically made expanding permanent membership of the UN Security Council extraordinarily difficult?',
      options: [
        'Unanimous approval of every single NGO accredited to ECOSOC',
        'Adoption by two-thirds of the UN General Assembly AND ratification by two-thirds of UN members including ALL five existing permanent Security Council members (P5)',
        'Approval solely by the International Court of Justice',
        'A simple majority vote inside the World Trade Organization',
      ],
      correctIndex: 1,
      explanation:
        'Article 108 grants each of the five existing permanent members (US, UK, France, Russia, China) an individual ratification veto over any UN Charter amendment—allowing any P5 power to block UNSC expansion.',
      incorrectOptionExplanations: {
        0: 'NGOs have consultative status in ECOSOC, not Charter amendment ratification power.',
        2: 'The ICJ adjudicates legal disputes between states and issues advisory opinions; it cannot amend the UN Charter.',
        3: 'The WTO is unrelated to UN Charter amendments.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS II'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
