import type { StudyTopic } from '../../types/content';

export const envBiodiversityConservation: StudyTopic = {
  id: 'env-biodiversity-conservation',
  subjectId: 'environment',
  unitId: 'env-u1',
  unitTitle: 'Ecology, Biodiversity & Pollution',
  chapterId: 'env-c2',
  chapterTitle: 'Biodiversity, Protected Areas & Wildlife Act 1972',
  title: 'Biodiversity Conservation, Protected Area Network & Wildlife (Protection) Act, 1972',
  description:
    'Exhaustive study of biodiversity hierarchies, alpha-beta-gamma diversity, latitudinal gradients, India’s 10 biogeographic zones and 4 hotspots, IUCN Red List categories, in-situ/ex-situ frameworks, UNESCO Biosphere Reserves, Project Tiger/Elephant, and the Wild Life (Protection) Act, 1972 (2022 Amendment).',
  syllabusMapping: ['upsc-pre-env-biodiversity'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III'],
  difficulty: 'foundation',
  estimatedMinutes: 38,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'geography',
      rationale:
        'India’s 10 biogeographic zones, tropical-subtropical climatic belts, and forest types (Champion & Seth classification) directly mirror physiographic and climatic zones.',
    },
    {
      subjectId: 'polity',
      rationale:
        'Concurrent List entry 17A/17B (42nd Constitutional Amendment), Article 48A, Article 51A(g), and Gram Sabha consent under FRA 2006 / PESA intersect environmental governance with federalism.',
    },
  ],
  importantFacts: [
    'Biodiversity was popularized by sociobiologist Edward O. Wilson across three levels: Genetic diversity (e.g., Rauwolfia vomitoria reserpine potency variations), Species diversity, and Ecological/Ecosystem diversity.',
    'India occupies ~2.4% of global land area yet harbours ~7–8% of recorded global species (over 45,000 plant and 91,000+ animal species) and spans 4 global Biodiversity Hotspots: Himalaya, Indo-Burma, Western Ghats–Sri Lanka, and Sundaland (Nicobar Islands).',
    'Under R.H. Whittaker’s classification, Alpha diversity measures species richness within a single habitat, Beta diversity measures species turnover between habitats, and Gamma diversity measures total richness across an entire landscape.',
    'The Wild Life (Protection) Amendment Act, 2022 rationalized the Act’s schedules from six to four: Schedule I (highest protection animals), Schedule II (lesser protection animals), Schedule III (protected plants), and Schedule IV (CITES-listed specimens), omitting the standalone Vermin Schedule V.',
    'India has 18 Biosphere Reserves, of which 12 are recognized under UNESCO’s Man and the Biosphere (MAB) World Network (Nilgiri was the first in 2000; Panna was the 12th in 2020).',
    'No alteration of the boundaries of a National Park or Wildlife Sanctuary can be made by a State Government except on the recommendation of the National Board for Wild Life (NBWL), chaired by the Prime Minister.',
    'Eco-Sensitive Zones (ESZs) around Protected Areas are notified under the Environment (Protection) Act, 1986 (not the Wildlife Act 1972), functioning as shock absorbers up to ~10 km (or site-specific boundaries per Supreme Court 2022/2023 orders).',
  ],
  sections: [
    {
      id: 'bio-levels-patterns',
      heading: '1. Levels of Biodiversity, Measurement Indices & Spatial Gradients',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'bio-p1',
          text: 'Biological diversity refers to the variability among living organisms from terrestrial, marine, and aquatic ecosystems and the ecological complexes of which they are part. Genetic diversity enables populations to adapt to changing climates and pathogens (e.g., over 50,000 genetically distinct rice strains and 1,000 mango varieties in India). Species diversity reflects both Species Richness (total number of species) and Species Evenness (relative abundance uniformity). Ecosystem diversity encompasses variations across habitats, trophic webs, and biomes.',
          keyPoint: true,
        },
        {
          id: 'bio-p2',
          text: 'Biodiversity is distributed unevenly across Earth, peaking in the tropics and declining toward the poles (Latitudinal Diversity Gradient). Three classical ecological hypotheses explain tropical richness: (1) Evolutionary Time—tropics remained undisturbed by Pleistocene glaciations, permitting uninterrupted speciation; (2) Solar Energy & Productivity—higher tropical insolation drives greater primary productivity supporting narrower niches; and (3) Environmental Stability—low seasonal fluctuation promotes specialized coevolution.',
        },
      ],
      bulletPoints: [
        'Alpha (α) Diversity: Species richness within a specific local community or micro-habitat.',
        'Beta (β) Diversity: Rate of species turnover or compositional change across adjacent habitats along an environmental gradient.',
        'Gamma (γ) Diversity: Overall species diversity across an entire geographic region or landscape.',
        'Rivet Popper Hypothesis (Paul Ehrlich): Analogizes species in an ecosystem to rivets on an airplane wing—losing a few may not crash the plane immediately, but removing critical "keystone" rivets compromises structural survival.',
      ],
    },
    {
      id: 'bio-india-hotspots',
      heading: '2. India’s Biogeographic Zones & Global Biodiversity Hotspots',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bio-p3',
          text: 'The Wildlife Institute of India (WII) divides India into 10 Biogeographic Zones (Trans-Himalaya, Himalaya, Desert, Semi-Arid, Western Ghats, Deccan Peninsula [largest zone, ~42% area], Gangetic Plain, Coasts, North-East, and Islands), further subdivided into 27 biotic provinces. India’s high endemism stems from its unique position at the confluence of three biogeographic realms: Palaearctic, Indo-Malayan, and Afrotropical.',
        },
        {
          id: 'bio-p4',
          text: 'Proposed by Norman Myers (1988) and adopted by Conservation International, a global Biodiversity Hotspot must satisfy two strict quantitative criteria: (1) it must contain at least 1,500 endemic vascular plant species (>0.5% of global total), and (2) it must have lost at least 70% of its original primary natural vegetation (retaining ≤30%). Four of Earth’s 36 hotspots intersect India.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'india-hotspots-table',
            caption: 'Four Global Biodiversity Hotspots Overlapping India',
            headers: ['Hotspot Name', 'Indian Geographic Coverage', 'Characteristic Endemic / Flagship Fauna & Flora'],
            rows: [
              [
                'Himalaya',
                'Entire Indian Himalayan Region (Ladakh/J&K to Arunachal Pradesh)',
                'Snow leopard, Red panda, Himalayan tahr, Musk deer, Rhododendrons',
              ],
              [
                'Indo-Burma',
                'North-Eastern India south of Brahmaputra (excluding Assam plains) + Andaman Islands',
                'Sangai (brow-antlered deer), Hoolock gibbon, White-winged duck, Pitcher plant (Nepenthes khasiana)',
              ],
              [
                'Western Ghats–Sri Lanka',
                'Sahyadri ranges from Gujarat/Maharashtra through Kerala & Tamil Nadu',
                'Lion-tailed macaque, Nilgiri tahr, Malabar civet, Purple frog (Nasikabatrachus), Neelakurinji',
              ],
              [
                'Sundaland',
                'Nicobar group of islands (Great Nicobar & Car Nicobar)',
                'Nicobar megapode, Saltwater crocodile, Nicobar long-tailed macaque, Leatherback turtle',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'bio-threats-iucn',
      heading: '3. Drivers of Biodiversity Loss & IUCN Red List Architecture',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'bio-p5',
          text: 'Jared Diamond’s "Evil Quartet" summarizes the four principal anthropogenic drivers of extinction: (1) Habitat loss and fragmentation (single largest driver, e.g., tropical deforestation), (2) Over-exploitation (passenger pigeon, Steller’s sea cow, overfishing), (3) Invasive Alien Species (Water hyacinth Eichhornia crassipes, Lantana camara, Prosopis juliflora, African catfish Clarias gariepinus), and (4) Co-extinctions (obligate mutualists dying alongside hosts).',
        },
        {
          id: 'bio-p6',
          text: 'The International Union for Conservation of Nature (IUCN, founded 1948, HQ Gland, Switzerland) maintains the Red List of Threatened Species across nine categories based on population decline rate, geographic range, and mature individual counts. Only three categories constitute "Threatened" species: Critically Endangered (CR), Endangered (EN), and Vulnerable (VU).',
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'iucn-categories-hierarchy',
          title: 'IUCN Red List Nine-Category Assessment Structure',
          root: {
            label: 'All Assessed & Unassessed Taxa',
            children: [
              { label: 'Not Evaluated (NE)' },
              { label: 'Data Deficient (DD)' },
              {
                label: 'Adequate Data Evaluated',
                children: [
                  { label: 'Least Concern (LC)' },
                  { label: 'Near Threatened (NT)' },
                  {
                    label: 'Threatened Categories',
                    note: 'Primary conservation priority tiers',
                    children: [
                      { label: 'Vulnerable (VU)', note: 'High risk of extinction in the wild (e.g., Olive Ridley turtle, Snow leopard)' },
                      { label: 'Endangered (EN)', note: 'Very high risk (e.g., Royal Bengal Tiger, Indian Elephant, Red Panda)' },
                      { label: 'Critically Endangered (CR)', note: 'Extremely high risk (e.g., Great Indian Bustard, Gharial, Pygmy Hog, Jerdon’s Courser)' },
                    ],
                  },
                  { label: 'Extinct in the Wild (EW)' },
                  { label: 'Extinct (EX)', note: 'e.g., Cheetah in India (1952 prior to reintroduction), Pink-headed Duck (unconfirmed/presumed)' },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'bio-insitu-exsitu',
      heading: '4. In-Situ vs Ex-Situ Conservation & UNESCO Biosphere Reserves',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'bio-p7',
          text: 'In-situ conservation ("on-site") protects species within their natural evolutionary habitats, maintaining coadapted gene complexes, pollination webs, and predator-prey dynamics (National Parks, Wildlife Sanctuaries, Tiger Reserves, Biosphere Reserves, Sacred Groves). Ex-situ conservation ("off-site") acts as an insurance backstop outside natural habitats via Zoological Parks (regulated by Central Zoo Authority), Botanical Gardens, National Bureau of Plant Genetic Resources (NBPGR) seed banks, cryopreservation at −196°C in liquid nitrogen, and captive breeding centres.',
          keyPoint: true,
        },
        {
          id: 'bio-p8',
          text: 'Launched by UNESCO in 1971, the Man and the Biosphere (MAB) Programme designates Biosphere Reserves across three concentric zones: (1) Core Zone (legally protected NP/Sanctuary free of human disturbance), (2) Buffer Zone (surrounds core; limited scientific research, monitoring, eco-tourism, and traditional resource access), and (3) Transition Zone (outermost cooperation area where local communities, forestry, and sustainable agriculture coexist).',
        },
      ],
      bulletPoints: [
        '12 Indian Biosphere Reserves in UNESCO MAB World Network: Nilgiri (2000), Gulf of Mannar (2001), Sundarbans (2001), Nanda Devi (2004), Nokrek (2009), Pachmarhi (2009), Similipal (2009), Achanakmar-Amarkantak (2012), Great Nicobar (2013), Agasthyamala (2016), Khangchendzonga (2018), and Panna (2020).',
        'Sacred Groves (Devarakadu in Karnataka, Orans in Rajasthan, Law Kyntang in Meghalaya, Kavu in Kerala) represent traditional community-protected in-situ refugia.',
      ],
    },
    {
      id: 'bio-pa-network',
      heading: '5. Statutory Protected Area Categories in India',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'bio-p9',
          text: 'The Wild Life (Protection) Act, 1972 establishes four statutory Protected Area categories, alongside Tiger Reserves under Chapter IVB (inserted in 2006). Understanding legal distinctions between National Parks, Wildlife Sanctuaries, Conservation Reserves, and Community Reserves is a perennial Prelims requirement.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'protected-areas-table',
            caption: 'Statutory Protected Area Categories under the Wild Life (Protection) Act, 1972',
            headers: ['Category', 'Statutory Section & Land Ownership', 'Grazing & Private Rights', 'Boundary Modification Rule'],
            rows: [
              [
                'National Park',
                'Section 35; Government land',
                'Strictly prohibited; no private rights, grazing, or forestry extraction allowed',
                'State Govt only on recommendation of National Board for Wild Life (NBWL)',
              ],
              [
                'Wildlife Sanctuary',
                'Section 18; Government / notified land',
                'Certain regulated rights or grazing may be permitted by Chief Wildlife Warden if consistent with conservation',
                'State Govt only on recommendation of NBWL',
              ],
              [
                'Conservation Reserve',
                'Section 36A (2002 Amendment); State-owned land adjacent to NPs/Sanctuaries',
                'Managed via Conservation Reserve Management Committee after local consultation; protects corridors',
                'State Govt in consultation with local communities',
              ],
              [
                'Community Reserve',
                'Section 36C (2002 Amendment); Private or community-volunteered land',
                'Traditional sustainable practices continue; no change in land-use pattern except via management committee resolution',
                'State Govt on recommendation of Community Reserve Management Committee',
              ],
              [
                'Tiger Reserve',
                'Section 38V (2006 Amendment); Core (Critical Tiger Habitat) + Buffer',
                'Core kept inviolate; voluntary relocation with consent under FRA 2006; Buffer promotes coexistence',
                'Requires approval of NTCA and recommendation of NBWL',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'bio-wpa-2022',
      heading: '6. Wild Life (Protection) Act, 1972 & the 2022 Amendment',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'bio-p10',
          text: 'Enacted under Article 252 (following resolutions by 11 States) and anchored constitutionally in Article 48A and Article 51A(g), the Wild Life (Protection) Act, 1972 created a unified pan-India framework for wildlife protection, hunting prohibitions, and Protected Areas. Statutory bodies created under the Act include the National Board for Wild Life (NBWL), State Boards for Wild Life (SBWL), Central Zoo Authority (CZA), National Tiger Conservation Authority (NTCA), and Wildlife Crime Control Bureau (WCCB).',
        },
        {
          id: 'bio-p11',
          text: 'To implement India’s obligations under CITES (Convention on International Trade in Endangered Species) and curb invasive alien threats, Parliament passed the Wild Life (Protection) Amendment Act, 2022 (effective April 2023).',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Rationalization of Schedules (6 → 4): Schedule I (animal species with highest level of protection), Schedule II (animal species with lesser protection), Schedule III (protected plant species—previously Schedule VI), and Schedule IV (specimens listed in CITES Appendices I, II, and III).',
        'Removal of Standalone Schedule V (Vermin): The separate Vermin schedule was omitted; the Central Government retains power under Section 62 to notify specific Schedule II wild animals as vermin in specified areas for a limited period.',
        'Chapter VB (CITES Implementation): Establishes Management Authority and Scientific Authority for CITES permits, prohibits unpermitted possession/transfer/breeding of Appendix I specimens, and mandates registration of live scheduled specimens.',
        'Invasive Alien Species (Section 62A): Empowers the Central Government to regulate or prohibit the import, trade, possession, or proliferation of invasive alien species threatening Indian wildlife.',
        'Elephant Transfer Exception (Section 43): Permits transfer or transport of live captive elephants for religious or any other purpose by owners holding valid ownership certificates, subject to Central Government rules (a widely debated provision).',
      ],
    },
    {
      id: 'bio-flagship-projects',
      heading: '7. Species-Specific Conservation Programmes & Eco-Sensitive Zones',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'bio-p12',
          text: 'India operates targeted flagship species programmes that protect entire trophic umbrellas: Project Tiger (1973, administered by NTCA since 2006; utilizes M-STrIPES geospatial patrolling and CA|TS accreditation), Project Elephant (1992, focusing on Elephant Corridors and MIKE—Monitoring the Illegal Killing of Elephants), Project Snow Leopard (2009), Project Dolphin (Gangetic & marine dolphins), and Project Cheetah (2022, transcontinental reintroduction of Acinonyx jubatus jubatus from Namibia and South Africa to Kuno National Park, MP).',
        },
        {
          id: 'bio-p13',
          text: 'Eco-Sensitive Zones (ESZs) are notified by MoEFCC under Section 3(2)(v) of the Environment (Protection) Act, 1986 around National Parks and Sanctuaries to regulate polluting industries, mining, and commercial construction—classifying activities into Prohibited (commercial mining, sawmills, polluting industries), Regulated (felling trees, hotels, groundwater extraction), and Permitted (ongoing agriculture, rainwater harvesting, organic farming).',
        },
      ],
    },
    {
      id: 'bio-challenges',
      heading: '8. Conservation Challenges: Human–Wildlife Conflict & Linear Infrastructure',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'bio-p14',
          text: 'Key operational challenges include escalating human–wildlife conflict (elephants, leopards, nilgai, wild boar raiding crops along fragmented forest edges), linear infrastructure fragmentation (highways, railway tracks, canals, and high-tension power lines electrocuting Great Indian Bustards in Thar), and institutional friction between strict exclusionary conservation and livelihood rights under the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006.',
        },
        {
          id: 'bio-p15',
          text: 'Balancing infrastructure with connectivity requires wildlife overpasses/underpasses (e.g., Pench NH-44 mitigation structures), underground cabling in Great Indian Bustard habitats (per Supreme Court directives), and community-led eco-development.',
        },
      ],
    },
    {
      id: 'bio-summary',
      heading: '9. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bio-p16',
          text: 'Key statutory and ecological checkpoints for rapid pre-exam review:',
        },
      ],
      bulletPoints: [
        '4 Global Hotspots in India: Himalaya, Indo-Burma, Western Ghats–Sri Lanka, Sundaland (Nicobar); Hotspot criteria = ≥1,500 endemic vascular plants AND ≥70% habitat loss.',
        'WPA 1972 (2022 Amendment): 4 Schedules (I = highest animal protection; II = lesser animal protection; III = protected plants; IV = CITES Appendices); Vermin schedule removed (Sec 62 remains).',
        'National Park = zero grazing/rights; Wildlife Sanctuary = Chief Wildlife Warden may regulate grazing/rights; Both require NBWL approval to alter boundaries.',
        'Eco-Sensitive Zones (ESZs) are notified under EPA 1986, NOT WPA 1972.',
        'NTCA (statutory under WPA 2006 Amendment) governs Tiger Reserves; NBWL is chaired by the Prime Minister.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-bio-wpa',
      title: 'The Wild Life (Protection) Act, 1972 (as amended by Act 18 of 2022)',
      institution: 'Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India',
      chapterOrDocument: 'Chapters IV, IVA, IVB, VB & Schedules I–IV',
      url: 'https://moef.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bio-ncert',
      title: 'Biology (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 13: Biodiversity and Conservation',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bio-wii',
      title: 'Protected Area Network & Biogeographic Classification of India',
      institution: 'Wildlife Institute of India (WII), Dehradun',
      chapterOrDocument: 'ENVIS Centre on Wildlife & Protected Areas',
      url: 'https://wii.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-env-bio-1',
      topicId: 'env-biodiversity-conservation',
      subjectId: 'environment',
      question:
        'Under the Wild Life (Protection) Amendment Act, 2022, how many Schedules are currently structured in the Act, and what does Schedule IV cover?',
      options: [
        'Six schedules; Schedule IV covers vermin species',
        'Four schedules; Schedule IV covers specimens listed in the Appendices of CITES',
        'Four schedules; Schedule IV covers exclusively marine corals',
        'Five schedules; Schedule IV covers protected plants',
      ],
      correctIndex: 1,
      explanation:
        'The 2022 Amendment streamlined the Act from six schedules to four: Schedule I (highest protection animals), Schedule II (lesser protection animals), Schedule III (protected plants), and Schedule IV (CITES-listed specimens).',
      incorrectOptionExplanations: {
        0: 'The 2022 Amendment reduced six schedules down to four and removed the separate Vermin schedule.',
        2: 'Marine corals remain under Schedule I/CITES provisions; Schedule IV specifically implements CITES Appendices.',
        3: 'Protected plants were moved from old Schedule VI to Schedule III, and the total count is four schedules.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-bio-2',
      topicId: 'env-biodiversity-conservation',
      subjectId: 'environment',
      question:
        'Which of the following is an example of Ex-situ biodiversity conservation?',
      options: [
        'Kaziranga National Park',
        'Nilgiri Biosphere Reserve',
        'Cryopreservation of gametes and seed banks',
        'Sacred groves in Meghalaya',
      ],
      correctIndex: 2,
      explanation:
        'National Parks, Biosphere Reserves, and sacred groves protect organisms inside their natural ecosystems (In-situ), whereas seed banks, zoological parks, and cryopreservation preserve genetic material outside natural habitats (Ex-situ).',
      incorrectOptionExplanations: {
        0: 'Kaziranga National Park protects the one-horned rhinoceros in its natural alluvial grassland habitat (In-situ).',
        1: 'Nilgiri Biosphere Reserve conserves Western Ghats ecosystems in situ across Kerala, Tamil Nadu, and Karnataka.',
        3: 'Sacred groves (Law Kyntang) are community-conserved natural forest patches (In-situ).',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-bio-3',
      topicId: 'env-biodiversity-conservation',
      subjectId: 'environment',
      question:
        'Under which Indian statute are Eco-Sensitive Zones (ESZs) around National Parks and Wildlife Sanctuaries legally notified by the Central Government?',
      options: [
        'The Wild Life (Protection) Act, 1972',
        'The Indian Forest Act, 1927',
        'The Environment (Protection) Act, 1986',
        'The Biological Diversity Act, 2002',
      ],
      correctIndex: 2,
      explanation:
        'Although ESZs buffer National Parks and Sanctuaries created under WPA 1972, the legal power to notify ESZs and restrict industrial/mining activities derives from Section 3(2)(v) of the Environment (Protection) Act, 1986.',
      incorrectOptionExplanations: {
        0: 'WPA 1972 does not explicitly use the term "Eco-Sensitive Zone"; this is a classic UPSC Prelims trap.',
        1: 'The Indian Forest Act, 1927 governs Reserved, Protected, and Village Forests, not ESZ notifications around PAs.',
        3: 'The Biological Diversity Act, 2002 establishes Biodiversity Heritage Sites (BHS), not ESZs.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-bio-4',
      topicId: 'env-biodiversity-conservation',
      subjectId: 'environment',
      question:
        'Which four global Biodiversity Hotspots intersect with Indian territory?',
      options: [
        'Himalaya, Indo-Burma, Western Ghats–Sri Lanka, and Sundaland (Nicobar Islands)',
        'Thar Desert, Indo-Gangetic Plains, Deccan, and Sundarbans',
        'Eastern Ghats, Himalaya, Central Highlands, and Lakshadweep',
        'Himalaya, Andaman, Rann of Kachchh, and Malwa',
      ],
      correctIndex: 0,
      explanation:
        'Conservation International’s global hotspots overlapping India are: Himalaya, Indo-Burma, Western Ghats & Sri Lanka, and Sundaland (which includes the Nicobar group of islands).',
      incorrectOptionExplanations: {
        1: 'Thar Desert, Gangetic Plains, and Deccan are Indian biogeographic zones, not global biodiversity hotspots.',
        2: 'Eastern Ghats and Central Highlands do not meet the global hotspot thresholds.',
        3: 'Note that Andaman Islands fall within Indo-Burma, while Nicobar Islands fall within Sundaland; Rann of Kachchh and Malwa are not hotspots.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-env-bio-5',
      topicId: 'env-biodiversity-conservation',
      subjectId: 'environment',
      question:
        'Which statutory body’s recommendation is mandatory before a State Government alters the boundaries of a National Park or Wildlife Sanctuary, and who chairs it?',
      options: [
        'National Tiger Conservation Authority; chaired by the Union Environment Minister',
        'National Board for Wild Life (NBWL); chaired by the Prime Minister of India',
        'Central Zoo Authority; chaired by the Cabinet Secretary',
        'National Biodiversity Authority; chaired by the President of India',
      ],
      correctIndex: 1,
      explanation:
        'Sections 26A(3) and 35(5) of the Wild Life (Protection) Act, 1972 mandate NBWL’s recommendation for boundary alterations of Sanctuaries and National Parks. Under Section 5A, the Prime Minister is the ex-officio Chairperson of NBWL.',
      incorrectOptionExplanations: {
        0: 'NTCA (chaired by the Union Environment Minister) specifically approves Tiger Reserve boundary changes alongside NBWL, not all Sanctuaries/NPs.',
        2: 'CZA oversees zoological parks and captive animal standards, not Protected Area boundaries.',
        3: 'NBA regulates Access and Benefit Sharing under the Biological Diversity Act, 2002 and is not chaired by the President.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
