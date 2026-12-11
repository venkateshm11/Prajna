import type { StudyTopic } from '../../types/content';

export const secInsurgencyLweExtremism: StudyTopic = {
  id: 'sec-insurgency-lwe-extremism',
  subjectId: 'internal-security',
  unitId: 'sec-u1',
  unitTitle: 'Internal Threats, Borders & Security Apparatus',
  chapterId: 'sec-c2',
  chapterTitle: 'Left-Wing Extremism, Insurgency & Cross-Border Terrorism',
  title: 'Left-Wing Extremism (LWE), North-East Insurgency & Cross-Border Terrorism',
  description:
    'In-depth analysis of internal armed conflicts in India: roots and evolution of Left-Wing Extremism, MHA’s SAMADHAN doctrine and Aspirational Districts strategy, North-East ethnic insurgencies and peace accords, cross-border terrorism in Jammu & Kashmir, and statutory instruments (UAPA 1967, AFSPA 1958).',
  syllabusMapping: ['upsc-gs3-sec-cyber'],
  examTags: ['UPSC Mains GS III'],
  difficulty: 'intermediate',
  estimatedMinutes: 45,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale: 'Fifth and Sixth Schedules, PESA Act 1996, Forest Rights Act 2006, and Article 370 abrogation/reorganization.',
    },
    {
      subjectId: 'indian-society',
      rationale: 'Tribal alienation, land displacement, identity assertion, and socio-economic marginalization.',
    },
    {
      subjectId: 'international-relations',
      rationale: 'Cross-border sanctuaries in Pakistan and Myanmar, China’s strategic footprint, and regional counter-terrorism diplomacy.',
    },
  ],
  importantFacts: [
    'Left-Wing Extremism (LWE) in India traces its ideological lineage to the 1967 Naxalbari uprising in Darjeeling district, West Bengal, led by Charu Majumdar and Kanu Sanyal, and consolidated in 2004 with the formation of the CPI (Maoist).',
    'Under the MHA’s National Policy and Action Plan to address LWE (2015) and the SAMADHAN doctrine (2017), India combines security operations with development, rights protection, and perception management—reducing LWE-affected districts significantly over the past decade.',
    'The Armed Forces (Special Powers) Act (AFSPA), 1958 (enacted originally for Assam and Manipur; extended to J&K via a separate 1990 Act) grants operational immunity and special powers to armed forces in notified "Disturbed Areas", subject to Supreme Court safeguards (Naga People’s Movement of Human Rights, 1997).',
    'The Unlawful Activities (Prevention) Act (UAPA), 1967 (amended in 2004, 2008, 2012, and 2019) is India’s primary anti-terrorism statute; the 2019 amendment empowered the Central Government to designate individuals (not just organizations) as terrorists under the Fourth Schedule.',
    'Article 371A (Nagaland), 371G (Mizoram), and the Sixth Schedule (Assam, Meghalaya, Tripura, Mizoram) provide asymmetrical constitutional federalism to accommodate North-Eastern ethnic aspirations.',
    'Key specialized counter-LWE/counter-insurgency state forces include Andhra Pradesh/Telangana’s Greyhounds, Chhattisgarh’s District Reserve Guard (DRG), Odisha’s Special Operations Group (SOG), and Maharashtra’s C-60.',
  ],
  sections: [
    {
      id: 'sec-insurg-intro',
      heading: '1. Structural Drivers of Internal Armed Conflicts in India',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'sec-insurg-p1',
          text: 'Internal security challenges in India do not arise in a vacuum; they sit at the intersection of historical state-formation legacies, socio-economic grievances, governance deficits, geographical terrain, and external state sponsorship. While Left-Wing Extremism (LWE) exploits class and tribal marginalization to wage a protracted revolutionary war against the Indian State, North-East insurgencies stem largely from ethnic identity assertion and frontier integration challenges, whereas terrorism in Jammu & Kashmir is sustained by external proxy warfare and ideological radicalization.',
          keyPoint: true,
        },
        {
          id: 'sec-insurg-p2',
          text: 'A foundational principle of the Ministry of Home Affairs (MHA) doctrine is that security forces alone cannot permanently resolve insurgency; force creates space for civil administration, rights delivery (PESA, Forest Rights Act), connectivity, and political dialogue.',
        },
      ],
    },
    {
      id: 'sec-insurg-lwe-roots',
      heading: '2. Left-Wing Extremism (Naxalism): Ideology, Evolution & Causative Factors',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'sec-insurg-p3',
          text: 'Originating in the May 1967 peasant uprising at Naxalbari (West Bengal), Indian Maoism advocates capturing political power through protracted armed "People’s War", encircling cities from rural and forested bases. In September 2004, the two largest armed factions—the People’s War Group (PWG) and the Maoist Communist Centre of India (MCCI)—merged to form the Communist Party of India (Maoist), alongside its armed wing, the People’s Liberation Guerrilla Army (PLGA).',
        },
        {
          id: 'sec-insurg-p4',
          text: 'The Second Administrative Reforms Commission (2nd ARC, 7th Report: Capacity Building for Conflict Resolution) and the Planning Commission’s D. Bandyopadhyay Expert Group (2008) identified deep structural drivers behind LWE’s endurance across forested mineral-rich belts (the "Red Corridor" spanning parts of Chhattisgarh, Jharkhand, Odisha, Maharashtra, Telangana, and Bihar).',
        },
      ],
      bulletPoints: [
        'Governance & Administrative Vacuum: Weak presence of revenue, health, education, and policing institutions in remote Fifth Schedule areas ("governance deficit").',
        'Land Alienation & Displacement: Acquisition of forest and agricultural lands for mining, dams, and industrial projects without timely rehabilitation or Free, Prior, and Informed Consent.',
        'Forest Rights & Livelihood Friction: Delayed implementation of the Panchayats (Extension to Scheduled Areas) Act (PESA), 1996 and the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006, alongside exploitation over Minor Forest Produce (MFP) like tendu leaves.',
        'Extortion Economy: Systematic "levy" collection from mining contractors, road builders, and tendu leaf traders funds arms procurement, IED fabrication, and cadre recruitment.',
        'Urban Networks & Front Organizations: Overground sympathizers and urban mobilization networks assist in logistics, legal defence, and propaganda.',
      ],
    },
    {
      id: 'sec-insurg-samadhan',
      heading: '3. Counter-LWE Strategy: National Policy (2015) & SAMADHAN Doctrine',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'sec-insurg-p5',
          text: 'India’s counter-LWE architecture shifted from fragmented State-level policing to a coordinated, multi-pronged Centre–State framework combining precision intelligence-led operations with accelerated infrastructure and welfare saturation.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'samadhan-flowchart',
          title: 'MHA’s SAMADHAN Doctrine (8 Pillars of Counter-LWE Strategy)',
          steps: [
            { step: 1, title: 'S — Smart Leadership', detail: 'Unified political and operational command across Centre and States, clear ownership by State DGsP.' },
            { step: 2, title: 'A — Aggressive Strategy', detail: 'Proactive, intelligence-driven operations replacing reactive static defence; area domination via Forward Operating Bases (FOBs).' },
            { step: 3, title: 'M — Motivation and Training', detail: 'Jungle warfare training (CIJW, Greyhounds model), local tribal recruitment (DRG, Bastariya Battalion), and better welfare/equipment.' },
            { step: 4, title: 'A — Actionable Intelligence', detail: 'Real-time technical and human intelligence fusion via Multi-Agency Centre (MAC) and State Multi-Agency Centres (SMACs).' },
            { step: 5, title: 'D — Dashboard-Based KPIs & KRAs', detail: 'Measurable Key Performance Indicators tracking road km built, mobile towers, surrenders, and area reclaimed.' },
            { step: 6, title: 'H — Harnessing Technology', detail: 'UAV/drone surveillance, satellite imagery, GPR for IED detection, and biometric tracking of cadres.' },
            { step: 7, title: 'A — Action Plan for Each Theatre', detail: 'Tailored operational plans for Bastar/Abujhmad, Jharkhand-Bihar, and tri-junction (Kerala-Karnataka-Tamil Nadu).' },
            { step: 8, title: 'N — No Access to Financing', detail: 'Choking illegal levies, shell firms, and extortion channels via NIA, ED, and financial intelligence.' },
          ],
        },
      ],
      subtopics: [
        {
          id: 'sec-insurg-dev',
          heading: 'Developmental & Security Schemes in LWE Areas',
          paragraphs: [
            {
              id: 'sec-insurg-p6',
              text: 'The Security Related Expenditure (SRE) scheme reimburses States for ex-gratia payments, training, and surrender-cum-rehabilitation packages. Special Central Assistance (SCA) fills critical infrastructure gaps in the worst-affected districts, complemented by Road Requirement Plan (RRP-I & RRP-II), Universal Service Obligation Fund (USOF) mobile tower saturation (4G), Eklavya Model Residential Schools, and financial inclusion via banking correspondents ("Niyad Nellanaar" / "Your Good Village" style saturation camps in Chhattisgarh).',
            },
          ],
        },
      ],
    },
    {
      id: 'sec-insurg-ne',
      heading: '4. Insurgency in North-East India: Roots, Evolution & Peace Accords',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'sec-insurg-p7',
          text: 'North-East India—linked to the Indian mainland via the narrow 22-km Siliguri Corridor ("Chicken’s Neck") and sharing over 5,000 km of international borders with China, Myanmar, Bangladesh, and Bhutan—witnessed multi-decade insurgencies driven by distinct historical integration trajectories, diverse tribal identities, porous borders, and cross-border sanctuaries.',
        },
        {
          id: 'sec-insurg-p8',
          text: 'Unlike LWE’s pan-Indian revolutionary ideology, North-East militancy ranged from sovereignist secessionism (early NNC/NSCN in Nagaland, ULFA in Assam, PLA/UNLF in Manipur) to inter-ethnic autonomy demands (Bodo, Karbi, Dimasa, Bru/Reang, and Kuki-Meitei fault lines). External sanctuaries in Myanmar’s Sagaing region and historically in pre-2009 Bangladesh sustained armed cadres.',
        },
      ],
      bulletPoints: [
        'Naga Peace Process: Shillong Accord (1975) fractured the movement, leading to NSCN (1980) and later NSCN-IM / NSCN-K split; 1997 ceasefire and the 2015 Framework Agreement with NSCN-IM plus Agreed Position with NNPGs aim at an inclusive settlement within constitutional parameters.',
        'Assam & Bodoland: Nellie violence/Assam Accord (1985); 2020 Bodo Peace Accord (creating Bodoland Territorial Region — BTR, dissolving NDFB factions); Karbi Anglong Agreement (2021); Dimasa (DNLA) and ULFA (pro-talks faction) accords (2023).',
        'Mizoram Model: The 1986 Mizo Peace Accord between the Union Government and Mizo National Front (Laldenga), coupled with Article 371G, remains India’s gold standard for transforming an insurgency into stable democratic governance.',
        'Tripura & Meghalaya: Coordinated policing, developmental outreach, and Bangladesh’s post-2009 crackdown on insurgent camps led to steep declines in violence and major AFSPA rollbacks across Assam, Manipur, Nagaland, and Tripura (completely withdrawn from Tripura and Meghalaya).',
        'Persistent Fragilities: Ethnic polarization in Manipur (since May 2023), arms smuggling via the porous India-Myanmar border, and drug trafficking from the Golden Triangle continue to test peace dividends.',
      ],
    },
    {
      id: 'sec-insurg-jk',
      heading: '5. Cross-Border Terrorism & Hybrid Warfare in Jammu & Kashmir',
      kind: 'characteristics',
      paragraphs: [
        {
          id: 'sec-insurg-p9',
          text: 'Since 1989, Jammu & Kashmir has faced externally orchestrated proxy warfare backed by Pakistan’s security establishment ("bleeding India through a thousand cuts"), utilizing trained infiltrators, radicalized local recruits, and UN-proscribed outfits such as Lashkar-e-Taiba (LeT), Jaish-e-Mohammed (JeM), and Hizbul Mujahideen, alongside newer front aliases like The Resistance Front (TRF) designed to evade FATF scrutiny.',
        },
        {
          id: 'sec-insurg-p10',
          text: 'Following the constitutional reorganization of August 2019 (abrogation of special status under Article 370 and creation of Union Territories of J&K and Ladakh), security strategy shifted toward dismantling terror financing ecosystems (hawala, narco-terrorism, misuse of cross-LoC trade), zero-tolerance kinetic counter-terrorism, and grassroots electoral restoration (DDC polls and 2024 Assembly elections). In response, adversaries shifted tactics toward "hybrid terrorists" (part-time unrecorded militants using small pistols), targeted killings of minorities/migrant workers, and drone-dropped arms/narcotics across the International Border and LoC.',
        },
      ],
      callout: {
        title: 'Narco-Terrorism & Drone Threats',
        body: 'In both Punjab and J&K, cross-border syndicates use low-cost commercial quadcopters/drones to drop heroin, magnetic IEDs, and pistols. Proceeds from narcotics finance terror cells, blurring the boundary between organized crime and terrorism.',
        variant: 'caution',
      },
    },
    {
      id: 'sec-insurg-legal',
      heading: '6. Statutory & Security Frameworks: UAPA, AFSPA & Institutional Coordination',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'sec-insurg-p11',
          text: 'Counter-insurgency and counter-terrorism rely on specialized statutory authorities that balance extraordinary investigative/operational powers against constitutional due-process safeguards.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'insurgency-theatres-comparison',
            caption: 'Comparative Analysis of India’s Three Major Internal Security Theatres',
            headers: ['Dimension', 'Left-Wing Extremism (LWE)', 'North-East Insurgency', 'Jammu & Kashmir Terrorism'],
            rows: [
              [
                'Primary Ideology / Driver',
                'Maoist armed revolution ("People’s War"), tribal & land grievances',
                'Ethnic identity, territorial autonomy, historical integration gaps',
                'Cross-border proxy jihadism, separatism, radicalization',
              ],
              [
                'External Linkages',
                'Primarily indigenous (limited foreign ideological/arms links)',
                'Sanctuaries in Myanmar; historical Bangladesh/China linkages',
                'Direct state-sponsored sanctuaries, training, funding & drones from Pakistan',
              ],
              [
                'Lead Security Apparatus',
                'State Police (DRG, Greyhounds, SOG) + CRPF / CoBRA',
                'Assam Rifles, Indian Army, CRPF & State Police',
                'Indian Army (RR), CRPF, BSF (IB) & J&K Police (SOG)',
              ],
              [
                'Primary Strategy',
                'SAMADHAN doctrine, FOBs, PESA/FRA & infrastructure saturation',
                'Peace accords, Art 371/6th Schedule autonomy, Act East connectivity',
                'Counter-infiltration grid, terror-finance crackdown (NIA/SIA), political integration',
              ],
            ],
          },
        },
      ],
      bulletPoints: [
        'UAPA, 1967 (2019 Amendment): Authorizes banning of "unlawful associations" and "terrorist organizations"; allows designation of individuals as terrorists (Schedule IV); permits NIA Director General to approve seizure of terror-linked property; extends police custody/charge-sheet timeline up to 180 days with judicial oversight. Subject to strict bail threshold under Section 43D(5) (Watali judgment, 2019), balanced by KA Najeeb (2021) ruling protecting Article 21 right to speedy trial.',
        'AFSPA, 1958: Enables Governor or Central Government to notify a region as a "Disturbed Area" (Section 3), granting armed forces power to fire after due warning, arrest without warrant, and conduct searches, while requiring Central Government sanction for prosecution (Section 6). The Supreme Court in Naga People’s Movement of Human Rights (1997) upheld its constitutionality while laying down strict "Dos and Don’ts" and periodic 6-month reviews; the Jeevan Reddy Committee (2005) recommended repealing AFSPA and incorporating robust provisions into UAPA.',
      ],
    },
    {
      id: 'sec-insurg-challenges',
      heading: '7. Emerging Challenges & Policy Imperatives',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'sec-insurg-p12',
          text: 'Even as aggregate violence indicators in LWE and North-East theatres have declined sharply over the past decade, asymmetric adaptations and governance gaps demand continuous calibration.',
        },
      ],
      bulletPoints: [
        'Overcoming "Security-Only" Trap: Permanent peace requires genuine local empowerment under PESA/FRA, forest-based livelihoods, and impartial policing rather than prolonged reliance on extraordinary laws like AFSPA.',
        'Countering Radicalization & Online Recruitment: Virtual radicalization via encrypted apps and social media requires community engagement, counter-narratives, and deradicalization programmes rather than purely kinetic responses.',
        'State Police Modernization: Under the Seventh Schedule, "Police" and "Public Order" are State subjects; strengthening State Special Branches, forensic labs, and local-language intelligence reduces over-dependence on CAPFs.',
        'Protecting Human Rights & Rule of Law: Upholding Supreme Court mandates against fake encounters (Extra Judicial Execution Victim Families Association case) preserves state legitimacy and public trust—the decisive centre of gravity in counter-insurgency.',
      ],
    },
    {
      id: 'sec-insurg-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'sec-insurg-p13',
          text: 'India’s internal conflict management rests on combining calibrated security pressure with political accommodation and rights-based development: SAMADHAN and Aspirational Districts for LWE; asymmetric constitutional federalism (Sixth Schedule, Article 371) and negotiated peace accords in the North-East; and integrated counter-infiltration, terror-finance dismantling, and NIA/UAPA enforcement against cross-border proxy terrorism in Jammu & Kashmir.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-sec-mha-annual',
      title: 'Annual Report — Left Wing Extremism Division, North East Division & Jammu, Kashmir and Ladakh Division',
      institution: 'Ministry of Home Affairs (MHA), Government of India',
      chapterOrDocument: 'National Policy and Action Plan on LWE & Internal Security Chapters',
      url: 'https://www.mha.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sec-uapa-afspa',
      title: 'The Unlawful Activities (Prevention) Act, 1967 (as amended in 2019) & AFSPA, 1958',
      institution: 'Legislative Department, Ministry of Law and Justice',
      chapterOrDocument: 'Sections 15, 35, 43D(5) of UAPA & Sections 3–6 of AFSPA',
      url: 'https://legislative.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sec-2arc',
      title: 'Seventh Report: Capacity Building for Conflict Resolution — Friction to Fusion',
      institution: 'Second Administrative Reforms Commission (2nd ARC), Government of India',
      chapterOrDocument: 'Chapters on Left-Wing Extremism & North-East Insurgency',
      url: 'https://darpg.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sec-insurg-1',
      topicId: 'sec-insurgency-lwe-extremism',
      subjectId: 'internal-security',
      question:
        'In the Ministry of Home Affairs’ "SAMADHAN" doctrine for addressing Left-Wing Extremism (LWE), what do the letters "D" and "N" stand for?',
      options: [
        'Digital Currency and National Guard',
        'Dashboard-based KPIs/KRAs and No Access to Financing',
        'Decentralized Militia and Neighbourhood Watch',
        'Defence Procurement and Nuclear Deterrence',
      ],
      correctIndex: 1,
      explanation:
        'SAMADHAN stands for: Smart Leadership, Aggressive Strategy, Motivation and Training, Actionable Intelligence, Dashboard-based KPIs & KRAs, Harnessing Technology, Action Plan for each Theatre, and No Access to Financing.',
      incorrectOptionExplanations: {
        0: 'Digital Currency and National Guard are not components of the SAMADHAN acronym.',
        2: 'Militias are counterproductive (Salwa Judum was struck down by SC); D stands for Dashboard-based KPIs.',
        3: 'Defence procurement and nuclear deterrence do not belong to LWE domestic policing doctrine.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-insurg-2',
      topicId: 'sec-insurgency-lwe-extremism',
      subjectId: 'internal-security',
      question:
        'Which landmark change was introduced by the Unlawful Activities (Prevention) Amendment Act, 2019?',
      options: [
        'It abolished the National Investigation Agency (NIA).',
        'It empowered the Central Government to designate individuals, in addition to organizations, as terrorists under the Fourth Schedule.',
        'It repealed all bail restrictions for terror offences.',
        'It transferred "Police" from the State List to the Union List.',
      ],
      correctIndex: 1,
      explanation:
        'The 2019 UAPA Amendment allowed the Central Government to notify individuals (not solely organizations) as terrorists in the Fourth Schedule, and authorized the DG of NIA to approve attachment of property connected to terrorism during NIA investigations.',
      incorrectOptionExplanations: {
        0: 'The 2019 amendment strengthened rather than abolished NIA’s investigative powers.',
        2: 'Section 43D(5) continues to impose stringent bail conditions where prima facie accusations appear true.',
        3: 'Police remains Entry 2 of the State List under the Seventh Schedule.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-insurg-3',
      topicId: 'sec-insurgency-lwe-extremism',
      subjectId: 'internal-security',
      question:
        'Which constitutional provisions operate together as asymmetrical federal safeguards accommodating ethnic and tribal autonomy in Nagaland and Mizoram respectively?',
      options: [
        'Article 356 and Article 360',
        'Article 371A and Article 371G',
        'Article 243M and Article 280',
        'Article 312 and Article 324',
      ],
      correctIndex: 1,
      explanation:
        'Article 371A grants special protections for Naga religious/social practices, customary law, and land/resources in Nagaland; Article 371G provides parallel protections for Mizoram following the 1986 Mizo Peace Accord.',
      incorrectOptionExplanations: {
        0: 'Articles 356 and 360 deal with President’s Rule and Financial Emergency.',
        2: 'Article 243M exempts certain areas from Part IX Panchayats, and Article 280 deals with the Finance Commission.',
        3: 'Articles 312 and 324 govern All India Services and the Election Commission.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-insurg-4',
      topicId: 'sec-insurgency-lwe-extremism',
      subjectId: 'internal-security',
      question:
        'Which committee appointed by the Government of India in 2004–2005 reviewed the Armed Forces (Special Powers) Act (AFSPA), 1958 and recommended repealing AFSPA while incorporating necessary anti-terror provisions into UAPA?',
      options: [
        'Sarkaria Commission',
        'Justice B.P. Jeevan Reddy Committee',
        'Malimath Committee',
        'Kothari Commission',
      ],
      correctIndex: 1,
      explanation:
        'The Justice B.P. Jeevan Reddy Committee (constituted in 2004, submitted report in 2005) recommended repealing AFSPA as a symbol of oppression and transferring essential operational safeguards into an amended UAPA.',
      incorrectOptionExplanations: {
        0: 'The Sarkaria Commission (1983) examined Centre-State relations broadly.',
        2: 'The Malimath Committee (2003) focused on criminal justice system reforms.',
        3: 'The Kothari Commission (1964–66) was an education commission.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-insurg-5',
      topicId: 'sec-insurgency-lwe-extremism',
      subjectId: 'internal-security',
      question:
        'Which statement best reflects the Supreme Court’s ruling in Union of India v. K.A. Najeeb (2021) regarding UAPA trials?',
      options: [
        'Constitutional courts have zero jurisdiction to grant bail under UAPA regardless of trial delay.',
        'Statutory bail restrictions under Section 43D(5) of UAPA do not oust the power of Constitutional Courts to grant bail when prolonged incarceration violates the accused’s Fundamental Right to a speedy trial under Article 21.',
        'All UAPA cases must be tried exclusively by military tribunals.',
        'UAPA Section 43D(5) was struck down as unconstitutional in entirety.',
      ],
      correctIndex: 1,
      explanation:
        'In Union of India v. K.A. Najeeb (2021), the Supreme Court held that while Section 43D(5) restricts bail under ordinary statutory standards, it does not fetter the constitutional jurisdiction of High Courts and the Supreme Court to grant bail when there is gross delay in trial infringing Article 21.',
      incorrectOptionExplanations: {
        0: 'The Court expressly affirmed that constitutional courts retain power under Article 21.',
        2: 'UAPA trials are conducted by designated Special Courts under the NIA Act/CrPC-BNSS, not military tribunals.',
        3: 'The Court harmonized Section 43D(5) with Article 21 rather than striking down the section.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
