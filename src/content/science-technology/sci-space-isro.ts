import type { StudyTopic } from '../../types/content';

export const sciSpaceIsro: StudyTopic = {
  id: 'sci-space-isro',
  subjectId: 'science-technology',
  unitId: 'sci-u2',
  unitTitle: 'Frontier Technologies',
  chapterId: 'sci-c5',
  chapterTitle: 'Space Technology, Orbits & Indian Space Programme',
  title: 'Indian Space Programme: Orbital Mechanics, Launch Vehicles, NavIC & Deep-Space Missions',
  description:
    'Textbook-grade coverage of orbital mechanics (LEO, SSO, MEO, GTO, GEO, Lagrange points), rocket propulsion (solid, hypergolic liquid, cryogenic, semi-cryogenic), ISRO’s launcher fleet (SLV-3 to SSLV, PSLV, GSLV, LVM3, NGLV), NavIC & GAGAN, landmark missions (Chandrayaan-1/2/3, MOM, AstroSat, Aditya-L1, XPoSat, Gaganyaan, SpaDeX), and 2023 Space Policy reforms (IN-SPACe, NSIL).',
  syllabusMapping: ['upsc-pre-sci-space'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B Phase I'],
  difficulty: 'foundation',
  estimatedMinutes: 38,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'geography',
      rationale:
        'Remote sensing satellites (Resourcesat, Cartosat, RISAT, NISAR) underpin GIS mapping, crop acreage estimation, watershed monitoring, and oceanography.',
    },
    {
      subjectId: 'disaster-management',
      rationale:
        'INSAT-3D/3DR meteorological imaging, cyclone track forecasting, and NavIC emergency messaging directly strengthen early warning systems.',
    },
    {
      subjectId: 'internal-security',
      rationale:
        'Indigenous NavIC PNT independence, GSAT-7 defence communications, and Mission Shakti ASAT deterrence link space assets to national security.',
    },
  ],
  importantFacts: [
    'Geostationary Orbit (GEO) lies at 35,786 km directly above the Equator (0° inclination) matching Earth’s sidereal rotation (~23h 56m 4s), so satellites appear stationary over one longitude and 3 GEO satellites cover most non-polar Earth.',
    'Sun-Synchronous Polar Orbit (SSO, ~600–800 km, ~98° retrograde inclination) precesses ~1° per day to pass over any latitude at the same local solar time, ensuring uniform shadow illumination for remote sensing.',
    'PSLV (Polar Satellite Launch Vehicle) uses a 4-stage alternating solid–liquid–solid–liquid architecture (S139 → Vikas → S7 → PS4 twin liquid), serving as ISRO’s versatile workhorse (including Chandrayaan-1, MOM, Aditya-L1).',
    'LVM3 (formerly GSLV Mk-III) uses two S200 solid strap-ons, an L110 twin-Vikas liquid core, and a C25 cryogenic upper stage (Liquid Hydrogen at −253°C + Liquid Oxygen at −183°C), human-rated for Gaganyaan.',
    'On 23 August 2023 (celebrated as National Space Day), Chandrayaan-3 achieved India’s first lunar soft landing near the south pole (Shiv Shakti Point), making India the 4th nation to soft-land on the Moon and 1st near the lunar south pole.',
    'India’s Aditya-L1 operates in a halo orbit around the Sun–Earth Lagrange Point L1 (~1.5 million km sunward), enjoying continuous 24×7 solar observation without Earth eclipses.',
    'The Indian Space Policy 2023 demarcates roles across ISRO (R&D and advanced missions), NSIL (NewSpace India Ltd—commercial PSU arm), and IN-SPACe (single-window regulator/promoter for Non-Government Entities), alongside liberalized FDI rules (up to 100% in satellite components, 74% in satellite manufacturing).',
  ],
  sections: [
    {
      id: 'sp-orbits-mechanics',
      heading: '1. Orbital Mechanics, Satellite Orbits & Lagrange Points',
      kind: 'classification',
      paragraphs: [
        {
          id: 'sp-p1',
          text: 'Satellite orbital physics balances gravitational attraction against centrifugal inertia. By Kepler’s Third Law (T² ∝ a³), lower orbits travel faster (~7.8 km/s at LEO, ~90 min period) while higher orbits move slower (~3.07 km/s at GEO, 24 h sidereal period). Launching eastward from near-equatorial coastal sites like Satish Dhawan Space Centre (Sriharikota, ~13.7°N) harvests Earth’s ~460 m/s rotational boost and ensures spent stages fall safely over the Bay of Bengal.',
          keyPoint: true,
        },
        {
          id: 'sp-p2',
          text: 'Lagrange Points (L1–L5) are five three-body gravitational equilibrium positions in a Sun–Earth (or Earth–Moon) system where gravitational forces and orbital centrifugal force balance so a spacecraft maintains constant relative geometry with minimal station-keeping propellant. L1 (~1.5M km sunward) hosts solar observatories (Aditya-L1, SOHO), whereas L2 (~1.5M km anti-sunward in Earth’s shadow cone) hosts deep-space infrared telescopes (JWST).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'orbits-table',
            caption: 'Major Orbital Regimes, Geometry and Space Applications',
            headers: ['Orbit Regime', 'Altitude / Inclination', 'Orbital Period & Geometry', 'Primary Applications & Indian Examples'],
            rows: [
              ['Low Earth Orbit (LEO)', '160–2,000 km', '~90–120 min; low latency, high spatial resolution', 'ISS, Tiangong, Gaganyaan (~400 km), XPoSat, broadband constellations (OneWeb/Starlink)'],
              ['Sun-Synchronous Polar Orbit (SSO)', '600–800 km (~97–99° inclination)', 'Crosses equator at fixed local solar time daily', 'Optical & radar Earth observation (Cartosat, Resourcesat, EOS series, NISAR)'],
              ['Medium Earth Orbit (MEO)', '2,000–35,786 km (~20,200 km)', '~12 hours', 'Global Navigation Constellations (GPS, GLONASS, Galileo)'],
              ['Geostationary Orbit (GEO)', '35,786 km (0° equatorial)', '23h 56m 4s; fixed longitude over Equator', 'Telecom, DTH, continuous weather imaging (INSAT-3DS, GSAT series, 3 NavIC GEOs)'],
              ['Geosynchronous Inclined (GSO)', '35,786 km (e.g., 29°–55° inclination)', '23h 56m 4s; traces figure-8 analemma over latitudes', 'Extends coverage to higher latitudes & provides geometric diversity (4 NavIC GSOs)'],
              ['Geostationary Transfer Orbit (GTO)', 'Elliptical (~200 km perigee × 35,786 km apogee)', 'Intermediate drop-off orbit', 'Rocket injects satellite at GTO; satellite fires Liquid Apogee Motor (LAM) to circularize into GEO'],
            ],
          },
        },
      ],
    },
    {
      id: 'sp-propulsion',
      heading: '2. Rocket Propulsion Chemistry: Solid, Liquid, Cryogenic & Electric',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'sp-p3',
          text: 'Rockets obey Newton’s Third Law and Tsiolkovsky’s Rocket Equation (Δv = I_sp · g₀ · ln(m₀/m_f)), carrying both fuel and oxidizer to operate in vacuum. Specific Impulse (I_sp, measured in seconds) quantifies propellant thrust efficiency per unit mass flow:',
        },
      ],
      bulletPoints: [
        'Solid Propulsion (HTPB + Ammonium Perchlorate): Simple, storable, high initial liftoff thrust (S200, S139 boosters), but cannot be throttled or shut off once ignited.',
        'Hypergolic Liquid Propulsion (UH25 / UDMH + N₂O₄): Ignites spontaneously on contact (ISRO’s Vikas engine derived from Viking), restartable and throttleable, though toxic/corrosive.',
        'Cryogenic Propulsion (LH₂ at −253°C + LOX at −183°C): Achieves highest chemical specific impulse (~440–450 s), essential for heavy upper stages (CE-7.5 on GSLV Mk-II; CE-20 on LVM3).',
        'Semi-Cryogenic Propulsion (Refined Kerosene / Isrosene + LOX): Stores fuel at ambient temperature with higher density and cleaner thrust than hypergolics (ISRO’s under-development SE-2000 engine for NGLV).',
        'LOX–Methane (Methalox) & Electric (Hall-Effect Xenon) Thrusters: Methalox burns cleaner with minimal coking for reusable rockets (NGLV); Ion/Hall thrusters deliver ultra-high I_sp for station-keeping and deep-space probes.',
      ],
    },
    {
      id: 'sp-launchers',
      heading: '3. Evolution of ISRO Launch Vehicles (SLV-3 to LVM3 & NGLV)',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'sp-p4',
          text: 'India progressed systematically from experimental SLV-3 (1980, Rohini RS-1) and ASLV to operational commercial launchers spanning light small-sats to human-rated heavy lift:',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'isro-rockets-table',
            caption: 'Technical Comparison of ISRO’s Operational & Next-Generation Launch Vehicles',
            headers: ['Vehicle', 'Stage Configuration & Propellants', 'Payload Capacity', 'Strategic Role'],
            rows: [
              ['SSLV', '3 Solid stages + Liquid Velocity Trimming Module (VTM)', '~500 kg to 500 km planar LEO (~300 kg SSO)', '72-hour turnaround, on-demand commercial small-satellite launches'],
              ['PSLV (Core / XL)', '4 stages: S139 Solid (+6 strap-ons in XL) → Vikas Liquid → S7 Solid → PS4 Twin Liquid', '~1,750 kg to 600 km SSO; ~1,425 kg to GTO', 'India’s workhorse (104-sat record, Chandrayaan-1, MOM, Aditya-L1)'],
              ['GSLV Mk-II', '3 stages: Solid + 4 L40 liquid strap-ons → Vikas Liquid → Indigenous CUS (CE-7.5) Cryogenic', '~2,250 kg to GTO; ~5,000 kg to LEO', 'Medium-lift INSAT/GSAT and NVS navigation launches'],
              ['LVM3 (GSLV Mk-III)', '3 stages: 2×S200 Solid → L110 Twin-Vikas Liquid → C25 (CE-20) Cryogenic', '~4,000 kg to GTO; ~8,000 kg to LEO', 'Heavy-lift communication, Chandrayaan-2/3, OneWeb, human-rated (HLVM3) for Gaganyaan'],
              ['NGLV (Soorya — in dev)', '3-stage partially reusable LOX–Methane booster + semi-cryo/cryo upper', '~30,000 kg to LEO (~10,000 kg GTO)', 'Future reusable heavy launcher for Bharatiya Antariksh Station & lunar sample return'],
            ],
          },
        },
      ],
    },
    {
      id: 'sp-navic-remote',
      heading: '4. NavIC (IRNSS), GAGAN & Earth Observation Architecture',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'sp-p5',
          text: 'Navigation with Indian Constellation (NavIC / IRNSS) is an autonomous regional PNT system comprising 7 active operational slots (3 Geostationary + 4 inclined Geosynchronous satellites, supplemented by next-gen NVS-01/02 satellites carrying indigenous Rubidium atomic clocks and civilian L1 band alongside L5 and S bands). NavIC delivers <20 m accuracy over India and 1,500 km beyond borders—offering Standard Positioning Service (SPS) and encrypted Restricted Service (RS) for defence.',
          keyPoint: true,
        },
        {
          id: 'sp-p6',
          text: 'GAGAN (GPS Aided GEO Augmented Navigation), developed jointly by ISRO and AAI, is a Satellite-Based Augmentation System (SBAS) correcting GPS errors over Indian airspace for precision civil aviation approaches. In Earth Observation, the joint NASA–ISRO Synthetic Aperture Radar (NISAR) mission uses dual-frequency (L-band NASA + S-band ISRO) radar to map centimetre-scale land deformation, ice sheets, and forest biomass globally every 12 days.',
        },
      ],
    },
    {
      id: 'sp-missions-timeline',
      heading: '5. Landmark Space Science, Planetary & Human Spaceflight Missions',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'sp-p7',
          text: 'ISRO has achieved remarkable cost-effectiveness in planetary exploration, space astronomy, and orbital docking technologies:',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'isro-missions-timeline',
          title: 'Milestone Timeline of India’s Space Exploration & Capabilities',
          items: [
            {
              yearOrPeriod: '1975 / 1980',
              event: 'Aryabhata (1975) & SLV-3 / Rohini (1980)',
              significance: 'India’s first satellite (Soviet launch) followed by first indigenous orbital launch from Sriharikota.',
            },
            {
              yearOrPeriod: '2008 / 2013',
              event: 'Chandrayaan-1 (2008) & Mars Orbiter Mission — Mangalyaan (2013)',
              significance: 'Chandrayaan-1’s M3 payload confirmed lunar water/hydroxyl molecules; MOM made India the first nation to enter Martian orbit on maiden attempt.',
            },
            {
              yearOrPeriod: '2015 / 2019',
              event: 'AstroSat (2015) & Chandrayaan-2 (2019)',
              significance: 'AstroSat launched India’s first multi-wavelength space observatory; Chandrayaan-2 Orbiter continues high-res lunar mapping despite Vikram hard landing.',
            },
            {
              yearOrPeriod: '2023',
              event: 'Chandrayaan-3 (Aug 2023) & Aditya-L1 (Sep 2023)',
              significance: 'Vikram lander & Pragyan rover achieved historic lunar south-pole soft landing (Shiv Shakti Point) confirming sulphur/plasma; Aditya-L1 reached L1 halo orbit.',
            },
            {
              yearOrPeriod: '2024–2025',
              event: 'XPoSat (2024) & SpaDeX (Dec 2024–Jan 2025)',
              significance: 'XPoSat made India 2nd nation (after NASA IXPE) with an X-ray polarimetry satellite; SpaDeX demonstrated autonomous orbital docking—critical for Chandrayaan-4 & space station.',
            },
            {
              yearOrPeriod: 'Upcoming',
              event: 'Gaganyaan, Bharatiya Antariksh Station (BAS) & Chandrayaan-4',
              significance: 'Gaganyaan targets 3-day crewed ~400 km LEO flight (Vyommitra uncrewed flights first); BAS first module planned by 2028 (complete 2035); Indian lunar landing by 2040.',
            },
          ],
        },
      ],
    },
    {
      id: 'sp-policy-commercial',
      heading: '6. Indian Space Policy 2023 & Commercial Space Ecosystem',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'sp-p8',
          text: 'Historically, India’s space sector was state-monopolized. To capture a larger share of the global space economy (currently ~2%), the Indian Space Policy 2023 opened end-to-end satellite, launcher, and downstream data activities to Non-Government Entities (NGEs, e.g., Skyroot Aerospace’s Vikram-S, Agnikul Cosmos’s Agnibaan 3D-printed semi-cryo suborbital flight, Pixxel hyperspectral sats):',
        },
      ],
      bulletPoints: [
        'ISRO: Refocuses purely on advanced R&D, next-gen propulsion, planetary exploration, and human spaceflight (shedding routine manufacturing).',
        'IN-SPACe (Indian National Space Promotion and Authorization Centre, HQ Ahmedabad): Autonomous single-window nodal agency authorizing NGE launches, sharing ISRO test facilities, and regulating space debris.',
        'NSIL (NewSpace India Limited, CPSE under DoS): Commercial arm owning/operating operational satellites and rockets (PSLV/SSLV/LVM3 commercial contracts and technology transfer to industry consortia like HAL–L&T PSLVs).',
        'FDI Liberalization (2024): Up to 100% automatic FDI for satellite component/system manufacturing; up to 74% automatic for satellite manufacturing/operation; up to 49% automatic for launch vehicles and spaceports (second spaceport under development at Kulasekarapattinam, Tamil Nadu, ideal for southward polar SSLV launches without dog-leg manoeuvre around Sri Lanka).',
      ],
    },
    {
      id: 'sp-challenges',
      heading: '7. Emerging Space Challenges: Debris, Kessler Syndrome & Spectrum',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'sp-p9',
          text: 'Rapid proliferation of LEO mega-constellations intensifies Space Debris collision hazards and risks triggering the Kessler Syndrome (cascading orbital debris chain reaction). India’s NETRA (Network for Space Object Tracking and Analysis) tracks debris alongside ISRO’s Zero Debris Mission commitments (passivating spent upper stages and controlled de-orbiting). Further challenges include absence of a comprehensive domestic Space Activities Act for third-party liability indemnification under the 1972 UN Liability Convention, and limited heavy-lift (>10 tonne GTO) launch capacity until NGLV matures.',
        },
      ],
    },
    {
      id: 'sp-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'sp-p10',
          text: 'Essential space science and ISRO facts for rapid review:',
        },
      ],
      bulletPoints: [
        'GEO = 35,786 km equatorial (telecom/weather); SSO = 600–800 km near-polar (Earth observation); L1 = ~1.5M km sunward (Aditya-L1).',
        'PSLV = 4-stage (S-L-S-L); LVM3 = 2×S200 + L110 + C25 (LH₂ + LOX cryogenic); SSLV = 3 solid + liquid VTM (~500 kg LEO).',
        'NavIC = 7-satellite regional PNT (3 GEO + 4 GSO, India + 1,500 km, L1/L5/S bands); GAGAN = aviation SBAS.',
        'Chandrayaan-3 = Aug 23, 2023 (National Space Day, Shiv Shakti Point); SpaDeX = autonomous orbital docking; XPoSat = X-ray polarimetry.',
        'Space Triad: ISRO (R&D) + IN-SPACe (regulator/promoter for private NGEs) + NSIL (commercial PSU). Kulasekarapattinam = 2nd spaceport for polar SSLVs.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-sp-isro',
      title: 'Launchers, Spacecraft Missions & Space Situational Awareness (NETRA)',
      institution: 'Indian Space Research Organisation (ISRO), Department of Space',
      chapterOrDocument: 'PSLV, GSLV, LVM3, SSLV, Chandrayaan-3, Aditya-L1, XPoSat, SpaDeX & NavIC Profiles',
      url: 'https://www.isro.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sp-policy',
      title: 'Indian Space Policy – 2023',
      institution: 'Department of Space / IN-SPACe, Government of India',
      chapterOrDocument: 'Roles & Responsibilities of ISRO, IN-SPACe, NSIL & NGEs',
      url: 'https://www.inspace.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sci-sp-1',
      topicId: 'sci-space-isro',
      subjectId: 'science-technology',
      question:
        'Why are Earth observation satellites such as India’s Resourcesat and Cartosat typically placed in Sun-Synchronous Polar Orbits (SSO) rather than Geostationary Orbits?',
      options: [
        'SSO keeps the satellite fixed over one single point on the Equator.',
        'SSO passes over regions at a consistent local solar time and low altitude, enabling high-resolution imaging under uniform illumination.',
        'SSO requires zero propellant to reach from Sriharikota.',
        'GEO satellites cannot carry optical cameras due to vacuum.',
      ],
      correctIndex: 1,
      explanation:
        'A low-altitude (~600–800 km) Sun-Synchronous Orbit precesses roughly 1° per day to match Earth’s orbit around the Sun, giving consistent sun angles and shadow lengths for comparing multi-date satellite imagery.',
      incorrectOptionExplanations: {
        0: 'Remaining fixed over one equatorial longitude is the defining feature of Geostationary Orbit (GEO), not SSO.',
        2: 'Reaching polar SSO from Sriharikota actually requires substantial propellant and a dog-leg avoidance manoeuvre around Sri Lanka.',
        3: 'GEO satellites routinely carry optical/IR imagers (such as INSAT-3DS weather cameras), though spatial resolution is lower from 35,786 km.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-sp-2',
      topicId: 'sci-space-isro',
      subjectId: 'science-technology',
      question:
        'What propellant combination is utilized in the C25 cryogenic upper stage of ISRO’s LVM3 launch vehicle?',
      options: [
        'Solid Hydroxyl-Terminated Polybutadiene (HTPB)',
        'Unsymmetrical Dimethylhydrazine (UDMH) and Nitrogen Tetroxide',
        'Liquid Hydrogen (LH₂) and Liquid Oxygen (LOX)',
        'Liquid Methane and Compressed Helium',
      ],
      correctIndex: 2,
      explanation:
        'Cryogenic rocket stages burn super-cooled Liquid Hydrogen (−253°C) as fuel and Liquid Oxygen (−183°C) as oxidizer, maximizing specific impulse.',
      incorrectOptionExplanations: {
        0: 'HTPB is the solid propellant binder used in S200 strap-on boosters and PSLV stages 1 & 3.',
        1: 'UH25/UDMH and N₂O₄ are hypergolic storable liquid propellants used in the L110 Vikas core stage.',
        3: 'Liquid methane + LOX is methalox propulsion planned for reusable NGLV stages, not C25.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-sp-3',
      topicId: 'sci-space-isro',
      subjectId: 'science-technology',
      question:
        'Where is ISRO’s Aditya-L1 solar observatory stationed to maintain an unobstructed view of the Sun?',
      options: [
        'Geostationary Orbit at 35,786 km',
        'Halo orbit around the Sun–Earth Lagrange Point L1 (~1.5 million km from Earth)',
        'Lunar polar orbit',
        'Lagrange Point L2 beyond the Moon on Earth’s night side',
      ],
      correctIndex: 1,
      explanation:
        'L1 lies between Earth and the Sun (~1% of the Earth–Sun distance), allowing Aditya-L1 to observe the solar corona, chromosphere, and solar wind continuously without Earth occultation.',
      incorrectOptionExplanations: {
        0: 'A GEO satellite periodically enters Earth’s shadow during equinox eclipses.',
        2: 'Lunar polar orbit is used by lunar missions like Chandrayaan-2/3.',
        3: 'L2 lies on Earth’s anti-sunward night side (used by JWST), shielded from the Sun.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-sp-4',
      topicId: 'sci-space-isro',
      subjectId: 'science-technology',
      question:
        'Under the Indian Space Policy 2023, what is the distinct institutional mandate of IN-SPACe compared to NSIL?',
      options: [
        'IN-SPACe manufactures PSLV rockets exclusively, whereas NSIL regulates private startups.',
        'IN-SPACe serves as the autonomous single-window promoter and regulator authorizing private Non-Government Entities (NGEs), whereas NSIL is the commercial PSU arm owning/operating space assets and executing commercial contracts.',
        'Both IN-SPACe and NSIL are private venture capital funds outside the Department of Space.',
        'IN-SPACe operates only NavIC military encryption.',
      ],
      correctIndex: 1,
      explanation:
        'Indian Space Policy 2023 separates roles clearly: ISRO focuses on R&D; IN-SPACe acts as single-window regulatory/promotional interface for NGEs; and NSIL acts as the commercial CPSE arm.',
      incorrectOptionExplanations: {
        0: 'That reverses their roles—NSIL contracts commercial PSLV manufacturing, while IN-SPACe authorizes and promotes NGEs.',
        2: 'Both operate under the Department of Space framework (IN-SPACe as an autonomous agency, NSIL as a CPSE).',
        3: 'NavIC encryption is managed by ISRO/defence agencies, not IN-SPACe.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-sp-5',
      topicId: 'sci-space-isro',
      subjectId: 'science-technology',
      question:
        'Why is India developing its second satellite launchport at Kulasekarapattinam (Tamil Nadu) specifically for small polar launches like SSLV?',
      options: [
        'Because Sriharikota cannot launch rockets eastward into GEO.',
        'Because southward polar launches from Kulasekarapattinam have a direct trajectory over the Indian Ocean without executing a fuel-expensive dog-leg manoeuvre around Sri Lanka.',
        'Because Kulasekarapattinam lies exactly on the Equator (0° latitude).',
        'Because SSLV uses nuclear thermal propulsion requiring coastal cooling.',
      ],
      correctIndex: 1,
      explanation:
        'Polar launches from Sriharikota must dog-leg eastward around Sri Lankan landmass to avoid flying over populated territory, penalizing small rockets like SSLV; Kulasekarapattinam provides an unobstructed southward maritime corridor.',
      incorrectOptionExplanations: {
        0: 'Sriharikota excels at eastward equatorial/GTO launches.',
        2: 'Kulasekarapattinam lies near ~8.4°N latitude, not 0°.',
        3: 'SSLV uses three solid stages and a liquid VTM, not nuclear propulsion.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
