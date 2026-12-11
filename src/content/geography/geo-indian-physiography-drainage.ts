import type { StudyTopic } from '../../types/content';

const topic: StudyTopic = {
  id: 'geo-indian-physiography-drainage',
  subjectId: 'geography',
  unitId: 'geo-u2',
  unitTitle: 'Indian, Economic & World Geography',
  chapterId: 'geo-c4',
  chapterTitle: 'Indian Physiography & Drainage Systems',
  title: 'Indian Physiography, Geological Divisions & Himalayan vs Peninsular Drainage',
  description:
    'Exhaustive survey of India’s geological blocks and six physiographic divisions—Himalayas, Northern Plains, Peninsular Plateau, Thar Desert, Coastal Plains, and Islands—integrated with drainage patterns, river capture, Panch Prayag, Indus/Ganga/Brahmaputra systems, and Peninsular east/west-flowing rivers.',
  syllabusMapping: ['upsc-gs1-geo-monsoon'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'foundation',
  estimatedMinutes: 45,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'disaster-management',
      rationale:
        'Young fold Himalayan slopes, Kosi river avulsion, Glacial Lake Outburst Floods (GLOFs), and coastal delta cyclones drive India’s disaster profile.',
    },
    {
      subjectId: 'polity',
      rationale:
        'Article 262 and the Inter-State River Water Disputes Act, 1956 govern tribunals over shared Himalayan and Peninsular basins.',
    },
  ],
  importantFacts: [
    'Geologically, India comprises three macro-blocks: the ancient rigid Peninsular Block (Archaean/Dharwar/Gondwana/Deccan), the young fold Himalayan–Extra-Peninsular mountains, and the Indo-Gangetic-Brahmaputra Alluvial Foredeep.',
    'From north to south, the Himalayan ranges are separated by crustal faults: Indus–Tsangpo Suture Zone (ITSZ) → Great Himalayas → Main Central Thrust (MCT) → Lesser Himalayas → Main Boundary Thrust (MBT) → Shiwaliks → Himalayan Frontal Thrust (HFT).',
    'The Meghalaya (Shillong) and Karbi-Anglong plateaus are structurally northeastern extensions of the Peninsular Block, separated from the Chotanagpur Plateau by the down-faulted Malda Fault (Garo–Rajmahal Gap).',
    'Across the Indo-Gangetic Plains, sediment texture grades southward from coarse porous Bhabar (where streams disappear) → marshy forested Terai (where streams re-emerge) → older calcareous Bhangar (kankar) → fertile flood-renewed Khadar.',
    'The Western Ghats (Sahyadris) are continuous block/escarpment mountains (highest peak Anamudi, 2,695 m) breached only by structural passes (Thalghat, Bhorghat, Palghat, Shencottah), meeting the dissected Eastern Ghats at the Nilgiri Knot.',
    'In the Ganga system, the Five Confluences (Panch Prayag) descending from Badrinath are Vishnuprayag (Alaknanda + Dhauliganga), Nandaprayag (+ Nandakini), Karnaprayag (+ Pindar), Rudraprayag (+ Mandakini), and Devprayag (+ Bhagirathi).',
    'Narmada (between Vindhya and Satpura) and Tapi (between Satpura and Ajanta) flow westward through structural rift valleys into the Gulf of Khambhat, forming estuaries rather than deltas.',
  ],
  sections: [
    {
      id: 'phy-geology',
      heading: '1. Geological Evolution & Macro-Divisions of India',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'phy-p1',
          text: 'Physiography reflects underlying rock age and tectonics. India rests on three contrasting geological divisions: (1) The Peninsular Block, an ancient stable shield of Archaean gneisses and granites, Proterozoic Dharwar schists (richest metallic mineral belt), Cuddapah and Vindhyan sedimentary basins, Permo-Carboniferous Gondwana coal-bearing rift troughs (Damodar, Mahanadi, Godavari valleys), and Cretaceous Deccan Trap flood basalts.',
        },
        {
          id: 'phy-p2',
          text: '(2) The Himalayas and Extra-Peninsular Mountains, young Tertiary fold belts uplifted by Cenozoic India–Eurasia collision from marine Tethyan sediments and crystalline basement thrusts—remaining tectonically active with youthful V-shaped valleys, gorges, and rapids. (3) The Indo-Gangetic-Brahmaputra Plain, originally a ~2,000+ m deep foreland sag (foredeep) created during Himalayan uplift and filled progressively with Quaternary alluvium.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'phy-himalayas',
      heading: '2. The Himalayan & Trans-Himalayan Mountain System',
      kind: 'classification',
      paragraphs: [
        {
          id: 'phy-p3',
          text: 'Extending ~2,400 km in a convex southward arc between the Nanga Parbat (western) and Namcha Barwa (eastern) syntaxial bends, the Himalayas are wider in Kashmir (~400 km) and narrower in Arunachal (~150 km), though eastern peaks show steeper vertical relief and lower snowlines due to higher moisture.',
        },
        {
          id: 'phy-p4',
          text: 'Longitudinally (west to east by river valleys—Sidney Burrard classification), the system divides into Kashmir/Punjab Himalayas (Indus to Satluj, featuring Karewas—lacustrine clay-silt deposits ideal for Zafran saffron), Kumaon Himalayas (Satluj to Kali, housing Gangotri/Yamunotri/Nanda Devi), Nepal Himalayas (Kali to Teesta, housing Everest, Kanchenjunga, Makalu, Annapurna), and Assam Himalayas (Teesta to Dihang/Brahmaputra). East of Dihang Gorge, the ranges bend sharply southward as the Purvanchal Hills (Patkai Bum, Naga, Manipur, and Mizo/Lushai hills).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'himalayan-ranges-table',
            caption: 'North-to-South Structural Divisions, Faults & Diagnostic Passes of the Himalayas',
            headers: ['Belt / Division', 'Average Elevation & Lithology', 'Bounding Fault (South)', 'Key Peaks, Valleys & Passes'],
            rows: [
              ['Trans-Himalayas (Karakoram, Ladakh, Zanskar)', '~3,000–6,000+ m; Tethyan sediments & granitic batholiths', 'Indus–Tsangpo Suture Zone (ITSZ)', 'K2 (Godwin-Austen, 8,611 m), Siachen Glacier, Khardung La, Pangong Tso'],
              ['Greater Himalayas (Himadri)', '~6,000 m avg; crystalline granites & schists; perpetual snow', 'Main Central Thrust (MCT)', 'Mt Everest (8,848.86 m), Kanchenjunga (8,586 m, highest in India’s administered Himalaya), Nanga Parbat, Nanda Devi; Zoji La, Shipki La, Lipulekh, Nathu La, Bomdi La'],
              ['Lesser / Middle Himalayas (Himachal)', '~3,700–4,500 m; compressed metamorphics', 'Main Boundary Thrust (MBT)', 'Pir Panjal (Banihal Pass, Atal/Rohtang Tunnel), Dhauladhar, Mussoorie, Nag Tibba, Mahabharat; Kashmir, Kangra & Kullu valleys'],
              ['Outer Himalayas (Shiwaliks)', '~900–1,100 m; unconsolidated Tertiary conglomerates & sandstones', 'Himalayan Frontal Thrust (HFT/MFT)', 'Longitudinal tectonic valleys called Duns in west (Dehradun, Kotli Dun, Patli Dun) and Duars in east (tea gardens)'],
            ],
          },
        },
      ],
    },
    {
      id: 'phy-plains',
      heading: '3. The Northern Plains (Bhabar–Terai–Bhangar–Khadar & Doabs)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'phy-p5',
          text: 'Across a north–south transect from the Shiwalik foothills toward the river channels, the Northern Plains display four distinct geomorphic belts: (1) Bhabar (8–10 km wide porous pebble/boulder alluvial fans where Himalayan streams sink underground); (2) Terai (15–30 km damp marshy zone south of Bhabar where streams re-emerge without defined channels—historically dense wildlife habitat, now intensively reclaimed in UP/Uttarakhand); (3) Bhangar (elevated older alluvial terraces containing calcareous concretions called Kankar); and (4) Khadar (low-lying active floodplains replenished annually with fertile silt).',
          keyPoint: true,
        },
        {
          id: 'phy-p6',
          text: 'Regionally, the Punjab–Haryana plain is sculpted into five classic Doabs ("land between two rivers") from east to west: Bist Doab (Beas–Satluj), Bari Doab (Beas–Ravi), Rechna Doab (Ravi–Chenab), Chaj Doab (Chenab–Jhelum), and Sind Sagar Doab (Jhelum–Indus). Further east, the Ganga plain exhibits oxbow lakes, braided bars, and the world’s largest Sundarbans delta, while Assam’s Brahmaputra valley hosts massive riverine islands like Majuli.',
        },
      ],
    },
    {
      id: 'phy-peninsula',
      heading: '4. The Peninsular Plateau, Western/Eastern Ghats & Uplands',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'phy-p7',
          text: 'Shaped as an inverted irregular triangle (600–900 m elevation), the Peninsular Plateau is divided by the Narmada–Son rift line into the Central Highlands (Marwar/Mewar upland, ancient residual fold Aravalli Range culminating at Guru Shikhar 1,722 m, Malwa Plateau of basaltic traps, Bundelkhand–Baghelkhand gneisses, and mineral-rich Chotanagpur Plateau drained radially by Damodar/Subarnarekha with Parasnath and Rajmahal Hills) and the Deccan Plateau to the south.',
        },
        {
          id: 'phy-p8',
          text: 'The Deccan Plateau slopes gently eastward, flanked by two contrasting coastal escarpments: the continuous Western Ghats (Sahyadris—actually a faulted block scarp created during Gondwana rifting, rising higher southward from Maharashtra’s Kalsubai through Karnataka’s Kudremukh/Mullayanagiri to Kerala’s Anamudi 2,695 m, crossed via Thalghat, Bhorghat, Palghat/Palakkad Gap, and Shencottah Gap) and the discontinuous, river-dissected Eastern Ghats (Jindhagada 1,690 m, Mahendragiri, Nallamala, Javadi, Shevaroy hills) converging with the Western Ghats at the Nilgiri Hills (Doda Betta, 2,637 m).',
        },
      ],
      callout: {
        title: 'Why Meghalaya Plateau Belongs to the Peninsula, Not the Himalayas',
        body: 'The Meghalaya (Garo, Khasi, Jaintia) and Karbi-Anglong plateaus consist of Precambrian Peninsular rocks, not Tertiary Himalayan sediments. During India’s collision with Eurasia, a NE block broke away and the intervening crust subsided along the Malda Fault (Garo–Rajmahal Gap), later buried by Ganga–Brahmaputra alluvium.',
        variant: 'concept',
      },
    },
    {
      id: 'phy-desert-coast-islands',
      heading: '5. Indian Desert, Coastal Plains & Island Groups',
      kind: 'classification',
      paragraphs: [
        {
          id: 'phy-p9',
          text: 'West of the Aravallis lies the Thar Desert (Marusthali—true arid dunes/barkhans—and semi-arid Bagar steppe), underlain by Mesozoic marine rocks (evidenced by Akal Wood Fossil Park near Jaisalmer) and dotted with ephemeral saline lakes (Playas/Dhands like Sambhar, Didwana, Pachpadra).',
        },
      ],
      bulletPoints: [
        'Western Coastal Plain (Submerged Coast): Narrow, steep, ideal for natural deep-water harbours (Kandla, Mumbai, JNPT, Mormugao, New Mangalore, Kochi); subdivided into Kachchh/Kathiawar, Konkan, Goan/Kannad, and Malabar (famous for backwater lagoons called Kayals, e.g., Vembanad, Ashtamudi).',
        'Eastern Coastal Plain (Emergent Coast): Broad, gentle slope with fertile alluvial deltas (Mahanadi, Godavari, Krishna, Kaveri) and coastal lagoons (Chilika in Odisha, Kolleru between Godavari–Krishna, Pulicat on AP–TN border); subdivided into Utkal, Northern Circars, and Coromandel Coast.',
        'Andaman & Nicobar Islands (Bay of Bengal): ~572 islands representing submerged extensions of Arakan Yoma fold mountains plus volcanic Barren & Narcondam islands; Saddle Peak (North Andaman, 732 m) is highest; Duncan Passage separates South & Little Andaman; Ten Degree Channel separates Andaman from Nicobar; Indira Point (Great Nicobar) is India’s southernmost point (6°45′N).',
        'Lakshadweep Islands (Arabian Sea): Coral atolls and reefs built on the Chagos–Laccadive volcanic ridge; Nine Degree Channel separates Minicoy from main Lakshadweep (Amindivi/Cannanore), while Eight Degree Channel separates Minicoy from the Maldives.',
      ],
    },
    {
      id: 'phy-drainage-patterns',
      heading: '6. Drainage Patterns & Evolution of Indian River Systems',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'phy-p10',
          text: 'Drainage geometry reflects underlying rock structure and slope: Dendritic (branching tree-like over uniform rocks—Ganga plain), Trellis (primary tributaries parallel, secondary joining at right angles across folded/faulted belts—upper Narmada/Himalayan valleys), Radial (streams radiating outward from a central dome/volcano—Amarkantak Plateau giving rise to Narmada, Son, and Johilla), and Centripetal (streams converging into a central depression—Loktak Lake, Sambhar Lake).',
        },
        {
          id: 'phy-p11',
          text: 'Rivers pre-dating Himalayan uplift (Indus, Satluj, Alaknanda, Kali, Kosi, Brahmaputra) kept incising downward at the pace of mountain rise to carve deep Antecedent Gorges. Geologists E.H. Pascoe and G.E. Pilgrim posited a single Miocene "Indo-Brahma" (Shiwalik) river flowing from Assam to the Arabian Sea, later dismembered into Indus, Ganga, and Brahmaputra by Pleistocene uplift of the Potwar Plateau (Delhi Ridge) and down-warping of the Malda Gap.',
        },
      ],
    },
    {
      id: 'phy-himalayan-rivers',
      heading: '7. Himalayan River Systems: Indus, Ganga & Brahmaputra',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'phy-p12',
          text: 'Fed by both summer snow/glacier melt and monsoon rainfall, Himalayan rivers are perennial with high sediment loads, braided plains courses, and shifting channels.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'phy-indus',
          heading: 'Indus System & Indus Waters Treaty (1960)',
          paragraphs: [
            {
              id: 'phy-p13',
              text: 'Originating near Bokhar Chu glacier (Kailash Range, Tibet, known as Singi Khamban), the Indus slices between Ladakh and Zanskar ranges, joins Shyok/Gilgit/Kabul, and receives the Panchnad five rivers in Pakistan: Jhelum (Verinag, flows through Wular Lake & Srinagar), Chenab (largest Indus tributary, formed by Chandra + Bhaga), Ravi (Rohtang), Beas (Beas Kund, wholly within India meeting Satluj at Harike), and Satluj (antecedent river from Rakshastal/Mansarovar entering via Shipki La). Under the 1960 Indus Waters Treaty, India received full rights over the Eastern Rivers (Ravi, Beas, Satluj), while Pakistan received the Western Rivers (Indus, Jhelum, Chenab) with India allowed non-consumptive/run-of-the-river uses.',
            },
          ],
        },
        {
          id: 'phy-ganga',
          heading: 'Ganga System & Panch Prayag',
          paragraphs: [
            {
              id: 'phy-p14',
              text: 'Headstream Bhagirathi (Gangotri/Gaumukh) meets Alaknanda (Satopanth glacier) at Devprayag to become the Ganga, descending onto the plains at Haridwar. Upstream along the Alaknanda lie the Panch Prayag: Vishnuprayag (+ Dhauliganga), Nandaprayag (+ Nandakini), Karnaprayag (+ Pindar), Rudraprayag (+ Mandakini), and Devprayag (+ Bhagirathi). Major left-bank tributaries include Ramganga, Gomti (originates in plains at Fulhaar Jheel), Ghaghara, Gandak, Kosi ("Sorrow of Bihar" due to extreme braided avulsion), and Mahananda; right-bank tributaries include Yamuna (Yamunotri, joined by Chambal, Sind, Betwa, Ken from the Peninsula), Son (Amarkantak), and Damodar (via Hooghly distributary after Farakka).',
            },
          ],
        },
        {
          id: 'phy-brahmaputra',
          heading: 'Brahmaputra System',
          paragraphs: [
            {
              id: 'phy-p15',
              text: 'Originating in the Chemayungdung glacier near Mansarovar as the Yarlung Tsangpo, it flows ~1,200 km eastward across Tibet before executing a dramatic hairpin syntaxial gorge around Namcha Barwa to enter Arunachal Pradesh as the Siang/Dihang. Joined by Dibang and Lohit near Sadiya, it becomes the Brahmaputra across the braided Assam Valley (receiving Subansiri, Kameng, Manas, Sankosh on right bank and Burhi Dihing, Dhansiri, Kopili on left bank), turns south near Dhubri around the Garo Hills into Bangladesh (as Jamuna, receiving Teesta), joins the Ganga (Padma), and empties via Meghna into the Sundarbans.',
            },
          ],
        },
      ],
    },
    {
      id: 'phy-peninsular-rivers',
      heading: '8. Peninsular River Systems & Himalayan vs Peninsular Comparison',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'phy-p16',
          text: 'Peninsular rivers flow through mature, shallow, graded valleys determined by the Western Ghats water divide (running close to the west coast) and eastward plateau tilt—meaning most major rivers flow east into the Bay of Bengal and build deltas: Mahanadi (Sihawa, Chhattisgarh—Hirakud Dam), Godavari ("Dakshin Ganga", largest Peninsular basin at ~3.13 lakh km², rising at Trimbakeshwar with Pravara, Purna, Manjra, Penganga, Wardha, Wainganga/Pranhita, Indravati, Sabari), Krishna (Mahabaleshwar—Koyna, Bhima, Tungabhadra, Musi), and Kaveri (Brahmagiri Hills, Karnataka—Hemavati, Kabini, Bhavani, Amaravati; uniquely perennial because upper basin receives SW Monsoon and lower basin receives NE Monsoon).',
        },
        {
          id: 'phy-p17',
          text: 'Conversely, Narmada (Amarkantak—Dhuandhar Falls at Bhedaghat) and Tapi (Multai, Betul) occupy west-sloping structural rift valleys, cutting narrow estuaries into the Gulf of Khambhat without deltas. Other notable west-flowing rivers include Sabarmati, Mahi (the only river in India crossing the Tropic of Cancer twice), Luni (ephemeral inland drainage vanishing into Rann of Kachchh), and short swift Western Ghats streams (Mandovi, Zuari, Sharavati—Jog Falls, Periyar).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'himalayan-vs-peninsular-rivers',
            caption: 'Structural & Hydrological Comparison: Himalayan vs Peninsular River Systems',
            headers: ['Parameter', 'Himalayan Rivers', 'Peninsular Rivers'],
            rows: [
              ['Origin & Source of Water', 'High snow-clad Himalayan/Trans-Himalayan glaciers; perennial (snowmelt + monsoon)', 'Lower Peninsular plateaus & Western Ghats; seasonal/rainfed (except lower Kaveri double monsoon)'],
              ['Geological Nature & Age', 'Young, antecedent & consequent; active tectonic uplift', 'Old, mature consequent/superimposed; stable graded profile'],
              ['Valley & Channel Morphology', 'Deep V-shaped gorges in hills; broad meandering, oxbow lakes & braided shifting courses in plains (e.g., Kosi)', 'Broad shallow valleys with low gradient; rift valleys for Narmada–Tapi; fixed channels'],
              ['Sediment Load & Delta/Estuary', 'Immense silt load building vast fertile deltas (Sundarbans)', 'Lower silt load; East-flowing rivers build deltas (KG, Kaveri); West-flowing Narmada–Tapi form estuaries'],
              ['Drainage Basin & Hydro-Potential', 'Very large basins; vast irrigation & hydroelectricity potential in upper reaches', 'Smaller basins; high seasonality requires large storage reservoirs (Hirakud, Nagarjuna Sagar, Mettur)'],
            ],
          },
        },
      ],
    },
    {
      id: 'phy-water-challenges',
      heading: '9. River Basin Challenges, Inter-State Disputes & Interlinking',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'phy-p18',
          text: 'Indian drainage systems confront severe dual pressures: Himalayan basins suffer glacial retreat, unstable GLOF-prone moraine lakes (e.g., South Lhonak 2023), extreme monsoon cloudbursts, and heavy siltation/avulsion in the Indo-Gangetic plain, whereas Peninsular basins experience acute seasonal water stress, groundwater over-extraction, industrial/municipal pollution, and intense inter-state litigation (Kaveri, Krishna, Godavari, Mahanadi, Mahadayi disputes adjudicated under Article 262).',
        },
        {
          id: 'phy-p19',
          text: 'The National Perspective Plan for Interlinking of Rivers (30 links—14 Himalayan, 16 Peninsular, spearheaded by the Ken–Betwa Link Project) seeks to transfer monsoon surplus to drought-prone basins; however, geographers and ecologists flag major caveats: high energy pumping costs across topography, submergence of biodiversity corridors (Panna Tiger Reserve), altered estuarine salinity harming delta fisheries, and the reality that "surplus" monsoon basins themselves face dry-season deficits.',
        },
      ],
    },
    {
      id: 'phy-revision',
      heading: '10. Integrated Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'phy-p20',
          text: 'Keep four spatial frameworks sharp: (1) North–South Himalayan faults (ITSZ → MCT → MBT → HFT) and passes; (2) Bhabar–Terai–Bhangar–Khadar alluvial sequence + five Punjab Doabs; (3) Peninsular sub-blocks (including Meghalaya beyond Malda Fault) + Western vs Eastern Ghats passes/peaks + Island channels (8°, 9°, 10°, Duncan); and (4) complete tributary trees of Indus, Ganga (with Panch Prayag), Brahmaputra, Godavari, Krishna, Kaveri, and rift-valley Narmada–Tapi.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-phy-ncert',
      title: 'India: Physical Environment (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 2 & 3: Structure and Physiography; Drainage System',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-phy-soi',
      title: 'Physical Map of India & River Basin Atlas',
      institution: 'Survey of India / Central Water Commission (CWC)',
      chapterOrDocument: 'Physiographic Divisions, Passes & Major River Basins of India',
      url: 'https://www.surveyofindia.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-phy-gsi',
      title: 'Geology and Mineral Resources of India',
      institution: 'Geological Survey of India (GSI)',
      chapterOrDocument: 'Peninsular Shield, Deccan Traps, Malda Gap & Himalayan Thrust Belts',
      url: 'https://www.gsi.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-geo-phy-1',
      topicId: 'geo-indian-physiography-drainage',
      subjectId: 'geography',
      question:
        'Travelling southward from the Shiwalik foothills into the Indo-Gangetic Plains, what is the correct sequence of alluvial belts encountered?',
      options: [
        'Bhabar → Terai → Bhangar → Khadar',
        'Terai → Bhabar → Khadar → Bhangar',
        'Khadar → Bhangar → Terai → Bhabar',
        'Bhangar → Bhabar → Terai → Khadar',
      ],
      correctIndex: 0,
      explanation:
        'Coarse porous pebble fans (Bhabar, where rivers sink) immediately hug the Shiwaliks, followed southward by marshy Terai (where streams re-emerge), older elevated Bhangar terraces, and active flood-renewed Khadar.',
      incorrectOptionExplanations: {
        1: 'Bhabar lies upslope of Terai along the mountain break-of-slope.',
        2: 'This reverses the sequence completely.',
        3: 'Bhangar is older valley alluvium further downstream, not upslope of Bhabar.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-phy-2',
      topicId: 'geo-indian-physiography-drainage',
      subjectId: 'geography',
      question:
        'Why does the Kaveri River maintain water flow through most of the year compared to other Peninsular rivers like the Godavari or Krishna?',
      options: [
        'Its upper catchment in Karnataka receives Southwest Monsoon rains (June–Sept) while its lower catchment in Tamil Nadu receives Northeast Monsoon rains (Oct–Dec).',
        'It originates in the glaciers of the Nilgiri Hills.',
        'It flows through a deep rift valley fed by geothermal springs.',
        'It receives meltwater diverted from the Brahmaputra basin.',
      ],
      correctIndex: 0,
      explanation:
        'The Kaveri spans two distinct monsoon regimes—SW monsoon rainfall in its upper/western basin and NE (retreating) monsoon rainfall in its lower Tamil Nadu basin—making it uniquely perennial among Peninsular rivers.',
      incorrectOptionExplanations: {
        1: 'The Nilgiris have no permanent glaciers.',
        2: 'Narmada and Tapi flow in rift valleys, not the Kaveri.',
        3: 'No water diversion connects Brahmaputra to Kaveri.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-phy-3',
      topicId: 'geo-indian-physiography-drainage',
      subjectId: 'geography',
      question:
        'Which structural fault separates the Meghalaya (Shillong) Plateau from the main Chotanagpur Peninsular block?',
      options: [
        'Main Boundary Thrust (MBT)',
        'Malda Fault (Garo–Rajmahal Gap)',
        'Indus–Tsangpo Suture Zone (ITSZ)',
        'Himalayan Frontal Thrust (HFT)',
      ],
      correctIndex: 1,
      explanation:
        'The down-faulted Malda Fault (Garo–Rajmahal Gap), now filled with Ganga–Brahmaputra alluvium, separates the Chotanagpur Plateau from its northeastern Peninsular extension in Meghalaya and Karbi-Anglong.',
      incorrectOptionExplanations: {
        0: 'MBT separates the Lesser Himalayas from the Shiwaliks.',
        2: 'ITSZ marks the India–Eurasia collision suture in Ladakh/Tibet.',
        3: 'HFT marks the boundary between the Shiwaliks and the Indo-Gangetic Plains.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-phy-4',
      topicId: 'geo-indian-physiography-drainage',
      subjectId: 'geography',
      question:
        'Which of the following rivers flows through a structural rift valley, forms an estuary rather than a delta, and originates at Amarkantak Plateau?',
      options: ['Tapi', 'Narmada', 'Mahi', 'Godavari'],
      correctIndex: 1,
      explanation:
        'The Narmada rises at Amarkantak Plateau (Madhya Pradesh), flows westward through a rift valley bounded by the Vindhyas and Satpuras, and discharges via an estuary into the Gulf of Khambhat.',
      incorrectOptionExplanations: {
        0: 'Tapi flows in a parallel rift valley south of the Satpuras, but originates at Multai (Betul), not Amarkantak.',
        2: 'Mahi rises in the Vindhyas (Dhar, MP) and crosses the Tropic of Cancer twice, not from Amarkantak.',
        3: 'Godavari rises at Trimbakeshwar (Maharashtra), flows eastward, and builds a large delta.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-geo-phy-5',
      topicId: 'geo-indian-physiography-drainage',
      subjectId: 'geography',
      question:
        'Arrange the following Himalayan rivers’ major tributaries or island channels carefully—which pair is INCORRECTLY matched?',
      options: [
        'Ten Degree Channel — Separates Little Andaman from Car Nicobar',
        'Nine Degree Channel — Separates Minicoy from the main Lakshadweep archipelago',
        'Rudraprayag — Confluence of Alaknanda and Mandakini',
        'Karnaprayag — Confluence of Alaknanda and Bhagirathi',
      ],
      correctIndex: 3,
      explanation:
        'Karnaprayag is the confluence of Alaknanda and Pindar; the confluence of Alaknanda and Bhagirathi—where the river takes the name Ganga—is Devprayag.',
      incorrectOptionExplanations: {
        0: 'Ten Degree Channel separates the Andaman group from the Nicobar group.',
        1: 'Nine Degree Channel separates Minicoy from Kavaratti/main Lakshadweep (Eight Degree separates Minicoy from Maldives).',
        2: 'Rudraprayag is indeed the junction of Alaknanda and Mandakini (coming from Kedarnath).',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default topic;
