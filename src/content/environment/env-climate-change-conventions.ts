import type { StudyTopic } from '../../types/content';

export const envClimateChangeConventions: StudyTopic = {
  id: 'env-climate-change-conventions',
  subjectId: 'environment',
  unitId: 'env-u2',
  unitTitle: 'Climate Change & Environmental Governance',
  chapterId: 'env-c4',
  chapterTitle: 'Climate Change, UNFCCC, Paris Agreement & India’s NDCs',
  title: 'Climate Change Science, UNFCCC, Paris Agreement & India’s NDCs',
  description:
    'In-depth analysis of radiative forcing, GWP, IPCC AR6 findings, Montreal Protocol vs UNFCCC architecture, Kyoto Protocol mechanisms, Paris Agreement (Articles 2, 4, 6, 9, 14), Loss & Damage Fund, CBAM, Carbon Credit Trading Scheme, NAPCC, and India’s Panchamrit & 2022 Updated NDCs.',
  syllabusMapping: ['upsc-gs3-env-climate', 'rbi-esi-sustainable'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B ESI'],
  difficulty: 'intermediate',
  estimatedMinutes: 38,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'Carbon pricing, Sovereign Green Bonds, EU CBAM trade barriers, and green transition financing connect climate policy directly with macroeconomics and external trade.',
    },
    {
      subjectId: 'international-relations',
      rationale:
        'North–South climate equity debates (CBDR-RC), Loss and Damage operationalization, and India-led alliances (ISA, CDRI, Global Biofuel Alliance) shape multilateral diplomacy.',
    },
    {
      subjectId: 'geography',
      rationale:
        'Albedo feedbacks, thermohaline circulation shifts, El Niño–Monsoon coupling, and cryospheric glacial retreat anchor climate impacts in physical geography.',
    },
  ],
  importantFacts: [
    'The UNFCCC was adopted at the 1992 Rio Earth Summit and entered into force in 1994, anchored in Common But Differentiated Responsibilities and Respective Capabilities (CBDR-RC, Article 3.1).',
    'According to IPCC AR6 (2023), global surface temperature was 1.1°C higher in 2011–2020 compared to 1850–1900, and limiting warming to 1.5°C requires ~43% global GHG cuts by 2030 (below 2019 levels) and Net Zero CO₂ by ~2050.',
    'The Paris Agreement (COP21, 2015) replaced Kyoto’s top-down Annex I caps with universal bottom-up Nationally Determined Contributions (NDCs) subject to 5-year Global Stocktakes (Article 14) and a progression "ratchet" rule (Article 4.3).',
    'Under India’s Updated NDC (August 2022), India committed to reduce emissions intensity of GDP by 45% by 2030 (from 2005 levels) and achieve ~50% cumulative electric power installed capacity from non-fossil fuel resources by 2030.',
    'India’s five-fold Panchamrit pledge (COP26 Glasgow, 2021) adds targets of 500 GW non-fossil energy capacity by 2030, 1 billion tonnes cumulative CO₂ reduction (2021–2030), and Net Zero emissions by 2070.',
    'At COP28 (Dubai, 2023), Parties operationalized the Loss and Damage Fund (hosted initially at the World Bank) and concluded the first Global Stocktake calling for transitioning away from fossil fuels and tripling global renewable capacity by 2030.',
    'At COP29 (Baku, 2024), Parties adopted the New Collective Quantified Goal (NCQG) calling for at least USD 300 billion annually by 2035 from developed countries to developing nations (scaling toward USD 1.3 trillion from all public/private sources) and finalized Article 6 carbon market rules.',
  ],
  sections: [
    {
      id: 'cc-science-gwp',
      heading: '1. Greenhouse Effect, Radiative Forcing & Global Warming Potential',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'cc-p1',
          text: 'Earth’s energy balance depends on incoming shortwave solar radiation (~0.4–4 µm) passing largely unimpeded through the atmosphere while outgoing terrestrial longwave infrared radiation (~4–100 µm) is absorbed and re-emitted by greenhouse gases (GHGs) with asymmetric dipole moments—raising global mean surface temperature from −18°C to a habitable ~15°C. Radiative Forcing (W/m²) measures the net irradiance imbalance at the tropopause caused by human drivers: positive forcing warms Earth (CO₂, CH₄, N₂O, halocarbons, black carbon), whereas negative forcing cools Earth (reflective sulphate aerosols, volcanic ash, high-albedo land cover).',
          keyPoint: true,
        },
        {
          id: 'cc-p2',
          text: 'Global Warming Potential (GWP₁₀₀) normalizes the cumulative radiative heat trapped by 1 tonne of a gas over 100 years relative to 1 tonne of CO₂ (GWP = 1). Short-lived climate pollutants like Methane (CH₄, ~12-year lifetime, GWP₁₀₀ ≈ 27–30) and Black Carbon drive rapid near-term warming, whereas long-lived CO₂ persists across centuries to millennia, making cumulative CO₂ emissions the determinant of peak warming.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'ghg-metrics-table',
            caption: 'Key Anthropogenic Greenhouse Gases, Lifetimes & Major Sources (IPCC AR6)',
            headers: ['Gas', 'Approximate Atmospheric Lifetime', '100-Year GWP (AR6)', 'Major Anthropogenic Sources'],
            rows: [
              ['Carbon Dioxide (CO₂)', 'Centuries to millennia (multi-timescale uptake)', '1 (Reference)', 'Fossil-fuel combustion, cement calcination, deforestation/land-use change'],
              ['Methane (CH₄)', '~11.8 years', '27.2 (non-fossil) – 29.8 (fossil)', 'Enteric fermentation (livestock), flooded paddy fields, wetlands, oil/gas leaks, landfills'],
              ['Nitrous Oxide (N₂O)', '~109 years', '273', 'Synthetic nitrogenous fertilizers, manure management, nylon/adipic acid industry'],
              ['Hydrofluorocarbons (HFCs)', '1–270 years (varies by isomer)', 'Hundreds to >14,000', 'Refrigeration, air-conditioning, foam blowing (replacements for ozone-depleting CFCs)'],
              ['Sulphur Hexafluoride (SF₆)', '~3,200 years', '24,300', 'High-voltage electrical switchgear insulation, magnesium smelting'],
            ],
          },
        },
      ],
    },
    {
      id: 'cc-ipcc-impacts',
      heading: '2. IPCC Assessment Process, Tipping Points & Ozone vs Climate Linkage',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'cc-p3',
          text: 'Established jointly by WMO and UNEP in 1988, the Intergovernmental Panel on Climate Change (IPCC) does NOT conduct original monitoring; instead, it synthesizes peer-reviewed scientific literature through three Working Groups: WG I (Physical Science Basis), WG II (Impacts, Adaptation and Vulnerability), and WG III (Mitigation of Climate Change).',
        },
        {
          id: 'cc-p4',
          text: 'IPCC AR6 warns of non-linear climate Tipping Points—irreversible thresholds such as Greenland/West Antarctic ice sheet destabilization, Amazon rainforest dieback, permafrost methane thaw, and Atlantic Meridional Overturning Circulation (AMOC) weakening. For India, wet-bulb heat stress, extreme monsoon cloudbursts, Himalayan Glacial Lake Outburst Floods (GLOFs), and sea-level intrusion across the Sundarbans and coastal deltas pose acute socio-economic risks.',
        },
      ],
      callout: {
        title: 'Ozone Depletion (Montreal Protocol) vs Climate Change (UNFCCC)',
        body: 'Stratospheric ozone depletion (UV-B penetration caused by Cl/Br radicals from CFCs/halons) is distinct from tropospheric greenhouse warming, yet linked chemically: HFCs phased in under the 1987 Montreal Protocol have zero Ozone Depletion Potential (ODP) but high GWP. Hence, the 2016 Kigali Amendment brought HFC phasedown legally under the Montreal Protocol.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'cc-kyoto-paris',
      heading: '3. Evolution of Climate Diplomacy: Rio 1992, Kyoto 1997 & Paris 2015',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'cc-p5',
          text: 'International climate governance evolved from rigid Annex-based differentiation under Kyoto to universal, nationally tailored ambition under Paris:',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'kyoto-paris-table',
            caption: 'Structural Comparison: Kyoto Protocol (1997) vs Paris Agreement (2015)',
            headers: ['Dimension', 'Kyoto Protocol (COP3, 1997; In force 2005)', 'Paris Agreement (COP21, 2015; In force 2016)'],
            rows: [
              [
                'Mitigation Architecture',
                'Top-down legally binding emission caps exclusively for Annex I (developed) Parties; Non-Annex I (India, China) had no caps',
                'Bottom-up Nationally Determined Contributions (NDCs) submitted by ALL Parties (developed & developing)',
              ],
              [
                'Temperature Goal',
                'Aggregate ~5.2% cut below 1990 levels (2008–12); Doha Amendment 18% (2013–20)',
                'Hold global warming well below 2°C above pre-industrial levels and pursue efforts toward 1.5°C (Article 2)',
              ],
              [
                'Ambition Cycle',
                'Fixed multi-year commitment periods; weak compliance after major emitters withdrew/abstained',
                '5-year Global Stocktake (Article 14) + mandatory NDC progression ("no backsliding" ratchet, Article 4.3)',
              ],
              [
                'Market Mechanisms',
                'Clean Development Mechanism (CDM), Joint Implementation (JI), International Emissions Trading (IET)',
                'Article 6: Cooperative ITMO transfers (6.2), Paris Agreement Crediting Mechanism (6.4), non-market approaches (6.8)',
              ],
              [
                'Transparency & Finance',
                'Separate reporting tracks; Kyoto Adaptation Fund levy on CDM',
                'Enhanced Transparency Framework (Article 13) + Climate Finance obligation (Article 9) + Loss & Damage (Article 8)',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'cc-cop-timeline',
      heading: '4. Landmark UNFCCC COP Milestones (Rio to COP29)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'cc-p6',
          text: 'Key Conference of the Parties (COP) decisions progressively built climate finance, adaptation, and carbon-market architecture:',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'climate-cop-timeline',
          title: 'Key Milestones in Global Climate Negotiations',
          items: [
            {
              yearOrPeriod: '1992 / 1994',
              event: 'UNFCCC Adopted at Rio Earth Summit',
              significance: 'Established CBDR-RC principle and Annex I / Non-Annex I distinction.',
            },
            {
              yearOrPeriod: '2009 / 2010',
              event: 'COP15 Copenhagen & COP16 Cancún',
              significance: 'Developed nations pledged USD 100 billion/year by 2020; Green Climate Fund (GCF, HQ Songdo) established.',
            },
            {
              yearOrPeriod: '2013',
              event: 'COP19 Warsaw International Mechanism (WIM)',
              significance: 'Institutionalized "Loss and Damage" for irreversible climate impacts beyond adaptation.',
            },
            {
              yearOrPeriod: '2015',
              event: 'COP21 Paris Agreement',
              significance: 'Adopted 1.5°C/2°C goal, NDCs, Article 6 markets, and Global Stocktake.',
            },
            {
              yearOrPeriod: '2021',
              event: 'COP26 Glasgow Climate Pact',
              significance: 'Phasedown of unabated coal; finalized Paris Rulebook (Article 6); India announced Panchamrit & Net Zero 2070.',
            },
            {
              yearOrPeriod: '2022–2023',
              event: 'COP27 Sharm el-Sheikh & COP28 Dubai',
              significance: 'Loss and Damage Fund established (COP27) and operationalized (COP28); First Global Stocktake called to triple renewables and transition away from fossil fuels.',
            },
            {
              yearOrPeriod: '2024',
              event: 'COP29 Baku',
              significance: 'Adopted New Collective Quantified Goal (NCQG) of USD 300B/yr by 2035 and operationalized Article 6.4 carbon market rules.',
            },
          ],
        },
      ],
    },
    {
      id: 'cc-india-ndc',
      heading: '5. India’s Updated NDC (2022), Panchamrit & Domestic Climate Architecture',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'cc-p7',
          text: 'Despite housing ~17.5% of global population, India accounts for only ~4% of historical cumulative CO₂ emissions (1850–2019) and maintains per-capita emissions well below half the global average. India’s Long-Term Low-Carbon Development Strategy (LT-LEDS, submitted at COP27) charts an orderly path toward Net Zero by 2070 while prioritizing energy security and poverty eradication.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Formal Updated NDC Target 1 (2022): Reduce emissions intensity of GDP by 45% by 2030 relative to 2005 levels (upgraded from 33–35% in 2015).',
        'Formal Updated NDC Target 2 (2022): Achieve ~50% cumulative electric power installed capacity from non-fossil fuel resources by 2030 (upgraded from 40%, which India achieved ahead of schedule in 2021).',
        'Formal NDC Target 3 (2015 retained): Create an additional carbon sink of 2.5 to 3 billion tonnes of CO₂ equivalent through additional forest and tree cover by 2030.',
        'Panchamrit Additional Pledges (COP26): 500 GW non-fossil energy capacity by 2030; 1 billion tonnes reduction in total projected emissions (2021–2030); Net Zero by 2070.',
        'NAPCC (2008) — 8 National Missions: Solar, Enhanced Energy Efficiency (PAT scheme), Sustainable Habitat, Water, Sustaining the Himalayan Ecosystem, Green India, Sustainable Agriculture, and Strategic Knowledge for Climate Change (plus State Action Plans—SAPCCs).',
        'Domestic Carbon Market & Green Initiatives: Carbon Credit Trading Scheme (CCTS, 2023) notified under the Energy Conservation (Amendment) Act, 2022 (implemented by BEE); National Green Hydrogen Mission; Mission LiFE (Lifestyle for Environment); International Solar Alliance (ISA, HQ Gurugram); Coalition for Disaster Resilient Infrastructure (CDRI); Global Biofuel Alliance.',
      ],
    },
    {
      id: 'cc-finance-trade',
      heading: '6. Climate Finance Mechanisms & Unilateral Trade Measures (CBAM)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'cc-p8',
          text: 'Multilateral climate finance flows through the Global Environment Facility (GEF—operating entity of UNFCCC, CBD, UNCCD), Green Climate Fund (GCF), Adaptation Fund, and the newly operationalized Loss and Damage Fund. Domestically, India issues Sovereign Green Bonds (since FY 2022–23) and enforces RBI green deposit guidelines to mobilize private capital.',
        },
        {
          id: 'cc-p9',
          text: 'Simultaneously, unilateral border climate tariffs pose trade-equity challenges: the European Union’s Carbon Border Adjustment Mechanism (CBAM—transitional reporting 2023–2025, financial levies from 2026) taxes embedded carbon in imported steel, aluminium, cement, fertilizers, hydrogen, and electricity. Developing economies argue CBAM shifts mitigation costs onto the Global South in tension with CBDR-RC and WTO non-discrimination norms.',
        },
      ],
    },
    {
      id: 'cc-challenges',
      heading: '7. Implementation Gaps & Just Transition Challenges',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'cc-p10',
          text: 'Global climate action faces a sharp Ambition Gap and Implementation Gap: current global NDCs put the planet on a ~2.5–2.9°C warming trajectory rather than 1.5°C. In India, grid integration of intermittent solar/wind power demands large-scale battery storage and pumped hydro; coal-dependent eastern states (Jharkhand, Odisha, Chhattisgarh) require "Just Transition" fiscal buffers; and climate finance remains heavily skewed toward mitigation loans rather than adaptation grants.',
        },
      ],
    },
    {
      id: 'cc-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'cc-p11',
          text: 'Core facts for UPSC Prelims, GS III, and RBI Grade B ESI:',
        },
      ],
      bulletPoints: [
        'UNFCCC (1992 Rio, force 1994) → CBDR-RC equity pillar; Kyoto (1997) → top-down Annex I caps + CDM; Paris (2015) → universal bottom-up NDCs + 1.5°C/2°C + 5-yr Global Stocktake + Article 6.',
        'India’s 2022 Updated NDCs: 45% GDP emissions-intensity cut (vs 2005) + ~50% non-fossil power capacity by 2030 + 2.5–3 Bt CO₂e forest sink; Panchamrit adds 500 GW non-fossil, 1 Bt cut, Net Zero 2070.',
        'Kigali Amendment (2016) brings high-GWP HFCs under the Montreal Protocol.',
        'India’s domestic CCTS (2023) is anchored in the Energy Conservation (Amendment) Act, 2022 via Bureau of Energy Efficiency (BEE).',
        'NAPCC (2008) houses 8 National Missions; EU CBAM (2026 levy) imposes carbon border tariffs on steel, aluminium, cement, fertilizers, hydrogen, and electricity.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-cc-unfccc',
      title: 'Paris Agreement, COP28/COP29 Outcomes & India’s First Updated NDC',
      institution: 'UNFCCC / Ministry of Environment, Forest and Climate Change (MoEFCC)',
      chapterOrDocument: 'Updated NDC Submission (August 2022) & LT-LEDS (November 2022)',
      url: 'https://unfccc.int/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-cc-ipcc',
      title: 'AR6 Synthesis Report: Climate Change 2023',
      institution: 'Intergovernmental Panel on Climate Change (IPCC)',
      chapterOrDocument: 'Summary for Policymakers (WG I, II, III Synthesis)',
      url: 'https://www.ipcc.ch/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-cc-moefcc',
      title: 'India’s National Action Plan on Climate Change (NAPCC) & Carbon Credit Trading Scheme',
      institution: 'MoEFCC & Bureau of Energy Efficiency (Ministry of Power)',
      chapterOrDocument: '8 National Missions & Energy Conservation (Amendment) Act, 2022',
      url: 'https://moef.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-env-cc-1',
      topicId: 'env-climate-change-conventions',
      subjectId: 'environment',
      question:
        'Under India’s updated Nationally Determined Contribution (NDC) submitted to the UNFCCC in 2022, India committed to reduce the emissions intensity of its GDP by 2030 (relative to 2005 levels) by:',
      options: ['25%', '33%–35%', '45%', '60%'],
      correctIndex: 2,
      explanation:
        'India’s initial 2015 NDC targeted a 33%–35% reduction in emissions intensity; the 2022 updated NDC raised this commitment to 45% by 2030 from 2005 levels.',
      incorrectOptionExplanations: {
        0: '25% is lower than both India’s 2015 and 2022 NDC commitments.',
        1: '33%–35% was India’s original 2015 INDC target, subsequently upgraded in 2022.',
        3: '60% is not part of India’s NDC commitment.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-cc-2',
      topicId: 'env-climate-change-conventions',
      subjectId: 'environment',
      question:
        'Which fundamental principle of the UNFCCC recognizes that while all states share responsibility for addressing climate change, developed countries bear greater historical obligation and capability?',
      options: [
        'Polluter Pays in Absolute Parity',
        'Common But Differentiated Responsibilities and Respective Capabilities (CBDR-RC)',
        'Precautionary Moratorium Principle',
        'Prior Informed Consent (PIC)',
      ],
      correctIndex: 1,
      explanation:
        'Article 3(1) of the 1992 UNFCCC establishes CBDR-RC as the equity cornerstone of international climate diplomacy.',
      incorrectOptionExplanations: {
        0: 'Absolute parity ignores historical emissions and differing economic capacities.',
        2: 'Precautionary principle guides action under scientific uncertainty, not North–South differentiation.',
        3: 'Prior Informed Consent (PIC) is the core procedure of the Rotterdam Convention on hazardous chemicals.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-cc-3',
      topicId: 'env-climate-change-conventions',
      subjectId: 'environment',
      question:
        'Which Article of the Paris Agreement establishes rules for voluntary international cooperation and carbon-credit market mechanisms among Parties?',
      options: ['Article 2', 'Article 6', 'Article 11', 'Article 15'],
      correctIndex: 1,
      explanation:
        'Article 6 of the Paris Agreement governs cooperative approaches, Internationally Transferred Mitigation Outcomes (ITMOs, Art 6.2), and a centralized carbon crediting mechanism (Art 6.4) replacing the Kyoto CDM.',
      incorrectOptionExplanations: {
        0: 'Article 2 sets out the Agreement’s overarching 2°C/1.5°C temperature, adaptation, and finance alignment goals.',
        2: 'Article 11 deals with capacity-building for developing countries.',
        3: 'Article 15 establishes the facilitative compliance and implementation committee.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-cc-4',
      topicId: 'env-climate-change-conventions',
      subjectId: 'environment',
      question:
        'Why was the 2016 Kigali Amendment adopted under the Montreal Protocol rather than solely under the UNFCCC?',
      options: [
        'Because Hydrofluorocarbons (HFCs) destroy the stratospheric ozone layer faster than CFCs',
        'Because HFCs—adopted as ozone-safe replacements for CFCs under the Montreal Protocol—are potent greenhouse gases with very high Global Warming Potential',
        'Because the Montreal Protocol regulates carbon dioxide from thermal power plants',
        'Because Kigali Amendment eliminated all CO₂ emissions from aviation',
      ],
      correctIndex: 1,
      explanation:
        'Although HFCs have zero Ozone Depletion Potential, their widespread adoption to replace CFCs/HCFCs created a major climate hazard due to their high GWP; the Kigali Amendment uses the Montreal Protocol’s binding phasedown machinery to curb HFCs.',
      incorrectOptionExplanations: {
        0: 'HFCs lack chlorine/bromine and have virtually zero Ozone Depletion Potential.',
        2: 'CO₂ from power plants falls under the UNFCCC, not the Montreal Protocol.',
        3: 'International aviation emissions are addressed by ICAO’s CORSIA, not Kigali.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-cc-5',
      topicId: 'env-climate-change-conventions',
      subjectId: 'environment',
      question:
        'Which of the following sectors are covered under the European Union’s Carbon Border Adjustment Mechanism (CBAM) during its initial phase?\n1. Iron and Steel\n2. Aluminium\n3. Cement and Fertilizers\n4. Textiles and Leather\nSelect the correct answer:',
      options: ['1 and 2 only', '1, 2 and 3 only', '2, 3 and 4 only', '1, 2, 3 and 4'],
      correctIndex: 1,
      explanation:
        'EU CBAM initially covers carbon-intensive imports across six sectors: cement, iron and steel, aluminium, fertilizers, electricity, and hydrogen. Textiles and leather are not in the initial CBAM product scope.',
      incorrectOptionExplanations: {
        0: 'Cement and fertilizers are also core covered sectors under EU CBAM.',
        2: 'Textiles and leather are outside the initial six CBAM sectors.',
        3: 'Textiles and leather are not included in the initial CBAM list.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
