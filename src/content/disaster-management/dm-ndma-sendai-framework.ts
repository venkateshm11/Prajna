import type { StudyTopic } from '../../types/content';

export const dmNdmaSendaiFramework: StudyTopic = {
  id: 'dm-ndma-sendai-framework',
  subjectId: 'disaster-management',
  unitId: 'dm-u1',
  unitTitle: 'Hazards, Mitigation & Institutional Framework',
  chapterId: 'dm-c3',
  chapterTitle: 'Disaster Management Act 2005, NDMA & Sendai Framework',
  title: 'Disaster Management Act 2005, NDMA Institutional Ecosystem & Sendai Framework (2015–2030)',
  description:
    'Exhaustive study of India’s disaster governance transformation: shift from reactive relief to holistic Disaster Risk Reduction (DRR), three-tier statutory architecture under DM Act 2005 (NDMA, SDMA, DDMA, NEC, NDRF, NIDM), 15th Finance Commission mitigation funds (NDMF/SDMF), PM’s 10-Point Agenda, CDRI, and the Sendai Framework’s 4 Priorities and 7 Global Targets.',
  syllabusMapping: ['upsc-gs3-dm-ndma'],
  examTags: ['UPSC Mains GS III'],
  difficulty: 'foundation',
  estimatedMinutes: 45,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale: 'Concurrent/residuary entry debate (DM is not explicitly listed in Seventh Schedule), cooperative federalism, PRIs/ULBs, and Seventh Schedule Entry 23 (Social Security).',
    },
    {
      subjectId: 'governance',
      rationale: 'District Collector’s nodal crisis coordination, Incident Response System (IRS), Aapda Mitra community volunteers, and disaster data transparency.',
    },
    {
      subjectId: 'international-relations',
      rationale: 'Sendai Framework (UNDRR), Coalition for Disaster Resilient Infrastructure (CDRI), and India’s HADR (Humanitarian Assistance & Disaster Relief) diplomacy.',
    },
  ],
  importantFacts: [
    'The Disaster Management Act, 2005 (enacted 23 December 2005) institutionalized a paradigm shift from a post-disaster relief-centric approach to a proactive, holistic continuum covering prevention, mitigation, preparedness, response, and "Build Back Better" recovery.',
    'Section 3 of the DM Act establishes the National Disaster Management Authority (NDMA) chaired ex-officio by the Prime Minister of India, supported by the National Executive Committee (NEC) chaired by the Union Home Secretary (Section 8).',
    'At the State and District tiers, SDMAs are chaired by the Chief Minister (Section 14), and DDMAs are chaired by the District Collector/Magistrate with the elected Zila Parishad Chairperson as Co-Chairperson (Section 25; in Sixth Schedule tribal areas, the Chief Executive Member of the Autonomous District Council serves as Co-Chairperson).',
    'Sections 44–45 establish the National Disaster Response Force (NDRF) drawn on deputation from CAPFs (BSF, CRPF, CISF, ITBP, SSB, Assam Rifles) for specialized multi-hazard and CBRN rescue, while Section 42 mandates the National Institute of Disaster Management (NIDM) for training and research.',
    'Acting on the 15th Finance Commission’s recommendations, the Union Government operationalized dedicated National and State Disaster Mitigation Funds (NDMF & SDMF) under Sections 47–48 alongside existing Response Funds (NDRF/SDRF)—allocating 20% of the total disaster corpus specifically to mitigation.',
    'The Sendai Framework for Disaster Risk Reduction (2015–2030), adopted at the Third UN World Conference in Japan (succeeding Hyogo 2005–2015), defines 4 Priorities for Action and 7 Global Targets (Targets A–G) aimed at substantially reducing mortality, affected populations, economic losses, and infrastructure damage by 2030.',
    'India’s Prime Minister articulated a 10-Point Agenda for DRR at AMCDRR 2016 (New Delhi) and launched the Coalition for Disaster Resilient Infrastructure (CDRI) at the 2019 UN Climate Action Summit.',
  ],
  sections: [
    {
      id: 'dm-act-shift',
      heading: '1. Paradigm Shift: From Post-Disaster Relief to Holistic Disaster Risk Reduction',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'dm-act-p1',
          text: 'Until the late 1990s, disaster administration in India operated primarily as an ad-hoc revenue and scarcity-relief exercise anchored in the Famine Codes and the Ministry of Agriculture, triggered only after calamities struck. Three back-to-back mega-disasters—the 1999 Odisha Super Cyclone, the 2001 Bhuj Earthquake, and the 2004 Indian Ocean Tsunami—alongside the J.C. Pant High Powered Committee (1999–2001) recommendations exposed the grave cost of neglecting pre-disaster prevention and structural mitigation.',
          keyPoint: true,
        },
        {
          id: 'dm-act-p2',
          text: 'Enacted in December 2005 (using Parliament’s legislative competence linked to Entry 23 of the Concurrent List — Social Security and Social Insurance, following 2nd ARC and Law Commission alignment), the Disaster Management Act, 2005 shifted administrative control to the Ministry of Home Affairs (except drought, which remained with the Ministry of Agriculture) and embedded a six-stage Disaster Management Cycle into law.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'dm-evolution-timeline',
          title: 'Evolution of Global & Indian Disaster Risk Governance',
          items: [
            {
              yearOrPeriod: '1994',
              event: 'Yokohama Strategy & Plan of Action',
              significance: 'First major global UN framework recognizing that disaster prevention and preparedness are more cost-effective than post-disaster relief.',
            },
            {
              yearOrPeriod: '1999–2004',
              event: 'Odisha Super Cyclone, J.C. Pant HPC, Bhuj Quake & Indian Ocean Tsunami',
              significance: 'Catalyzed India’s institutional overhaul from scarcity relief to multi-hazard mitigation and dedicated response forces.',
            },
            {
              yearOrPeriod: '2005',
              event: 'Hyogo Framework (2005–2015) & India’s DM Act, 2005',
              significance: 'Hyogo prioritized "Building Resilience of Nations and Communities"; India enacted DM Act creating NDMA, SDMA, DDMA, NDRF, and NIDM.',
            },
            {
              yearOrPeriod: '2009 / 2016 / 2019',
              event: 'NPDM (2009) & National Disaster Management Plan (NDMP 2016, rev. 2019)',
              significance: 'First national plan explicitly aligned with Sendai Framework’s 4 Priorities, defining ministry-wise responsibilities.',
            },
            {
              yearOrPeriod: '2015–2030',
              event: 'Sendai Framework for DRR & CDRI (2019)',
              significance: 'Global shift from "managing disasters" to "managing disaster risk" and "Build Back Better"; India launched CDRI in 2019.',
            },
          ],
        },
      ],
    },
    {
      id: 'dm-act-cycle',
      heading: '2. The Holistic Disaster Management Cycle',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'dm-act-p3',
          text: 'Section 2(e) of the DM Act, 2005 defines "disaster management" as a continuous and integrated process of planning, organizing, coordinating, and implementing measures across pre-disaster, during-disaster, and post-disaster phases.',
        },
      ],
      bulletPoints: [
        'Prevention & Mitigation (Pre-Disaster): Eliminating or reducing long-term risk and severity through structural measures (seismic retrofitting, cyclone shelters, check dams, coastal embankments) and non-structural measures (building codes, floodplain zoning, hazard mapping, mangrove restoration, crop insurance).',
        'Preparedness (Pre-Disaster): Building readiness to respond rapidly—early warning systems (IMD/INCOIS/CWC), Standard Operating Procedures (SOPs), Incident Response System (IRS), mock drills, emergency stockpiles, and community training (Aapda Mitra).',
        'Response (During/Immediate Post-Disaster): Golden Hour search and rescue, evacuation, emergency medical triage, temporary shelters, safe drinking water, and restoration of telecom/power lifelines.',
        'Recovery, Rehabilitation & Reconstruction (Post-Disaster): Restoring livelihoods, psychosocial care, and reconstructing damaged housing and public utilities to higher resilience standards ("Build Back Better") so communities do not recreate pre-disaster vulnerabilities.',
      ],
    },
    {
      id: 'dm-act-hierarchy',
      heading: '3. Three-Tier Statutory Governance under the DM Act, 2005',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'dm-act-p4',
          text: 'The DM Act establishes a clear vertical chain of policy, executive implementation, and district operations across National, State, and District tiers, complemented by specialized response and training institutions.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'dm-act-three-tier-hierarchy',
          title: 'Statutory Institutional Architecture under the Disaster Management Act, 2005',
          root: {
            label: 'National Disaster Management Authority (NDMA — Sec 3)',
            note: 'Chaired ex-officio by Prime Minister; up to 9 members; approves National Plan & hazard guidelines',
            children: [
              {
                label: 'National Executive Committee (NEC — Sec 8)',
                note: 'Chaired by Union Home Secretary; Secretaries of key ministries; executes NDMA policies & prepares National Plan',
              },
              {
                label: 'NDRF (Secs 44–45) & NIDM (Sec 42)',
                note: 'NDRF: specialized multi-hazard/CBRN response battalions; NIDM: national training, research & policy capacity building',
              },
              {
                label: 'State Disaster Management Authority (SDMA — Sec 14)',
                note: 'Chaired by Chief Minister; supported by State Executive Committee (SEC — Chief Secretary) & SDRF',
                children: [
                  {
                    label: 'District Disaster Management Authority (DDMA — Sec 25)',
                    note: 'District Collector (Chair) + Zila Parishad Chairperson (Co-Chair); operational execution, mock drills & relief',
                  },
                ],
              },
            ],
          },
        },
      ],
      subtopics: [
        {
          id: 'dm-act-sub1',
          heading: 'Roles of Specialized Operational & Knowledge Agencies',
          paragraphs: [
            {
              id: 'dm-act-p5',
              text: 'NDRF functions under the general superintendence, direction, and control of NDMA, headed by a Director General. It maintains strategically pre-positioned battalions (including regional response centres) trained in collapsed structure search & rescue (CSSR), swift-water rescue, rope/mountain rescue, and CBRN decontamination. Alongside NDRF, States raise State Disaster Response Forces (SDRFs), while local Panchayati Raj Institutions (PRIs), Urban Local Bodies (ULBs), Civil Defence, Home Guards, NCC/NSS, and trained community volunteers (Aapda Mitra scheme) provide immediate "first-mile" response before external forces arrive.',
            },
          ],
        },
      ],
    },
    {
      id: 'dm-act-finance',
      heading: '4. Disaster Financing Architecture & 15th Finance Commission Reforms',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'dm-act-p6',
          text: 'Historically, disaster funds were skewed overwhelmingly toward post-disaster relief via the National Disaster Response Fund (NDRF — Sec 46) and State Disaster Response Funds (SDRF — Sec 48, funded 75:25 between Centre and general States, and 90:10 for North-Eastern and Himalayan States). Although Sections 47 and 48 of the DM Act envisaged Mitigation Funds from 2005, they remained unconstituted for fifteen years.',
        },
        {
          id: 'dm-act-p7',
          text: 'Marking a structural breakthrough, the 15th Finance Commission (2021–26) instituted the unified National and State Disaster Risk Management Funds (NDRMF/SDRMF), explicitly dedicating 80% to Response (NDRF/SDRF) and 20% to Mitigation (NDMF/SDMF)—while earmarking sub-windows for preparedness/capacity building, recovery/reconstruction, urban flood management in mega-cities, landslide/erosion control, and forest fire mitigation.',
        },
      ],
      callout: {
        title: 'Incident Response System (IRS)',
        body: 'Modeled on the global Incident Command System, NDMA’s IRS establishes a pre-designated, flexible command structure (Incident Commander, Operations, Planning, Logistics Sections) at State and District levels so officials assume standardized crisis roles without turf ambiguity.',
        variant: 'concept',
      },
    },
    {
      id: 'dm-act-sendai',
      heading: '5. Sendai Framework for Disaster Risk Reduction (2015–2030)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'dm-act-p8',
          text: 'Adopted by 187 UN Member States at the Third UN World Conference on Disaster Risk Reduction in Sendai, Japan (March 2015), the Sendai Framework succeeded the Hyogo Framework for Action (2005–2015). Its core innovation is shifting focus from managing disasters after they strike to managing underlying disaster risk across all sectors—explicitly linking DRR to the 2030 Sustainable Development Goals (SDGs) and the Paris Climate Agreement.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'sendai-priorities-targets-table',
            caption: 'Sendai Framework (2015–2030): Four Priorities & Seven Global Targets',
            headers: ['Four Priorities for Action', 'Seven Global Targets (2015–2030)'],
            rows: [
              [
                'Priority 1: Understanding disaster risk (vulnerability, capacity, exposure, hazard characteristics & environment)',
                'Target A: Substantially reduce global disaster mortality by 2030 (lower average per 100,000 mortality in 2020–2030 vs 2005–2015)',
              ],
              [
                'Priority 2: Strengthening disaster risk governance to manage disaster risk (clear plans, coordination, accountability)',
                'Target B: Substantially reduce the number of affected people globally by 2030',
              ],
              [
                'Priority 3: Investing in disaster risk reduction for resilience (public/private structural & non-structural investments)',
                'Target C: Reduce direct disaster economic loss in relation to global GDP by 2030',
              ],
              [
                'Priority 4: Enhancing disaster preparedness for effective response and to "Build Back Better" in recovery, rehabilitation, and reconstruction',
                'Target D: Substantially reduce disaster damage to critical infrastructure and disruption of basic services (health, education) by 2030',
              ],
              [
                'Cross-Cutting Theme: All-of-society engagement, inclusive risk reduction, and science-policy interface',
                'Target E: Increase countries with national and local DRR strategies (achieved target milestone 2020) | Target F: Enhance international cooperation to developing countries | Target G: Increase availability/access to multi-hazard early warning systems (EW4All)',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'dm-act-india-global',
      heading: '6. India’s Alignment: NDMP 2019, PM’s 10-Point Agenda & CDRI',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'dm-act-p9',
          text: 'India was among the first nations to align its National Disaster Management Plan (NDMP 2016, updated 2019) directly with the Sendai Framework’s 4 Priorities, integrating climate change adaptation, social inclusion (gender, disability, elderly), and biological/technological hazards.',
        },
      ],
      bulletPoints: [
        'PM’s 10-Point Agenda on DRR (AMCDRR 2016, New Delhi): (1) All development sectors must imbibe DRR principles; (2) Risk coverage/insurance for all (poor households to mega-infrastructure); (3) Greater leadership and involvement of women in DRR; (4) Global risk mapping; (5) Leverage technology (GIS, drones, AI); (6) Network of universities on disaster issues; (7) Social media & mobile tech; (8) Build local capacity & community initiative; (9) Learning from every disaster via structured audits; (10) Greater cohesion in international response.',
        'Coalition for Disaster Resilient Infrastructure (CDRI): Launched by India at the 2019 UN Climate Action Summit in New Delhi-headquartered partnership of national governments, UN agencies, and multilateral banks promoting climate- and disaster-resilient power, telecom, transport, and health infrastructure (including IRIS for Small Island Developing States).',
        'Disaster Management (Amendment) Bill / Statutory Evolution: Strengthens national/state disaster databases, reinforces Urban Disaster Management Authorities in large cities, and streamlines NDMA/SDMA operational accountability.',
      ],
    },
    {
      id: 'dm-act-challenges',
      heading: '7. Institutional Bottlenecks, Federal Debates & Way Forward',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'dm-act-p10',
          text: 'Despite robust statutory architecture, periodic Comptroller and Auditor General (CAG) audits, Parliamentary Standing Committees, and COVID-19/extreme-weather lessons highlight persistent implementation gaps.',
        },
      ],
      bulletPoints: [
        'Reactive Tilt & Incomplete Mitigation Spending: Despite NDMF/SDMF creation, State utilization of mitigation funds lags behind relief disbursements due to lack of bankable local mitigation DPRs and technical staffing.',
        'Paper Plans vs. Ground Drills at DDMA/ULB Level: Many District and Municipal Disaster Management Plans remain static templates rather than regularly updated, hazard-mapped operational playbooks tested with PRIs and Ward Committees.',
        'Federalism & Extraordinary Powers Debate: During the COVID-19 pandemic, widespread invocation of Sections 6 and 10 of the DM Act for nationwide lockdowns sparked debate on balancing centralized emergency uniformity with State-specific flexibility and parliamentary oversight.',
        'Inclusion & Mainstreaming Deficit: Risk-informed land-use planning and Environment/Disaster Impact Assessments remain poorly integrated into infrastructure clearances across roads, real estate, and hydropower.',
        'Way Forward: Mainstream DRR into all Centrally Sponsored Schemes and Smart Cities/AMRUT audits; build professional technical secretariats inside SDMAs and DDMAs; expand parametric disaster insurance and Aapda Mitra volunteers nationwide; and achieve UN "Early Warnings for All" (EW4All) last-mile saturation via Common Alerting Protocol (CAP) cell broadcasts.',
      ],
    },
    {
      id: 'dm-act-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'dm-act-p11',
          text: 'The Disaster Management Act, 2005 transformed India from reactive calamity relief to holistic DRR via a three-tier statutory hierarchy—NDMA (PM) / NEC (Home Secretary), SDMA (CM) / SEC (Chief Secretary), and DDMA (District Collector + Zila Parishad Chair)—supported by NDRF, NIDM, and 15th FC Mitigation Funds (NDMF/SDMF). Globally, India aligns NDMP 2019, the PM’s 10-Point Agenda, and CDRI with the Sendai Framework (2015–2030)’s 4 Priorities, 7 Global Targets, and "Build Back Better" mandate.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-dm-act-2005',
      title: 'The Disaster Management Act, 2005 (Act No. 53 of 2005) & National Disaster Management Plan (2019)',
      institution: 'National Disaster Management Authority (NDMA), Ministry of Home Affairs',
      chapterOrDocument: 'Chapters II, III, IV, VIII, IX & NDMP Alignment with Sendai',
      url: 'https://ndma.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-dm-sendai-undrr',
      title: 'Sendai Framework for Disaster Risk Reduction 2015–2030',
      institution: 'United Nations Office for Disaster Risk Reduction (UNDRR)',
      chapterOrDocument: 'Four Priorities for Action & Seven Global Targets (A–G)',
      url: 'https://www.undrr.org/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-dm-ndrf-cdri',
      title: 'NDRF Mandate, 15th Finance Commission Disaster Risk Management Funds & CDRI Overview',
      institution: 'National Disaster Response Force (NDRF) / Coalition for Disaster Resilient Infrastructure (CDRI)',
      chapterOrDocument: 'Operational Structure, NDMF/SDMF & Resilient Infrastructure Framework',
      url: 'https://www.ndrf.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-dm-act-1',
      topicId: 'dm-ndma-sendai-framework',
      subjectId: 'disaster-management',
      question:
        'Under the Disaster Management Act, 2005, who serves as the ex-officio Chairperson of the National Executive Committee (NEC) that assists NDMA in executing national plans?',
      options: [
        'Prime Minister of India',
        'Union Home Secretary',
        'Cabinet Secretary',
        'Director General of NDRF',
      ],
      correctIndex: 1,
      explanation:
        'While the Prime Minister chairs NDMA (Section 3), Section 8 of the DM Act, 2005 designates the Secretary to the Government of India in charge of the Ministry/Department having administrative control of disaster management—the Union Home Secretary—as the ex-officio Chairperson of the National Executive Committee (NEC).',
      incorrectOptionExplanations: {
        0: 'The Prime Minister is the ex-officio Chairperson of NDMA, not the National Executive Committee.',
        2: 'The Cabinet Secretary chairs the National Crisis Management Committee (NCMC), whereas the Union Home Secretary chairs the statutory NEC.',
        3: 'The DG NDRF heads the specialized response force under NDMA’s superintendence.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-act-2',
      topicId: 'dm-ndma-sendai-framework',
      subjectId: 'disaster-management',
      question:
        'Under Section 25 of the Disaster Management Act, 2005, who serves as the Co-Chairperson alongside the District Collector in a District Disaster Management Authority (DDMA) in general districts?',
      options: [
        'Superintendent of Police',
        'Elected Chairperson of the Zila Parishad',
        'Sub-Divisional Magistrate',
        'Chief Medical and Health Officer',
      ],
      correctIndex: 1,
      explanation:
        'Section 25(2)(b) integrates administrative authority with democratic local self-government: the District Collector/Magistrate is Chairperson and the elected Chairperson of the Zila Parishad is Co-Chairperson (in Sixth Schedule tribal areas, the Chief Executive Member of the Autonomous District Council is Co-Chairperson).',
      incorrectOptionExplanations: {
        0: 'The District Superintendent of Police is an ex-officio member of DDMA, not Co-Chairperson.',
        2: 'SDMs operate at the sub-divisional level under the District Collector.',
        3: 'The District Medical Officer is a member/sector coordinator, not Co-Chairperson.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-act-3',
      topicId: 'dm-ndma-sendai-framework',
      subjectId: 'disaster-management',
      question:
        'Which institutional financing reform did the 15th Finance Commission introduce within India’s disaster management framework?',
      options: [
        'Abolished State Disaster Response Funds (SDRF) in favour of private charity',
        'Operationalized dedicated National and State Disaster Mitigation Funds (NDMF & SDMF) allocating 20% of the total Disaster Risk Management Fund corpus specifically to mitigation, alongside 80% for response',
        'Transferred 100% of disaster funding to the Ministry of Defence',
        'Restricted disaster relief solely to earthquakes above Magnitude 8.0',
      ],
      correctIndex: 1,
      explanation:
        'Following the 15th Finance Commission’s recommendations, the Government constituted NDMF and SDMF under Sections 47–48 of the DM Act within unified NDRMF/SDRMF windows—dedicating 20% to proactive mitigation and 80% to response/recovery.',
      incorrectOptionExplanations: {
        0: 'SDRF was retained as the core 80% response window within SDRMF.',
        2: 'Disaster funding remains administered through MHA/Finance Commission grants to Centre and States.',
        3: 'Notified disasters cover cyclones, floods, droughts, earthquakes, landslides, cloudbursts, avalanches, fires, pest attacks, cold waves, etc.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-act-4',
      topicId: 'dm-ndma-sendai-framework',
      subjectId: 'disaster-management',
      question:
        'Which of the following accurately pairs the four Priorities for Action under the Sendai Framework for Disaster Risk Reduction (2015–2030)?',
      options: [
        '1. Post-disaster compensation; 2. Border fencing; 3. Sovereign debt restructuring; 4. Military mobilization',
        '1. Understanding disaster risk; 2. Strengthening disaster risk governance; 3. Investing in DRR for resilience; 4. Enhancing preparedness and "Build Back Better" in recovery/reconstruction',
        '1. Carbon trading; 2. Nuclear disarmament; 3. Space exploration; 4. Tariff elimination',
        '1. Relief distribution; 2. Tax holidays; 3. Media censorship; 4. Urban privatization',
      ],
      correctIndex: 1,
      explanation:
        'The Sendai Framework’s 4 Priorities are: (1) Understanding disaster risk; (2) Strengthening disaster risk governance; (3) Investing in DRR for resilience; and (4) Enhancing disaster preparedness for effective response and to "Build Back Better" in recovery, rehabilitation, and reconstruction.',
      incorrectOptionExplanations: {
        0: 'Border fencing and military mobilization are not Sendai Framework priorities.',
        2: 'Carbon trading, disarmament, space, and tariffs belong to other multilateral regimes.',
        3: 'These do not represent Sendai’s four Priorities for Action.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-dm-act-5',
      topicId: 'dm-ndma-sendai-framework',
      subjectId: 'disaster-management',
      question:
        'What is the core mission of the Coalition for Disaster Resilient Infrastructure (CDRI), launched by India at the 2019 UN Climate Action Summit?',
      options: [
        'Replacing the United Nations Security Council with a disaster tribunal',
        'Promoting rapid resilience of new and existing infrastructure systems (power, transport, telecom, health) to climate and disaster risks through multilateral knowledge, standards, and technical assistance',
        'Providing military peacekeeping troops during international civil wars',
        'Regulating domestic municipal property taxes across Indian states',
      ],
      correctIndex: 1,
      explanation:
        'Headquartered in New Delhi, CDRI is an international partnership of national governments, UN agencies, and multilateral development banks aimed at upgrading infrastructure resilience against climate and disaster shocks (supporting Sendai Target D and SDGs).',
      incorrectOptionExplanations: {
        0: 'CDRI is a technical/policy coalition, not a UNSC replacement.',
        2: 'CDRI focuses on civil infrastructure resilience, not military peacekeeping.',
        3: 'CDRI is a global multilateral partnership, not a domestic municipal tax body.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
