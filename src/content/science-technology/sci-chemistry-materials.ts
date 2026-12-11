import type { StudyTopic } from '../../types/content';

export const sciChemistryMaterials: StudyTopic = {
  id: 'sci-chemistry-materials',
  subjectId: 'science-technology',
  unitId: 'sci-u1',
  unitTitle: 'Fundamental Sciences & Health',
  chapterId: 'sci-c2',
  chapterTitle: 'Chemistry Fundamentals, Materials & Green Energy',
  title: 'Applied Chemistry, Critical Minerals, Battery Electrochemistry & Green Hydrogen',
  description:
    'Comprehensive coverage of chemical bonding, acids/bases/pH, allotropes of carbon & polymers, metallurgy & critical minerals, Lithium-ion vs Sodium-ion vs Solid-State batteries, hydrogen colour taxonomy, PEM/alkaline electrolysers, fuel cells, and India’s National Green Hydrogen Mission.',
  syllabusMapping: ['upsc-pre-sci-space'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III'],
  difficulty: 'foundation',
  estimatedMinutes: 36,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'environment',
      rationale:
        'Green hydrogen decarbonizes hard-to-abate steel/fertilizer/refinery sectors, while battery recycling and polymer biodegradation curb toxic e-waste and plastic pollution.',
    },
    {
      subjectId: 'geography',
      rationale:
        'Distribution of India’s critical minerals (Lithium in Reasi/Korba, Rare Earths in coastal monazites, Cobalt/Nickel imports via KABIL) links materials chemistry to economic geography.',
    },
  ],
  importantFacts: [
    'Carbon’s tetravalency and catenation create crystalline allotropes with contrasting properties: Diamond (sp³ tetrahedral 3D network, hardest natural mineral, electrical insulator) vs Graphite (sp² hexagonal layers with delocalized π-electrons, good electrical conductor and dry lubricant) vs Graphene (single-atom 2D sp² sheet) and Fullerenes (C₆₀ buckyball).',
    'In Lithium-ion batteries (2019 Chemistry Nobel—Goodenough, Whittingham, Yoshino), Li⁺ ions shuttle from a graphite anode through a non-aqueous electrolyte to a lithium-metal-oxide cathode (e.g., NMC or LFP) during discharge and reverse during charging.',
    'Lithium Iron Phosphate (LFP) cathodes trade slightly lower gravimetric energy density than Nickel Manganese Cobalt (NMC) for superior thermal stability, longer cycle life, and zero reliance on conflict-prone Cobalt.',
    'Green Hydrogen is produced by splitting water (2H₂O → 2H₂ + O₂) via electrolysers powered 100% by renewable electricity; India’s National Green Hydrogen Mission (2023) targets 5 MMT annual green hydrogen production capacity and 125 GW associated renewable capacity by 2030.',
    'Under India’s official Green Hydrogen Standard (MNRE, August 2023), hydrogen qualifies as "Green" only if well-to-gate lifecycle emissions do not exceed 2 kg CO₂ equivalent per kg of H₂.',
    'Hydrogen Fuel Cells (e.g., PEMFC) convert chemical energy directly into DC electricity and heat without Carnot thermal combustion limits, emitting only pure water vapour at the tailpipe.',
  ],
  sections: [
    {
      id: 'chem-bonding-ph',
      heading: '1. Chemical Bonding, Acids-Bases, pH & Everyday Chemistry',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'chem-p1',
          text: 'Chemical properties arise from valence electron rearrangements: Ionic (electrovalent) bonds transfer electrons between metals and non-metals (high melting points, conduct electricity when molten/aqueous, e.g., NaCl); Covalent bonds share electron pairs (e.g., CH₄, CO₂, diamond); and Hydrogen bonds (electrostatic attraction between H covalently bound to F, O, or N and another electronegative atom) give water its anomalously high boiling point, surface tension, and ice’s lower density than liquid water (allowing aquatic life to survive winter freezes).',
        },
        {
          id: 'chem-p2',
          text: 'The pH scale (−log₁₀[H⁺]) spans 0–14 at 25°C: pH < 7 is acidic (gastric HCl ~1.2, acid rain <5.6), pH = 7 is neutral, and pH > 7 is basic/alkaline (blood pH tightly buffered at 7.35–7.45). Tooth enamel (calcium hydroxyapatite) begins demineralizing when oral bacterial acid drops pH below 5.5; antacids (Mg(OH)₂, NaHCO₃) neutralize excess gastric acid.',
        },
      ],
      bulletPoints: [
        'Saponification & Micelles: Soaps (Na/K salts of long-chain fatty acids) clean oil via amphiphilic micelles, but form insoluble scum with Ca²⁺/Mg²⁺ in hard water; synthetic detergents (sulphonates) remain effective in hard water.',
        'Alloys & Corrosion Prevention: Stainless steel (Fe + Cr + Ni), Brass (Cu + Zn), Bronze (Cu + Sn), Solder (Pb + Sn). Galvanization coats iron with sacrificial Zinc, which oxidizes preferentially even if scratched.',
        'Chlor-Alkali & Everyday Salts: Bleaching powder (CaOCl₂), Baking soda (NaHCO₃), Washing soda (Na₂CO₃·10H₂O), Plaster of Paris (CaSO₄·½H₂O setting exothermically to gypsum CaSO₄·2H₂O).',
      ],
    },
    {
      id: 'chem-carbon-polymers',
      heading: '2. Carbon Allotropes, Polymers & Advanced Materials',
      kind: 'classification',
      paragraphs: [
        {
          id: 'chem-p3',
          text: 'Carbon’s ability to form strong C–C bonds (catenation) and multiple bond hybridizations yields extraordinary materials ranging from soft lubricants to ultra-strong aerospace composites. Synthetic polymers—addition (polyethylene, PVC, Teflon/PTFE) and condensation (Nylon-6,6, Bakelite thermoset, PET)—transformed manufacturing, though persistent non-biodegradable plastics spurred biodegradable alternatives like PHBV (poly-β-hydroxybutyrate-co-β-hydroxyvalerate) and PLA (polylactic acid).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'carbon-allotropes-table',
            caption: 'Structural and Functional Comparison of Carbon Allotropes',
            headers: ['Allotrope', 'Hybridization & Bonding Geometry', 'Key Physical Properties & Frontier Uses'],
            rows: [
              ['Diamond', 'sp³ tetrahedral 3D covalent network (4 σ-bonds per C)', 'Hardest natural substance, ultra-high thermal conductivity, electrical insulator; precision cutting & quantum NV-centre sensors'],
              ['Graphite', 'sp² planar hexagonal sheets stacked via weak van der Waals forces', 'Soft, slippery dry lubricant; delocalized π-electrons conduct electricity; Li-ion anodes, EDM electrodes, nuclear moderators'],
              ['Graphene', 'Single 1-atom-thick 2D sp² honeycomb sheet', '~200× tensile strength of steel, ultra-high electron mobility, transparent conductor; flexible electronics, desalination membranes'],
              ['Fullerenes & CNTs', 'sp² curved cage (C₆₀ buckyball) or rolled cylinder (Carbon Nanotubes)', 'Extreme strength-to-weight ratio; targeted nanomedicine delivery, aerospace composites, nano-transistors'],
            ],
          },
        },
      ],
    },
    {
      id: 'chem-critical-minerals',
      heading: '3. Critical Minerals, Rare Earth Elements & Supply-Chain Security',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'chem-p4',
          text: 'Clean energy and semiconductor transitions replace fossil-fuel dependence with mineral intensity. India identified 30 Critical Minerals (2023, Ministry of Mines) including Lithium, Cobalt, Nickel, Graphite, Silicon, Vanadium, Gallium, Germanium, Titanium, and Rare Earth Elements (REEs—the 15 lanthanides plus Scandium and Yttrium). REEs (Neodymium, Praseodymium, Dysprosium) are indispensable for permanent magnets in EV traction motors and offshore wind turbines.',
          keyPoint: true,
        },
        {
          id: 'chem-p5',
          text: 'To de-risk global supply concentration, India joined the US-led Minerals Security Partnership (MSP), established KABIL (Khanij Bidesh India Ltd—a JV of NALCO, HCL, and MECL acquiring lithium brine blocks in Argentina’s Catamarca), amended the Mines and Minerals (Development and Regulation) Act in 2023 to empower central auctioning of critical/deep-seated minerals, and launched the National Critical Mineral Mission (2024–25) covering domestic exploration, recycling, and overseas acquisition.',
        },
      ],
    },
    {
      id: 'chem-batteries',
      heading: '4. Electrochemical Energy Storage: Li-Ion, Na-Ion & Solid-State Batteries',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'chem-p6',
          text: 'Rechargeable (secondary) batteries store electrical energy reversibly via redox intercalation reactions. During discharge, oxidation at the anode releases electrons into the external circuit while cations migrate through the electrolyte/separator to reduce the cathode. Battery chemistry dictates EV range, safety, charging speed, and grid-storage economics.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'battery-chemistries-table',
            caption: 'Comparison of Major Next-Generation Battery Technologies',
            headers: ['Battery Type', 'Charge Carrier & Key Materials', 'Strengths', 'Limitations / Current Bottlenecks'],
            rows: [
              [
                'Li-ion (NMC / NCA)',
                'Li⁺ ions; Graphite (or Si-doped) anode; Ni-Mn-Co oxide cathode; liquid organic carbonate electrolyte',
                'High gravimetric energy density (250–300 Wh/kg), long EV driving range',
                'Higher thermal runaway risk, expensive Cobalt/Nickel supply concentration',
              ],
              [
                'Li-ion (LFP)',
                'Li⁺ ions; Graphite anode; Lithium Iron Phosphate (LiFePO₄) cathode',
                'Cobalt/Nickel-free, low cost, high thermal stability, >3,000 charge cycles',
                'Lower energy density (~160–200 Wh/kg) and reduced cold-weather performance',
              ],
              [
                'Sodium-ion (Na-ion)',
                'Na⁺ ions; Hard carbon anode; Prussian blue / layered oxide cathode; Al current collector on both sides',
                'Abundant sea-salt Na, zero Li/Co/Cu needed, safe at 0V shipping, strong cold tolerance',
                'Lower energy density (~120–160 Wh/kg) due to heavier/larger Na⁺ ion; ideal for stationary grid & 2-wheelers',
              ],
              [
                'Solid-State Battery',
                'Li⁺ ions; Lithium-metal anode; ceramic/sulphide/polymer solid electrolyte',
                'Eliminates flammable liquid electrolyte, >400 Wh/kg potential, ultra-fast charging',
                'Dendrite growth at solid interfaces, high manufacturing cost and interfacial impedance',
              ],
              [
                'Vanadium Redox Flow',
                'V²⁺/V³⁺ and VO²⁺/VO₂⁺ aqueous tank electrolytes',
                'Decouples power (stack) from energy (tank size), 15,000+ cycles, non-flammable for utility grids',
                'Very low energy density and heavy footprint (unsuitable for mobile vehicles)',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'chem-hydrogen-colours',
      heading: '5. Green Hydrogen: Production Pathways, Colour Spectrum & Fuel Cells',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'chem-p7',
          text: 'Hydrogen (H₂) is an energy carrier—not a primary energy source—holding the highest gravimetric energy density (~120 MJ/kg, ~3× petrol) but low volumetric density, requiring 350–700 bar compression, −253°C liquefaction, or conversion into ammonia/LOHCs for transport. Industry classifies hydrogen by production pathway and lifecycle carbon footprint:',
        },
      ],
      bulletPoints: [
        'Grey Hydrogen: Steam Methane Reforming (SMR: CH₄ + H₂O → CO + 3H₂; CO + H₂O → CO₂ + H₂) from natural gas without carbon capture (~95% of current global industrial supply; high CO₂ emissions).',
        'Brown / Black Hydrogen: Coal gasification from lignite (brown) or bituminous coal (black)—highest carbon intensity.',
        'Blue Hydrogen: Fossil SMR/gasification coupled with Carbon Capture, Utilization, and Storage (CCUS).',
        'Green Hydrogen: Electrolysis of water powered by renewable electricity (solar, wind, hydro), emitting zero operational CO₂.',
        'Turquoise Hydrogen: Methane pyrolysis producing H₂ and solid carbon black (no gaseous CO₂); Pink/Purple Hydrogen: Nuclear-powered electrolysis.',
      ],
      subtopics: [
        {
          id: 'chem-electrolyser-fuelcell',
          heading: 'Electrolysers vs Hydrogen Fuel Cells',
          paragraphs: [
            {
              id: 'chem-p8',
              text: 'Electrolysers and Fuel Cells perform exact mirror electrochemical processes:',
            },
          ],
          bulletPoints: [
            'Alkaline Electrolyser (AEL): Mature, low-cost (uses KOH electrolyte & nickel electrodes, no platinum-group metals), suited for steady baseload operation.',
            'Proton Exchange Membrane (PEM) Electrolyser: Compact solid polymer electrolyte with fast ramp-up/down ideal for intermittent solar/wind, but relies on scarce Platinum and Iridium catalysts.',
            'Solid Oxide Electrolyser (SOEC): High-temperature (~700–850°C) ceramic steam electrolysis achieving highest electrical efficiency when paired with industrial waste heat or nuclear reactors.',
            'PEM Hydrogen Fuel Cell (PEMFC): Oxidizes H₂ at the anode (H₂ → 2H⁺ + 2e⁻); protons cross the Nafion membrane while electrons power an electric motor, recombining with O₂ at the cathode to emit only H₂O.',
          ],
        },
      ],
    },
    {
      id: 'chem-nghm',
      heading: '6. India’s National Green Hydrogen Mission & SIGHT Programme',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'chem-p9',
          text: 'Approved by the Union Cabinet in January 2023 (₹19,744 crore outlay, anchored by MNRE), the National Green Hydrogen Mission aims to make India a global hub for production, utilization, and export of green hydrogen and green ammonia. By 2030, it targets 5 MMT/year green hydrogen output, ~125 GW additional renewable power, ₹8 lakh crore+ investment, and abatement of ~50 MMT annual CO₂ emissions.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'nghm-architecture',
          title: 'Operational Pillars of India’s National Green Hydrogen Mission',
          steps: [
            {
              step: 1,
              title: 'SIGHT Financial Incentives (₹17,490 Cr)',
              detail: 'Strategic Interventions for Green Hydrogen Transition funds both domestic electrolyser manufacturing (GW-scale) and direct production incentives for Green Hydrogen & Green Ammonia.',
            },
            {
              step: 2,
              title: 'Demand Creation & Hard-to-Abate Sectors',
              detail: 'Replaces imported grey ammonia/natural gas in fertilizers, petroleum refinery hydrocracking, Direct Reduced Iron (green steel), and heavy-duty shipping/trucking.',
            },
            {
              step: 3,
              title: 'Green Hydrogen Hubs & Coastal Export Clusters',
              detail: 'Develops integrated clusters near ports (e.g., Kandla/Deendayal, Paradip, Tuticorin) to export green ammonia/methanol to EU, Japan, and South Korea.',
            },
            {
              step: 4,
              title: 'SHIP (R&D) & Standards Certification',
              detail: 'Strategic Hydrogen Innovation Partnership (public-private R&D) + MNRE Green Hydrogen Standard (≤2 kg CO₂e/kg H₂) and BIS safety codes.',
            },
          ],
        },
      ],
    },
    {
      id: 'chem-challenges',
      heading: '7. Economic & Technical Bottlenecks in Clean Chemistry Transitions',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'chem-p10',
          text: 'Key scaling constraints include Green Hydrogen’s high levelized cost (~USD 3.5–5/kg vs ~USD 1.5–2/kg for grey hydrogen), 30–35% round-trip energy losses in power → H₂ → power cycles (making direct battery electrification far more efficient for light passenger vehicles), freshwater demand (~9–15 litres ultra-pure water per kg H₂ requiring coastal desalination), and India’s near-total import dependence for battery cell precursors and electrolyser iridium/platinum catalysts—mitigated partially by the ACC Battery Storage PLI scheme.',
        },
      ],
    },
    {
      id: 'chem-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'chem-p11',
          text: 'Core chemistry, battery, and hydrogen checkpoints:',
        },
      ],
      bulletPoints: [
        'Diamond (sp³ insulator) vs Graphite/Graphene (sp² conductor via delocalized π-electrons); Hydrogen bonding gives water/ice anomalous density.',
        'Batteries: LFP (safe, Co-free, long cycle life) vs NMC (higher Wh/kg); Na-ion (abundant, Co/Li-free, stationary/2W); Solid-state (non-flammable ceramic/polymer electrolyte).',
        'Hydrogen: Green (RE electrolysis, ≤2 kg CO₂e/kg H₂ in India) vs Blue (SMR + CCUS) vs Grey (SMR) vs Turquoise (methane pyrolysis → solid carbon).',
        'National Green Hydrogen Mission (2023): 5 MMT/yr H₂ + 125 GW RE by 2030; SIGHT incentives for electrolysers & green ammonia.',
        'KABIL acquires overseas Lithium/Cobalt assets; MMDR Amendment 2023 centralizes critical mineral auctions.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-chem-ncert',
      title: 'Chemistry (Class XI & XII) and Science (Class X)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Electrochemistry, Chemical Bonding, Carbon & Its Compounds, Polymers',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-chem-mnre',
      title: 'National Green Hydrogen Mission & Green Hydrogen Standard Notification',
      institution: 'Ministry of New and Renewable Energy (MNRE), Government of India',
      chapterOrDocument: 'Mission Document (2023) & SIGHT Guidelines',
      url: 'https://mnre.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-chem-mines',
      title: 'Report of the Committee on Identification of Critical Minerals (2023)',
      institution: 'Ministry of Mines, Government of India',
      chapterOrDocument: '30 Critical Minerals for India & MMDR Amendment 2023',
      url: 'https://mines.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sci-chem-1',
      topicId: 'sci-chemistry-materials',
      subjectId: 'science-technology',
      question:
        'Why does Graphite conduct electricity well whereas Diamond—also composed purely of Carbon—is an electrical insulator?',
      options: [
        'Diamond contains trapped nitrogen impurities that block current.',
        'Graphite has sp²-hybridized planar layers with delocalized π-electrons free to move, whereas Diamond uses all four valence electrons in rigid sp³ σ-bonds.',
        'Graphite melts at room temperature into a liquid electrolyte.',
        'Diamond has weaker covalent bonds than graphite.',
      ],
      correctIndex: 1,
      explanation:
        'In graphite, each carbon forms three covalent bonds in hexagonal sheets leaving one delocalized π-electron per atom to carry current; in diamond, all four valence electrons are localized in tetrahedral sp³ σ-bonds.',
      incorrectOptionExplanations: {
        0: 'Pure diamond itself is an insulator due to its wide electronic band gap (~5.5 eV), not nitrogen impurities.',
        2: 'Graphite sublimes above 3,600°C and is a solid conductor.',
        3: 'Diamond’s 3D sp³ covalent network is exceptionally strong and rigid.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-chem-2',
      topicId: 'sci-chemistry-materials',
      subjectId: 'science-technology',
      question:
        'Under the Government of India’s official Green Hydrogen Standard notified by MNRE in 2023, what is the maximum permissible well-to-gate greenhouse gas emission threshold for hydrogen to qualify as "Green Hydrogen"?',
      options: [
        '0 kg CO₂ equivalent per kg of H₂',
        '2 kg CO₂ equivalent per kg of H₂',
        '5 kg CO₂ equivalent per kg of H₂',
        '10 kg CO₂ equivalent per kg of H₂',
      ],
      correctIndex: 1,
      explanation:
        'MNRE’s August 2023 Green Hydrogen Standard defines Green Hydrogen as hydrogen produced using renewable energy (electrolysis or biomass conversion) with well-to-gate non-biogenic GHG emissions not exceeding 2 kg CO₂e per kg H₂.',
      incorrectOptionExplanations: {
        0: 'A small 2 kg CO₂e/kg H₂ lifecycle cap accounts for water treatment, compression, and auxiliary balancing.',
        2: '5 kg CO₂e/kg H₂ exceeds the Indian Green Hydrogen threshold.',
        3: '10 kg CO₂e/kg H₂ corresponds roughly to unabated fossil grey hydrogen from natural gas.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-chem-3',
      topicId: 'sci-chemistry-materials',
      subjectId: 'science-technology',
      question:
        'Which advantage explains the rapid global adoption of Lithium Iron Phosphate (LFP) batteries over Nickel Manganese Cobalt (NMC) batteries in mass-market electric vehicles and grid storage?',
      options: [
        'LFP batteries contain higher cobalt percentages for faster conductivity.',
        'LFP batteries eliminate cobalt and nickel, offer higher thermal stability against fire, and sustain longer charge-discharge cycle life.',
        'LFP batteries operate without any lithium ions.',
        'LFP batteries achieve double the gravimetric energy density of solid-state lithium metal batteries.',
      ],
      correctIndex: 1,
      explanation:
        'Although LFP has lower energy density per kilogram than NMC, its olivine crystal structure resists thermal runaway, avoids scarce/costly cobalt and nickel, and endures far more charge cycles.',
      incorrectOptionExplanations: {
        0: 'LFP contains zero cobalt (LiFePO₄).',
        2: 'LFP is a lithium-ion battery where Li⁺ shuttles between graphite and LiFePO₄.',
        3: 'LFP has lower gravimetric energy density (~160–200 Wh/kg) than both NMC and theoretical solid-state batteries.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-chem-4',
      topicId: 'sci-chemistry-materials',
      subjectId: 'science-technology',
      question:
        'In hydrogen taxonomy, what distinguishes "Turquoise Hydrogen" from "Blue Hydrogen"?',
      options: [
        'Turquoise hydrogen uses nuclear electrolysis, whereas Blue hydrogen uses solar electrolysis.',
        'Turquoise hydrogen is produced by methane pyrolysis yielding solid carbon black instead of gaseous CO₂, whereas Blue hydrogen uses steam methane reforming with CCUS.',
        'Turquoise hydrogen is extracted directly from coal gasification without carbon capture.',
        'Turquoise hydrogen releases only oxygen and nitrogen during methane reforming.',
      ],
      correctIndex: 1,
      explanation:
        'Methane pyrolysis (CH₄ → C(solid) + 2H₂) splits natural gas at high temperatures without oxygen, sequestering carbon directly as solid carbon black (usable in tyres/batteries) rather than gaseous CO₂.',
      incorrectOptionExplanations: {
        0: 'Nuclear electrolysis is termed Pink/Purple hydrogen; solar electrolysis is Green hydrogen.',
        2: 'Unabated coal gasification yields Black or Brown hydrogen.',
        3: 'Methane contains carbon and hydrogen, not nitrogen or oxygen.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-chem-5',
      topicId: 'sci-chemistry-materials',
      subjectId: 'science-technology',
      question:
        'Why do solid icebergs float on liquid ocean water rather than sinking?',
      options: [
        'Ocean salt makes ice magnetic.',
        'Hydrogen bonding locks water molecules into an open hexagonal crystal lattice upon freezing, making ice less dense (~0.92 g/cm³) than liquid water (~1.0 g/cm³).',
        'Water freezes from the bottom of the ocean upward.',
        'Ice molecules lose covalent oxygen atoms during freezing.',
      ],
      correctIndex: 1,
      explanation:
        'Directional hydrogen bonds hold H₂O molecules in an open tetrahedral cage structure in ice, increasing volume by ~9% and lowering density below liquid water (which reaches maximum density at 4°C).',
      incorrectOptionExplanations: {
        0: 'Ice is diamagnetic and floats purely due to lower mass density.',
        2: 'Freshwater lakes and oceans freeze from the surface downward because cold surface ice floats and insulates deeper 4°C water.',
        3: 'Freezing is a physical phase change; covalent H₂O composition remains unchanged.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
