import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'geo-plate-tectonics-earthquakes',
  subjectId: 'geography',
  unitId: 'geo-u1',
  unitTitle: 'Physical Geography',
  chapterId: 'geo-c1',
  chapterTitle: 'Geomorphology, Plate Tectonics & Earthquakes',
  title: 'Interior of the Earth, Plate Tectonics, Volcanism & Earthquakes',
  description:
    'Comprehensive geomorphological synthesis covering Earth’s chemical and mechanical layers, seismic discontinuities, Continental Drift, Seafloor Spreading, Plate Boundary dynamics, Himalayan orogeny, volcanism, seismic waves, shadow zones, and India’s BIS seismic zonation.',
  syllabusMapping: ['upsc-pre-geo-tectonics'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'foundation',
  estimatedMinutes: 38,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'disaster-management',
      rationale:
        'BIS IS 1893 seismic zonation, Himalayan seismic gaps, liquefaction, and tsunami generation directly underpin earthquake disaster risk reduction.',
    },
    {
      subjectId: 'geography',
      rationale:
        'Indian–Eurasian plate convergence and Deccan Trap flood volcanism explain the physiography and mineral belts of India.',
    },
  ],
  importantFacts: [
    'Earth’s interior is divided chemically into Crust (SiAl/SiMa), Mantle, and Core (NiFe), and mechanically into rigid Lithosphere (~10–200 km), ductile Asthenosphere, Mesosphere, liquid Outer Core, and solid Inner Core.',
    'Five classic seismic discontinuities separate Earth’s shells: Conrad (Upper/Lower Crust), Mohorovičić (Crust/Mantle), Repetti (Upper/Lower Mantle), Gutenberg (Mantle/Outer Core at ~2,900 km), and Lehmann (Outer/Inner Core at ~5,150 km).',
    'Plate Tectonics unifies Alfred Wegener’s Continental Drift (1912), Arthur Holmes’s Mantle Convection (1930s), and Harry Hess’s Seafloor Spreading (1960s), confirmed by symmetric Vine–Matthews–Morley palaeomagnetic stripes.',
    'P-waves (compressional) traverse solids, liquids, and gases; S-waves (shear) travel ONLY through solids. The S-wave shadow zone beyond 105° proves the outer core is liquid, while P-wave refraction creates a P-wave shadow zone between 105° and 145°.',
    'The Himalayas represent an active Continent–Continent convergent orogeny bounded by the Indus–Tsangpo Suture Zone (ITSZ) and southward-migrating thrust faults (MCT, MBT, HFT), causing intense seismicity without active volcanic arcs.',
    'India’s Bureau of Indian Standards (IS 1893) divides the country into four Seismic Zones—II (Low), III (Moderate), IV (Severe), and V (Very Severe)—after merging Zone I into Zone II in 2002.',
    'Approximately 66 million years ago (K–Pg boundary), the northward-drifting Indian Plate passed over the Réunion mantle plume, erupting the Deccan Traps flood basalts across western and central India.',
  ],
  sections: [
    {
      id: 'pt-interior',
      heading: '1. Interior of the Earth: Compositional & Mechanical Layering',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'pt-p1',
          text: 'Direct observation of Earth’s interior is limited to shallow boreholes (the Kola Superdeep Borehole reached only 12.26 km against Earth’s ~6,371 km radius) and volcanic xenoliths. Consequently, geophysicists infer internal structure from indirect sources—chiefly seismic wave velocities, meteorite composition, geomagnetic field behaviour, and gravitational anomalies.',
        },
        {
          id: 'pt-p2',
          text: 'Geochemically (Eduard Suess classification), the planet comprises three concentric shells: the Crust (0.5–1% of Earth’s volume; continental granitic SiAl of density ~2.7 g/cm³ and oceanic basaltic SiMa of density ~2.9–3.0 g/cm³), the Mantle (~84% of volume, rich in magnesium-iron silicates/peridotite, extending to ~2,900 km), and the Core (~15% of volume, iron–nickel alloy NiFe with densities ~10–13 g/cm³).',
          keyPoint: true,
        },
        {
          id: 'pt-p3',
          text: 'Mechanically (rheologically), Earth behaves differently under stress. The rigid Lithosphere (crust plus uppermost rigid mantle, ~10–100 km under oceans and up to ~200 km beneath ancient continental cratons) floats isostatically over the weak, partially molten Asthenosphere (~100–410 km), which acts as the lubricating detachment layer for plate motion and the primary source of basaltic magma.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'earth-discontinuities-table',
            caption: 'Major Seismic Discontinuities & Physical Properties of Earth’s Interior',
            headers: ['Discontinuity / Boundary', 'Approximate Depth', 'Layers Separated', 'Key Geophysical Signature'],
            rows: [
              ['Conrad Discontinuity', '~15–20 km (continental only)', 'Upper Crust (SiAl) / Lower Crust (SiMa)', 'Subtle P-wave velocity jump inside continental crust; absent beneath oceans'],
              ['Mohorovičić (Moho)', '~5–10 km (oceanic); ~35–70 km (continental)', 'Crust / Upper Mantle', 'Sharp rise in P-wave velocity from ~6.5–7.0 km/s to ~8.0–8.2 km/s'],
              ['Repetti Discontinuity', '~660–700 km', 'Upper Mantle (Transition Zone) / Lower Mantle', 'Mineral phase transformation of ringwoodite into bridgmanite + ferropericlase'],
              ['Gutenberg Discontinuity', '~2,900 km', 'Lower Mantle / Outer Core', 'P-wave velocity drops sharply (~13.6 to ~8.1 km/s); S-waves vanish completely'],
              ['Lehmann Discontinuity', '~5,150 km', 'Liquid Outer Core / Solid Inner Core', 'P-wave velocity rises again; faint converted S-waves detected through inner core'],
            ],
          },
        },
      ],
    },
    {
      id: 'pt-drift-seafloor',
      heading: '2. From Continental Drift to Seafloor Spreading',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'pt-p4',
          text: 'In 1912, German meteorologist Alfred Wegener proposed the Continental Drift theory, arguing that all present continents once formed a single supercontinent, Pangaea ("all earth"), surrounded by a mega-ocean, Panthalassa. Around 200 Ma, Pangaea fractured into northern Laurasia and southern Gondwanaland, separated by the Tethys Sea.',
        },
        {
          id: 'pt-p5',
          text: 'Wegener marshalled five compelling lines of evidence: (1) Jigsaw fit of opposing Atlantic coastlines (refined later by Bullard at the 900 m continental slope isobath); (2) matching ancient rock belts across Brazil and West Africa; (3) Carboniferous–Permian glacial Tillite deposits across India, Africa, Falklands, Madagascar, Antarctica, and Australia; (4) gold placer deposits in Ghana lacking local source veins (matching Brazil’s plateau); and (5) identical fossils such as Mesosaurus (freshwater reptile) and Glossopteris flora across separated southern continents.',
          keyPoint: true,
        },
        {
          id: 'pt-p6',
          text: 'Despite robust evidence, Wegener’s model was rejected by physicists because his proposed driving mechanisms—pole-fleeing centrifugal force and lunar–solar tidal drag—were orders of magnitude too weak to plough rigid SiAl continents through SiMa ocean floors. In the 1930s, Arthur Holmes introduced thermal mantle convection cells, and in the early 1960s, Harry Hess formulated Seafloor Spreading: upwelling basaltic magma creates new oceanic crust at mid-ocean ridges (MORs), pushes older crust laterally, and recycles it at deep-sea trenches.',
        },
      ],
      callout: {
        title: 'Proof of Seafloor Spreading: Palaeomagnetic Striping',
        body: 'In 1963, Fred Vine, Drummond Matthews, and Lawrence Morley explained symmetric alternating normal and reversed magnetic polarity bands parallel to mid-ocean ridges. As basaltic magma cools below the Curie temperature (~580°C for magnetite), iron minerals lock in Earth’s prevailing geomagnetic polarity—acting as a geological tape recorder showing oceanic crust gets progressively older away from ridge crests (no ocean floor is older than ~180–200 Ma).',
        variant: 'concept',
      },
    },
    {
      id: 'pt-plate-mechanics',
      heading: '3. Plate Tectonic Mechanics, Major Plates & Driving Forces',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'pt-p7',
          text: 'Formulated in 1967–1968 by W. Jason Morgan, Dan McKenzie, Robert Parker, and Xavier Le Pichon, Plate Tectonics synthesizes drift and seafloor spreading by showing that rigid lithospheric plates—comprising both continental and oceanic crust—move coherently over the ductile asthenosphere, rather than continents ploughing through ocean floors.',
          keyPoint: true,
        },
        {
          id: 'pt-p8',
          text: 'Earth’s lithosphere is segmented into seven major plates (Pacific, North American, South American, Eurasian, African, Indo-Australian, Antarctic) and several critical minor plates including the Arabian, Cocos, Nazca, Caribbean, Philippine Sea, Juan de Fuca, and Scotia plates. Modern geodesy (GPS/VLBI) measures plate velocities ranging from ~1–2 cm/yr (Eurasian/African) to ~7–10+ cm/yr (Pacific/Nazca).',
        },
        {
          id: 'pt-p9',
          text: 'Three principal forces govern plate kinematics: (1) Slab Pull—the dominant force, exerted as cold, dense oceanic lithosphere sinks into the mantle at subduction zones due to negative buoyancy (assisted by eclogite phase transition); (2) Ridge Push—gravitational sliding of elevated, hot lithosphere down the flanks of mid-ocean ridges; and (3) Mantle Convection / Basal Drag—viscous coupling between convective mantle flow and the base of plates.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'wilson-cycle-flow',
          title: 'The Wilson Cycle: Tectonic Evolution of Ocean Basins & Mountain Belts',
          steps: [
            {
              step: 1,
              title: 'Continental Rifting (Embryonic Stage)',
              detail: 'Thermal upwelling domes and stretches continental crust, forming rift valleys and normal faults (e.g., East African Rift System).',
            },
            {
              step: 2,
              title: 'Young Narrow Sea (Juvenile Stage)',
              detail: 'Crust ruptures completely; basaltic seafloor spreading begins and marine water floods the basin (e.g., Red Sea, Gulf of Aden).',
            },
            {
              step: 3,
              title: 'Mature Ocean Basin (Mature Stage)',
              detail: 'Wide oceanic basin bounded by passive continental margins and a central active mid-ocean ridge (e.g., Atlantic Ocean).',
            },
            {
              step: 4,
              title: 'Subduction & Ocean Closure (Declining Stage)',
              detail: 'Oldest oceanic lithosphere becomes denser than asthenosphere, initiates subduction, forming trenches and volcanic arcs (e.g., Pacific Ocean).',
            },
            {
              step: 5,
              title: 'Continental Collision & Orogeny (Terminal/Suturing Stage)',
              detail: 'Intervening ocean vanishes; buoyant continental plates collide to build alpine fold mountains and suture zones (e.g., Himalayas).',
            },
          ],
        },
      ],
    },
    {
      id: 'pt-boundaries',
      heading: '4. Plate Boundaries, Stress Regimes & Diagnostic Landforms',
      kind: 'classification',
      paragraphs: [
        {
          id: 'pt-p10',
          text: 'Almost all global seismicity, active volcanism, and orogenic belts cluster along narrow plate margins categorized by relative motion into Divergent (constructive), Convergent (destructive), and Transform (conservative) boundaries.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'plate-boundaries-comparison',
            caption: 'Comprehensive Comparison of Plate Boundary Types, Mechanics & Global Examples',
            headers: ['Boundary Type', 'Stress & Motion', 'Magmatism & Volcanism', 'Seismicity Depth', 'Diagnostic Landforms & Examples'],
            rows: [
              ['Divergent (Oceanic)', 'Tensional; plates pull apart; new crust formed', 'Decompression melting; effusive low-viscosity basaltic fissure eruptions', 'Shallow-focus (<70 km); low-to-moderate magnitude', 'Mid-ocean ridges, axial rift valleys, hydrothermal vents (Mid-Atlantic Ridge, Carlsberg Ridge)'],
              ['Divergent (Continental)', 'Tensional; continental thinning & horst–graben faulting', 'Bimodal alkaline/basaltic volcanism', 'Shallow-focus normal-fault earthquakes', 'Rift valleys, linear rift lakes (East African Rift, Baikal Rift)'],
              ['Convergent: Ocean–Ocean', 'Compressional; older/denser slab subducts beneath younger slab', 'Wet-slab dehydration lowers mantle melting point (flux melting); explosive andesitic island arcs', 'Shallow, intermediate & deep-focus (up to 700 km) along Wadati–Benioff zone', 'Deep oceanic trenches & arcuate volcanic island chains (Mariana Trench & Arc, Aleutians, Java–Sumatra)'],
              ['Convergent: Ocean–Continent', 'Compressional; dense oceanic plate subducts under buoyant continent', 'Flux melting + crustal assimilation; explosive stratovolcanoes & granitic batholiths', 'Great megathrust quakes (M8–9+) + deep Wadati–Benioff seismicity', 'Coastal trenches, accretionary wedges & fold cordilleras (Peru–Chile Trench & Andes, Cascadia)'],
              ['Convergent: Continent–Continent', 'Compressional; buoyant slabs resist deep subduction; crustal stacking', 'Minimal/no active arc volcanism; deep crustal anatexis (leucogranites)', 'Intense shallow-to-intermediate thrust earthquakes; no ultra-deep Wadati–Benioff zone', 'High fold mountain belts, foreland basins, suture zones (Himalayas–Tibet, Alps, Zagros)'],
              ['Transform (Conservative)', 'Shear stress; horizontal lateral slip without crust creation/destruction', 'Virtually absent', 'Strong shallow-focus strike-slip earthquakes', 'Offset mid-ocean ridge fracture zones & continental strike-slip faults (San Andreas, North Anatolian, Sagaing)'],
            ],
          },
        },
      ],
    },
    {
      id: 'pt-indian-plate',
      heading: '5. Geodynamic Evolution of the Indian Plate & Himalayan Orogeny',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'pt-p11',
          text: 'Originally anchored in Gondwanaland alongside Africa, Antarctica, and Australia, the Indian Plate rifted northward during the Early Cretaceous (~130–140 Ma), gliding rapidly at ~15–20 cm/yr as the Neotethys oceanic slab subducted beneath the southern margin of Eurasia (producing the Trans-Himalayan Ladakh–Kailash magmatic batholiths).',
        },
        {
          id: 'pt-p12',
          text: 'Around 66 Ma, as the Indian Plate drifted over the Réunion mantle plume in the Indian Ocean, massive fissure eruptions extruded over 2 million km³ of tholeiitic flood basalts across western and central India, forming the stepped topography of the Deccan Traps (from which black cotton regur soils later weathered).',
          keyPoint: true,
        },
        {
          id: 'pt-p13',
          text: 'Initial continental collision between India and Eurasia occurred ~50–55 Ma along the Indus–Tsangpo Suture Zone (ITSZ), marked by ophiolites (remnants of Tethyan oceanic crust). Because both plates possessed buoyant continental crust, subduction stalled, drift slowed to ~4–5 cm/yr, and India’s northern margin buckled along successive south-verging crustal thrust faults: the Main Central Thrust (MCT), Main Boundary Thrust (MBT), and Himalayan Frontal Thrust (HFT/MFT).',
        },
      ],
      bulletPoints: [
        'Syntaxial Bends: Hairpin-like sharp bends at Nanga Parbat (western syntaxial bend) and Namcha Barwa (eastern syntaxial bend) where the Indian Plate indentor pushed into Eurasia.',
        'Isostatic Rise & Foreland Basin: Crustal thickening created the ~70 km thick Tibetan crust while depressing the Indian craton southward to form the Indo-Gangetic Foredeep—subsequently filled by Himalayan alluvial sediments.',
        'Continued Convergence: GPS surveys confirm the Indian Plate still converges northward at ~4.5–5 cm/yr (~1.8–2 cm/yr absorbed across the Himalayas), accumulating elastic strain along locked detachment faults (Main Himalayan Thrust).',
      ],
    },
    {
      id: 'pt-volcanism',
      heading: '6. Volcanism, Magma Chemistry & Intrusive Landforms',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'pt-p14',
          text: 'Volcanic style is governed primarily by magma silica (SiO₂) content, temperature, and dissolved volatiles. Low-silica (~45–52%) basaltic magma is hot (~1,100–1,200°C), fluid, and allows gases to escape smoothly, producing gentle Shield Volcanoes (Mauna Loa) and Flood Basalt Provinces (Deccan, Columbia River). High-silica (>63%) rhyolitic/andesitic magma is cooler, viscous, and traps volatiles, resulting in violent Plinian eruptions and steep Composite/Stratovolcanoes (Mt Fuji, Vesuvius, Krakatoa) or collapsed Calderas.',
        },
        {
          id: 'pt-p15',
          text: 'Geographically, ~75% of active subaerial volcanoes lie along the Circum-Pacific "Ring of Fire" (subduction zones), ~15% at divergent ocean ridges and rifts, and ~10% at intraplate Mantle Plume Hotspots (Hawaii, Yellowstone, Réunion). In India, the only active volcano is Barren Island (Andaman Sea, part of the Sunda subduction arc), while Narcondam Island is an extinct/dormant volcanic island nearby.',
        },
      ],
      subtopics: [
        {
          id: 'pt-intrusive',
          heading: 'Intrusive (Plutonic) Igneous Landforms',
          paragraphs: [
            {
              id: 'pt-p16',
              text: 'Magma cooling slowly below the surface solidifies into coarse-grained plutonic bodies later exposed by denudation:',
            },
          ],
          bulletPoints: [
            'Batholith: Massive (>100 km²) deep-seated granitic dome forming the crystalline core of mountain belts (e.g., Ladakh, Sierra Nevada).',
            'Laccolith: Mushroom/dome-shaped concordant intrusion with a flat base that arches overlying strata upward (e.g., Karnataka plateau hills).',
            'Lopolith & Phacolith: Lopolith is a saucer-shaped concave intrusion; Phacolith occupies crests of anticlines or troughs of synclines in folded strata.',
            'Sill vs Dyke: Sills are horizontal concordant sheets injected parallel to bedding planes; Dykes are vertical/steeply inclined discordant wall-like fissures cutting across strata.',
          ],
        },
      ],
    },
    {
      id: 'pt-seismic-waves',
      heading: '7. Earthquake Mechanics, Seismic Waves, Shadow Zones & Scales',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'pt-p17',
          text: 'An earthquake occurs when accumulated elastic strain along a fault exceeds rock frictional strength, snapping rocks back via Elastic Rebound. The subterranean rupture point is the Focus (Hypocentre), categorized by depth as shallow (<70 km—most destructive), intermediate (70–300 km), or deep (300–700 km). The point vertically above on the surface is the Epicentre.',
        },
        {
          id: 'pt-p18',
          text: 'Seismographs record two families of waves: Body Waves (travelling through Earth’s interior) and Surface Waves (guided along the free surface). Among Body Waves, P-waves arrive first and vibrate particles parallel to propagation (compressional); S-waves arrive second and vibrate perpendicular to propagation (shear), failing completely in liquids and gases. Surface Waves—Love (horizontal shear) and Rayleigh (elliptical rolling)—arrive last with largest amplitudes and cause maximum structural destruction.',
          keyPoint: true,
        },
        {
          id: 'pt-p19',
          text: 'Refraction and absorption inside Earth produce diagnostic Shadow Zones. Because S-waves cannot traverse the liquid outer core, no direct S-waves are detected beyond 105° angular distance from the epicentre (creating a vast S-wave shadow zone from 105° to 180°). Meanwhile, P-waves bend sharply inward upon entering the lower-velocity liquid outer core at the Gutenberg discontinuity, leaving a P-wave shadow zone between 105° and 145°.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'seismic-waves-scales-table',
            caption: 'Seismic Wave Properties & Earthquake Measurement Scales',
            headers: ['Wave / Metric', 'Motion & Medium', 'Speed / Scale Basis', 'Key Geophysical & Exam Significance'],
            rows: [
              ['P-Waves (Primary)', 'Compressional (push–pull); travels through solids, liquids & gases', 'Fastest (~5.5–13.5 km/s); arrives first', 'Shadow zone between 105° and 145° due to refraction at core–mantle boundary'],
              ['S-Waves (Secondary)', 'Transverse shear; travels ONLY through rigid solids', 'Slower (~3.0–7.0 km/s; ~60% of P-wave speed)', 'Complete shadow zone beyond 105° proves Earth’s outer core is liquid'],
              ['Love (L) & Rayleigh (R) Waves', 'Surface-guided horizontal shear (L) and retrograde elliptical roll (R)', 'Slowest; longest wavelength & highest amplitude', 'Cause principal structural collapse during earthquakes'],
              ['Moment Magnitude (Mw)', 'Measures total seismic moment (rigidity × fault area × slip)', 'Logarithmic; each +1.0 step ≈ 32× more energy', 'Modern standard replacing Richter scale (which saturates above M7.0)'],
              ['Modified Mercalli Intensity (MMI)', 'Qualitative scale (I to XII) of ground shaking & observed damage', 'Varies spatially with distance, soil & building quality', 'Non-instrumental damage scale (whereas Mw is a single source-energy value)'],
            ],
          },
        },
      ],
    },
    {
      id: 'pt-india-zones',
      heading: '8. Seismicity & BIS Seismic Zonation of India (IS 1893)',
      kind: 'classification',
      paragraphs: [
        {
          id: 'pt-p20',
          text: 'Under Bureau of Indian Standards code IS 1893 (Part 1), India is divided into four seismic hazard zones: Zone II (Low, MSK ≤ VI), Zone III (Moderate, MSK VII), Zone IV (Severe, MSK VIII), and Zone V (Very Severe, MSK IX and above). Earlier Zone I was merged into Zone II in 2002 because no part of the Indian landmass can be treated as completely aseismic—evidenced by intraplate quakes like Latur (1993) and Jabalpur (1997).',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Zone V (Highest Risk, ~11% of India): Entire Northeast India (Assam Valley, Shillong Plateau, Manipur–Mizoram arc), Jammu & Kashmir, Ladakh, Himachal Pradesh, Uttarakhand, Rann of Kachchh (Gujarat), parts of North Bihar (Monghyr–Saharsa belt), and Andaman & Nicobar Islands.',
        'Zone IV (High Risk, ~18% of India): Remaining J&K/HP/UK foothills, Delhi–NCR, Haryana, Punjab, Sikkim, northern Uttar Pradesh & Bihar, West Bengal (including Darjeeling), and parts of western Gujarat & Koyna–Ratnagiri belt (Maharashtra).',
        'Zone III (Moderate Risk, ~30% of India): Kerala, Goa, Lakshadweep, remaining UP, Gujarat, West Bengal, Odisha coastal belt, Chhattisgarh, Madhya Pradesh, and Maharashtra.',
        'Zone II (Low Risk, ~41% of India): Interior stable Archaean cratons of the Deccan/Peninsular Shield (Karnataka, Telangana, interior Tamil Nadu, interior Rajasthan).',
      ],
    },
    {
      id: 'pt-limitations-hazards',
      heading: '9. Tectonic Hazards, Secondary Impacts & Mitigation Gaps',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'pt-p21',
          text: 'Earthquakes frequently trigger cascading secondary hazards that amplify casualties beyond ground shaking alone. Alluvial plains with shallow water tables (Indo-Gangetic Basin, Rann of Kachchh) suffer soil liquefaction, where saturated sand loses shear strength and behaves like a fluid. In the Himalayas, shaking destabilizes steep slopes to trigger rockslides and landslide-dammed lake outburst floods.',
        },
        {
          id: 'pt-p22',
          text: 'Submarine megathrust earthquakes (>M7.5) with vertical seafloor displacement along subduction trenches generate tsunamis—deep-ocean waves travelling at ~700–800 km/h with long wavelengths (>100 km) that shoal to towering heights near coasts, as seen in the 2004 Indian Ocean Tsunami (M9.1 Sumatra–Andaman rupture). Key governance challenges in India include rapid unregulated urbanization in Zone IV/V cities (Delhi, Dehradun, Guwahati, Srinagar), poor enforcement of BIS seismic building codes in informal housing, and the absence of reliable short-term earthquake prediction.',
        },
      ],
      callout: {
        title: 'Himalayan Seismic Gaps & Reservoir-Induced Seismicity',
        body: 'Segments of the Himalayan arc that have not experienced a great earthquake (M ≥ 8) for centuries—notably the Central Seismic Gap between the 1905 Kangra and 1934 Bihar–Nepal ruptures—have accumulated metres of slip deficit. Separately, the 1967 Koyna earthquake (M6.3) in Peninsular India is a classic textbook case of Reservoir-Induced Seismicity (RIS) caused by pore-pressure diffusion beneath the Koyna Dam.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'pt-revision',
      heading: '10. Integrated Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'pt-p23',
          text: 'Master the link between internal structure and surface tectonics: seismic discontinuities (Conrad–Moho–Repetti–Gutenberg–Lehmann) and shadow zones (>105° S-wave; 105°–145° P-wave) establish Earth’s layered rheology, which drives slab-pull plate motion. Distinguish all three plate boundary classes by magma chemistry, Wadati–Benioff depth, and landforms, trace India’s northward Gondwana journey through the Deccan plume (~66 Ma) to Himalayan thrusting (ITSZ–MCT–MBT–HFT), and memorize India’s BIS Seismic Zones II–V alongside secondary hazards like liquefaction and tsunamis.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-pt-ncert',
      title: 'Fundamentals of Physical Geography (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 3 & 4: Interior of the Earth; Distribution of Oceans and Continents',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pt-bis',
      title: 'IS 1893 (Part 1): Criteria for Earthquake Resistant Design of Structures',
      institution: 'Bureau of Indian Standards (BIS) / National Centre for Seismology (NCS)',
      chapterOrDocument: 'Seismic Zoning Map of India (Zones II–V)',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-pt-gsi',
      title: 'Seismotectonic Atlas of India and Its Environs',
      institution: 'Geological Survey of India (GSI), Ministry of Mines',
      chapterOrDocument: 'Himalayan Thrust Systems, Deccan Traps & Peninsular Shield Seismicity',
      url: 'https://www.gsi.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-geo-pt-1',
      topicId: 'geo-plate-tectonics-earthquakes',
      subjectId: 'geography',
      question:
        'Which seismic observation directly establishes that the Earth’s outer core is liquid?',
      options: [
        'P-waves accelerate abruptly upon crossing the Mohorovičić discontinuity.',
        'S-waves fail to arrive at seismic stations beyond an angular distance of 105° from the epicentre.',
        'Rayleigh waves travel faster through oceanic basalt than continental granite.',
        'Conrad discontinuity is absent beneath oceanic basins.',
      ],
      correctIndex: 1,
      explanation:
        'S-waves are transverse shear waves requiring rigidity; liquids lack shear strength, so S-waves are blocked by the liquid outer core, creating a complete S-wave shadow zone beyond 105°.',
      incorrectOptionExplanations: {
        0: 'The Moho marks the boundary between crust and solid upper mantle, not the liquid outer core.',
        2: 'Surface wave velocity differences reflect crustal composition, not the state of the outer core.',
        3: 'The Conrad discontinuity separates upper and lower continental crust and is unrelated to core state.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-pt-2',
      topicId: 'geo-plate-tectonics-earthquakes',
      subjectId: 'geography',
      question:
        'Consider the following discontinuities inside the Earth:\n1. Mohorovičić Discontinuity\n2. Gutenberg Discontinuity\n3. Repetti Discontinuity\n4. Lehmann Discontinuity\nWhat is their correct sequence from the Earth’s surface downward toward the centre?',
      options: ['1 – 3 – 2 – 4', '1 – 2 – 3 – 4', '3 – 1 – 2 – 4', '1 – 3 – 4 – 2'],
      correctIndex: 0,
      explanation:
        'From surface downward: Mohorovičić (crust–mantle, ~5–70 km) → Repetti (upper–lower mantle, ~660–700 km) → Gutenberg (mantle–outer core, ~2,900 km) → Lehmann (outer–inner core, ~5,150 km).',
      incorrectOptionExplanations: {
        1: 'Gutenberg (~2,900 km) lies well below the Repetti discontinuity (~660–700 km).',
        2: 'Repetti lies inside the mantle beneath the Moho, not above it.',
        3: 'Gutenberg marks the top of the outer core and precedes the Lehmann inner-core boundary.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-pt-3',
      topicId: 'geo-plate-tectonics-earthquakes',
      subjectId: 'geography',
      question:
        'Why do Continent–Continent convergent boundaries such as the Himalayas exhibit intense thrust seismicity and extreme crustal thickness without active volcanic arcs?',
      options: [
        'Low-density granitic continental lithosphere is too buoyant to subduct deeply into the asthenosphere and release volatiles for flux melting.',
        'The asthenosphere solidifies completely beneath all mountain ranges.',
        'Basaltic oceanic crust beneath the Tibetan Plateau prevents magma ascent.',
        'Transform faulting along the Indus–Tsangpo Suture Zone cools the mantle below 400°C.',
      ],
      correctIndex: 0,
      explanation:
        'Once the intervening Tethyan oceanic slab was consumed, buoyant continental India resisted deep subduction, triggering crustal stacking along MCT/MBT/HFT thrusts instead of wet-slab flux volcanism.',
      incorrectOptionExplanations: {
        1: 'The asthenosphere remains ductile beneath mountain belts.',
        2: 'Tibetan lithosphere is predominantly thickened continental crust, not intact oceanic basalt.',
        3: 'ITSZ is a collisional suture zone with ophiolites, not a cooling transform fault.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-pt-4',
      topicId: 'geo-plate-tectonics-earthquakes',
      subjectId: 'geography',
      question:
        'Which group of Indian regions falls ENTIRELY within Seismic Zone V (Very Severe Intensity Zone) under BIS IS 1893?',
      options: [
        'Rann of Kachchh, Northeast India, Uttarakhand, and Andaman & Nicobar Islands',
        'Delhi–NCR, Koyna, Coastal Odisha, and Rann of Kachchh',
        'Malwa Plateau, Telangana, Sikkim, and Himachal Pradesh',
        'Lakshadweep, Goa, North Bihar, and Assam Valley',
      ],
      correctIndex: 0,
      explanation:
        'BIS Seismic Zone V covers the entire Northeast, J&K, Ladakh, Himachal Pradesh, Uttarakhand, North Bihar, Rann of Kachchh (Gujarat), and Andaman & Nicobar Islands.',
      incorrectOptionExplanations: {
        1: 'Delhi–NCR and Koyna are in Zone IV, while coastal Odisha is in Zone III/II.',
        2: 'Malwa Plateau and Telangana lie in low/moderate zones (II/III), and Sikkim is in Zone IV.',
        3: 'Lakshadweep and Goa fall in Zone III, not Zone V.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-pt-5',
      topicId: 'geo-plate-tectonics-earthquakes',
      subjectId: 'geography',
      question:
        'With reference to Alfred Wegener’s Continental Drift theory and later Seafloor Spreading evidence, which pair is INCORRECTLY matched?',
      options: [
        'Tillite deposits — Evidence of Permo-Carboniferous glaciation across Gondwana landmasses',
        'Vine–Matthews–Morley hypothesis — Symmetric magnetic polarity stripes parallel to mid-ocean ridges',
        'Deccan Traps — Basaltic fissure volcanism as the Indian Plate crossed the Réunion hotspot (~66 Ma)',
        'Oceanic crust age — Oldest oceanic basalt at mid-ocean ridge crests and youngest crust at deep trenches',
      ],
      correctIndex: 3,
      explanation:
        'Seafloor spreading proves the exact opposite: new crust is generated at mid-ocean ridges (youngest at ridge crests) and progressively ages toward continental margins and subduction trenches.',
      incorrectOptionExplanations: {
        0: 'Gondwana tillite matching across India, Africa, Antarctica, Australia, and South America was a key Wegener proof.',
        1: 'Vine–Matthews–Morley (1963) linked geomagnetic reversals to symmetric seafloor magnetic stripes.',
        2: 'Deccan flood basalts erupted at ~66 Ma over the Réunion mantle plume.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
