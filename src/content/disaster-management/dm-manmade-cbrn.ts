import type { StudyTopic } from '../../types/content';

export const dmManmadeCbrn: StudyTopic = {
  id: 'dm-manmade-cbrn',
  subjectId: 'disaster-management',
  unitId: 'dm-u1',
  unitTitle: 'Hazards, Mitigation & Institutional Framework',
  chapterId: 'dm-c2',
  chapterTitle: 'Man-Made & CBRN Disasters',
  title: 'Man-Made, Industrial & CBRN (Chemical, Biological, Radiological, Nuclear) Disasters',
  description:
    'Comprehensive study of anthropogenic and technological hazards: Chemical, Biological, Radiological, and Nuclear (CBRN) threat taxonomy, lessons from the 1984 Bhopal Gas Tragedy and 2020 Vizag Styrene leak, statutory regime (Environment Protection Act 1986, MSIHC Rules 1989, Public Liability Insurance Act 1991, Atomic Energy Act 1962, CLND Act 2010), stampedes, mine/tunnel and fire safety, and NDRF/AERB/BARC CBRN response protocols.',
  syllabusMapping: ['upsc-gs3-dm-ndma'],
  examTags: ['UPSC Mains GS III'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'environment',
      rationale: 'Environment (Protection) Act 1986, Hazardous Waste Rules, EIA industrial siting norms, and absolute liability principle.',
    },
    {
      subjectId: 'science-technology',
      rationale: 'Radioisotopes, nuclear reactor safety, biological containment (BSL-3/4), and chemical hazard toxicology.',
    },
    {
      subjectId: 'internal-security',
      rationale: 'CBRN terrorism, dirty bombs (RDD), cyber-physical sabotage of industrial SCADA/chemical plants, and biosecurity.',
    },
  ],
  importantFacts: [
    'The 1984 Bhopal Gas Tragedy (leak of ~40 tonnes of Methyl Isocyanate — MIC from Union Carbide India Ltd) prompted India’s foundational industrial safety laws: the Environment (Protection) Act, 1986, the Manufacture, Storage and Import of Hazardous Chemical (MSIHC) Rules, 1989, the Factories Act amendments (1987), and the Public Liability Insurance Act, 1991.',
    'In M.C. Mehta v. Union of India (1987, Oleum Gas Leak case), the Supreme Court established the "Absolute Liability" doctrine, holding hazardous enterprises strictly and unconditionally liable for harm with no exceptions (unlike Rylands v. Fletcher’s Strict Liability).',
    'CBRN encompasses Chemical (toxic industrial chemicals & nerve/blister agents), Biological (pathogens/toxins like anthrax or pandemic viruses), Radiological (Radiological Dispersal Devices / "dirty bombs" & orphan medical/industrial sources like Mayapuri 2010 Cobalt-60), and Nuclear (reactor meltdowns or nuclear detonations).',
    'The Atomic Energy Regulatory Board (AERB), constituted under the Atomic Energy Act, 1962, regulates nuclear and radiation safety in India, while BARC’s Crisis Management Group (CMG) and specialized NDRF CBRN battalions handle emergency response.',
    'The Civil Liability for Nuclear Damage (CLND) Act, 2010 establishes strict no-fault operator liability capped at ₹1,500 crore (backed by the Indian Nuclear Insurance Pool) and provides operator right of recourse against suppliers under Section 17(b).',
    'NDMA has issued dedicated guidelines for Chemical Disasters (Industrial and Terrorism), Biological Disasters, Nuclear & Radiological Emergencies, Crowd Management (2014), and Hospital/Fire Safety.',
  ],
  sections: [
    {
      id: 'dm-cbrn-intro',
      heading: '1. Anthropogenic & Technological Hazards in an Industrializing Economy',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'dm-cbrn-p1',
          text: 'Unlike geophysical hazards, man-made disasters arise from human negligence, regulatory failures, engineering shortcuts, rapid urbanization without safety buffers, or malicious intent (sabotage and terrorism). As India expands chemical manufacturing clusters, pharmaceutical hubs, nuclear and thermal power capacity, high-density transit corridors, and mass religious/public gatherings, anthropogenic risks—ranging from industrial toxic releases and urban fires to stampedes, tunnel collapses, and CBRN incidents—require specialized legal and technical safeguards.',
          keyPoint: true,
        },
        {
          id: 'dm-cbrn-p2',
          text: 'Critically, natural and man-made disasters increasingly interact as "Natech" (Natural-hazard triggered Technological) disasters—exemplified by the 2011 Fukushima Daiichi nuclear accident following a tsunami, or chemical storage ruptures during coastal cyclones and floods.',
        },
      ],
    },
    {
      id: 'dm-cbrn-taxonomy',
      heading: '2. CBRN Threat Taxonomy & Operational Characteristics',
      kind: 'classification',
      paragraphs: [
        {
          id: 'dm-cbrn-p3',
          text: 'CBRN emergencies present exceptional medical, forensic, and containment challenges because hazards may be invisible, odourless, persistent, or contagious, putting first responders themselves at severe risk without specialized Personal Protective Equipment (PPE) and decontamination corridors.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'cbrn-classification-table',
            caption: 'CBRN Disaster Classification: Agents, Indian Precedents & Nodal Response',
            headers: ['Category', 'Nature of Hazard / Agents', 'Notable Precedents & Risks', 'Nodal Regulator & Technical Support'],
            rows: [
              [
                'Chemical (C)',
                'Toxic Industrial Chemicals (MIC, chlorine, ammonia, styrene), chemical warfare agents (nerve/blister/choking agents)',
                'Bhopal Gas Tragedy (1984, MIC); Shriram Oleum leak (1985); Visakhapatnam LG Polymers styrene leak (2020)',
                'MoEFCC, Chief Inspector of Factories, Petroleum & Explosives Safety Org (PESO), NDRF CBRN teams',
              ],
              [
                'Biological (B)',
                'Natural pandemics, zoonotic spillovers, lab leaks, or bioterrorism (Anthrax, Plague, Ebola, engineered pathogens)',
                'COVID-19 pandemic (2020); Nipah outbreaks; Surat plague (1994); mail/aerosol bioweapon threats',
                'Ministry of Health & Family Welfare (MoHFW), NCDC, ICMR (NIV Pune BSL-4), NDMA, DRDE Gwalior',
              ],
              [
                'Radiological (R)',
                'Uncontrolled/orphan radiation sources (Cobalt-60, Caesium-137, Iridium-192) from medical/industrial radiography or "dirty bombs" (RDD)',
                'Mayapuri scrap market Cobalt-60 incident (Delhi, 2010); transport accidents of medical isotopes',
                'Atomic Energy Regulatory Board (AERB), BARC Crisis Management Group (CMG), DAE Emergency Response Centres',
              ],
              [
                'Nuclear (N)',
                'Nuclear power plant core meltdown/off-site release or nuclear weapon detonation (blast, thermal pulse, EMP, fallout)',
                'Chernobyl (1986), Fukushima (2011); Indian NPPs protected by multi-barrier containment and Exclusion/Sterilized Zones',
                'AERB, NPCIL, DAE-CMG, NDMA, NDRF (equipped with radiation monitors & potassium iodate prophylactics)',
              ],
            ],
          },
        },
      ],
      callout: {
        title: 'Radiological vs. Nuclear Emergency',
        body: 'A radiological emergency (e.g., Mayapuri 2010 Cobalt-60 or a "dirty bomb") disperses radioactive material using conventional explosives or mishandling without a nuclear chain reaction. A nuclear emergency involves fission/fusion criticality, producing extreme blast, thermal radiation, electromagnetic pulse (EMP), and widespread fallout.',
        variant: 'concept',
      },
    },
    {
      id: 'dm-cbrn-legal',
      heading: '3. Statutory, Regulatory & Liability Framework in India',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'dm-cbrn-p4',
          text: 'Bhopal (1984) exposed catastrophic gaps in industrial zoning, emergency disclosure, and victim compensation. Over the subsequent decades, India constructed a stringent statutory, regulatory, and judicial liability regime.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Environment (Protection) Act, 1986 & MSIHC Rules, 1989: Enacted under Article 253 as an umbrella statute; the Manufacture, Storage and Import of Hazardous Chemical (MSIHC) Rules, 1989 classify Major Accident Hazard (MAH) units and mandate safety audits, Material Safety Data Sheets (MSDS), On-Site Emergency Plans (by occupier), and Off-Site Emergency Plans (by District Collector/DDMA).',
        'Chemical Accidents (Emergency Planning, Preparedness and Response) Rules, 1996: Establish a four-tier Crisis Group structure—Central Crisis Group (MoEFCC), State Crisis Group, District Crisis Group, and Local Crisis Group.',
        'Factories Act, 1948 (1987 Amendment): Added Chapter IV-A on "Hazardous Processes" mandating compulsory disclosure of dangers to workers, local residents, and factory inspectors, plus Worker Participation in Safety Management.',
        'Public Liability Insurance Act, 1991: Requires owners handling notified hazardous substances to take mandatory insurance policies to provide immediate no-fault interim relief to affected third-party victims without prolonged litigation; backed by the Environment Relief Fund (ERF).',
        'Absolute Liability Doctrine (M.C. Mehta v. Union of India, 1987): The Supreme Court ruled that an enterprise engaged in a hazardous or inherently dangerous activity owes an absolute, non-delegable duty to the community; no exceptions (such as Act of God or sabotage) exempt it from compensating victims, and compensation must correlate with the enterprise’s financial capacity to deter negligence.',
        'Atomic Energy Act, 1962 & CLND Act, 2010: AERB enforces radiation safety and siting (1.6 km Exclusion Zone around NPPs, 5 km Sterilized Zone, 16 km Emergency Planning Zone). The Civil Liability for Nuclear Damage Act, 2010 caps operator liability at ₹1,500 crore and establishes the Nuclear Damage Claims Commission.',
      ],
    },
    {
      id: 'dm-cbrn-response',
      heading: '4. CBRN Emergency Response Architecture & Golden Hour Protocols',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'dm-cbrn-p5',
          text: 'Effective CBRN response requires strict scene zoning ("Hot/Exclusion Zone", "Warm/Contamination Reduction Zone", and "Cold/Support Zone"), rapid agent identification using handheld spectrometers/gas detectors, Level-A/B chemical protective suits, mass wet/dry decontamination corridors, and specialized antidotes (e.g., atropine/pralidoxime for nerve agents, Prussian blue for caesium/thallium, potassium iodate tablets to block radioactive iodine-131 uptake by the thyroid).',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'cbrn-response-protocol',
          title: 'Standard CBRN Field Response & Containment Workflow',
          steps: [
            { step: 1, title: 'Detection, Isolation & Perimeter Zoning', detail: 'Stand-off detection via radiation pagers/chemical sensors; establish Hot (red), Warm (yellow), and Cold (green) zones upwind of plume.' },
            { step: 2, title: 'Donning PPE & Rescue Extraction', detail: 'NDRF CBRN-trained responders enter Hot Zone in Level-A SCBA/hazmat suits to extract casualties without secondary exposure.' },
            { step: 3, title: 'Triage & Mass Decontamination', detail: 'Immediate clothing removal (eliminates ~80–90% surface contamination) followed by wash-down showers in Warm Zone before medical transport.' },
            { step: 4, title: 'Targeted Medical Countermeasures & Quarantine', detail: 'Administer antidotes/prophylactics; isolate infectious biological cases in BSL-3/4 or negative-pressure hospital wards; notify CMG/AERB/NCDC.' },
            { step: 5, title: 'Environmental Remediation & After-Action Audit', detail: 'Neutralize chemical plumes, seal orphaned radioactive sources, monitor groundwater/soil, and conduct statutory inquiry.' },
          ],
        },
      ],
    },
    {
      id: 'dm-cbrn-other-manmade',
      heading: '5. Non-CBRN Man-Made Disasters: Fires, Stampedes, Mines & Infrastructure Failures',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'dm-cbrn-p6',
          text: 'In everyday frequency, non-CBRN anthropogenic disasters—urban high-rise/hospital fires, religious/event crowd stampedes, coal mine inundations, dam/bridge collapses, and rail accidents—claim far more lives in India than radiological or chemical incidents.',
        },
      ],
      subtopics: [
        {
          id: 'dm-cbrn-sub1',
          heading: 'A. Urban Fires & Hospital Fire Safety',
          paragraphs: [
            {
              id: 'dm-cbrn-p7',
              text: 'Electrical short-circuits, illegal storage of flammables, blocked fire exits, and absence of sprinklers cause recurring tragedies in commercial hubs, coaching centres, and ICU wards. Mitigation relies on strict enforcement of the National Building Code (NBC Part IV — Fire and Life Safety), mandatory periodic Fire NOC audits, smoke-extraction shafts, and non-combustible cladding.',
            },
          ],
        },
        {
          id: 'dm-cbrn-sub2',
          heading: 'B. Crowd Disasters & Stampedes (NDMA 2014 Guidelines)',
          paragraphs: [
            {
              id: 'dm-cbrn-p8',
              text: 'Mass gatherings at temples, festivals (Kumbh Mela), railway platforms, and rallies suffer from bottleneck pathways, sudden rumour panic, and absent crowd-flow modelling. NDMA’s Crowd Management Guidelines prescribe: Capacity Planning & Queueing (zig-zag barriers to prevent surge pressure), Separate Entry/Exit Corridors, CCTV/drone density analytics, Public Address systems to counter rumours, and dedicated medical/evacuation lanes.',
            },
          ],
        },
        {
          id: 'dm-cbrn-sub3',
          heading: 'C. Mining, Tunnel & Dam Safety',
          paragraphs: [
            {
              id: 'dm-cbrn-p9',
              text: 'Rat-hole mining collapses (Meghalaya), coal-mine methane/flooding disasters (regulated by Directorate General of Mines Safety — DGMS under Mines Act, 1952), and Himalayan highway tunnel collapses (such as Silkyara-Barkot, 2023) underscore the need for escape passages, real-time geotechnical telemetry, and strict banning of unscientific extraction. For water infrastructure, the Dam Safety Act, 2021 established the National Committee on Dam Safety (NCDS) and National Dam Safety Authority (NDSA) to enforce surveillance and Emergency Action Plans across ~6,000+ large dams.',
            },
          ],
        },
      ],
    },
    {
      id: 'dm-cbrn-agencies',
      heading: '6. Institutional Mandate Matrix for CBRN & Industrial Safety',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'dm-cbrn-p10a',
          text: 'Because technological and CBRN incidents cross ministerial boundaries, India coordinates industrial licensing, epidemiological surveillance, radiation safety, and tactical hazmat rescue across specialized statutory bodies.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'NDMA & NDRF CBRN Battalions: Formulates national CBRN guidelines, trains first responders, and deploys specialized NDRF teams equipped with chemical detectors, hazmat suits, radiation pagers, and mobile decontamination stations.',
        'AERB & BARC Crisis Management Group (CMG): Regulates nuclear/radiation installations under the Atomic Energy Act, 1962, maintains Emergency Response Centres (ERCs), and advises off-site nuclear emergency exercises.',
        'MoEFCC, PESO & Chief Inspector of Factories: Administer MSIHC Rules 1989, Explosives Act/Petroleum Act licensing, and Major Accident Hazard (MAH) unit safety audits.',
        'MoHFW, NCDC & ICMR (NIV Pune): Lead epidemiological surveillance, Integrated Disease Surveillance Programme (IDSP), BSL-4 pathogen diagnostics, and hospital mass-casualty triage.',
        'DGMS & NDSA: Enforce statutory safety across mines (Mines Act, 1952) and specified large dams (Dam Safety Act, 2021).',
      ],
    },
    {
      id: 'dm-cbrn-challenges',
      heading: '7. Structural Gaps & Policy Priorities',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'dm-cbrn-p10',
          text: 'Recurring industrial leaks (e.g., Visakhapatnam 2020) and urban fire tragedies demonstrate that India’s challenge is rarely lack of laws on paper, but weak inspection, urban zoning failures, and fragmented first-responder readiness.',
        },
      ],
      bulletPoints: [
        'Buffer-Zone Encroachment Around MAH Units: Rapid peri-urban sprawl pushes residential colonies right up to chemical factory gates, eliminating safety buffer zones and complicating evacuation.',
        'Inspectorate Capacity Deficit: State Factory Inspectorates and Municipal Fire Services are severely understaffed and under-equipped (lacking aerial ladders, hazmat tenders, and digital inspection registries).',
        'Orphan Source & Scrap Metal Vulnerability: Inadequate radiation portal monitors at scrap yards and ports create recurring risk of stray industrial/medical radioisotopes entering recycling chains (as in Mayapuri 2010).',
        'Hospital CBRN Surge Readiness: Most district hospitals lack dedicated decontamination bays, negative-pressure isolation beds, and stockpiled antidotes.',
        'Way Forward: Digitize and mandate third-party safety audits for all MAH units; ring-fence industrial buffer zones in Master Plans; install radiation portal monitors at major ports and scrap hubs; integrate AI-driven crowd-density alerts at major pilgrimage/transit centres; and equip State Fire Services and SDRF units with basic hazmat/CBRN gear.',
      ],
    },
    {
      id: 'dm-cbrn-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'dm-cbrn-p11',
          text: 'India’s man-made and CBRN governance combines post-Bhopal statutory anchors (Environment Protection Act 1986, MSIHC Rules 1989, Public Liability Insurance Act 1991, and M.C. Mehta Absolute Liability doctrine), nuclear oversight (Atomic Energy Act 1962, AERB, CLND Act 2010), and infrastructure safety regimes (NBC Part IV for fires, NDMA 2014 Crowd Guidelines, Dam Safety Act 2021)—operationalized on the ground by NDRF CBRN battalions, BARC-CMG, MoHFW/NCDC, and District Crisis Groups.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-dm-cbrn-ndma',
      title: 'NDMA Guidelines on Chemical Disasters, Biological Disasters, Nuclear & Radiological Emergencies, and Crowd Management',
      institution: 'National Disaster Management Authority (NDMA), Government of India',
      chapterOrDocument: 'CBRN & Man-Made Hazard Guidelines Compendium',
      url: 'https://ndma.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-dm-cbrn-moefcc',
      title: 'MSIHC Rules, 1989; Chemical Accidents (EPPR) Rules, 1996 & Public Liability Insurance Act, 1991',
      institution: 'Ministry of Environment, Forest and Climate Change (MoEFCC)',
      chapterOrDocument: 'Hazardous Substances Management Division Framework',
      url: 'https://moef.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-dm-cbrn-aerb',
      title: 'Radiation Safety, Nuclear Emergency Preparedness & Emergency Planning Zones',
      institution: 'Atomic Energy Regulatory Board (AERB), Department of Atomic Energy',
      chapterOrDocument: 'Safety Codes & Off-Site Nuclear Emergency Guidelines',
      url: 'https://www.aerb.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-dm-cbrn-1',
      topicId: 'dm-manmade-cbrn',
      subjectId: 'disaster-management',
      question:
        'How does the "Absolute Liability" doctrine articulated by the Supreme Court in M.C. Mehta v. Union of India (1987) differ from the traditional English "Strict Liability" rule of Rylands v. Fletcher?',
      options: [
        'Absolute Liability caps damages at ₹10,000 for all corporations.',
        'Absolute Liability allows no exceptions (such as Act of God, third-party sabotage, or victim’s consent) to exempt an enterprise engaged in hazardous/inherently dangerous activities, and ties compensation to the enterprise’s paying capacity.',
        'Absolute Liability applies only to natural floods and earthquakes.',
        'Absolute Liability shifts all financial burden exclusively onto municipal taxpayers.',
      ],
      correctIndex: 1,
      explanation:
        'Following the 1984 Bhopal tragedy and 1985 Shriram Oleum leak, the Supreme Court crafted the indigenous Absolute Liability rule without any of Rylands v. Fletcher’s defences, establishing deterrent enterprise-size-linked compensation.',
      incorrectOptionExplanations: {
        0: 'Absolute Liability expressly avoided artificial low caps and linked compensation to enterprise capacity.',
        2: 'It applies specifically to hazardous or inherently dangerous industrial activities.',
        3: 'The enterprise itself bears non-delegable liability.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-cbrn-2',
      topicId: 'dm-manmade-cbrn',
      subjectId: 'disaster-management',
      question:
        'Which statute makes it mandatory for owners handling notified hazardous substances to obtain insurance policies so that immediate interim relief can be paid to third-party victims without proving fault?',
      options: [
        'Atomic Energy Act, 1962',
        'Public Liability Insurance Act, 1991',
        'Dam Safety Act, 2021',
        'Disaster Management Act, 2005',
      ],
      correctIndex: 1,
      explanation:
        'The Public Liability Insurance Act, 1991 was enacted post-Bhopal to ensure immediate no-fault relief to victims of industrial chemical accidents through mandatory insurance and the Environment Relief Fund.',
      incorrectOptionExplanations: {
        0: 'The Atomic Energy Act, 1962 governs nuclear/atomic development and safety regulation via AERB.',
        2: 'The Dam Safety Act, 2021 establishes institutional oversight for large dams.',
        3: 'The DM Act, 2005 creates NDMA/SDMA/DDMA/NDRF but does not mandate industrial third-party liability insurance.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-cbrn-3',
      topicId: 'dm-manmade-cbrn',
      subjectId: 'disaster-management',
      question:
        'Under the Manufacture, Storage and Import of Hazardous Chemical (MSIHC) Rules, 1989, who is responsible for preparing the "On-Site Emergency Plan" versus the "Off-Site Emergency Plan" for a Major Accident Hazard (MAH) installation?',
      options: [
        'Both plans are prepared exclusively by the Union Cabinet Secretary.',
        'The On-Site Emergency Plan is prepared by the industrial occupier/management, whereas the Off-Site Emergency Plan is prepared by the District Collector/District Emergency Authority.',
        'Both plans are prepared by the local municipal sanitation inspector.',
        'On-Site plans are prepared by NDRF and Off-Site plans by SEBI.',
      ],
      correctIndex: 1,
      explanation:
        'Under Rules 13 and 14 of the MSIHC Rules, 1989, the occupier must prepare and rehearse the On-Site Emergency Plan covering hazards inside the factory boundary, while the District Collector/District Authority prepares the Off-Site Emergency Plan for surrounding communities.',
      incorrectOptionExplanations: {
        0: 'Emergency planning at MAH facilities is localized at factory and district levels, not drafted by the Cabinet Secretary.',
        2: 'Municipal sanitation inspectors have no statutory mandate under MSIHC Rules.',
        3: 'NDRF is a response force and SEBI is a securities regulator.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-cbrn-4',
      topicId: 'dm-manmade-cbrn',
      subjectId: 'disaster-management',
      question:
        'The 2010 Mayapuri incident in New Delhi—where workers in a scrap metal market suffered acute radiation sickness after dismantling a discarded university gamma irradiator—is a classic Indian example of which type of emergency?',
      options: [
        'Nuclear fission criticality meltdown',
        'Radiological emergency caused by an "orphan" Cobalt-60 radiation source',
        'Biological aerosol release',
        'Organophosphate chemical warfare attack',
      ],
      correctIndex: 1,
      explanation:
        'Mayapuri (2010) involved an unmonitored ("orphan") Cobalt-60 gamma source sold as scrap metal from a research institution, highlighting the need for cradle-to-grave AERB source tracking and radiation portal monitors at scrap yards.',
      incorrectOptionExplanations: {
        0: 'No nuclear reactor or fission chain reaction was involved.',
        2: 'The injury resulted from ionizing gamma radiation, not biological pathogens.',
        3: 'No chemical nerve agent was involved.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-cbrn-5',
      topicId: 'dm-manmade-cbrn',
      subjectId: 'disaster-management',
      question:
        'What is the statutory role of the National Dam Safety Authority (NDSA) created under the Dam Safety Act, 2021?',
      options: [
        'Fixing irrigation water tariffs for private farmers',
        'Implementing policy, resolving inter-state dam safety disputes, inspecting specified dams, and enforcing standardized surveillance and Emergency Action Plans nationwide',
        'Operating thermal power plants across coastal districts',
        'Issuing building permits for urban residential apartments',
      ],
      correctIndex: 1,
      explanation:
        'The Dam Safety Act, 2021 created the National Committee on Dam Safety (NCDS) and the National Dam Safety Authority (NDSA) as regulatory and implementation bodies alongside State Dam Safety Organisations (SDSOs) to prevent catastrophic dam failures.',
      incorrectOptionExplanations: {
        0: 'Water tariff setting belongs to State water/irrigation authorities, not NDSA.',
        2: 'NDSA deals specifically with specified large dams, not thermal power generation.',
        3: 'Urban apartment permits are governed by Municipal/ULB building bylaws.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
