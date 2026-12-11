import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'geo-indian-monsoon',
  subjectId: 'geography',
  unitId: 'geo-u1',
  unitTitle: 'Physical Geography',
  chapterId: 'geo-c2',
  chapterTitle: 'Climatology, Jet Streams & Indian Monsoon',
  title: 'Atmospheric Circulation, Jet Streams, Indian Monsoon & Climate Teleconnections',
  description:
    'In-depth climatological guide covering planetary pressure belts, Coriolis dynamics, classical vs modern monsoon theories, Jet Streams, Tibetan Plateau heating, SW & NE Monsoon branches, Western Disturbances, ENSO, IOD, MJO, and Köppen climatic regions of India.',
  syllabusMapping: ['upsc-gs1-geo-monsoon'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 42,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'Southwest monsoon spatial and temporal distribution directly determines kharif output, rural wages, reservoir storage, and CPI food inflation.',
    },
    {
      subjectId: 'disaster-management',
      rationale:
        'Cloudbursts, monsoon floods, agricultural droughts, and Bay of Bengal / Arabian Sea tropical cyclones constitute India’s primary hydro-meteorological hazards.',
    },
  ],
  importantFacts: [
    'The Southwest Monsoon is driven dynamically by the northward migration of the Inter-Tropical Convergence Zone (ITCZ) to 20°N–25°N over the Indo-Gangetic plain, forming the Monsoon Trough.',
    'Withdrawal of the Subtropical Westerly Jet (STWJ) north of the Himalayas and emergence of the Tropical Easterly Jet (TEJ) at ~14°N–15°N—powered by Tibetan Plateau heating—are essential triggers for the monsoon burst.',
    'The cross-equatorial Somali (Findlater) Low-Level Jet funnels moisture from the Mascarene High (~30°S) across the Arabian Sea toward the Western Ghats.',
    'El Niño warms the central/eastern equatorial Pacific and induces anomalous subsidence over India, weakening monsoon rains; however, a Positive Indian Ocean Dipole (IOD) can partially offset El Niño’s drying impact.',
    'Western Disturbances are extratropical cyclones originating over the Mediterranean/Caspian region, steered eastward by the winter STWJ to deliver vital rabi rainfall across northwest India.',
    'During the Northeast (Retreating) Monsoon (October–December), Tamil Nadu receives nearly 48% of its annual rainfall as winds pick up moisture over the Bay of Bengal.',
    'IMD’s Long Period Average (LPA) for all-India Southwest Monsoon (June–September) rainfall for 1971–2020 is 868.6 mm; "Normal" rainfall is defined as 96%–104% of LPA.',
  ],
  sections: [
    {
      id: 'mon-atmosphere-basics',
      heading: '1. Atmospheric Structure, Pressure Belts & Planetary Winds',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'mon-p1',
          text: 'Virtually all weather phenomena, cloud formation, and monsoon circulations are confined to the Troposphere (~16–18 km thick at the Equator, ~8 km at the poles), where temperature declines with height at the Normal Lapse Rate (~6.5°C/km) up to the Tropopause. Above lies the Stratosphere (housing the ozone layer, where temperature rises with altitude) and Mesosphere.',
        },
        {
          id: 'mon-p2',
          text: 'Differential solar insolation establishes alternating planetary pressure zones—Equatorial Low (ITCZ/Doldrums), Subtropical Highs (~30°N/S, "Horse Latitudes" caused dynamically by upper-air subsidence), Subpolar Lows (~60°N/S), and Polar Highs—connected by three meridional cells: Hadley Cell (0°–30°), Ferrel Cell (30°–60°), and Polar Cell (60°–90°).',
        },
        {
          id: 'mon-p3',
          text: 'Earth’s rotation deflects moving air via the Coriolis Force (proportional to wind speed and sin φ, zero at the Equator and maximum at the poles), turning winds rightward in the Northern Hemisphere and leftward in the Southern Hemisphere (Ferrel’s Law). This deflection transforms cross-equatorial Southeast Trade Winds into the Southwest Monsoon once they cross 0° latitude.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'mon-classical-modern',
      heading: '2. Classical Thermal Concept vs Modern Dynamic Monsoon Theory',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'mon-p4',
          text: 'In 1686, Edmond Halley explained the monsoon as a continent-scale seasonal land–sea breeze driven solely by thermal contrast between the Eurasian landmass and the Indian Ocean. While thermal contrast creates pressure gradients, Halley’s model fails to explain why the monsoon "bursts" abruptly in late May/early June rather than building gradually with May temperatures, or why dry upper-air subsidence persists before onset.',
        },
        {
          id: 'mon-p5',
          text: 'Modern meteorology integrates Hermann Flohn’s Dynamic ITCZ Concept (1950s)—viewing the SW Monsoon as the northward-shifted Southeast Trade Winds drawn into the summer ITCZ at 20°N–25°N—with P. Koteswaram’s Upper-Tropospheric Jet Stream & Tibetan Plateau Hypothesis (1958). Intense summer heating of the elevated Tibetan Plateau (~4,500 m ASL) generates an upper-level thermal anticyclone whose southern outflow forms the Tropical Easterly Jet (TEJ), inducing strong upper-air divergence and surface convergence over India.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'mon-onset-mechanics',
      heading: '3. Step-by-Step Mechanism of Southwest Monsoon Onset',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'mon-p6',
          text: 'In winter, the Subtropical Westerly Jet (STWJ) splits around the Tibetan Plateau, with its southern branch flowing south of the Himalayas (~25°N) and reinforcing surface high pressure over northern India. Until this southern branch retreats north of the Tibetan Plateau in late May, the summer monsoon cannot advance over peninsular and northern India.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'monsoon-onset-flowchart',
          title: 'Coupled Surface–Upper Air Sequence Triggering the Indian Monsoon Burst',
          steps: [
            {
              step: 1,
              title: 'Apparent Northward Solar Shift & ITCZ Migration',
              detail: 'Intense insolation heats northwestern India/Pakistan (creating a thermal low), shifting the ITCZ northward to 20°N–25°N over the Ganga plains as the Monsoon Trough.',
            },
            {
              step: 2,
              title: 'Retreat of Subtropical Westerly Jet (STWJ)',
              detail: 'The southern branch of the STWJ abruptly shifts north of the Himalayas/Kunlun ranges, removing upper-air subsidence over northern India.',
            },
            {
              step: 3,
              title: 'Tibetan Anticyclone & Tropical Easterly Jet (TEJ)',
              detail: 'Sensible and latent heating over the Tibetan Plateau establishes an upper-tropospheric high (~200 hPa), accelerating the TEJ westward around 14°N–15°N and driving upper-air divergence.',
            },
            {
              step: 4,
              title: 'Mascarene High & Somali (Findlater) Jet Surge',
              detail: 'High pressure near Madagascar (~30°S) intensifies Southeast Trades; crossing the Equator off East Africa, Coriolis deflection turns them into the fast low-level Somali Jet sweeping moisture toward India.',
            },
            {
              step: 5,
              title: 'Monsoon Burst over Kerala (~1 June)',
              detail: 'Deep moist westerlies strike the Western Ghats, triggering rapid convective/orographic uplift and advancing across India by mid-July.',
            },
          ],
        },
      ],
    },
    {
      id: 'mon-branches-spatial',
      heading: '4. Arabian Sea vs Bay of Bengal Branches & Rainfall Distribution',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'mon-p7',
          text: 'As the SW Monsoon reaches the southern tip of the Indian Peninsula (Cape Comorin), topography splits it into two moisture-bearing currents: the Arabian Sea Branch and the Bay of Bengal Branch, which eventually merge over the northwestern Ganga plains.',
        },
        {
          id: 'mon-p8',
          text: 'Notice how topography governs extreme rainfall contrasts across short distances: Mawsynram and Cherrapunji on the southern windward scarp of the Khasi Hills (Meghalaya Plateau) receive >1,100 cm annually due to funnel-shaped orographic entrapment, whereas Shillong just ~50 km away on the leeward side receives ~220 cm, and Leh in the rain-shadow Trans-Himalayas receives <10 cm.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'monsoon-branches-table',
            caption: 'Comparison of the Arabian Sea and Bay of Bengal Branches of the Southwest Monsoon',
            headers: ['Parameter', 'Arabian Sea Branch', 'Bay of Bengal Branch'],
            rows: [
              ['Relative Strength & Trajectory', 'More powerful (~65% of monsoon volume); strikes Western Ghats nearly at right angles', 'Crosses Bay of Bengal toward Myanmar/Bangladesh; deflected westward by Arakan Yoma hills'],
              ['Sub-Stream 1 (Coastal / Eastern)', 'Intercepted by Western Ghats (600–1,500 m); yields >250 cm rain on Konkan–Malabar coast; sharp rain shadow across leeward Deccan/Vidarbha', 'Enters Northeast India; funnel-shaped Garo–Khasi–Jaintia hills force extreme ascent (Mawsynram/Cherrapunji)'],
              ['Sub-Stream 2 (Central / Gangetic)', 'Enters via Narmada–Tapi rift valleys, carrying moisture across central India to Chotanagpur Plateau', 'Moves northwestward up the Ganga plains along the Monsoon Trough; rainfall decreases from ~160 cm (Kolkata) to ~65 cm (Delhi)'],
              ['Sub-Stream 3 / Aridity Mechanism', 'Passes over Saurashtra–Kachchh parallel to SW–NE Aravalli Range; lack of orographic barrier + warm Baluchistan inversion keeps Thar Desert arid', 'Rarely reaches Tamil Nadu directly as winds blow parallel to the Coromandel coast'],
            ],
          },
        },
      ],
    },
    {
      id: 'mon-seasons-breaks',
      heading: '5. Intra-Seasonal Variability, Break Monsoon, Western Disturbances & NE Monsoon',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'mon-p9',
          text: 'IMD recognizes four meteorological seasons: Winter (Jan–Feb), Pre-Monsoon/Summer (Mar–May), Southwest Monsoon (Jun–Sep), and Post-Monsoon/Retreating Monsoon (Oct–Dec). Monsoon rain does not fall continuously; it pulses between active spells (driven by synoptic low-pressure systems/depressions forming over the warm northern Bay of Bengal and tracking WNW along the Monsoon Trough) and "Break Monsoon" spells.',
        },
        {
          id: 'mon-p10',
          text: 'During a "Break in the Monsoon" (typically July–August), the Monsoon Trough shifts northward to the Himalayan foothills. Plains across central and northern India turn dry and hot, while heavy orographic rains pound the Himalayan foothills and Northeast India—triggering severe floods in Assam and Bihar. Intra-seasonal wet/dry pulses are also modulated by the Madden–Julian Oscillation (MJO), an eastward-moving 30–60 day equatorial cloud-and-rainfall wave.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'mon-sub-seasonal',
          heading: 'Retreating Monsoon, Pre-Monsoon Storms & Western Disturbances',
          paragraphs: [
            {
              id: 'mon-p11',
              text: 'Distinct regional wind systems bracket the main summer rains and sustain India’s multi-cropping calendar:',
            },
          ],
          bulletPoints: [
            'Retreating & Northeast Monsoon (Oct–Dec): As the sun moves south, the ITCZ withdraws from NW India by mid-September; clear skies and moist soils produce oppressive "October Heat". By October–November, dry NE continental winds blow over the Bay of Bengal, picking up moisture to deliver ~48% of Tamil Nadu’s annual rain (plus coastal AP/Puducherry).',
            'Pre-Monsoon Convective Showers (Mar–May): Nor’westers / Kalbaisakhi (violent evening thunderstorms in Bengal/Assam—called Bardoli Chheerha in Assam, vital for tea/jute/rice); Mango Showers (Kerala/coastal Karnataka—ripen mangoes); Blossom Showers (Kerala/Karnataka—aid coffee flowering); and Loo (hot dry scorching winds over NW plains).',
            'Western Disturbances (Dec–Mar): Shallow extratropical/temperate cyclones originating over the Mediterranean, Black, and Caspian seas, embedded in the winter Subtropical Westerly Jet; bring essential snowfall to the Western Himalayas and winter rain for rabi wheat across Punjab, Haryana, and western UP.',
          ],
        },
      ],
    },
    {
      id: 'mon-teleconnections',
      heading: '6. Global Teleconnections: ENSO, Walker Circulation & Indian Ocean Dipole',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'mon-p12',
          text: 'In normal Pacific conditions, strong Southeast Trade Winds push warm surface waters westward toward Indonesia/Australia (Western Pacific Warm Pool), triggering deep convection there and compensating dry subsidence over the cold Humboldt Current off Peru—forming the zonal Pacific Walker Circulation. The Southern Oscillation Index (SOI) measures the surface pressure difference between Tahiti (central Pacific) and Darwin (northern Australia).',
        },
        {
          id: 'mon-p13',
          text: 'Coupled ocean–atmosphere anomalies disrupt this baseline and modulate Indian monsoon performance:',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'enso-iod-table',
            caption: 'Ocean–Atmosphere Teleconnections and Impacts on Indian Summer Monsoon',
            headers: ['Phenomenon / Phase', 'Oceanic & Atmospheric Mechanism', 'Typical Impact on Indian Monsoon'],
            rows: [
              ['El Niño (Warm ENSO)', 'Trade winds weaken/reverse; warm water shifts to central/eastern Pacific; Walker rising limb moves east, inducing subsidence over India', 'Below-normal rainfall & higher drought probability (esp. Central Pacific "El Niño Modoki")'],
              ['La Niña (Cold ENSO)', 'Trade winds strengthen; intense upwelling off Peru; stronger rising motion over Maritime Continent & Indian Ocean', 'Normal to above-normal monsoon rainfall and enhanced Bay of Bengal cyclogenesis'],
              ['Positive Indian Ocean Dipole (+IOD)', 'Western Indian Ocean (Arabian Sea/Somali coast) warmer than eastern Indian Ocean (Sumatra)', 'Enhances cross-equatorial moisture flux toward India; can neutralize El Niño suppression (e.g., 1997, 2019)'],
              ['Negative Indian Ocean Dipole (−IOD)', 'Eastern Indian Ocean warmer than western Indian Ocean; moisture shifts toward Indonesia/Australia', 'Weakens moisture convergence over India; worsens drought when paired with El Niño'],
            ],
          },
        },
      ],
    },
    {
      id: 'mon-koppen-india',
      heading: '7. Köppen Climatic Classification of India & Tropical Cyclogenesis',
      kind: 'classification',
      paragraphs: [
        {
          id: 'mon-p14',
          text: 'Wladimir Köppen classified Indian climates using temperature and precipitation thresholds: Amw (Monsoon with short dry winter—Konkan & Malabar coasts), As (Monsoon with dry summer—Coromandel coast of Tamil Nadu), Aw (Tropical Savanna—most of Peninsular plateau south of Tropic of Cancer), BShw (Semi-arid Steppe—rain-shadow interior Maharashtra/Karnataka/Rajasthan margin), BWhw (Hot Desert—Thar Desert), Cwg (Monsoon with dry winter—vast Indo-Gangetic Plains), Dfc (Cold humid winter—Arunachal Pradesh), and E/ET (Polar/Tundra—high Himalayas above snowline).',
        },
        {
          id: 'mon-p15',
          text: 'Tropical Cyclones form predominantly in the pre-monsoon (April–May) and post-monsoon (October–November) transition windows when vertical wind shear drops. Necessary genesis conditions include sea-surface temperatures ≥27°C to a depth of ~60 m, sufficient Coriolis force (hence no cyclones within ~5° of the Equator), low vertical wind shear, and upper-level divergence. Historically, the Bay of Bengal generates ~4 times more cyclones than the Arabian Sea because it is warmer, less saline (huge river runoff limits vertical mixing), and receives remnant Pacific typhoons.',
        },
      ],
    },
    {
      id: 'mon-challenges-climate',
      heading: '8. Climate Change Trends, Forecasting & Agrarian Vulnerability',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'mon-p16',
          text: 'India’s Long Period Average (LPA) for SW Monsoon rainfall (1971–2020 baseline) stands at 868.6 mm (down slightly from 880.6 mm for 1961–2010). While total seasonal volume shows modest multidecadal variability, its character is shifting sharply: rapid Indian Ocean warming is driving longer dry spells punctuated by extreme localized convective rainfall events (>15 cm/day) and cloudbursts across the Himalayas and Western Ghats.',
        },
        {
          id: 'mon-p17',
          text: 'Furthermore, accelerated warming of the Arabian Sea over the past two decades has increased both the frequency and rapid intensification of severe Arabian Sea cyclones (e.g., Tauktae 2021, Biparjoy 2023). Although IMD’s National Monsoon Mission uses coupled dynamical global climate models (MMCFS) with improved lead skill, simulating intra-seasonal break spells and localized extreme precipitation remains a core scientific frontier—critical given that ~51% of India’s net sown area remains rainfed.',
        },
      ],
      callout: {
        title: 'IMD Rainfall Definitions (Prelims Alert)',
        body: 'IMD classifies All-India SW Monsoon seasonal rainfall relative to LPA (868.6 mm) as: Normal (96%–104% of LPA), Below Normal (90%–96%), Deficient (<90%), Above Normal (104%–110%), and Excess (>110%). A Meteorological Drought is declared when seasonal rainfall deficiency exceeds 10% and 20%–40%+ of the country faces drought conditions.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'mon-cross-links',
      heading: '9. Cross-Subject Connections: Economy, Ecology & Hazards',
      kind: 'cross-subject-links',
      paragraphs: [
        {
          id: 'mon-p18',
          text: 'Indian monsoon dynamics bridge GS I Geography with GS III Economy (kharif sowing of paddy, pulses, oilseeds, reservoir hydropower generation, rural FMCG demand, and CPI food inflation), GS III Environment (biome distribution from tropical evergreen forests in >200 cm zones to thorn scrub in <70 cm zones), and Disaster Management (IMD colour-coded warnings, urban flooding in Mumbai/Chennai/Bengaluru, and drought relief protocols).',
        },
      ],
    },
    {
      id: 'mon-revision',
      heading: '10. Integrated Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'mon-p19',
          text: 'Trace the monsoon vertically and horizontally: surface ITCZ northward shift + Mascarene High + Somali Jet work in tandem with upper-air STWJ retreat + Tibetan Anticyclone + Tropical Easterly Jet. Contrast the Arabian Sea and Bay of Bengal branches on orography and rain-shadow effects (Western Ghats, Aravalli, Khasi Hills), distinguish winter Western Disturbances from NE Monsoon rains in Tamil Nadu, and recall how ENSO, IOD, and MJO interact to modulate seasonal anomalies.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-mon-ncert-phys',
      title: 'Fundamentals of Physical Geography (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 8, 9 & 10: Composition and Structure of Atmosphere; Solar Radiation; Atmospheric Circulation and Weather Systems',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mon-ncert-ind',
      title: 'India: Physical Environment (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 4: Climate (Monsoon Mechanism, Seasons, Köppen Classification)',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mon-imd',
      title: 'Monsoon Monograph & Operational Seasonal Forecast Guidelines (LPA 1971–2020)',
      institution: 'India Meteorological Department (IMD), Ministry of Earth Sciences',
      chapterOrDocument: 'Southwest & Northeast Monsoon Dynamics, ENSO, IOD & Cyclone Climatology',
      url: 'https://mausam.imd.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-geo-mon-1',
      topicId: 'geo-indian-monsoon',
      subjectId: 'geography',
      question:
        'Which combination of upper-tropospheric and surface conditions is essential for the normal onset ("burst") of the Southwest Monsoon over India?',
      options: [
        'Withdrawal of the Subtropical Westerly Jet north of the Himalayas and establishment of the Tropical Easterly Jet around 14°N–15°N',
        'Strengthening of the Subtropical Westerly Jet over the Indo-Gangetic Plain in June',
        'Subsidence of cold air over the Tibetan Plateau and weakening of the Mascarene High',
        'Replacement of the Somali Jet by dry northeasterly trade winds across the Arabian Sea',
      ],
      correctIndex: 0,
      explanation:
        'Until the southern branch of the STWJ retreats north of the Himalayas, upper-air subsidence suppresses convection. Summer heating of Tibet forms the upper-level Tibetan Anticyclone, driving the Tropical Easterly Jet and upper-air divergence over India.',
      incorrectOptionExplanations: {
        1: 'A persistent STWJ over northern India delays monsoon onset by maintaining surface high pressure.',
        2: 'The Tibetan Plateau acts as an elevated heat source with rising air, not cold subsidence, in summer.',
        3: 'The Somali (Findlater) Jet flows southwestward-to-northeastward from the Mascarene High into the Arabian Sea, supplying moisture.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-mon-2',
      topicId: 'geo-indian-monsoon',
      subjectId: 'geography',
      question:
        'Why does western Rajasthan remain arid despite the passage of the moisture-laden Arabian Sea branch of the Southwest Monsoon?',
      options: [
        'The Aravalli Range runs parallel to the Arabian Sea winds, failing to provide an orographic barrier, while a dry upper-air thermal inversion from Baluchistan suppresses convection.',
        'The Western Ghats completely block moisture north of 18°N latitude.',
        'High pressure dominates the Thar Desert throughout June and July.',
        'The Tropic of Cancer prevents cloud condensation over desert soils.',
      ],
      correctIndex: 0,
      explanation:
        'Because the Aravalli hills strike SW–NE parallel to the SW Monsoon current, winds glide past without forced ascent; additionally, warm dry air advected aloft from Iran/Baluchistan creates a capping inversion.',
      incorrectOptionExplanations: {
        1: 'The Western Ghats terminate near the Tapi river (~21°N); winds bypass them via Gujarat and the Narmada–Tapi corridor.',
        2: 'Northwestern India actually develops an intense thermal low pressure in summer.',
        3: 'Latitudinal position alone does not block condensation; Assam lies near the same latitude belt yet receives heavy rain.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-mon-3',
      topicId: 'geo-indian-monsoon',
      subjectId: 'geography',
      question:
        'During a "Break in the Monsoon" (typically in July–August), which rainfall pattern is characteristically observed across India?',
      options: [
        'Dry spell over central and northern plains accompanied by heavy rainfall along the Himalayan foothills and Northeast India',
        'Heavy flooding over the Deccan Plateau and complete cessation of rain in Assam',
        'Sudden onset of Western Disturbances across Tamil Nadu',
        'Reversal of the Somali Jet toward Antarctica',
      ],
      correctIndex: 0,
      explanation:
        'During a break monsoon, the Monsoon Trough shifts northward to hug the Himalayan foothills, starving the central/northern plains of cyclonic depressions while orographic uplift triggers heavy rains in the Himalayas and Northeast India.',
      incorrectOptionExplanations: {
        1: 'Assam and the Himalayan foothills typically experience intensified rains and floods during breaks.',
        2: 'Western Disturbances are winter extratropical systems in north India, unrelated to summer break spells.',
        3: 'The Somali Jet weakens or shifts but does not reverse toward Antarctica.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-mon-4',
      topicId: 'geo-indian-monsoon',
      subjectId: 'geography',
      question:
        'Under Köppen’s climatic classification of India, the Coromandel Coast (Tamil Nadu) and the vast Indo-Gangetic Plains are represented respectively by:',
      options: ['As and Cwg', 'Amw and BWhw', 'Aw and Dfc', 'BShw and ET'],
      correctIndex: 0,
      explanation:
        'Tamil Nadu’s Coromandel coast experiences a tropical monsoon climate with dry summer ("As", receiving winter/NE monsoon rain), whereas the Indo-Gangetic plains exhibit a mesothermal monsoon climate with dry winter ("Cwg").',
      incorrectOptionExplanations: {
        1: 'Amw corresponds to the Konkan–Malabar coast (dry winter), and BWhw corresponds to the Thar Desert.',
        2: 'Aw covers Peninsular savanna regions and Dfc covers Arunachal Pradesh.',
        3: 'BShw covers semi-arid rain-shadow steppe and ET covers high Himalayan tundra.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-mon-5',
      topicId: 'geo-indian-monsoon',
      subjectId: 'geography',
      question:
        'Which statement accurately explains why a Positive Indian Ocean Dipole (+IOD) can partially offset an El Niño event’s negative impact on the Indian Southwest Monsoon?',
      options: [
        'A +IOD warms the western Indian Ocean relative to the eastern Indian Ocean, strengthening cross-equatorial moisture transport toward India.',
        'A +IOD freezes surface waters off Peru, instantly terminating El Niño.',
        'A +IOD shifts the Tropical Easterly Jet into the Southern Hemisphere.',
        'A +IOD eliminates the Subtropical High over the Mascarene region.',
      ],
      correctIndex: 0,
      explanation:
        'During a Positive IOD, warmer sea surface temperatures in the Arabian Sea / western Indian Ocean and cooler waters near Sumatra create an anomalous east-to-west pressure/moisture gradient that feeds convection over India even during El Niño.',
      incorrectOptionExplanations: {
        1: 'IOD is an Indian Ocean zonal SST oscillation and does not freeze eastern Pacific waters.',
        2: 'TEJ remains in the Northern Hemisphere around 14°N–15°N during boreal summer.',
        3: 'Stronger Mascarene–Arabian Sea gradients support, rather than eliminate, monsoon cross-equatorial flow.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
