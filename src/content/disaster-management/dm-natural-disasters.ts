import type { StudyTopic } from '../../types/content';

export const dmNaturalDisasters: StudyTopic = {
  id: 'dm-natural-disasters',
  subjectId: 'disaster-management',
  unitId: 'dm-u1',
  unitTitle: 'Hazards, Mitigation & Institutional Framework',
  chapterId: 'dm-c1',
  chapterTitle: 'Natural Disasters: Earthquakes, Floods, Cyclones & Landslides',
  title: 'Natural Hazards in India: Earthquakes, Floods, Cyclones, Landslides & GLOFs',
  description:
    'Comprehensive textbook analysis of India’s multi-hazard vulnerability profile: BIS seismic zoning (Zones II–V) and earthquake-resistant codes, riverine/urban floods and flash floods, tropical cyclone dynamics and IMD colour-coded warnings, Himalayan/Western Ghats landslides, Glacial Lake Outburst Floods (GLOFs), tsunamis, droughts, and NDMA hazard-specific mitigation guidelines.',
  syllabusMapping: ['upsc-gs3-dm-ndma'],
  examTags: ['UPSC Mains GS III'],
  difficulty: 'foundation',
  estimatedMinutes: 45,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'geography',
      rationale: 'Plate tectonics (Indian–Eurasian convergence), Himalayan orogeny, monsoon variability, tropical cyclogenesis, and drainage basins.',
    },
    {
      subjectId: 'environment',
      rationale: 'Wetland encroachment, mangrove bio-shields, ecological carrying capacity of Himalayas/Western Ghats, and climate-amplified extreme weather.',
    },
    {
      subjectId: 'governance',
      rationale: 'Urban local body building bylaws, sponge city planning, and flood-plain zoning enforcement.',
    },
  ],
  importantFacts: [
    'According to NDMA and Building Materials and Technology Promotion Council (BMTPC) vulnerability atlases, approximately 58.6% of India’s landmass is prone to earthquakes of moderate to very high intensity, ~12% (~40 million hectares) to floods and river erosion, and ~5,700 km of its 7,516 km coastline to cyclones and tsunamis.',
    'The Bureau of Indian Standards (BIS IS 1893) divides India into four seismic zones—Zone II (Low), Zone III (Moderate), Zone IV (Severe), and Zone V (Very Severe); Zone I was merged into Zone II in 2002.',
    'The Central Water Commission (CWC) serves as India’s nodal agency for flood forecasting across major river basins, while the India Meteorological Department (IMD) acts as the Regional Specialized Meteorological Centre (RSMC) for tropical cyclones over the North Indian Ocean.',
    'The Indian National Centre for Ocean Information Services (INCOIS), Hyderabad operates the Indian Tsunami Early Warning System (ITEWS) established after the 2004 Indian Ocean Tsunami.',
    'The Geological Survey of India (GSI) is the nodal agency for landslide hazard zonation and operates the National Landslide Forecasting Centre (NLFC), while NDMA has issued dedicated Guidelines for Landslides, Urban Floods (2010), Cyclones, Earthquakes, and Glacial Lake Outburst Floods (GLOFs).',
    'Under the Manual for Drought Management (Ministry of Agriculture & Farmers Welfare), drought declaration relies on mandatory and impact indicators—standardized precipitation, soil moisture, NDVI vegetation anomalies, and reservoir storage—distinguishing meteorological, hydrological, and agricultural droughts.',
  ],
  sections: [
    {
      id: 'dm-nat-intro',
      heading: '1. India’s Multi-Hazard Vulnerability Profile',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'dm-nat-p1',
          text: 'Disaster risk is a function of Hazard × Exposure × Vulnerability ÷ Coping Capacity (R = H × E × V / C). While natural hazards stem from geophysical or hydrometeorological processes, disasters occur only when hazards intersect exposed, vulnerable human settlements and fragile infrastructure.',
          keyPoint: true,
        },
        {
          id: 'dm-nat-p2',
          text: 'India’s unique geo-climatic configuration—an active northward-colliding tectonic plate, the world’s youngest folded mountain range (Himalayas), monsoonal river basins fed by glacial melt and intense rainfall, a long cyclone-exposed coastline, and arid/semi-arid interiors—places nearly 85% of the country’s geographical area under single or multiple natural hazards. Climate change increasingly acts as a threat multiplier, driving rapid cyclone intensification, cloudbursts, urban heatwaves, and Himalayan glacial instability.',
        },
      ],
    },
    {
      id: 'dm-nat-earthquakes',
      heading: '2. Earthquakes & Seismic Zoning Architecture',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'dm-nat-p3',
          text: 'India’s seismic hazard arises primarily from the ongoing continental collision of the Indian Plate with the Eurasian Plate at ~4–5 cm/year along the Main Himalayan Thrust, alongside intraplate fault zones in Peninsular India (e.g., Kutch/Allah Bund fault, Narmada–Son lineament, Koyna-Warna reservoir-induced seismicity). Historical catastrophes—Assam (1897, 1950), Kangra (1905), Bihar–Nepal (1934), Latur (1993), and Bhuj (2001)—demonstrate that non-engineered masonry and unreinforced concrete buildings cause the vast majority of fatalities.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'bis-seismic-zones-table',
            caption: 'BIS Seismic Zoning of India (IS 1893:2016) & Key Coverage',
            headers: ['Seismic Zone', 'Intensity Risk (MSK Scale)', 'Zone Factor (Z)', 'Major Geographical Coverage'],
            rows: [
              [
                'Zone V (Very Severe)',
                'IX and above',
                '0.36',
                'Entire North-East India, Jammu & Kashmir, Ladakh, Himachal Pradesh, Uttarakhand, Rann of Kutch (Gujarat), parts of North Bihar, Andaman & Nicobar Islands',
              ],
              [
                'Zone IV (Severe)',
                'VIII',
                '0.24',
                'Remaining parts of J&K, Ladakh, HP, Delhi–NCR, Sikkim, northern Uttar Pradesh, Bihar, West Bengal, parts of Gujarat and Maharashtra (Koyna/Latur belt)',
              ],
              [
                'Zone III (Moderate)',
                'VII',
                '0.16',
                'Kerala, Goa, Lakshadweep, remaining plains of UP, Gujarat, West Bengal, Punjab, Rajasthan, MP, Odisha, Andhra Pradesh, Tamil Nadu, Telangana, Karnataka',
              ],
              [
                'Zone II (Low)',
                'VI and below',
                '0.10',
                'Stable shield interiors of Peninsular India (Deccan Plateau core, parts of Karnataka, Telangana, MP, Chhattisgarh, Rajasthan)',
              ],
            ],
          },
        },
      ],
      bulletPoints: [
        'NDMA Seismic Guidelines (6 Pillars): Strict enforcement of BIS earthquake-resistant design codes (IS 1893, IS 4326, IS 13920 ductile detailing) in urban municipal bylaws; seismic retrofitting of lifeline structures (hospitals, schools, bridges, fire stations); licensing of structural engineers; techno-legal regime audits; and earthquake early-warning telemetry.',
        'Tsunami Preparedness: Triggered by undersea megathrust earthquakes (like the 2004 Sumatra M9.1 event), tsunamis are monitored 24×7 by INCOIS (Hyderabad) using Bottom Pressure Recorders (BPRs), tide gauges, and seismic networks—issuing bulletins in under 10 minutes.',
      ],
    },
    {
      id: 'dm-nat-floods',
      heading: '3. Riverine Floods, Urban Floods & Glacial Lake Outburst Floods (GLOFs)',
      kind: 'classification',
      paragraphs: [
        {
          id: 'dm-nat-p4',
          text: 'Floods account for the largest annual share of economic and livelihood losses in India. Around 40 million hectares are flood-prone, concentrated in the Brahmaputra–Barak valley, the Ganga–Kosi–Gandak plains, and coastal deltas (Mahanadi, Godavari, Krishna, Cauvery).',
        },
      ],
      subtopics: [
        {
          id: 'dm-nat-sub1',
          heading: 'A. Riverine & Flash Floods',
          paragraphs: [
            {
              id: 'dm-nat-p5',
              text: 'Driven by high sediment loads from the young Himalayas, river meandering/avulsion (e.g., Kosi), synchronized intense monsoon spells, and reservoir releases. NDMA’s Flood Management Guidelines emphasize structural measures (embankments, detention basins, channel desilting) alongside non-structural measures—especially Flood Plain Zoning (demarcating prohibitive, restrictive, and warning zones along riverbeds), CWC real-time telemetry, and basin-level reservoir rule-curves.',
            },
          ],
        },
        {
          id: 'dm-nat-sub2',
          heading: 'B. Urban Floods (NDMA 2010 Distinct Category)',
          paragraphs: [
            {
              id: 'dm-nat-p6',
              text: 'Recognizing that urban flooding (Mumbai 2005, Chennai 2015, Bengaluru 2022) has distinct causes from rural river floods, NDMA issued separate Urban Flood Guidelines (2010). Key drivers include concretization reducing infiltration, encroachment over wetlands/lakes and storm-water drains, "heat-island" amplified convective downpours, and solid waste choking culverts. Mitigation relies on "Sponge City" design (permeable pavements, bioswales, lake rejuvenation), separate storm-water and sewage networks, and Urban Local Body (ULB) Doppler radar early warning.',
            },
          ],
        },
        {
          id: 'dm-nat-sub3',
          heading: 'C. Glacial Lake Outburst Floods (GLOFs)',
          paragraphs: [
            {
              id: 'dm-nat-p7',
              text: 'Accelerating Himalayan glacier retreat forms unstable moraine-dammed glacial lakes. Triggered by ice/rock avalanches, cloudbursts, or earthquakes (as seen in Kedarnath 2013 and South Lhonak Lake, Sikkim 2023), moraine breaches unleash catastrophic sediment-laden debris flows down steep valleys, destroying hydropower dams and bridges. NDMA’s GLOF Guidelines mandate satellite monitoring (NRSC/ISRO), bathymetric lake mapping, controlled lake-level lowering (siphoning/channels), and downstream Early Warning Systems.',
            },
          ],
        },
      ],
    },
    {
      id: 'dm-nat-cyclones',
      heading: '4. Tropical Cyclones, Storm Surges & Early Warning Systems',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'dm-nat-p8',
          text: 'The North Indian Ocean (Bay of Bengal and Arabian Sea) accounts for ~7% of global tropical cyclones, yet experiences disproportionate casualties because shallow bathymetry, funnel-shaped coastlines (Odisha, West Bengal, Bangladesh, Andhra Pradesh), and high coastal population density amplify storm surges. While Bay of Bengal historically generates ~4× more cyclones than the Arabian Sea due to warmer SSTs and remnant Pacific typhoons, Arabian Sea rapid intensification has increased markedly in recent decades.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'imd-cyclone-warning-stages',
          title: 'IMD’s Four-Stage Tropical Cyclone Warning System & Colour Codes',
          steps: [
            { step: 1, title: 'Stage 1: Pre-Cyclone Watch (72 hrs prior)', detail: 'Issued 72 hours before expected adverse weather when a depression forms with potential to intensify; alerts State Disaster Managers.' },
            { step: 2, title: 'Stage 2: Cyclone Alert — Yellow (48 hrs prior)', detail: 'Issued 48 hours before commencement of gale winds/heavy rain; coastal fishermen advised not to venture out; shelter readiness begins.' },
            { step: 3, title: 'Stage 3: Cyclone Warning — Orange (24 hrs prior)', detail: 'Issued 24 hours prior specifying likely landfall point, wind speed, and storm surge height; mass evacuation of low-lying coastal zones.' },
            { step: 4, title: 'Stage 4: Post-Landfall Outlook — Red (12 hrs prior & landfall)', detail: 'Issued 12 hours before landfall and maintained after landfall to warn interior districts of gale winds, flooding, and structural damage.' },
          ],
        },
      ],
      bulletPoints: [
        'National Cyclone Risk Mitigation Project (NCRMP): Implemented by NDMA with World Bank support across coastal States/UTs—building multi-purpose cyclone shelters (MPS), underground power cabling, saline embankments, and last-mile early warning dissemination towers.',
        'Success Story ("Zero Casualty" Doctrine): Since the 1999 Odisha Super Cyclone (>10,000 deaths), precision IMD track forecasting, Odisha State Disaster Management Authority (OSDMA) shelters, and automated mass evacuation reduced deaths during Phailin (2013), Fani (2019), Amphan (2020), and Biparjoy (2023) to double/single digits.',
      ],
    },
    {
      id: 'dm-nat-landslides-drought',
      heading: '5. Landslides, Heatwaves & Drought Management',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'dm-nat-p9',
          text: 'Around 12.6% of India’s landmass (excluding snow-covered areas) is susceptible to landslides—concentrated in the Himalayas (young sedimentary/fractured rocks, steep slopes, tectonic seismicity) and the Western Ghats/Nilgiris (deep weathered regolith saturated by intense monsoon rain). Anthropogenic triggers—unscientific hill-cutting for wide highways, improper drainage, slope toe-excavation, and unregulated multi-storey construction (highlighted by Joshimath subsidence and Himalayan tunnel/highway failures)—convert moderate slopes into high-risk zones.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'landslide-drought-heatwave-table',
            caption: 'Hazard Characteristics, Nodal Agencies & Mitigation Measures',
            headers: ['Hazard', 'Primary Drivers / Zones', 'Nodal Scientific / Technical Agency', 'Key NDMA / Policy Mitigation Measures'],
            rows: [
              [
                'Landslides & Land Subsidence',
                'Himalayas, NE India, Western Ghats; intense rain, earthquakes, unscientific slope cutting',
                'Geological Survey of India (GSI) & National Landslide Forecasting Centre',
                '1:10,000 micro-zonation, bio-engineering/soil nailing, retaining walls, subsurface drainage, strict hill-town carrying capacity norms',
              ],
              [
                'Drought (Meteorological, Hydrological, Agricultural)',
                'Arid/semi-arid belts (Marathwada, Vidarbha, Bundelkhand, Rayalaseema, W. Rajasthan)',
                'IMD, CWC, Mahalanobis National Crop Forecast Centre (MNCFC)',
                'Manual for Drought Management (2016/2020): micro-irrigation, watershed development (PMKSY), drought-tolerant crops, MGNREGS water assets',
              ],
              [
                'Heatwaves & Cold Waves',
                'NW/Central/Coastal India (March–June); urban heat island effect, high wet-bulb temperatures',
                'IMD & NDMA',
                'Heat Action Plans (Ahmedabad model): cool roofs, staggered outdoor work hours, ORS/cooling shelters, heat-health early alerts',
              ],
            ],
          },
        },
      ],
      callout: {
        title: 'Heatwave Criteria (IMD)',
        body: 'IMD declares a heatwave when maximum temperature reaches at least 40°C in plains (30°C in hills, 37°C in coastal stations) and departure from normal is 4.5°C–6.4°C (Severe Heatwave >6.4°C), OR when actual maximum temperature reaches ≥45°C (≥47°C Severe) regardless of normal.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'dm-nat-agencies',
      heading: '6. Scientific Early Warning & Hazard-Mapping Agencies',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'dm-nat-p10a',
          text: 'Effective natural disaster mitigation depends on specialized scientific institutions that continuously monitor atmospheric, hydrological, oceanic, and geological parameters and translate forecasts into actionable district-level alerts via Common Alerting Protocol (CAP) systems.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'India Meteorological Department (IMD): Nodal agency for cyclones (North Indian Ocean RSMC), heavy rainfall, heatwaves, cold waves, and Doppler Weather Radar networks.',
        'Central Water Commission (CWC): Nodal authority for riverine flood forecasting across major inter-state river basins and real-time reservoir inflow telemetry.',
        'INCOIS (Hyderabad): Operates the 24×7 Indian Tsunami Early Warning System (ITEWS) and storm-surge/coastal inundation advisories.',
        'Geological Survey of India (GSI) & National Landslide Forecasting Centre: Conducts 1:50,000 and 1:10,000 landslide susceptibility mapping and regional early warning.',
        'BMTPC (Building Materials and Technology Promotion Council): Publishes the Vulnerability Atlas of India mapping district-level earthquake, wind/cyclone, flood, and landslide risks to guide BIS-compliant housing.',
      ],
    },
    {
      id: 'dm-nat-challenges',
      heading: '7. Systemic Gaps in Natural Disaster Mitigation & Way Forward',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'dm-nat-p10',
          text: 'While India has achieved world-class excellence in cyclone early warning and post-disaster rescue, structural mitigation and land-use enforcement remain weak links.',
        },
      ],
      bulletPoints: [
        'Weak Enforcement of Techno-Legal Regimes: Municipal bylaws rarely enforce BIS seismic codes or Flood Plain Zoning; only a handful of States have enacted and strictly enforced Flood Plain Zoning legislation.',
        'Carrying Capacity Ignorance in Fragile Mountains: Unregulated tourism, hydropower cascades, and vertical slope-cutting in Himalayan towns ignore geological carrying capacity and subsurface drainage.',
        'Slow-Onset & Compound Hazards: Multi-year droughts, coastal erosion, saline ingress, and extreme heatwaves receive less immediate political visibility than sudden-onset disasters despite causing chronic agrarian distress and productivity loss.',
        'Last-Mile & Inclusive Warning Gaps: Early warnings often fail to reach persons with disabilities, linguistic minorities, migrant workers, and remote highland pastoralists.',
        'Way Forward: Incentivize State enforcement of Flood Plain Zoning and seismic retrofitting via Finance Commission mitigation grants (15th FC allocated dedicated National/State Disaster Mitigation Funds); expand Nature-based Solutions (mangrove MISHTI shelters, urban wetlands); and mandate geological impact assessments for all Himalayan infrastructure.',
      ],
    },
    {
      id: 'dm-nat-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'dm-nat-p11',
          text: 'India’s natural hazard landscape spans four BIS seismic zones (II–V, ~58.6% area vulnerable), floodplains (~40 million ha monitored by CWC, plus distinct urban flood and Himalayan GLOF threats), cyclone-prone coasts (~5,700 km under IMD’s 4-stage colour warning and NCRMP), and GSI-monitored landslide corridors. Bridging the gap between world-class early warning (IMD, INCOIS, CWC) and ground-level risk reduction requires enforcing building codes, floodplain zoning, sponge-city drainage, and mountain carrying-capacity limits.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-dm-ndma-guidelines',
      title: 'NDMA Hazard-Specific Guidelines (Earthquakes, Floods, Urban Floods, Cyclones, Landslides, GLOFs & Heatwaves)',
      institution: 'National Disaster Management Authority (NDMA), Government of India',
      chapterOrDocument: 'National Disaster Management Plan (NDMP 2019) & Hazard Guidelines',
      url: 'https://ndma.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-dm-imd-cwc',
      title: 'Cyclone Warning SOP, Heatwave Criteria & Flood Forecasting Network',
      institution: 'India Meteorological Department (IMD) / Central Water Commission (CWC)',
      chapterOrDocument: 'Standard Operating Procedures for Early Warning Dissemination',
      url: 'https://mausam.imd.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-dm-incois-gsi',
      title: 'Indian Tsunami Early Warning System (ITEWS) & National Landslide Susceptibility Mapping',
      institution: 'INCOIS (Ministry of Earth Sciences) / Geological Survey of India (GSI)',
      chapterOrDocument: 'Tsunami Advisory Bulletins & Landslide Hazard Zonation',
      url: 'https://incois.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-dm-nat-1',
      topicId: 'dm-natural-disasters',
      subjectId: 'disaster-management',
      question:
        'According to the Bureau of Indian Standards (BIS IS 1893) seismic zoning map of India, which of the following regions falls entirely or predominantly within Seismic Zone V (Very Severe)?',
      options: [
        'Deccan Plateau core of Karnataka and Telangana',
        'North-East India, Uttarakhand, Himachal Pradesh, Rann of Kutch, and Andaman & Nicobar Islands',
        'Coastal Tamil Nadu and Puducherry',
        'Western Rajasthan desert interior excluding Kutch',
      ],
      correctIndex: 1,
      explanation:
        'Seismic Zone V (Zone Factor 0.36, MSK IX and above) covers the entire North-East, Jammu & Kashmir, Ladakh, Himachal Pradesh, Uttarakhand, Rann of Kutch (Gujarat), parts of North Bihar, and Andaman & Nicobar Islands.',
      incorrectOptionExplanations: {
        0: 'The stable Peninsular shield core of Karnataka and Telangana largely falls under Seismic Zone II (Low).',
        2: 'Coastal Tamil Nadu and Puducherry fall predominantly in Zone II/III, not Zone V.',
        3: 'Interior Western Rajasthan falls largely in Zones II and III.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-nat-2',
      topicId: 'dm-natural-disasters',
      subjectId: 'disaster-management',
      question:
        'Which scientific institution operates India’s 24×7 Indian Tsunami Early Warning System (ITEWS) established following the 2004 Indian Ocean Tsunami?',
      options: [
        'Central Water Commission (CWC), New Delhi',
        'Indian National Centre for Ocean Information Services (INCOIS), Hyderabad',
        'Geological Survey of India (GSI), Kolkata',
        'National Remote Sensing Centre (NRSC), Hyderabad',
      ],
      correctIndex: 1,
      explanation:
        'INCOIS (under the Ministry of Earth Sciences, Hyderabad) operates ITEWS using real-time seismic stations, Bottom Pressure Recorders (BPRs), and coastal tide gauges to issue tsunami advisories across the Indian Ocean.',
      incorrectOptionExplanations: {
        0: 'CWC is the nodal agency for riverine flood forecasting and reservoir telemetry.',
        2: 'GSI is the nodal agency for landslide hazard zonation and geological mapping.',
        3: 'NRSC provides satellite remote sensing support (e.g., glacial lake and flood inundation mapping), not the primary tsunami warning centre.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-nat-3',
      topicId: 'dm-natural-disasters',
      subjectId: 'disaster-management',
      question:
        'In IMD’s four-stage Tropical Cyclone Warning System, what do Stage 2 (Yellow) and Stage 3 (Orange) correspond to in terms of lead time before adverse weather/landfall?',
      options: [
        '72 hours and 12 hours prior, respectively',
        '48 hours (Cyclone Alert — Yellow) and 24 hours (Cyclone Warning — Orange) prior, respectively',
        '96 hours and 72 hours prior, respectively',
        '12 hours and 6 hours prior, respectively',
      ],
      correctIndex: 1,
      explanation:
        'IMD’s 4-stage system consists of Pre-Cyclone Watch (72 hrs), Cyclone Alert — Yellow (48 hrs), Cyclone Warning — Orange (24 hrs), and Post-Landfall Outlook — Red (12 hrs prior and after landfall).',
      incorrectOptionExplanations: {
        0: '72 hours is Pre-Cyclone Watch (Stage 1), and 12 hours is Post-Landfall Outlook (Stage 4).',
        2: 'IMD uses 72, 48, 24, and 12-hour thresholds for its four stages.',
        3: '12 hours corresponds to Stage 4 (Red).',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-nat-4',
      topicId: 'dm-natural-disasters',
      subjectId: 'disaster-management',
      question:
        'Why did NDMA issue Urban Flood Management Guidelines (2010) separately from general riverine Flood Management Guidelines?',
      options: [
        'Because urban floods occur exclusively in Himalayan mountain valleys.',
        'Because urban floods result from high-intensity local rainfall colliding with concretized impermeable surfaces, encroached wetlands/lakes, choked storm-water drains, and urban heat islands—often occurring independently of river bank overflow.',
        'Because the Disaster Management Act, 2005 excludes cities from SDMA jurisdiction.',
        'Because urban floods are classified as nuclear emergencies under the Atomic Energy Act.',
      ],
      correctIndex: 1,
      explanation:
        'Urban flooding has distinct hydrological dynamics driven by impervious concrete surfaces, loss of urban waterbodies/sponges, clogged drainage, and localized convective rainfall, requiring ULB-level storm-water master plans and Sponge City design.',
      incorrectOptionExplanations: {
        0: 'Urban floods affect coastal, deltaic, and inland metros (Mumbai, Chennai, Bengaluru, Gurugram) nationwide.',
        2: 'DM Act 2005 covers all districts and municipalities via DDMAs and ULBs.',
        3: 'Urban floods are hydrometeorological, not radiological.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-nat-5',
      topicId: 'dm-natural-disasters',
      subjectId: 'disaster-management',
      question:
        'Which factor primarily triggers catastrophic Glacial Lake Outburst Floods (GLOFs) in the Indian Himalayan Region?',
      options: [
        'Tectonic subduction along the Andaman Trench',
        'Breach of unstable natural moraine or ice dams holding meltwater lakes, often triggered by ice/rock avalanches, cloudbursts, or seismic tremors',
        'Saline water intrusion into coastal aquifers',
        'El Niño-induced suppression of winter western disturbances',
      ],
      correctIndex: 1,
      explanation:
        'Retreating glaciers leave behind meltwater lakes dammed by loose glacial moraine debris. When avalanches, intense cloudbursts, or earthquakes destabilize or overtop the moraine dam, massive flash floods and debris flows surge downstream.',
      incorrectOptionExplanations: {
        0: 'The Andaman Trench causes tsunamis and earthquakes in the Bay of Bengal, not Himalayan GLOFs.',
        2: 'Saline intrusion is a coastal groundwater degradation issue.',
        3: 'GLOFs are triggered by acute destabilization/excess water input rather than dry winter suppression.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
