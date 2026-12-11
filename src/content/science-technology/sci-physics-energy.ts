import type { StudyTopic } from '../../types/content';

export const sciPhysicsEnergy: StudyTopic = {
  id: 'sci-physics-energy',
  subjectId: 'science-technology',
  unitId: 'sci-u1',
  unitTitle: 'Fundamental Sciences & Health',
  chapterId: 'sci-c1',
  chapterTitle: 'Physics Fundamentals & Nuclear Energy',
  title: 'Physics Fundamentals: Mechanics, Optics, Electromagnetism & India’s Nuclear Energy Programme',
  description:
    'Rigorous synthesis of Newtonian mechanics, thermodynamics, wave optics & total internal reflection, electromagnetic spectrum, semiconductor physics, nuclear fission vs fusion, and Homi Bhabha’s Three-Stage Indian Nuclear Power Programme under DAE.',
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
        'Nuclear power’s zero-operational-carbon baseload role intersects climate mitigation, while radioactive waste vitrification and thermal discharge relate to pollution regulation.',
    },
    {
      subjectId: 'international-relations',
      rationale:
        'NSG waiver, India–US 123 Agreement, IAEA Additional Protocol, and ITER Tokamak participation anchor civilian nuclear diplomacy.',
    },
  ],
  importantFacts: [
    'Total Internal Reflection (TIR)—the principle behind optical fibres, mirages, and diamond brilliance—occurs ONLY when light travels from an optically denser medium to a rarer medium at an angle of incidence exceeding the critical angle.',
    'Rayleigh scattering intensity is inversely proportional to the fourth power of wavelength (I ∝ 1/λ⁴), explaining why short-wavelength blue light scatters across the sky while red light penetrates fog and dust for danger signals.',
    'In nuclear fission, a slow (thermal) neutron splits fissile U-235 (~0.7% in natural uranium) or Pu-239, releasing ~200 MeV per fission and 2–3 prompt neutrons; Moderators (heavy water D₂O, graphite, light water) slow neutrons down, while Control Rods (boron, cadmium) absorb excess neutrons.',
    'Homi J. Bhabha’s Three-Stage Nuclear Programme converts India’s modest uranium reserves (~1–2% of global) into vast energy security using abundant Thorium-232 (~25% of global monazite reserves): Stage 1 (PHWRs using natural U) → Stage 2 (Fast Breeder Reactors breeding Pu-239 & U-233) → Stage 3 (Thorium-based AHWRs burning U-233).',
    'India’s Prototype Fast Breeder Reactor (PFBR, 500 MWe at Kalpakkam, operated by BHAVINI) uses liquid sodium as coolant with no moderator, achieving core criticality milestone in 2024.',
    'Nuclear fusion combines light nuclei (Deuterium + Tritium → Helium-4 + neutron + 17.6 MeV) at ~150 million °C plasma temperatures; India is a full partner in ITER (Cadarache, France) and operates Aditya-U and SST-1 tokamaks at IPR Gandhinagar.',
  ],
  sections: [
    {
      id: 'phy-mechanics-thermo',
      heading: '1. Mechanics, Gravitation & Laws of Thermodynamics',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'phy-p1',
          text: 'Classical mechanics governs macroscopic motion through Newton’s Three Laws (inertia, F = dp/dt, and action–reaction pairs acting on distinct bodies). Circular and orbital motion depend on centripetal force (mv²/r), while escape velocity from Earth’s surface (v_e = √(2GM/R) ≈ 11.2 km/s) is independent of projectile mass—explaining why light hydrogen/helium molecules escape Earth’s gravity while heavier N₂ and O₂ remain bound.',
        },
        {
          id: 'phy-p2',
          text: 'Thermodynamics defines energy conservation and directionality: the Zeroth Law defines thermal equilibrium and temperature; the First Law (ΔQ = ΔU + ΔW) expresses conservation of energy; the Second Law mandates that entropy of an isolated system never decreases and no heat engine can achieve 100% thermal efficiency (Carnot limit η = 1 − T_c/T_h); and the Third Law states entropy approaches a constant minimum as temperature approaches absolute zero (0 K = −273.15°C).',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Archimedes’ Principle & Buoyancy: Upward buoyant force equals weight of displaced fluid; explains why steel ships float and submarines adjust ballast tanks.',
        'Bernoulli’s Principle: In steady, incompressible, non-viscous flow, higher fluid velocity corresponds to lower static pressure—governing aircraft wing lift and Venturi meters.',
        'Surface Tension & Capillarity: Cohesive forces minimize liquid surface area (spherical raindrops); capillary rise in narrow xylem vessels and soil pores depends inversely on tube radius.',
        'Latent Heat & Phase Change: Water’s abnormally high specific heat capacity (4.184 J/g·K) and latent heat of vaporization stabilize coastal climates and human thermoregulation via sweat evaporation.',
      ],
    },
    {
      id: 'phy-optics-em',
      heading: '2. Wave Optics, Scattering & Electromagnetic Spectrum',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'phy-p3',
          text: 'Light exhibits wave-particle duality. Wave phenomena distinguish everyday optical effects: Interference (soap-bubble colours, anti-reflective lens coatings), Diffraction (bending around aperture edges, limiting microscope/telescope resolution), Polarization (proving light is a transverse wave; used in LCDs and polaroid sunglasses), Dispersion (prism splitting white light because refractive index varies with wavelength—violet bends most, red least), and Total Internal Reflection (TIR).',
          keyPoint: true,
        },
        {
          id: 'phy-p4',
          text: 'Electromagnetic waves require no material medium and travel at c ≈ 3 × 10⁸ m/s in vacuum, ordered by decreasing wavelength / increasing frequency & photon energy (E = hν): Radio waves → Microwaves → Infrared → Visible (400–700 nm) → Ultraviolet → X-rays → Gamma rays.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'em-spectrum-table',
            caption: 'Electromagnetic Spectrum Bands and Key Technological Applications',
            headers: ['EM Band', 'Approximate Wavelength Range', 'Key Scientific & Everyday Applications'],
            rows: [
              ['Radio Waves', '> 0.1 m', 'AM/FM broadcasting, NavIC/GPS L-band navigation, MRI radiofrequency pulses, radio astronomy (GMRT Pune)'],
              ['Microwaves', '0.1 m – 1 mm', 'Radar, 5G/satellite communication (Ku/Ka bands), microwave ovens (2.45 GHz water dipole resonance)'],
              ['Infrared (IR)', '1 mm – 700 nm', 'Thermal night-vision cameras, TV remotes, optical fibre telecom (1,310/1,550 nm), greenhouse warming'],
              ['Visible Light', '700 nm – 400 nm', 'Human vision, photosynthesis (PAR), optical microscopy, Li-Fi communication'],
              ['Ultraviolet (UV)', '400 nm – 10 nm', 'Water UV disinfection, vitamin D synthesis, forensic detection, photolithography (EUV 13.5 nm for <5 nm chips)'],
              ['X-Rays & Gamma Rays', '< 10 nm', 'Medical radiography, CT scans, crystallography (X-rays); PET scans, cancer radiotherapy, food irradiation (Gamma)'],
            ],
          },
        },
      ],
    },
    {
      id: 'phy-semiconductors-superconductors',
      heading: '3. Electricity, Semiconductors, Lasers & Superconductivity',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'phy-p5',
          text: 'Electrical conductivity depends on electronic band gaps: conductors have overlapping valence/conduction bands, insulators have wide band gaps, and semiconductors (Silicon, Germanium, Gallium Nitride) possess small band gaps (~0.7–3.4 eV) tunable via doping. Doping pentavalent impurities (P, As) creates electron-rich n-type semiconductors; trivalent impurities (B, Ga) create hole-rich p-type semiconductors. Joining them forms a p-n junction diode (rectification, solar photovoltaic cells, LEDs) and transistors (CMOS logic gates).',
        },
        {
          id: 'phy-p6',
          text: 'Superconductors exhibit zero DC electrical resistance and expel magnetic flux (Meissner Effect) below a critical temperature (T_c), enabling lossless power transmission, MRI superconducting magnets, Maglev trains, and superconducting qubits. Lasers (Light Amplification by Stimulated Emission of Radiation) emit coherent, monochromatic, collimated light used in optical surgery, LIDAR, and nuclear fusion ignition.',
        },
      ],
    },
    {
      id: 'phy-nuclear-physics',
      heading: '4. Nuclear Structure, Radioactivity, Fission & Fusion',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'phy-p7',
          text: 'Atomic nuclei are bound by the Strong Nuclear Force (short-range, ~10⁻¹⁵ m, overcoming proton-proton electrostatic repulsion). Mass Defect (Δm) converts into Nuclear Binding Energy via E = Δmc². Iron-56 / Nickel-62 lie near the peak of binding energy per nucleon; therefore, splitting very heavy nuclei (Fission) and fusing very light nuclei (Fusion) both move products toward higher binding energy and release net energy.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'physics-energy-formulas',
          title: 'Fundamental Physics & Nuclear Energetics Relations',
          formulas: [
            {
              name: 'Mass–Energy Equivalence (Nuclear Q-Value)',
              expression: 'E = Δm · c²',
              variables: 'Δm = Mass defect (kg); c = Speed of light (3 × 10⁸ m/s); 1 amu ≈ 931.5 MeV',
              interpretation:
                'Explains why splitting 1 kg of U-235 releases energy equivalent to ~2,700–3,000 tonnes of coal.',
            },
            {
              name: 'Rayleigh Scattering Intensity',
              expression: 'I ∝ 1 / λ⁴',
              variables: 'I = Scattered light intensity; λ = Wavelength of light (for scatterers << λ)',
              interpretation:
                'Short blue wavelengths scatter ~10× more strongly than red light, producing blue skies and red sunsets.',
            },
            {
              name: 'Critical Angle for Total Internal Reflection',
              expression: 'sin θ_c = n₂ / n₁  (where n₁ > n₂)',
              variables: 'n₁ = Refractive index of denser medium; n₂ = Refractive index of rarer medium',
              interpretation:
                'At incidence angles θ > θ_c, 100% of light reflects internally without refraction loss (core principle of optical fibres).',
            },
          ],
        },
      ],
    },
    {
      id: 'phy-reactor-anatomy',
      heading: '5. Anatomy of a Nuclear Fission Reactor & Reactor Types',
      kind: 'classification',
      paragraphs: [
        {
          id: 'phy-p8',
          text: 'A controlled nuclear fission power plant sustains a critical chain reaction (neutron multiplication factor k = 1) using five core subsystems: (1) Fuel (fissile U-235, Pu-239, or U-233; fertile U-238 and Th-232 absorb neutrons to breed fissile fuel), (2) Moderator (slows fast ~2 MeV neutrons to thermal ~0.025 eV speeds using D₂O, H₂O, or graphite; absent in Fast Reactors), (3) Control Rods (Boron-10 or Cadmium rods raised/lowered to absorb excess neutrons and shut down the reactor), (4) Coolant (H₂O, D₂O, liquid sodium, or helium removing heat to steam generators), and (5) Biological Shield & Containment Dome (reinforced concrete + steel preventing radiation leakage).',
        },
        {
          id: 'phy-p9',
          text: 'India operates Pressurized Heavy Water Reactors (PHWRs—using natural unenriched U-235 [0.7%] with heavy water D₂O as both moderator and coolant, e.g., Kakrapar 700 MWe indigenous units), Boiling Water Reactors (BWRs—Tarapur 1 & 2, requiring enriched uranium), and Pressurized Water Reactors (VVER-1000 Russian units at Kudankulam using enriched U-235 and light water).',
        },
      ],
    },
    {
      id: 'phy-three-stage',
      heading: '6. Homi Bhabha’s Three-Stage Indian Nuclear Power Programme',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'phy-p10',
          text: 'Formulated by Dr. Homi J. Bhabha in 1954 and implemented by the Department of Atomic Energy (DAE), NPCIL, IGCAR, and BHAVINI, India’s closed nuclear fuel cycle is specifically engineered around India’s geological endowment: scarce domestic uranium (~1–2% of global reserves, e.g., Jaduguda, Tummalapalle) versus abundant monazite beach-sand thorium (~25% of global reserves along Kerala, Tamil Nadu, and Odisha coasts).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'three-stage-nuclear-flow',
          title: 'India’s Closed-Fuel-Cycle Three-Stage Nuclear Programme (DAE)',
          steps: [
            {
              step: 1,
              title: 'Stage I: Pressurized Heavy Water Reactors (PHWRs)',
              detail: 'Burns natural uranium (0.7% U-235 + 99.3% U-238) using D₂O moderator/coolant; generates electricity and converts U-238 into fissile Plutonium-239 (spent fuel reprocessed via PUREX).',
            },
            {
              step: 2,
              title: 'Stage II: Fast Breeder Reactors (FBRs — PFBR Kalpakkam)',
              detail: 'Uses Pu-239 + U-238 MOX fuel with liquid sodium coolant and NO moderator. Produces more fissile Pu-239 than it consumes; once sufficient Pu inventory builds, a Thorium-232 blanket around the core breeds fissile Uranium-233.',
            },
            {
              step: 3,
              title: 'Stage III: Thorium-Based Reactors (AHWR / Molten Salt)',
              detail: 'Burns U-233 + Thorium-232 fuel; Th-232 absorbs thermal neutrons to continuously regenerate U-233, unlocking multi-century energy self-reliance with lower long-lived actinide waste.',
            },
          ],
        },
      ],
    },
    {
      id: 'phy-fusion-small-reactors',
      heading: '7. Nuclear Fusion (ITER), Small Modular Reactors (SMRs) & Isotopes',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'phy-p11',
          text: 'Fusion reactors confine Deuterium–Tritium plasma at >150 million °C using Magnetic Confinement (Tokamak / Stellarator—such as the 35-nation ITER project in France where India contributes cryostat and cooling systems via IPR Gandhinagar) or Inertial Confinement (high-energy lasers compressing D-T fuel pellets, as demonstrated at NIF with Q > 1 scientific breakeven).',
        },
        {
          id: 'phy-p12',
          text: 'Emerging fission trends include Small Modular Reactors (SMRs, <300 MWe factory-fabricated units such as Bharat Small Reactors under DAE/NPCIL planning for retiring coal-plant sites and industrial captive decarbonization). Beyond electricity, DAE’s Board of Radiation and Isotope Technology (BRIT) applies radioisotopes in oncology (Cobalt-60, Iodine-131), agricultural mutation breeding (BARC crop varieties), and food irradiation.',
        },
      ],
    },
    {
      id: 'phy-challenges',
      heading: '8. Challenges in Nuclear Energy & Fundamental Physics Frontiers',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'phy-p13',
          text: 'Nuclear expansion faces high upfront capital costs, protracted land-acquisition and public-acceptance hurdles (e.g., Kudankulam/Jaitapur debates), supplier liability clauses under the Civil Liability for Nuclear Damage Act, 2010 (Section 17(b) right of recourse), Stage II Fast Breeder scaling timelines, and long-term spent-fuel geological disposal managed under AERB safety oversight.',
        },
      ],
    },
    {
      id: 'phy-summary',
      heading: '9. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'phy-p14',
          text: 'Rapid-recall physics and nuclear checkpoints:',
        },
      ],
      bulletPoints: [
        'TIR requires denser → rarer medium and incidence angle > critical angle (optical fibres, endoscopes, mirages).',
        'Rayleigh scattering I ∝ 1/λ⁴ → blue sky, red sunsets; Dispersion → rainbow (with TIR + refraction).',
        'Fission vs Fusion: Fission splits heavy U-235/Pu-239 (~200 MeV); Fusion joins light D+T (~17.6 MeV, higher energy per kg, cleaner, requires ~150M °C plasma).',
        'Indian 3-Stage Nuclear Cycle: Stage I PHWR (Natural U → Pu-239) → Stage II FBR (Pu-239 + Th-232 blanket → U-233; liquid sodium coolant, NO moderator) → Stage III AHWR (Th-232 + U-233).',
        'Moderator slows neutrons (D₂O/graphite); Control rods absorb neutrons (Boron/Cadmium).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-phy-ncert',
      title: 'Physics (Class XI & XII) and Science (Class X)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Thermodynamics, Ray & Wave Optics, Semiconductor Electronics, Nuclei',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-phy-dae',
      title: 'Three-Stage Indian Nuclear Power Programme & Annual Report',
      institution: 'Department of Atomic Energy (DAE) & NPCIL, Government of India',
      chapterOrDocument: 'PHWR, PFBR (BHAVINI) & AHWR Fuel Cycle Architecture',
      url: 'https://dae.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-phy-iter',
      title: 'ITER Fusion Project & India’s Domestic Contributions',
      institution: 'Institute for Plasma Research (IPR) / ITER Organization',
      chapterOrDocument: 'Tokamak Magnetic Confinement & D-T Fusion Physics',
      url: 'https://www.iter.org/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sci-phy-1',
      topicId: 'sci-physics-energy',
      subjectId: 'science-technology',
      question:
        'Which physical phenomenon enables optical fibres to transmit light pulses over long distances with minimal signal attenuation?',
      options: [
        'Rayleigh scattering',
        'Total Internal Reflection (TIR)',
        'Chromatic dispersion',
        'Destructive interference',
      ],
      correctIndex: 1,
      explanation:
        'Optical fibres consist of a high-refractive-index glass core surrounded by a lower-refractive-index cladding. Light entering above the critical angle undergoes repeated Total Internal Reflection along the core.',
      incorrectOptionExplanations: {
        0: 'Rayleigh scattering is actually a source of attenuation loss in optical fibres, not the guiding mechanism.',
        2: 'Chromatic dispersion spreads pulse wavelengths and degrades bandwidth rather than guiding light.',
        3: 'Destructive interference cancels wave amplitude and would extinguish the signal.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-phy-2',
      topicId: 'sci-physics-energy',
      subjectId: 'science-technology',
      question:
        'With reference to India’s Three-Stage Nuclear Power Programme, why does the Prototype Fast Breeder Reactor (PFBR) at Kalpakkam NOT use a neutron moderator such as heavy water?',
      options: [
        'Because heavy water boils above 50°C and cannot extract nuclear heat',
        'Because fast (unmoderated) neutrons are required to efficiently convert fertile Uranium-238 into fissile Plutonium-239',
        'Because liquid sodium absorbs all neutrons instantaneously',
        'Because PFBR runs on nuclear fusion of Deuterium and Tritium',
      ],
      correctIndex: 1,
      explanation:
        'Fast Breeder Reactors intentionally avoid moderators so neutrons remain at high energies ("fast"), enabling high neutron economy to fission Pu-239 while breeding even more Pu-239 from fertile U-238 (and U-233 from Th-232).',
      incorrectOptionExplanations: {
        0: 'Heavy water works efficiently in Pressurized Heavy Water Reactors (Stage I); it is avoided in FBRs to preserve fast neutron spectra.',
        2: 'Liquid sodium has a very low neutron-absorption cross-section and high thermal conductivity, making it an ideal FBR coolant.',
        3: 'PFBR is a fission breeder reactor, not a fusion tokamak.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-phy-3',
      topicId: 'sci-physics-energy',
      subjectId: 'science-technology',
      question:
        'In a thermal nuclear fission reactor, what is the specific function of Boron or Cadmium control rods?',
      options: [
        'To accelerate neutrons to relativistic speeds',
        'To absorb excess neutrons and regulate or halt the fission chain reaction',
        'To convert Plutonium-239 directly into Thorium-232',
        'To act as primary steam-turbine working fluid',
      ],
      correctIndex: 1,
      explanation:
        'Boron-10 and Cadmium possess very high thermal-neutron capture cross-sections; inserting control rods absorbs neutrons to maintain k = 1 or achieve reactor SCRAM.',
      incorrectOptionExplanations: {
        0: 'Neutrons in thermal reactors are slowed down by moderators, not accelerated by control rods.',
        2: 'Control rods do not transmute Pu into Th.',
        3: 'Coolant/water/steam drives the turbine, not solid control rods.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-phy-4',
      topicId: 'sci-physics-energy',
      subjectId: 'science-technology',
      question:
        'In Stage III of Homi Bhabha’s Nuclear Programme, fertile Thorium-232 is converted into which fissile isotope inside the reactor?',
      options: ['Uranium-238', 'Uranium-233', 'Cobalt-60', 'Strontium-90'],
      correctIndex: 1,
      explanation:
        'Thorium-232 is fertile (not directly fissile); upon capturing a neutron, it undergoes two beta decays (Th-232 → Th-233 → Pa-233 → U-233) to produce fissile Uranium-233.',
      incorrectOptionExplanations: {
        0: 'U-238 is fertile (not fissile) and belongs to the uranium-plutonium series, not thorium.',
        2: 'Cobalt-60 is a gamma-emitting medical/industrial isotope produced by irradiating Co-59.',
        3: 'Strontium-90 is a radioactive fission product.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-phy-5',
      topicId: 'sci-physics-energy',
      subjectId: 'science-technology',
      question:
        'Why do danger traffic signals and sunset skies appear red?',
      options: [
        'Red light has the shortest visible wavelength and undergoes maximum Rayleigh scattering.',
        'Red light has the longest visible wavelength (~650–700 nm) and undergoes minimum Rayleigh scattering by atmospheric molecules and fog.',
        'Atmospheric oxygen absorbs all colours except red.',
        'Red photons travel faster in vacuum than violet photons.',
      ],
      correctIndex: 1,
      explanation:
        'Because Rayleigh scattering scales as 1/λ⁴, long-wavelength red light scatters least through air and mist, remaining visible over long distances and dominating sunsets when sunlight traverses a thick atmospheric path.',
      incorrectOptionExplanations: {
        0: 'Violet/blue light has the shortest visible wavelength and scatters most strongly.',
        2: 'Oxygen does not selectively absorb blue-green visible bands to leave red.',
        3: 'All electromagnetic wavelengths travel at the same speed c in vacuum.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
