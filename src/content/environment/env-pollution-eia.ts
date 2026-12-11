import type { StudyTopic } from '../../types/content';

export const envPollutionEia: StudyTopic = {
  id: 'env-pollution-eia',
  subjectId: 'environment',
  unitId: 'env-u1',
  unitTitle: 'Ecology, Biodiversity & Pollution',
  chapterId: 'env-c3',
  chapterTitle: 'Environmental Pollution & Impact Assessment (EIA)',
  title: 'Environmental Pollution, Waste Management Rules & Environmental Impact Assessment (EIA)',
  description:
    'Comprehensive treatise on primary vs secondary air pollutants, NAAQS & AQI, smog chemistry, water pollution (BOD/COD/eutrophication/biomagnification), heavy metal toxicities, solid/plastic/e-waste/biomedical waste rules, and the EIA Notification 2006 regulatory architecture.',
  syllabusMapping: ['upsc-gs3-env-climate'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III'],
  difficulty: 'intermediate',
  estimatedMinutes: 36,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'science-technology',
      rationale:
        'Photochemical reactions, flue-gas desulphurization, bioremediation, and heavy-metal toxicology draw directly from chemistry and environmental biotechnology.',
    },
    {
      subjectId: 'disaster-management',
      rationale:
        'Industrial chemical leaks (e.g., Bhopal Gas Tragedy 1984, styrene leaks) and toxic effluent spills overlap directly with CBRN and industrial disaster preparedness.',
    },
    {
      subjectId: 'governance',
      rationale:
        'Public hearings under EIA, CPCB/SPCB compliance monitoring, and Extended Producer Responsibility (EPR) portals exemplify regulatory governance.',
    },
  ],
  importantFacts: [
    'India’s National Air Quality Index (NAQI, launched 2014) tracks 8 pollutants: PM₁₀, PM₂.₅, NO₂, SO₂, CO, O₃, NH₃, and Pb across 6 colour-coded categories (Good to Severe); CO₂ is NOT included in AQI.',
    'National Ambient Air Quality Standards (NAAQS, 2009) monitor 12 pollutants—the 8 AQI pollutants plus Benzene, Benzo(a)pyrene, Arsenic, and Nickel.',
    'Classical (London/Reducing) Smog arises from coal smoke SO₂ and fog in cool humid winters, whereas Photochemical (Los Angeles/Oxidizing) Smog forms when NOₓ and VOCs react under sunlight to produce Tropospheric Ozone (O₃) and Peroxyacetyl Nitrate (PAN).',
    'Biochemical Oxygen Demand (BOD) measures dissolved oxygen consumed by aerobic microbes over 5 days at 20°C to degrade biodegradable organic matter; Chemical Oxygen Demand (COD) oxidizes both biodegradable and non-biodegradable organics chemically, so COD ≥ BOD always.',
    'E-Waste (Management) Rules, 2022 and Plastic Waste Management Rules (2016, amended 2022) operationalize legally binding Extended Producer Responsibility (EPR) targets and single-use plastic bans.',
    'The EIA Notification, 2006 (issued under EPA 1986) classifies projects into Category A (appraised by Central EAC/MoEFCC; mandatory public hearing) and Category B (appraised by State SEIAA/SEAC; B1 requires full EIA + public consultation, B2 is exempted from EIA/public hearing).',
  ],
  sections: [
    {
      id: 'pol-air-chemistry',
      heading: '1. Air Pollution: Primary vs Secondary Pollutants & Smog Chemistry',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'pol-p1',
          text: 'Air pollutants are divided into Primary Pollutants—emitted directly from identifiable sources (PM₂.₅, PM₁₀, SO₂, NOₓ, CO, volatile organic compounds)—and Secondary Pollutants, which form in the troposphere via chemical or photochemical transformations among primary precursors (Ground-level Ozone O₃, Peroxyacetyl Nitrate PAN, sulphuric acid H₂SO₄, nitric acid HNO₃, and secondary organic aerosols).',
          keyPoint: true,
        },
        {
          id: 'pol-p2',
          text: 'Particulate matter size determines physiological penetration: PM₁₀ (≤10 µm, coarse inhalable particles) settles in the upper respiratory tract, whereas PM₂.₅ (≤2.5 µm, fine particles from combustion, stubble burning, and secondary nitrates/sulphates) penetrates deep into lung alveoli and crosses into the systemic bloodstream, elevating cardiovascular and pulmonary morbidity.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'smog-comparison-table',
            caption: 'Classical (London) Smog vs Photochemical (Los Angeles) Smog',
            headers: ['Feature', 'Classical (Sulfurous) Smog', 'Photochemical (Oxidizing) Smog'],
            rows: [
              ['Primary Precursors', 'Coal/fossil fuel smoke (SO₂ + particulate soot) + moisture/fog', 'Vehicular/industrial NOₓ + Volatile Organic Compounds (VOCs)'],
              ['Meteorological Conditions', 'Cool, humid, stagnant winter mornings (temperature inversion)', 'Warm, dry, sunny afternoons with intense UV radiation'],
              ['Key Secondary Species', 'H₂SO₄ droplets and sulphate aerosols', 'Tropospheric Ozone (O₃), PAN (Peroxyacetyl Nitrate), Aldehydes'],
              ['Chemical Character', 'Chemically reducing & acidic', 'Strongly oxidizing (causes eye irritation, rubber cracking, leaf bronzing)'],
            ],
          },
        },
      ],
    },
    {
      id: 'pol-aqi-ncap',
      heading: '2. Air Quality Monitoring, Control Technologies & NCAP',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'pol-p3',
          text: 'Under the Air (Prevention and Control of Pollution) Act, 1981, the Central Pollution Control Board (CPCB) notifies National Ambient Air Quality Standards (NAAQS, 2009) for 12 pollutants and publishes the National Air Quality Index (NAQI) tracking 8 key pollutants under the "One Number–One Colour–One Description" framework. For Delhi-NCR winters, the statutory Commission for Air Quality Management (CAQM) enforces the Graded Response Action Plan (GRAP) triggered by AQI thresholds (Stage I Poor: 201–300; Stage II Very Poor: 301–400; Stage III Severe: 401–450; Stage IV Severe+: >450).',
        },
        {
          id: 'pol-p4',
          text: 'India’s National Clean Air Programme (NCAP, 2019) targets a 40% reduction in PM₁₀/PM₂.₅ concentrations by 2025–26 (revised upward from the initial 20–30% target for 2024) across 131 non-attainment and million-plus cities relative to 2017–18 levels.',
        },
      ],
      bulletPoints: [
        'Electrostatic Precipitators (ESPs): Remove >99% of fly-ash particulate matter from thermal power plant exhaust using high-voltage corona discharge electrodes.',
        'Flue-Gas Desulphurization (FGD) / Wet Scrubbers: Pass exhaust through limestone/lime slurry to absorb SO₂ as gypsum.',
        'Catalytic Converters (BS-VI vehicles): Use Platinum–Palladium–Rhodium catalysts to convert CO → CO₂, unburnt hydrocarbons → CO₂ + H₂O, and NOₓ → N₂ + O₂ (requiring ultra-low-sulphur 10 ppm fuel so sulphur does not poison catalysts).',
        'Acid Rain (pH < 5.6): Caused by atmospheric oxidation of SO₂ and NOₓ into H₂SO₄ and HNO₃; leaches soil Ca²⁺/Mg²⁺, mobilizes toxic Al³⁺ into streams, and corrodes marble monuments (e.g., Taj Trapezium Zone yellowing).',
      ],
    },
    {
      id: 'pol-water',
      heading: '3. Water Pollution: BOD, COD, Eutrophication & Biomagnification',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'pol-p5',
          text: 'Discharge of untreated domestic sewage and organic industrial effluents fuels rapid proliferation of aerobic bacteria that deplete Dissolved Oxygen (DO). Clean freshwater typically holds 8–10 mg/L DO; levels below 4 mg/L cause mass fish mortality. BOD₅ measures oxygen consumed by microbes over 5 days at 20°C, whereas COD uses strong chemical oxidants (potassium dichromate) to oxidize virtually all organic matter—making COD faster (2–3 hours) and always greater than or equal to BOD.',
          keyPoint: true,
        },
        {
          id: 'pol-p6',
          text: 'Cultural Eutrophication occurs when agricultural nitrate/phosphate runoff and phosphate detergents over-enrich water bodies, triggering dense algal blooms that block sunlight to submerged macrophytes and create anoxic dead zones upon algal death and bacterial decay.',
        },
        {
          id: 'pol-p7',
          text: 'Bioaccumulation is the progressive retention of a persistent, lipophilic toxin (like DDT, PCBs, or methylmercury) inside a single organism over its lifetime when uptake exceeds excretion. Biomagnification is the step-wise multiplication of that toxin’s concentration across successive trophic levels (e.g., water 0.003 ppb → zooplankton 0.04 ppm → small fish 0.5 ppm → large fish 2 ppm → fish-eating birds 25 ppm, causing eggshell thinning via calcium metabolism disruption).',
        },
      ],
    },
    {
      id: 'pol-toxicities',
      heading: '4. Heavy Metal, Groundwater & Soil Contamination Syndromes',
      kind: 'facts-figures',
      paragraphs: [
        {
          id: 'pol-p8',
          text: 'Persistent inorganic pollutants in drinking water and agricultural soils cause severe chronic pathologies across India and globally:',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'toxic-pollutants-table',
            caption: 'Major Inorganic Pollutants, Sources & Clinical Manifestations',
            headers: ['Pollutant', 'Key Anthropogenic / Geogenic Source', 'Associated Disease / Clinical Syndrome'],
            rows: [
              ['Methylmercury (Hg)', 'Chlor-alkali effluents, coal combustion, artisanal gold mining', 'Minamata Disease (neurological paralysis, sensory loss, congenital deformities)'],
              ['Cadmium (Cd)', 'Electroplating, Ni-Cd batteries, mining runoff', 'Itai-Itai Disease (painful osteomalacia, brittle bones, renal tubular damage)'],
              ['Nitrate (NO₃⁻)', 'Excess nitrogenous fertilizers, septic tank leaching (>45 mg/L in drinking water)', 'Methemoglobinemia ("Blue Baby Syndrome"—oxidizes Fe²⁺ to Fe³⁺ in haemoglobin, blocking O₂ transport)'],
              ['Arsenic (As)', 'Geogenic alluvial aquifers (Ganga-Brahmaputra basin) & mining', 'Blackfoot disease, palmar/plantar hyperkeratosis, skin lesions, carcinogenesis'],
              ['Fluoride (F⁻)', 'Geogenic granite aquifers (Rajasthan, Telangana, Andhra Pradesh; >1.5 mg/L)', 'Dental mottling and crippling Skeletal Fluorosis (knock-knee / genu valgum)'],
              ['Lead (Pb)', 'Battery recycling, legacy paints, industrial soldering', 'Neurotoxicity, cognitive impairment in children, anaemia, renal damage'],
            ],
          },
        },
      ],
    },
    {
      id: 'pol-waste-rules',
      heading: '5. India’s Waste Management Rules (2016–2024) & Bioremediation',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'pol-p9',
          text: 'Under the Environment (Protection) Act, 1986, MoEFCC notifies sector-specific waste management rules grounded in the Polluter Pays Principle, Waste Hierarchy (Reduce–Reuse–Recycle–Recover–Dispose), and Extended Producer Responsibility (EPR):',
        },
      ],
      bulletPoints: [
        'Solid Waste Management Rules, 2016: Mandatory source segregation into three streams—Wet (biodegradable), Dry (plastic, paper, metal, glass), and Domestic Hazardous Waste; bans open burning and enforces user fees.',
        'Plastic Waste Management Rules, 2016 (Amended 2021/2022): Phased out identified Single-Use Plastic (SUP) items from July 2022, increased minimum carry-bag thickness to 120 microns (from Dec 2022), and introduced tradable EPR certificates for producers/importers/brand owners.',
        'E-Waste (Management) Rules, 2022: Expanded coverage to solar photovoltaic panels/cells and medical devices; mandates CPCB online EPR portal registration and annual recycling targets.',
        'Bio-Medical Waste Management Rules, 2016: Standardized 4-colour-coded segregation (Yellow for anatomical/soiled/chemical waste; Red for contaminated recyclable plastics; White translucent puncture-proof for sharps; Blue for glassware/metallic implants).',
        'Bioremediation Techniques: In-situ methods include Bioventing, Biosparging, and Bioaugmentation (e.g., TERI’s "Oilzapper" bacterial consortium for oil spills); Ex-situ methods include Landfarming, Biopiles, and Bioreactors. Phytoremediation uses plants to extract or stabilize heavy metals.',
      ],
    },
    {
      id: 'pol-eia-mechanism',
      heading: '6. Environmental Impact Assessment (EIA): Purpose & Notification 2006',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'pol-p10',
          text: 'Environmental Impact Assessment (EIA) is an anticipatory planning tool that evaluates the likely environmental, social, and health impacts of a proposed developmental project prior to decision-making, identifying mitigation and monitoring safeguards. Introduced administratively in India in 1978–79 for river-valley projects and made statutory in 1994 under the Environment (Protection) Act, 1986, EIA is currently governed by the EIA Notification, 2006 (and subsequent amendments).',
          keyPoint: true,
        },
        {
          id: 'pol-p11',
          text: 'The 2006 Notification decentralized appraisal into two tiers: Category A projects (large mines, thermal power >500 MW, major ports, highways, nuclear projects) are appraised centrally by the Expert Appraisal Committee (EAC) under MoEFCC and always require EIA and public hearing; Category B projects are appraised by State Level Environment Impact Assessment Authorities (SEIAA) assisted by SEAC, further screened into B1 (requiring full EIA + public consultation) and B2 (smaller projects exempted from EIA and public hearing).',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'eia-2006-stages',
          title: 'Four Statutory Stages of India’s EIA Clearance Cycle (2006 Notification)',
          steps: [
            {
              step: 1,
              title: 'Screening (Category B only)',
              detail: 'SEAC determines whether a Category B project requires an EIA report (B1) or qualifies for exemption (B2). Category A projects skip screening.',
            },
            {
              step: 2,
              title: 'Scoping',
              detail: 'EAC or SEAC issues comprehensive Terms of Reference (ToR) defining the baseline study area, parameters, and impact scope for the EIA report.',
            },
            {
              step: 3,
              title: 'Public Consultation',
              detail: 'Comprises a local Public Hearing conducted by the State Pollution Control Board (within 45 days) plus written responses from affected stakeholders.',
            },
            {
              step: 4,
              title: 'Appraisal & Environmental Clearance (EC)',
              detail: 'EAC/SEAC scrutinizes the final EIA, Environmental Management Plan (EMP), and public hearing minutes to recommend grant or rejection of Prior EC.',
            },
          ],
        },
      ],
    },
    {
      id: 'pol-eia-challenges',
      heading: '7. Structural Limitations of EIA Implementation & Reform Imperatives',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'pol-p12',
          text: 'Despite legal rigor, India’s EIA regime faces recurring critiques identified by parliamentary panels, CAG audits, and Supreme Court judgments (such as Alembic Pharmaceuticals 2020 and Hanuman Laxman Aroskar 2019):',
        },
      ],
      bulletPoints: [
        'Proponent-Funded Consultant Conflict: Because project proponents hire and pay QCI-NABET accredited EIA consultants directly, reports often downplay ecological fragility and baseline anomalies.',
        'Ex-Post-Facto Clearances: The Supreme Court has repeatedly held that post-facto Environmental Clearances violate environmental jurisprudence (Precautionary Principle), though administrative office memoranda have periodically created controversy.',
        'Narrow Public Hearing Access: Draft EIA summaries are often unavailable early in vernacular languages, and expanding Category B2 exemptions removes public scrutiny from linear/mining expansions.',
        'Weak Post-Clearance Monitoring: Limited SPCB/MoEFCC regional staff leads to low verification of Environmental Management Plan (EMP) conditions once projects become operational.',
        'Strategic Environmental Assessment (SEA): Experts advocate moving beyond project-level EIA toward regional/basin-level Carrying Capacity Studies and Cumulative Impact Assessments (e.g., Himalayan hydropower cascades).',
      ],
    },
    {
      id: 'pol-noise-radiation',
      heading: '8. Noise, Thermal & Radioactive Pollution Standards',
      kind: 'characteristics',
      paragraphs: [
        {
          id: 'pol-p13',
          text: 'Noise is regulated under the Noise Pollution (Regulation and Control) Rules, 2000 (under EPA 1986), setting ambient decibel limits (dB(A) Leq) for Industrial (75 day / 70 night), Commercial (65/55), Residential (55/45), and Silence Zones (50/40 within 100 m of hospitals, schools, and courts). Notably, the Air Act 1981 (Section 2(a)) explicitly defines noise as an "air pollutant".',
        },
        {
          id: 'pol-p14',
          text: 'Thermal pollution from once-through power plant cooling discharges lowers oxygen solubility and disrupts aquatic spawning. Radioactive pollution from nuclear fuel cycles and medical isotopes emits ionizing radiation (alpha, beta, gamma), managed in India by the Atomic Energy Regulatory Board (AERB) via deep geological containment and vitrification.',
        },
      ],
    },
    {
      id: 'pol-summary',
      heading: '9. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'pol-p15',
          text: 'Essential regulatory and scientific distinctions for quick revision:',
        },
      ],
      bulletPoints: [
        'NAQI = 8 pollutants (PM₁₀, PM₂.₅, NO₂, SO₂, CO, O₃, NH₃, Pb); NAAQS = 12 pollutants (+ Benzene, BaP, As, Ni); CO₂ is in neither.',
        'COD ≥ BOD always; High BOD/COD = heavy organic load = low Dissolved Oxygen (DO).',
        'Heavy Metal Syndromes: Mercury → Minamata; Cadmium → Itai-Itai; Nitrate → Methemoglobinemia (Blue Baby); Arsenic → Blackfoot; Fluoride → Skeletal Fluorosis.',
        'EIA 2006 Stages: Screening (Cat B only) → Scoping (ToR) → Public Consultation → Appraisal (EAC/SEAC).',
        'Noise is legally defined as an air pollutant under the Air Act, 1981 and governed by 2000 Rules under EPA 1986.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-pol-cpcb',
      title: 'National Ambient Air Quality Standards (NAAQS) & National Air Quality Index',
      institution: 'Central Pollution Control Board (CPCB), MoEFCC',
      chapterOrDocument: 'Air Quality Standards & Waste Management EPR Portals',
      url: 'https://cpcb.nic.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-eia',
      title: 'Environmental Impact Assessment Notification, 2006 (S.O. 1533(E)) & Waste Rules',
      institution: 'Ministry of Environment, Forest and Climate Change (MoEFCC)',
      chapterOrDocument: 'PARIVESH Portal & EIA Regulatory Framework',
      url: 'https://parivesh.nic.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pol-ncert',
      title: 'Chemistry (Class XI) & Biology (Class XII)',
      institution: 'NCERT',
      chapterOrDocument: 'Environmental Chemistry; Microbes & Ecological Principles',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-env-pol-1',
      topicId: 'env-pollution-eia',
      subjectId: 'environment',
      question:
        'Which of the following pollutants are included in India’s National Air Quality Index (NAQI) for calculating the composite AQI score?\n1. Carbon Monoxide (CO)\n2. Carbon Dioxide (CO₂)\n3. Ammonia (NH₃)\n4. Ground-level Ozone (O₃)\nSelect the correct answer using the code below:',
      options: ['1 and 4 only', '1, 3 and 4 only', '2, 3 and 4 only', '1, 2, 3 and 4'],
      correctIndex: 1,
      explanation:
        'India’s NAQI evaluates 8 pollutants: PM₁₀, PM₂.₅, NO₂, SO₂, CO, O₃, NH₃, and Lead (Pb). Carbon Dioxide (CO₂) is a greenhouse gas, not a criteria air pollutant in NAQI or NAAQS.',
      incorrectOptionExplanations: {
        0: 'Ammonia (NH₃) is also one of the 8 NAQI pollutants.',
        2: 'CO₂ is excluded from NAQI, whereas CO is included.',
        3: 'CO₂ is not monitored under the NAQI composite score.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-pol-2',
      topicId: 'env-pollution-eia',
      subjectId: 'environment',
      question:
        'Consider the following pairs of water pollutants and associated human health disorders:\n1. Methylmercury — Minamata disease\n2. Cadmium — Itai-Itai disease\n3. Excess Nitrate — Methemoglobinemia (Blue Baby Syndrome)\nHow many of the above pairs are correctly matched?',
      options: ['Only one pair', 'Only two pairs', 'All three pairs', 'None of the pairs'],
      correctIndex: 2,
      explanation:
        'All three pairs are accurately matched: methylmercury bioaccumulation caused Minamata disease in Japan; cadmium contamination caused Itai-Itai disease; and excess nitrates (>45 mg/L) oxidize haemoglobin iron to cause methemoglobinemia in infants.',
      incorrectOptionExplanations: {
        0: 'All three pairs are scientifically accurate.',
        1: 'All three pairs are standard toxicological associations.',
        3: 'None of the pairs are mismatched.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-pol-3',
      topicId: 'env-pollution-eia',
      subjectId: 'environment',
      question:
        'Why is the Chemical Oxygen Demand (COD) of an industrial wastewater sample generally higher than its Biochemical Oxygen Demand (BOD)?',
      options: [
        'COD measures both biodegradable and non-biodegradable oxidizable organic matter, whereas BOD measures only biodegradable organics.',
        'BOD measures dissolved nitrogen gas instead of oxygen.',
        'COD excludes all carbon-containing molecules.',
        'Microbes consume oxygen faster in COD tests than chemical reagents.',
      ],
      correctIndex: 0,
      explanation:
        'Strong chemical oxidants (such as potassium dichromate in acidic medium) oxidize nearly all organic compounds—including recalcitrant plastics, dyes, and lignin—that bacteria cannot break down in a 5-day BOD test.',
      incorrectOptionExplanations: {
        1: 'Both BOD and COD quantify oxygen equivalents required to oxidize organic pollution.',
        2: 'COD oxidizes carbon-containing organic matter chemically.',
        3: 'COD is a chemical oxidation test without microbes, not a microbial respiration assay.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-pol-4',
      topicId: 'env-pollution-eia',
      subjectId: 'environment',
      question:
        'Under the Environmental Impact Assessment (EIA) Notification, 2006, which stage applies ONLY to Category B projects to determine whether an EIA report is required?',
      options: ['Scoping', 'Screening', 'Public Consultation', 'Appraisal'],
      correctIndex: 1,
      explanation:
        'Category A projects automatically require full EIA and bypass Screening. Only Category B projects undergo Screening by SEAC to classify them into B1 (requiring EIA) or B2 (exempted from EIA).',
      incorrectOptionExplanations: {
        0: 'Scoping (fixing Terms of Reference) applies to Category A and Category B1 projects.',
        2: 'Public Consultation applies to Category A and B1 projects (with specified exemptions), not as a B-only filter.',
        3: 'Appraisal is conducted for both Category A (by EAC) and Category B (by SEAC).',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-pol-5',
      topicId: 'env-pollution-eia',
      subjectId: 'environment',
      question:
        'How does Photochemical Smog differ from Classical (London) Smog?',
      options: [
        'Photochemical smog forms in cold, foggy winter mornings from SO₂ and coal soot.',
        'Photochemical smog is an oxidizing mixture containing tropospheric ozone and PAN formed by sunlight acting on NOₓ and VOCs.',
        'Classical smog contains high concentrations of chlorofluorocarbons (CFCs).',
        'Photochemical smog is strictly non-toxic to plant leaves and human eyes.',
      ],
      correctIndex: 1,
      explanation:
        'Photochemical (Los Angeles) smog develops in warm, sunny conditions when UV radiation drives reactions between nitrogen oxides (NOₓ) and volatile organic compounds (VOCs), yielding oxidizing secondary pollutants like O₃ and PAN.',
      incorrectOptionExplanations: {
        0: 'That describes Classical (London/sulfurous) smog, not photochemical smog.',
        2: 'CFCs cause stratospheric ozone depletion, not classical London coal-smoke smog.',
        3: 'Ozone and PAN in photochemical smog are potent respiratory/eye irritants and phytotoxic agents.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
