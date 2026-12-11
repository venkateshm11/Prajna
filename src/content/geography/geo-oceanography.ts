import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'geo-oceanography',
  subjectId: 'geography',
  unitId: 'geo-u1',
  unitTitle: 'Physical Geography',
  chapterId: 'geo-c3',
  chapterTitle: 'Oceanography & Marine Systems',
  title: 'Ocean Floor Relief, Temperature, Salinity, Currents, Tides & Marine Resources',
  description:
    'Textbook-grade oceanography covering submarine relief divisions, thermocline and halocline structure, global wind-driven gyres, monsoon reversal in the Indian Ocean, thermohaline circulation, tidal mechanics, coral reef evolution, UNCLOS maritime zones, and marine climate threats.',
  syllabusMapping: ['upsc-gs1-geo-monsoon'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 38,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'environment',
      rationale:
        'Coral bleaching, ocean acidification, marine heatwaves, and coastal mangrove ecosystems link directly to marine biodiversity conservation.',
    },
    {
      subjectId: 'international-relations',
      rationale:
        'UNCLOS maritime zones (Territorial Sea, EEZ, Continental Shelf) and deep-seabed mining contracts govern Indo-Pacific geopolitics and India’s Deep Ocean Mission.',
    },
  ],
  importantFacts: [
    'Four major ocean floor divisions proceed seaward from continents: Continental Shelf (gradient ≤1°, rich in hydrocarbons and fisheries), Continental Slope (2°–5°, incised by submarine canyons), Deep Sea (Abyssal) Plains (~3,000–6,000 m), and Oceanic Trenches (deepest being Mariana Trench ~11,034 m).',
    'Open-ocean surface salinity peaks not at the Equator (where heavy cloudiness and rainfall dilute seawater), but around the Subtropical Highs (20°–30° N/S) where evaporation strongly exceeds precipitation.',
    'The North Indian Ocean is the ONLY ocean basin exhibiting a complete biannual reversal of surface currents—flowing clockwise in summer (SW Monsoon Drift) and anticlockwise in winter (NE Monsoon Drift).',
    'Where warm and cold ocean currents converge (e.g., Gulf Stream + Labrador Current off Newfoundland Grand Banks; Kuroshio + Oyashio off Japan), dense advection fogs develop alongside the world’s richest fishing grounds.',
    'Spring Tides (~20% higher amplitude) occur twice monthly at Syzygy (New Moon and Full Moon), while Neap Tides occur at Quadrature (First and Third Quarters) when lunar and solar pulls are perpendicular.',
    'Under Charles Darwin’s Subsidence Theory, volcanic island reefs evolve sequentially from Fringing Reefs → Barrier Reefs → Atolls (as seen in Lakshadweep’s coral atolls).',
    'Under UNCLOS (1982), coastal states exercise sovereignty over a 12 NM Territorial Sea, enforcement rights in a 24 NM Contiguous Zone, and sovereign resource rights in a 200 NM Exclusive Economic Zone (EEZ).',
  ],
  sections: [
    {
      id: 'oc-relief',
      heading: '1. Ocean Bottom Topography & Submarine Landforms',
      kind: 'classification',
      paragraphs: [
        {
          id: 'oc-p1',
          text: 'Far from being a featureless basin, the ocean floor exhibits relief sharper and taller than terrestrial continents, sculpted by seafloor spreading, subduction, turbidity currents, and pelagic sedimentation. Hypsographic curves classify ocean bathymetry into four major provinces and several minor tectonic/erosional landforms.',
        },
        {
          id: 'oc-p2',
          text: 'The Continental Shelf—the submerged seaward extension of continental crust—is widest along passive margins and glaciated/epicontinental coasts (e.g., Siberian Shelf up to ~1,500 km; India’s western shelf off Mumbai/Gujarat is much wider than the narrow eastern shelf) and virtually absent along active subduction coasts (e.g., Chilean coast). Shelves hold ~90% of global marine fisheries and major offshore oil/gas reserves (Mumbai High, Krishna–Godavari basin).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'ocean-relief-table',
            caption: 'Major & Minor Divisions of Ocean Floor Relief',
            headers: ['Feature', 'Depth / Gradient', 'Origin & Characteristics', 'Economic / Tectonic Significance'],
            rows: [
              ['Continental Shelf', '0–200 m; gentle slope (≤1°)', 'Submerged continental margin; sunlight penetrates (photic zone)', 'Rich plankton, major fishing banks, offshore petroleum & placer minerals'],
              ['Continental Slope', '200–3,000 m; steep (2°–5°)', 'True geological edge of continents; cut by turbidity-eroded submarine canyons', 'Channelizes terrigenous sediments toward deep ocean; slump/tsunami risk'],
              ['Continental Rise & Abyssal Plain', '3,000–6,000 m; ultra-flat (<0.1°)', 'Thick pelagic ooze & turbidite drapes covering ~40% of ocean floor', 'Hosts polymetallic (manganese) nodules (e.g., Central Indian Ocean Basin)'],
              ['Mid-Ocean Ridges (MOR)', 'Rise 2,000–3,000 m above abyssal floor', 'Divergent plate boundary basaltic mountain chain (>65,000 km globally)', 'Hydrothermal black-smoker vents & polymetallic sulphide deposits'],
              ['Oceanic Trenches (Deeps)', '6,000–11,000+ m; V-shaped', 'Subduction zones at convergent margins (e.g., Mariana, Tonga, Sunda/Java)', 'Site of megathrust earthquakes & oceanic crust recycling'],
              ['Seamounts, Guyots & Atolls', 'Volcanic peaks rising >1,000 m', 'Hotspot volcanoes; flat-topped Guyots planed by waves before subsiding', 'Seamounts accelerate local upwelling; coral caps form atolls'],
            ],
          },
        },
      ],
    },
    {
      id: 'oc-temp',
      heading: '2. Ocean Temperature Distribution & Thermocline Structure',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'oc-p3',
          text: 'Solar insolation heats only the ocean’s uppermost veneer, while wind mixing and thermohaline overturning redistribute heat. Because seawater has a high specific heat capacity, oceans warm and cool far more slowly than continents, moderating maritime climates. Average annual sea-surface temperature (SST) declines from ~27°C near the Equator to ~0°C at the poles, with Northern Hemisphere oceans slightly warmer (~19°C) than Southern Hemisphere oceans (~16°C) due to greater land enclosure.',
        },
        {
          id: 'oc-p4',
          text: 'Vertically in tropical and mid-latitude oceans, temperature follows a three-layer profile: (1) an upper well-mixed Epilimnion (0–200 m, ~20–27°C); (2) the Thermocline (200–1,000 m), where temperature plunges precipitously with depth, acting as a density barrier preventing vertical mixing; and (3) the cold uniform Deep Layer (>1,000 m, ~0–4°C). In polar seas, surface water is already near 0°C, so no distinct thermocline develops.',
          keyPoint: true,
        },
        {
          id: 'oc-p5',
          text: 'Locally, enclosed tropical seas surrounded by arid lands (e.g., Red Sea ~30°C+, Persian Gulf) record higher surface temperatures than open oceans at the same latitude, whereas offshore trade winds induce coastal upwelling of cold subsurface water along eastern ocean margins (Peru, California, Canary, Benguela), keeping those coasts anomalously cool.',
        },
      ],
    },
    {
      id: 'oc-salinity',
      heading: '3. Ocean Salinity, Halocline & Regional Contrasts',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'oc-p6',
          text: 'Ocean salinity—defined as grams of dissolved salts per kilogram of seawater (PSU or ‰, global average ~35‰)—is dominated by sodium chloride (~77.8%), followed by magnesium chloride (~10.9%) and magnesium sulphate (~4.7%). Surface salinity is governed by the balance between Evaporation + Ice Freezing (which increase salinity) and Precipitation + River Runoff + Ice Melting (which dilute salinity). Below ~300–1,000 m lies the Halocline, a zone of rapid salinity change that reinforces seawater density stratification (Pycnocline).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'salinity-contrasts-table',
            caption: 'Diagnostic Salinity Patterns Across Latitudes & Enclosed Seas',
            headers: ['Oceanic Region / Water Body', 'Typical Salinity (‰)', 'Controlling Physical Mechanism'],
            rows: [
              ['Subtropical Highs (20°–30° N/S)', '36–37‰ (Open ocean max)', 'Clear skies, subsiding dry air, intense evaporation > precipitation'],
              ['Equatorial Belt (0°–10°)', '34–35‰ (Lower than subtropics)', 'Heavy daily ITCZ rainfall & high cloud cover dilute surface waters'],
              ['Arabian Sea vs Bay of Bengal', 'Arabian Sea (~36‰) > Bay of Bengal (~30–33‰)', 'Arabian Sea faces dry winds & high evaporation; Bay of Bengal receives massive Ganga–Brahmaputra–Mahanadi river discharge & monsoon rain'],
              ['Red Sea & Mediterranean Sea', '37–41‰', 'Restricted strait exchange + arid desert evaporation + minimal river inflow'],
              ['Baltic Sea & Black Sea', '3–15‰ (Baltic) / ~18‰ (Black)', 'Heavy river freshwater inflow (Danube, Dnieper, Vistula) & low evaporation'],
              ['Hypersaline Lakes (Van, Dead Sea, Great Salt Lake)', '220–330+‰', 'Endorheic desert basins with zero outlet and intense evaporation'],
            ],
          },
        },
      ],
    },
    {
      id: 'oc-currents',
      heading: '4. Surface Ocean Currents, Gyres & Indian Ocean Monsoon Reversal',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'oc-p7',
          text: 'Ocean currents are horizontal streams of water driven by primary planetary winds (Trade Winds and Westerlies), modified by Coriolis deflection (forming clockwise gyres in the Northern Hemisphere and anticlockwise gyres in the Southern Hemisphere), continental geometry, and density gradients. Ekman Transport—where surface friction plus Coriolis turns net water transport 90° right (NH) or left (SH) of wind direction—piles water in gyre centres (e.g., the calm, weed-filled Sargasso Sea) and drives coastal upwelling.',
        },
        {
          id: 'oc-p8',
          text: 'Warm currents generally flow poleward along western ocean margins (eastern coasts of continents), bringing warm humid conditions and ice-free ports (e.g., North Atlantic Drift keeping Norway ice-free). Cold currents flow equatorward along eastern ocean margins (western coasts of continents), stabilizing coastal air and creating coastal deserts (Atacama, Namib, Mojave, Western Australian).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'ocean-currents-table',
            caption: 'Major Global Ocean Currents, Thermal Nature & Climatic Influence',
            headers: ['Ocean Basin', 'Warm Currents', 'Cold Currents', 'Notable Climatic / Geographic Effects'],
            rows: [
              ['North Atlantic', 'North Equatorial, Florida, Gulf Stream, North Atlantic Drift', 'Labrador, East Greenland, Canaries', 'Gulf Stream + Labrador meet at Grand Banks (fog & rich cod fishery); North Atlantic Drift warms NW Europe'],
              ['South Atlantic', 'South Equatorial, Brazil', 'Benguela, Falkland (Malvinas)', 'Cold Benguela Current causes arid Namib Desert'],
              ['North Pacific', 'North Equatorial, Kuroshio, North Pacific Drift, Alaska', 'Oyashio (Kurile), California', 'Kuroshio + Oyashio mix off Japan (dense fogs & rich fisheries); California Current cools US West Coast'],
              ['South Pacific', 'South Equatorial, East Australian', 'Humboldt (Peru), West Wind Drift', 'Cold Humboldt upwelling fuels Peruvian anchovy fishery & Atacama Desert; collapses during El Niño'],
              ['Indian Ocean', 'Agulhas, Mozambique, South Equatorial, SW Monsoon Drift (Summer)', 'West Australian, Somali (upwelling in summer), NE Monsoon Drift (Winter)', 'North Indian Ocean reverses direction twice yearly with monsoon winds'],
            ],
          },
        },
      ],
    },
    {
      id: 'oc-thermohaline',
      heading: '5. Thermohaline Circulation & Marine Biological Productivity',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'oc-p9',
          text: 'Beneath wind-driven surface gyres operates the slow (~1,000-year cycle) Thermohaline Circulation ("Global Ocean Conveyor Belt"), powered by temperature and salinity-induced density differences. In the subpolar North Atlantic (Norwegian/Labrador Seas), cold winds chill salty Gulf Stream water until it sinks as North Atlantic Deep Water (NADW), flowing southward to merge with ultra-dense Antarctic Bottom Water (AABW) from the Weddell Sea before slowly upwelling in the Indian and Pacific Oceans.',
        },
        {
          id: 'oc-p10',
          text: 'Marine primary productivity peaks where nutrient-rich deep waters enter the sunlit euphotic zone: (1) coastal wind-driven upwelling zones (Peru, California, Somalia, Benguela); (2) equatorial divergence; and (3) mid-latitude convergence zones of warm and cold currents (Grand Banks, Dogger Bank, Hokkaido). In contrast, stratified subtropical gyre centres are biological "ocean deserts".',
        },
      ],
      callout: {
        title: 'AMOC Slowdown & Monsoon Link',
        body: 'Freshwater influx from accelerating Greenland ice-sheet melt threatens to freshen North Atlantic surface waters, weakening the Atlantic Meridional Overturning Circulation (AMOC). Climate models indicate a severe AMOC slowdown would cool northern Europe, shift the ITCZ southward, and weaken Asian/Indian summer monsoon rainfall.',
        variant: 'concept',
      },
    },
    {
      id: 'oc-waves-tides',
      heading: '6. Ocean Waves, Tidal Mechanics & Tidal Bores',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'oc-p11',
          text: 'In open-ocean surface waves, energy propagates forward while water particles move only in nearly closed circular orbits that shrink with depth (vanishing below wave base ≈ half the wavelength). Only when entering shallow water (< wave base) do waves feel bottom friction, steepen, and break as surf.',
        },
        {
          id: 'oc-p12',
          text: 'Tides are rhythmic vertical rises and falls of sea level driven by the differential gravitational pull of the Moon (dominant, ~2.2× stronger tide-generating force than the Sun due to inverse-cube distance sensitivity) and Sun, balanced against the centrifugal force of Earth’s orbital motion. On the side facing the Moon, gravitational attraction exceeds centrifugal force creating a tidal bulge; on the opposite side, centrifugal force exceeds lunar gravity creating a second simultaneous bulge.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'tidal-cycle-flow',
          title: 'Monthly Alignment Cycle: Spring Tides vs Neap Tides',
          steps: [
            {
              step: 1,
              title: 'Syzygy Alignment (New Moon & Full Moon)',
              detail: 'Sun, Moon, and Earth lie along a straight line; solar and lunar tidal bulges reinforce constructively.',
            },
            {
              step: 2,
              title: 'Spring Tides (Maximum Tidal Range)',
              detail: 'High tides are ~20% higher and low tides ~20% lower than average; amplified further if Moon is at Perigee (Perigean Spring Tide).',
            },
            {
              step: 3,
              title: 'Quadrature Alignment (~7 Days Later: 1st & 3rd Quarters)',
              detail: 'Sun and Moon stand at right angles (90°) relative to Earth; solar gravity partially cancels lunar pull.',
            },
            {
              step: 4,
              title: 'Neap Tides (Minimum Tidal Range)',
              detail: 'Smallest gap between high and low water; occurs twice monthly.',
            },
          ],
        },
      ],
      bulletPoints: [
        'Tidal Interval: Because the Moon advances in its orbit each day, a coastal point experiences high tides roughly every 12 hours 26 minutes (semidiurnal) or 24 hours 52 minutes (diurnal).',
        'Tidal Bore: A steep wall of incoming tidal water surging up a narrow funnel-shaped estuary against river outflow—prominent in India’s Hooghly River and Gulf of Khambhat/Kachchh (India’s highest tidal range ~10–11 m occurs at Okha/Bhavnagar in Gujarat).',
      ],
    },
    {
      id: 'oc-corals',
      heading: '7. Coral Reefs, Darwin’s Subsidence Theory & Indian Reefs',
      kind: 'classification',
      paragraphs: [
        {
          id: 'oc-p13',
          text: 'Coral reefs are calcium-carbonate (CaCO₃) bioconstructions secreted by coral polyps living in obligate mutualism with photosynthetic dinoflagellate algae (zooxanthellae), which supply ~90% of the host’s energy and give corals their vibrant colours. Reef-building corals demand warm water (20–25°C), clear sediment-free sunlight (<50 m depth), normal marine salinity (27–35‰), and oxygenated wave circulation—explaining why reefs thrive on western tropical ocean margins and are absent near major muddy river deltas (like Ganga–Brahmaputra mouth).',
        },
        {
          id: 'oc-p14',
          text: 'Following Charles Darwin’s Subsidence Theory, volcanic island reefs evolve in three stages: (1) Fringing Reefs attached directly to the shore (e.g., Andaman & Nicobar, Gulf of Mannar, Gulf of Kachchh); (2) Barrier Reefs separated from shore by a deep wide lagoon (Great Barrier Reef, Australia); and (3) Atolls—ring-shaped reefs enclosing a central lagoon after the central volcanic island subsides completely (Lakshadweep & Maldives).',
        },
      ],
    },
    {
      id: 'oc-resources-unclos',
      heading: '8. Marine Resources, UNCLOS Maritime Zones & India’s Blue Economy',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'oc-p15',
          text: 'The 1982 United Nations Convention on the Law of the Sea (UNCLOS) partitions ocean space measured from coastal baselines into: Internal Waters (landward of baseline, full sovereignty), Territorial Sea (up to 12 nautical miles—full sovereignty subject to innocent passage), Contiguous Zone (up to 24 NM—customs, fiscal, immigration, sanitary enforcement), Exclusive Economic Zone / EEZ (up to 200 NM—sovereign rights over living/non-living resources, energy, and marine research), and High Seas beyond national jurisdiction (managed by the International Seabed Authority — ISA for mineral resources as the "Common Heritage of Mankind").',
          keyPoint: true,
        },
        {
          id: 'oc-p16',
          text: 'India’s ~11,099 km coastline (revised Survey of India / MHA coastal length) and ~2.02 million km² EEZ host rich pelagic/demersal fisheries, offshore hydrocarbons (Bombay High, KG Basin), coastal placer minerals (monazite/ilmenite sands in Kerala–Odisha), and tidal/offshore wind potential. Under the Deep Ocean Mission (Samudrayaan / Matsya 6000 submersible), India holds ISA exploration contracts for Polymetallic Nodules (manganese, nickel, copper, cobalt) in the Central Indian Ocean Basin (CIOB) and Polymetallic Sulphides along the Central/Southwest Indian Ridges.',
        },
      ],
    },
    {
      id: 'oc-challenges',
      heading: '9. Marine Degradation: Coral Bleaching, Acidification & Sea-Level Rise',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'oc-p17',
          text: 'Oceans have absorbed >90% of anthropogenic excess heat and ~25–30% of CO₂ emissions, triggering severe ecological stress: (1) Coral Bleaching occurs when marine heatwaves (+1–2°C above summer maximum) cause stressed polyps to expel symbiotic zooxanthellae, turning skeletons white; (2) Ocean Acidification lowers seawater pH as dissolved CO₂ forms carbonic acid, depleting carbonate ions (CO₃²⁻) needed by corals, pteropods, and shellfish; (3) Deoxygenation expands coastal hypoxic "dead zones" from agricultural nutrient runoff; and (4) Thermal expansion + cryosphere melt accelerate global sea-level rise, threatening low-lying deltas (Sundarbans) and Lakshadweep atolls.',
        },
      ],
    },
    {
      id: 'oc-revision',
      heading: '10. Integrated Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'oc-p18',
          text: 'Anchor four pillars of oceanography: (1) Relief—continental shelf/slope/abyssal plain/trench/MOR profiles; (2) Properties—thermocline, halocline, subtropical salinity peak, and Arabian Sea vs Bay of Bengal contrast; (3) Dynamics—warm western vs cold eastern boundary currents, fishing banks at current convergences, seasonal Indian Ocean monsoon current reversal, NADW/AABW conveyor, and Spring (Syzygy) vs Neap (Quadrature) tides; and (4) Governance/Ecology—Darwin’s reef sequence, UNCLOS 12/24/200 NM limits, and climate threats like bleaching and acidification.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-oc-ncert',
      title: 'Fundamentals of Physical Geography (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 12 & 13: Water (Oceans); Movements of Ocean Water',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-oc-incois',
      title: 'Ocean Observation, Tsunami Early Warning & Marine Services',
      institution: 'Indian National Centre for Ocean Information Services (INCOIS), Ministry of Earth Sciences',
      chapterOrDocument: 'Indian Ocean Dynamics, Coral Bleaching Alerts & Deep Ocean Observations',
      url: 'https://incois.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-oc-unclos',
      title: 'United Nations Convention on the Law of the Sea (UNCLOS, 1982)',
      institution: 'United Nations Division for Ocean Affairs and the Law of the Sea (DOALOS)',
      chapterOrDocument: 'Parts II, V & VI: Territorial Sea, Contiguous Zone, EEZ & Continental Shelf',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-geo-oc-1',
      topicId: 'geo-oceanography',
      subjectId: 'geography',
      question:
        'Why is average open-ocean surface salinity higher around 20°–30° latitude (Subtropical Highs) than along the Equator?',
      options: [
        'Subtropical belts experience persistent dry subsiding air and high evaporation exceeding precipitation, whereas the Equator receives heavy ITCZ rainfall and cloud cover.',
        'Equatorial ocean water is frozen beneath sea ice for part of the year.',
        'Subtropical seas receive the largest freshwater discharge from the Amazon and Congo rivers.',
        'Thermohaline upwelling occurs exclusively at 25° latitude.',
      ],
      correctIndex: 0,
      explanation:
        'At the Equator, daily convective rainfall (P > E) and high humidity/cloudiness dilute surface waters (~34–35‰), whereas descending air in the Subtropical Highs drives intense evaporation (E > P), raising salinity to 36–37‰.',
      incorrectOptionExplanations: {
        1: 'Equatorial waters are warm (~27°C) year-round with no sea ice.',
        2: 'Both the Amazon and Congo empty near the Equator, further lowering equatorial Atlantic salinity.',
        3: 'Deep water formation occurs at high polar latitudes, not 25° subtropics.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-oc-2',
      topicId: 'geo-oceanography',
      subjectId: 'geography',
      question:
        'Which ocean basin exhibits a complete seasonal reversal in the direction of its surface ocean currents every six months?',
      options: [
        'North Atlantic Ocean',
        'North Indian Ocean',
        'South Pacific Ocean',
        'Southern Ocean',
      ],
      correctIndex: 1,
      explanation:
        'Bounded by the Asian landmass to the north, the North Indian Ocean responds to the biannual Monsoon wind reversal—flowing eastward/clockwise as the SW Monsoon Drift in summer and westward/anticlockwise as the NE Monsoon Drift in winter.',
      incorrectOptionExplanations: {
        0: 'North Atlantic sustains a permanent clockwise subtropical gyre year-round.',
        2: 'South Pacific maintains a permanent anticlockwise gyre year-round.',
        3: 'The Southern Ocean flows continuously eastward via the Antarctic Circumpolar Current.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-oc-3',
      topicId: 'geo-oceanography',
      subjectId: 'geography',
      question:
        'Why is the average surface salinity of the Arabian Sea (~36‰) noticeably higher than that of the Bay of Bengal (~30–33‰)?',
      options: [
        'The Bay of Bengal receives massive freshwater runoff from major peninsular and Himalayan rivers alongside heavier rainfall, while the Arabian Sea experiences higher evaporation and lower river inflow.',
        'The Arabian Sea is completely landlocked with no connection to the Indian Ocean.',
        'Cold polar currents enter the Bay of Bengal directly from Antarctica.',
        'Coral reefs in the Arabian Sea secrete sodium chloride directly into the water.',
      ],
      correctIndex: 0,
      explanation:
        'Huge freshwater discharge from the Ganga, Brahmaputra, Irrawaddy, Mahanadi, Godavari, and Krishna—coupled with intense monsoon rain—freshens the Bay of Bengal, whereas dry continental air and fewer large rivers keep Arabian Sea salinity higher.',
      incorrectOptionExplanations: {
        1: 'The Arabian Sea opens broadly into the Indian Ocean.',
        2: 'No polar current enters the Bay of Bengal directly.',
        3: 'Corals precipitate calcium carbonate (CaCO₃), not sodium chloride.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-oc-4',
      topicId: 'geo-oceanography',
      subjectId: 'geography',
      question:
        'Which pair of ocean currents and associated coastal geographic features is INCORRECTLY matched?',
      options: [
        'Humboldt (Peru) Current — Hyper-arid Atacama Desert and rich anchovy upwelling',
        'Benguela Current — Arid Namib Desert along southwest Africa',
        'Gulf Stream + Labrador Current convergence — Grand Banks fishing grounds and dense fog',
        'Kuroshio Current — Cold current flowing southward along the eastern coast of Japan',
      ],
      correctIndex: 3,
      explanation:
        'The Kuroshio Current is a WARM western boundary current flowing northward along the east coast of Japan; it is the Oyashio (Kurile) Current that flows southward as a cold current.',
      incorrectOptionExplanations: {
        0: 'Cold Humboldt upwelling stabilizes coastal air (Atacama Desert) while bringing nutrients to the surface.',
        1: 'The cold Benguela Current suppresses coastal convection, creating the Namib Desert.',
        2: 'Warm Gulf Stream and cold Labrador waters mix off Newfoundland to create plankton blooms and advection fogs.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-oc-5',
      topicId: 'geo-oceanography',
      subjectId: 'geography',
      question:
        'With reference to tides and UNCLOS maritime zones, consider the following statements:\n1. Spring tides occur at Quadrature when the Sun and Moon stand at 90° to the Earth.\n2. Under UNCLOS, a coastal state exercises sovereign rights over natural resources up to 200 nautical miles in its Exclusive Economic Zone (EEZ).\nWhich of the statements given above is/are correct?',
      options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
      correctIndex: 1,
      explanation:
        'Statement 1 is incorrect because Spring Tides occur at Syzygy (New Moon & Full Moon alignment), while Neap Tides occur at Quadrature (90°). Statement 2 is correct under Part V of UNCLOS (1982).',
      incorrectOptionExplanations: {
        0: 'Quadrature produces Neap Tides (minimum tidal range), not Spring Tides.',
        2: 'Statement 1 reverses Spring and Neap tidal alignments.',
        3: 'Statement 2 accurately states the 200 NM EEZ rule under UNCLOS.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
