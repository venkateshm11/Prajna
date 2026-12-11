import type { StudyTopic } from '../../types/content';

export const histMauryanGupta: StudyTopic = {
  id: 'hist-mauryan-gupta',
  subjectId: 'history',
  unitId: 'hist-u1',
  unitTitle: 'Ancient & Medieval India, Art & Culture',
  chapterId: 'hist-c3',
  chapterTitle: 'Mauryan & Gupta Empires',
  title: 'Mauryan & Gupta Empires: Statecraft, Ashokan Dhamma, Economy & Classical Culture',
  description:
    'Exhaustive examination of the Mauryan Empire (Chandragupta, Kautilya’s Arthashastra, Megasthenes’ Indica, Ashoka’s Dhamma and Edicts), the Post-Mauryan transitional kingdoms (Indo-Greeks, Shakas, Kushanas, Satavahanas), and the Gupta Empire (Samudragupta, Chandragupta II, administration, agrarian grants, feudalism debate, science, literature, and decline).',
  syllabusMapping: ['upsc-pre-hist-ancient-med'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 60,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale:
        'Kautilya’s Saptanga state model, Ashokan ethical governance, and Gupta decentralized administrative tiers form foundational chapters in Indian political thought.',
    },
    {
      subjectId: 'governance',
      rationale:
        'Ashoka’s Dhamma Mahamattas, welfare works, and public grievance mechanisms in Pillar and Rock Edicts exemplify early public ethics.',
    },
  ],
  importantFacts: [
    'Founded by Chandragupta Maurya (c. 321 BCE) with Kautilya’s counsel, the Mauryan Empire became the first pan-Indian state spanning from Afghanistan to Karnataka (leaving out only the deep Tamilakam south and Assam).',
    'James Prinsep deciphered the Brahmi and Kharoshthi scripts in 1837, identifying the royal title "Devanampiya Piyadassi" with Emperor Ashoka (explicitly named "Ashoka" at Maski, Gujarra, Nittur, and Udegolam).',
    'Major Rock Edict XIII records Ashoka’s remorse after the Kalinga War (261 BCE) and announces the shift from Bherighosha (war drum) to Dhammaghosha (moral persuasion).',
    'Kautilya’s Arthashastra outlines the Saptanga (seven-limbed) state, 18 high-ranking Tirthas, and 27 Adhyakshas overseeing mines, state farms (Sita lands), textiles, and customs.',
    'Post-Mauryan powers—especially Kushanas (Kanishka) and Satavahanas (Gautamiputra Satakarni)—integrated India into Silk Route and Indo-Roman maritime trade, issuing India’s earliest regular gold coins (Kushana Dinara) and Satavahana lead/potin coinage.',
    'The Gupta Era commenced in 319–320 CE under Chandragupta I; Samudragupta’s conquests are chronicled by Harisena in the Prayaga Prashasti inscribed on an Ashokan pillar at Allahabad.',
    'The earliest epigraphic evidence of Sati appears in the Eran Pillar Inscription of Bhanugupta (510 CE), while Gupta-period Agrahara and Brahmadeya land grants sparked R.S. Sharma’s "Indian Feudalism" debate.',
  ],
  sections: [
    {
      id: 'mg-intro',
      heading: '1. Introduction: India’s Two Classical Imperial Formations',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'mg-intro-p1',
          text: 'Between the late 4th century BCE and the mid-6th century CE, northern and peninsular India witnessed two contrasting imperial experiments: the Mauryan Empire (c. 321–185 BCE), renowned for its ambitious bureaucratic centralization, monumental stone edicts, and ideological outreach through Ashokan Dhamma; and the Gupta Empire (c. 319–550 CE), celebrated for cultural, literary, and scientific efflorescence alongside a more decentralized, tributary-feudatory political architecture.',
          keyPoint: true,
        },
        {
          id: 'mg-intro-p2',
          text: 'Separating these two empires was a vibrant five-century Post-Mauryan interlude (c. 200 BCE–300 CE) featuring the Shungas, Satavahanas, Indo-Greeks, Shakas, and Kushanas. Rather than a "dark age", this intermediate era witnessed booming monetization, guild-driven craft production, transcontinental Silk Route and Indian Ocean trade, and transformative shifts in Buddhism and temple Hinduism.',
        },
      ],
    },
    {
      id: 'mg-mauryan-polity',
      heading: '2. Historical Development of the Mauryan Empire (c. 321–185 BCE)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'mg-mhist-p1',
          text: 'Taking advantage of popular resentment against Dhana Nanda’s fiscal exactions and the power vacuum left by Alexander’s retreat in the northwest, Chandragupta Maurya—guided by his mentor Chanakya (Kautilya/Vishnugupta)—overthrew the Nanda dynasty around 321 BCE. Around 305 BCE, Chandragupta repelled Seleucus Nicator; under their treaty, Seleucus ceded Arachosia (Kandahar), Gedrosia (Balochistan), Paropamisadae (Kabul), and Aria (Herat) in exchange for 500 war elephants and a matrimonial alliance, dispatching ambassador Megasthenes to the Pataliputra court.',
          keyPoint: true,
        },
        {
          id: 'mg-mhist-p2',
          text: 'Jaina tradition (Parisistaparvan) states Chandragupta abdicated in favour of his son Bindusara, migrated with Bhadrabahu to Shravanabelagola (Karnataka), and ended his life via Sallekhana. Bindusara ("Amitrochates" / Amitraghata, slayer of foes) consolidated Deccan territories up to Mysore and exchanged embassies with Antiochus I of Syria. His son Ashoka (r. c. 268–232 BCE) fought a devastating war against Kalinga in his eighth regnal year (261 BCE), whose carnage prompted a profound personal and political reorientation toward non-violence and Dhamma.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'mg-imperial-timeline',
          title: 'Chronology from Mauryan Foundation to Gupta Decline',
          items: [
            {
              yearOrPeriod: 'c. 321–297 BCE',
              event: 'Chandragupta Maurya',
              significance:
                'Overthrew Nandas; treaty with Seleucus Nicator (305 BCE); unified northern and western India under Magadhan hegemony.',
            },
            {
              yearOrPeriod: 'c. 268–232 BCE',
              event: 'Emperor Ashoka',
              significance:
                'Kalinga War (261 BCE); promulgated Rock and Pillar Edicts across the subcontinent; Third Buddhist Council at Pataliputra.',
            },
            {
              yearOrPeriod: '185 BCE',
              event: 'Fall of Mauryas',
              significance:
                'Last Mauryan king Brihadratha assassinated by his commander Pushyamitra Shunga.',
            },
            {
              yearOrPeriod: 'c. 1st c. BCE–3rd c. CE',
              event: 'Post-Mauryan Mosaic',
              significance:
                'Satavahanas in Deccan; Rudradaman I (Shaka); Kanishka (Kushana, 78 CE Shaka Era association); Chera-Chola-Pandya Sangam polities.',
            },
            {
              yearOrPeriod: '319–335 CE',
              event: 'Chandragupta I (Gupta Dynasty)',
              significance:
                'Married Lichchhavi princess Kumaradevi; assumed title Maharajadhiraja; initiated Gupta Era (319–320 CE).',
            },
            {
              yearOrPeriod: '335–415 CE',
              event: 'Samudragupta & Chandragupta II',
              significance:
                'Military zenith (Prayaga Prashasti); conquest of Shakas of western India; visit of Chinese pilgrim Faxian (Fa-Hien).',
            },
            {
              yearOrPeriod: '415–550 CE',
              event: 'Kumaragupta I, Skandagupta & Decline',
              significance:
                'Foundation of Nalanda Mahavihara; Skandagupta repelled early Hunas (Bhitari pillar), followed by fragmentation under later Hunas and regional feudatories.',
            },
          ],
        },
      ],
    },
    {
      id: 'mg-mauryan-admin',
      heading: '3. Mauryan Statecraft: Arthashastra, Indica & Provincial Machinery',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'mg-ma-p1',
          text: 'Our reconstruction of Mauryan governance draws upon three complementary sources: Kautilya’s Arthashastra (a normative Sanskrit treatise on polity, economics, and espionage, whose core reflects early Mauryan reality with later interpolations), fragments of Megasthenes’ Indica (preserved in Strabo, Arrian, and Diodorus), and Ashokan epigraphs. Kautilya conceives the state as an organic whole of seven limbs (Saptanga): Swami (king), Amatya (ministers), Janapada (territory and population), Durga (fortified capital), Kosha (treasury), Danda/Bala (army), and Mitra (ally).',
        },
        {
          id: 'mg-ma-p2',
          text: 'Historians like Romila Thapar caution against viewing the entire Mauryan Empire as uniformly centralized. Rather, imperial control operated unevenly across three zones: (1) a tightly administered metropolitan core (Magadha); (2) core strategic regions governed through royal princes (Kumaras/Aryaputras) from four provincial capitals—Taxila (North-West), Ujjain (West), Tosali/Dhauli (East/Kalinga), and Suvarnagiri (South); and (3) peripheral forested and pastoral areas inhabited by autonomous Atavika (forest) tribes and border peoples.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'mg-mauryan-admin-hierarchy',
          title: 'Mauryan Administrative & Fiscal Structure',
          root: {
            label: 'Samrat (Emperor) & Mantriparishad',
            note: 'Assisted by 18 Tirthas (Chief Ministers/Purohita/Senapati)',
            children: [
              {
                label: 'Central Fiscal & Departmental Cadre (27 Adhyakshas)',
                children: [
                  {
                    label: 'Samaharta (Collector-General) & Sannidhata (Treasurer)',
                    note: 'Oversaw Bhaga (1/6th–1/4th), Bali, Shulka (customs), and Sita (crown lands)',
                  },
                  {
                    label: 'Specialized Superintendents',
                    note: 'Sitadhyaksha (agriculture), Akaradhyaksha (mines), Panyadhyaksha (commerce), Navadhyaksha (shipping)',
                  },
                  {
                    label: 'Espionage Network (Gudhapurushas)',
                    note: 'Sanstha (stationary) & Sanchara (wandering) spies',
                  },
                ],
              },
              {
                label: 'Provincial & District Administration',
                children: [
                  {
                    label: '4 Provinces (Taxila, Ujjain, Tosali, Suvarnagiri)',
                    note: 'Governed by Kumara / Aryaputra',
                  },
                  {
                    label: 'District Officials (Ashokan Inscriptions)',
                    note: 'Pradeshika (district head), Rajuka (survey, revenue & judicial officer), Yukta (subordinate clerk)',
                  },
                  {
                    label: 'Municipal Boards (Megasthenes at Pataliputra)',
                    note: '6 committees of 5 members each (crafts, foreigners, vital statistics, trade, manufactures, 10% sales tax)',
                  },
                ],
              },
            ],
          },
        },
      ],
      subtopics: [
        {
          id: 'mg-megasthenes-caveats',
          heading: 'Megasthenes’ Indica: Insights & Distortions',
          paragraphs: [
            {
              id: 'mg-ma-p3',
              text: 'Megasthenes documented Pataliputra’s massive timber palisade (570 towers, 64 gates—corroborated at Bulandibagh and Kumrahar) and a 6-board military committee (admiralty, transport, infantry, cavalry, chariots, elephants). However, he mistakenly divided Indian society into seven endogamous occupational classes (philosophers, farmers, herdsmen, artisans, soldiers, overseers, councillors) and asserted the absence of slavery and famine—misreadings arising from Greek parallels (Herodotus on Egypt) and his confinement to the imperial court.',
            },
          ],
        },
      ],
    },
    {
      id: 'mg-ashoka-dhamma',
      heading: '4. Ashoka’s Dhamma & Epigraphic Architecture',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'mg-ash-p1',
          text: 'Ashoka is the earliest Indian monarch to speak directly to his subjects in stone. His inscriptions—comprising 14 Major Rock Edicts, 2 Separate Kalinga Edicts, Minor Rock Edicts, 7 Major Pillar Edicts, and Minor Pillar Edicts (plus Barabar Cave dedications)—are composed primarily in Prakrit using the Brahmi script across most of India, shifting to Kharoshthi in the northwest (Shahbazgarhi, Mansehra) and Greek and Aramaic in Afghanistan (Kandahar, Laghman).',
        },
        {
          id: 'mg-ash-p2',
          text: 'Crucially, Ashoka’s Dhamma (Sanskrit Dharma) was NOT a sectarian conversion decree enforcing Buddhism, nor a substitute religion. Rather, as Romila Thapar argues, Dhamma was an ethical civic ideology designed to weld together a vast, culturally heterogeneous empire through persuasion rather than force. It stressed Daya (compassion), Dana (charity), Sacham (truthfulness), respect for parents, elders, Brahmanas, and Shramanas alike, humane treatment of servants and animals, and sectarian harmony (Major Rock Edict XII). To propagate and supervise it, Ashoka created a special cadre of Dhamma Mahamattas in his 13th regnal year.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'ashokan-edicts-table',
            caption: 'High-Yield Ashokan Edicts and Their Core Historical Content',
            headers: ['Edict / Site', 'Language / Script', 'Key Message & Administrative / Historical Significance'],
            rows: [
              [
                'Major Rock Edict I & II',
                'Prakrit / Brahmi',
                'Prohibition of animal sacrifice and festive gatherings (Samaja); medical care for humans and animals; mentions Cholas, Pandyas, Satyaputras, Keralaputras, Tamraparni.',
              ],
              [
                'Major Rock Edict V',
                'Prakrit / Brahmi',
                'Appointment of Dhamma Mahamattas in 13th regnal year; humane care for prisoners.',
              ],
              [
                'Major Rock Edict VII & XII',
                'Prakrit / Brahmi',
                'Plea for religious tolerance and restraint in speech across all sects (Pasandas)—respecting others’ Dhamma.',
              ],
              [
                'Major Rock Edict XIII',
                'Prakrit / Brahmi / Greek',
                'Graphic account of Kalinga War (100,000 slain, 150,000 deported); victory by Dhamma (Dhammavijaya) over Hellenistic kings (Antiochus II, Ptolemy II, Antigonus, Magas, Alexander).',
              ],
              [
                'Minor Rock Edict I (Maski, Gujarra)',
                'Prakrit / Brahmi',
                'Explicitly records the personal name "Ashoka" alongside Devanampiya Piyadassi (unlike most edicts).',
              ],
              [
                'Rummindei (Lumbini) Pillar Edict',
                'Prakrit / Brahmi',
                'Records Ashoka’s pilgrimage to Buddha’s birthplace; exempted Lumbini from Bali and reduced Bhaga land tax to 1/8th.',
              ],
              [
                'Kausambi / Sanchi / Sarnath Schism Edicts',
                'Prakrit / Brahmi',
                'Warns monks and nuns against causing schisms (Sanghabheda) in the Buddhist Sangha.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'mg-post-mauryan',
      heading: '5. The Post-Mauryan Interlude (c. 200 BCE–300 CE)',
      kind: 'types',
      paragraphs: [
        {
          id: 'mg-pm-p1',
          text: 'Following the disintegration of Mauryan control, northwestern and peninsular India hosted dynamic indigenous and Central Asian polities that reshaped coinage, Sanskrit epigraphy, and Buddhist art before the Gupta synthesis.',
        },
      ],
      bulletPoints: [
        'Shungas & Kanvas (Magadha/Vidisha): Pushyamitra Shunga (r. 185–149 BCE) revived Vedic Ashvamedha sacrifices while Bharhut and Sanchi stupas expanded; Heliodorus (ambassador of Indo-Greek Antialkidas) erected the Besnagar Garuda Pillar praising Vasudeva.',
        'Satavahanas (Deccan, Pratishthana/Amaravati): Founded by Simuka; peaked under Gautamiputra Satakarni (c. 106–130 CE, Nashik Prashasti by mother Gautami Balashri). Pioneers of tax-free land grants (Brahmadeya/Sangha) with immunities, extensive maritime trade, and lead/potin/silver coinage.',
        'Indo-Greeks & Shakas: Menander (Milinda, 165–145 BCE), immortalized in the Pali Milindapanho, issued portrait-inscribed bilingual coins. Shaka Mahakshatrapa Rudradaman I (Junagadh Rock Inscription, 150 CE) authored the first major royal inscription in chaste Sanskrit, repairing the Mauryan Sudarshana Lake.',
        'Kushanas (Purushapura/Mathura): Yueh-chi rulers Kujula Kadphises, Vima Kadphises (gold coins), and Kanishka (78 CE—associated with Shaka Era, Rabatak inscription, patron of 4th Buddhist Council, Ashvaghosha, Vasumitra, Charaka, and Gandhara/Mathura art schools).',
        'Sangam Age Tamilakam: Contemporary Chera, Chola (Karikala, Puhar), and Pandya chiefdoms thriving on pepper, pearls, and Roman bullion trade (Arikamedu, Muziris), documented in Sangam poetry (Ettuttokai, Pattuppattu, Tolkappiyam).',
      ],
    },
    {
      id: 'mg-gupta-polity',
      heading: '6. The Gupta Empire: Expansion, Administration & Land Grants',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'mg-gu-p1',
          text: 'Emerging from a modest power base in eastern Uttar Pradesh/Bihar (possibly as Kushana/Murunda feudatories), the Guptas rose to imperial stature under Chandragupta I (319–335 CE), who wed the Lichchhavi princess Kumaradevi and inaugurated the Gupta Era (319–320 CE). His son Samudragupta (c. 335–375 CE)—eulogized by court poet Harisena in the Prayaga Prashasti—executed differentiated geopolitical strategies: complete annexation (Prasabhodharana) of nine kings of Aryavarta; tribute-and-subordination (Grahana-mokshanugraha—"capture, release, and favour") toward 12 Dakshinapatha rulers including Vishnugopa of Kanchi; subjugation of Atavika forest chiefs; and tributary relations with frontier kingdoms (Kamarupa, Samatata, Davaka) and Kushana/Shaka remnants.',
          keyPoint: true,
        },
        {
          id: 'mg-gu-p2',
          text: 'Chandragupta II "Vikramaditya" (c. 375–415 CE) consolidated western India by destroying the Shaka Western Kshatrapas of Malwa and Gujarat—gaining access to Arabian Sea ports like Bharuch—and forged a strategic Vakataka alliance by marrying his daughter Prabhavatigupta to Rudrasena II. During his reign, the Chinese Buddhist pilgrim Faxian (Fa-Hien) travelled across northern India, praising mild punishments, vegetarianism among upper castes, and prosperous charitable hospitals, while also noting the strict social segregation of Chandalas. Kumaragupta I (415–455 CE) founded Nalanda Mahavihara, while Skandagupta (455–467 CE) successfully repelled the early Pushyamitra and Huna (Hephthalite) assaults (Bhitari and Junagadh inscriptions).',
        },
        {
          id: 'mg-gu-p3',
          text: 'Administratively, Gupta governance was far less centralized than the Mauryan state. The empire was tiered into Bhuktis (provinces under Uparikas), Vishayas (districts under Vishayapatis assisted by local guilds—Nagarashreshthi, Sarthavaha, Prathama-kulika, Prathama-kayastha—as seen in Damodarpur copper plates), Vithis, and Gramas (villages under Gramika). High offices like Kumaramatya, Sandhivigrahika (minister of peace and war), and Mahadandanayaka frequently became hereditary and combined in one person (e.g., Harisena).',
        },
      ],
      callout: {
        title: 'Scholarly Debate: Gupta Land Grants & "Indian Feudalism"',
        body: 'From the Gupta period onward, royal charters recorded permanent, tax-free land grants—Agrahara/Brahmadeya to Brahmanas and Devadana to temples—transferring fiscal revenues (Bhaga, Bhoga, Udranga, Uparikara) and often administrative/judicial immunities. R.S. Sharma argued this fragmented state authority, weakened urban commerce, and subjected peasants to quasi-serfdom ("Indian Feudalism"). Critics like B.D. Chattopadhyaya and Hermann Kulke counter that land grants actually integrated virgin tribal peripheries into state-level agrarian society and fostered regional state formation rather than uniform political decay.',
        variant: 'dispute',
      },
    },
    {
      id: 'mg-gupta-culture',
      heading: '7. Classical Literature, Science, Art & Social Trends under the Guptas',
      kind: 'characteristics',
      paragraphs: [
        {
          id: 'mg-gc-p1',
          text: 'The Gupta age witnessed an extraordinary flowering of Sanskrit kavya, drama, lexicography, astronomy, mathematics, and metallurgy, alongside the crystallization of classical temple architecture and Puranic Hinduism (Bhagavatism/Vaishnavism, Shaivism, and Shaktism replacing Vedic sacrifices as the dominant devotional idiom).',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'mg-gc-achievements',
          heading: 'Literary, Scientific & Artistic Milestones',
          paragraphs: [
            {
              id: 'mg-gc-p2',
              text: 'Royal patronage (the legendary Navaratnas at Ujjain associated with Vikramaditya) and flourishing urban guild wealth at centres like Pataliputra, Ujjain, and Mathura nourished masterpieces across disciplines.',
            },
          ],
          bulletPoints: [
            'Sanskrit Literature: Kalidasa (Abhijnanashakuntalam, Meghaduta, Raghuvamsha, Kumarasambhava), Vishakhadatta (Mudrarakshasa, Devichandraguptam), Shudraka (Mrichchhakatika—a rare window into urban middle-class life), Amarasimha (Amarkosha), Panchatantra compilation, and final redaction of Ramayana, Mahabharata, and major Puranas.',
            'Mathematics & Astronomy: Aryabhata (Aryabhatiya, 499 CE) calculated pi (~3.1416), explained eclipses as shadows rather than Rahu-Ketu demons, posited Earth’s axial rotation, and used the decimal place-value system; Varahamihira (Brihat Samhita, Panchasiddhantika); Brahmagupta (Brahmasphutasiddhanta, 628 CE, formalized rules for zero and negative numbers).',
            'Medicine & Metallurgy: Sushruta Samhita and Charaka Samhita refined, Vagbhata’s Ashtangahridaya; Mehrauli Iron Pillar (attributed to "Chandra" / Chandragupta II) exhibits rust-resistant high-phosphorus forge-welded wrought iron; Sultanganj bronze Buddha (2.3 m tall).',
            'Art & Architecture: Beginning of structural Hindu brick/stone temples—Dashavatara Temple at Deogarh (Panchayatana style, earliest shikhara), Bhitargaon brick temple, Udayagiri rock-cut Varaha relief; zenith of Buddhist sculpture at Sarnath (serene wet-drapery Buddha) and mural paintings at Ajanta (Caves 16, 17) and Bagh.',
          ],
        },
      ],
    },
    {
      id: 'mg-comparison',
      heading: '8. Comparative Synthesis: Mauryan vs Gupta Empires',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'mg-comp-p1',
          text: 'Contrasting the Mauryan and Gupta polities highlights the structural evolution of ancient Indian statecraft, fiscal mobilization, currency, and religious patronage over eight centuries.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'mauryan-vs-gupta-table',
            caption: 'Structural Comparison of the Mauryan and Gupta Empires',
            headers: ['Dimension', 'Mauryan Empire (c. 321–185 BCE)', 'Gupta Empire (c. 319–550 CE)'],
            rows: [
              [
                'Territorial Control & Polity',
                'Vast pan-Indian state with strong metropolitan centralization, salaried bureaucracy, and royal Kumaras in 4 provinces.',
                'Centered in Ganga valley & Malwa; decentralized tributary empire relying on Samantas (feudatories) and hereditary officials.',
              ],
              [
                'Army & Military Organization',
                'Massive standing salaried army maintained directly by imperial treasury (6-board War Office per Megasthenes).',
                'Smaller core royal army supplemented by feudal levies supplied by subordinate Samantas.',
              ],
              [
                'Economy & Currency',
                'State-regulated mines, workshops, and Sita crown farms; silver/copper punch-marked coins (Pana/Karshapana).',
                'Extensive tax-free land grants (Agrahara); abundant gold Dinara coins (later debased), silver Rupakas, and cowrie shells for local exchange.',
              ],
              [
                'Social & Gender Trends',
                'Heterodox openness; Shudras employed as cultivators on Sita lands; Chanakya allowed remarriage/divorce in specific cases.',
                'Consolidation of Dharma-shastra norms; proliferation of Jatis; sharp decline in women’s status (Stridhana limited), first epigraphic Sati (Eran, 510 CE), strict Chandala untouchability.',
              ],
              [
                'Language & Ideology',
                'Prakrit (Brahmi/Kharoshthi) edicts; Ashokan Dhamma as universal civic ethics.',
                'Sanskrit as court and epigraphic language; Puranic Vaishnavism/Shaivism alongside patronage to Nalanda/Buddhism.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'mg-decline',
      heading: '9. Decline & Historiographical Critique of the "Golden Age"',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'mg-dec-p1',
          text: 'Both empires collapsed due to structural vulnerabilities rather than single events. Historians explain the Mauryan decline after Ashoka (185 BCE) through multiple causes: H.P. Sastri cited a Brahmanical reaction against Ashoka’s animal-sacrifice ban, whereas H.C. Raychaudhuri pointed to military lethargy after Dhammavijaya. D.D. Kosambi and Romila Thapar offered deeper structural explanations—the crushing fiscal burden of maintaining an enormous army and bureaucracy, top-heavy succession crises, debased late punch-marked coins, and the uneven spread of material culture across provinces—culminating in Pushyamitra Shunga’s coup against Brihadratha.',
        },
        {
          id: 'mg-dec-p2',
          text: 'The Gupta Empire unraveled in the late 5th and early 6th centuries CE under repeated Alchon Huna invasions (Toramana and Mihirakula, eventually checked by Yashodharman of Malwa and Narasimhagupta Baladitya), debasement of gold coinage, loss of Malwa and western sea trade, and the assertion of independence by Samantas (Maitrakas of Vallabhi, Maukharis of Kannauj, Pushyabhutis of Thanesar—culminating in Harshavardhana’s 7th-century kingdom).',
        },
        {
          id: 'mg-dec-p3',
          text: 'Furthermore, nationalist historians once idealized the Gupta era as an unblemished "Golden Age". Historians such as D.N. Jha and R.S. Sharma nuance this view: while elite Sanskrit literature, sculpture, and mathematics excelled, archaeological layers show urban contraction in many Gangetic towns, rising forced labour (Vishti), proliferation of depressed castes, and harsh restrictions on women and Shudras.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'mg-revision',
      heading: '10. Exam Relevance & Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'mg-rev-p1',
          text: 'For Prelims, master Mauryan fiscal/administrative vocabulary (Sita = crown land revenue, Pranaya = emergency tax, Vishti = forced labour, Pindakara = village tax) vs Gupta land/tax terms (Udranga, Uparikara, Kulyavapa/Dronavapa land measures, Agrahara/Brahmadeya), key inscriptions (Maski, Rummindei, Junagadh, Hathigumpha, Nasik, Prayaga, Mehrauli, Eran), and literary authors.',
        },
        {
          id: 'mg-rev-p2',
          text: 'For Mains GS-I, prepare structured analytical answers on: (a) how Ashoka’s Dhamma functioned as imperial statecraft; (b) why the Post-Mauryan age was culturally and economically pivotal; and (c) critically evaluating the Gupta "Golden Age" thesis across art, science, economy, and social equity.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-mg-ncert',
      title: 'Themes in Indian History Part I (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 2: Kings, Farmers and Towns — Early States and Economies (c. 600 BCE–600 CE)',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mg-singh',
      title: 'A History of Ancient and Early Medieval India',
      institution: 'Upinder Singh / Pearson Education',
      chapterOrDocument: 'Chapters 7–9: Power and Piety (Mauryan Empire); Interaction and Innovation (200 BCE–300 CE); Aesthetics and Empire (300–600 CE)',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mg-sharma',
      title: 'India’s Ancient Past',
      institution: 'R.S. Sharma / Oxford University Press',
      chapterOrDocument: 'Chapters 17–24: Age of the Mauryas, Central Asian Contacts, Satavahanas, and Rise and Growth of the Gupta Empire',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-mg-1',
      topicId: 'hist-mauryan-gupta',
      subjectId: 'history',
      question:
        'Which of the following Ashokan inscriptions explicitly mentions the personal name "Ashoka" rather than relying solely on the royal epithets "Devanampiya Piyadassi"?',
      options: [
        'Kalsi Major Rock Edict',
        'Maski and Gujarra Minor Rock Edicts',
        'Rummindei Pillar Edict',
        'Dhauli Separate Kalinga Edict',
      ],
      correctIndex: 1,
      explanation:
        'Only four Minor Rock Edicts—Maski (Karnataka), Gujarra (Madhya Pradesh), Nittur, and Udegolam (Karnataka)—explicitly mention the personal name "Ashoka", clinching the identification of Devanampiya Piyadassi.',
      incorrectOptionExplanations: {
        0: 'Kalsi contains the 14 Major Rock Edicts using the title Devanampiya Piyadassi without the name Ashoka.',
        2: 'Rummindei Pillar Edict uses Devanampiya Piyadassi and records tax concessions for Lumbini.',
        3: 'Dhauli contains the Major Rock Edicts and Separate Kalinga Edicts under the title Devanampiya.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mg-2',
      topicId: 'hist-mauryan-gupta',
      subjectId: 'history',
      question:
        'In the context of Mauryan state administration, the terms "Samaharta" and "Sannidhata" respectively referred to:',
      options: [
        'Chief Military Commander and Royal Spymaster',
        'Collector-General of Revenue and Chief Treasurer / Custodian of State Storehouses',
        'District Judge and Village Headman',
        'Superintendent of Mines and Superintendent of Forests',
      ],
      correctIndex: 1,
      explanation:
        'According to Kautilya’s Arthashastra, the Samaharta was responsible for revenue assessment and collection across the realm, whereas the Sannidhata served as Chief Treasurer overseeing state storehouses (Kosha).',
      incorrectOptionExplanations: {
        0: 'The military chief was the Senapati, and spies were termed Gudhapurushas.',
        2: 'District revenue/judicial functions in Ashokan edicts were performed by Rajukas, and village headmen were Gramikas.',
        3: 'Akaradhyaksha oversaw mines and Kupyadhyaksha oversaw forest produce.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mg-3',
      topicId: 'hist-mauryan-gupta',
      subjectId: 'history',
      question:
        'Consider the following statements regarding the Post-Mauryan period (c. 200 BCE–300 CE):\n1. The Junagadh Rock Inscription of Rudradaman I is the earliest major royal inscription in chaste Sanskrit.\n2. The Satavahanas were pioneers in issuing tax-free land grants (Brahmadeya) with administrative immunities in the Deccan.\n3. The Kushanas issued extensive gold coins (Dinaras) tied to Eurasian trade networks.\nWhich of the statements given above are correct?',
      options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
      correctIndex: 3,
      explanation:
        'All three statements are historically accurate: Rudradaman I’s 150 CE Junagadh inscription is the landmark early long prose inscription in classical Sanskrit; Satavahanas initiated inscribed land grants to Brahmanas and Buddhist monks; and Kushanas minted high-purity gold Dinaras.',
      incorrectOptionExplanations: {
        0: 'Statement 3 is also correct; Vima Kadphises and Kanishka issued abundant gold Dinaras.',
        1: 'Statement 1 is also correct; Rudradaman’s Junagadh inscription marks a turning point from Prakrit to Sanskrit epigraphy.',
        2: 'Statement 2 is also correct; Satavahana caves at Nasik and Karle record early tax-free land donations.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mg-4',
      topicId: 'hist-mauryan-gupta',
      subjectId: 'history',
      question:
        'In Harisena’s Prayaga Prashasti, Samudragupta’s policy of "Grahana-mokshanugraha" (capture, liberation, and reinstatement as tributaries) was specifically applied to:',
      options: [
        'The nine kings of Aryavarta in the Ganga valley',
        'The twelve rulers of Dakshinapatha (South India)',
        'The Kushana and Shaka rulers of the northwest',
        'The forest chiefs (Atavika-rajas) of central India',
      ],
      correctIndex: 1,
      explanation:
        'While Samudragupta violently uprooted (Prasabhodharana) the Aryavarta rulers and annexed their kingdoms directly, for the distant 12 Dakshinapatha kings (like Mahendra of Kosala and Vishnugopa of Kanchi) he adopted Grahana-mokshanugraha—capturing and releasing them upon accepting suzerainty and tribute.',
      incorrectOptionExplanations: {
        0: 'Aryavarta rulers faced Prasabhodharana (forcible uprooting and direct annexation).',
        2: 'Frontier and foreign rulers offered Atmanivedana, Kanyopayana, and Garutmadanka-shasana.',
        3: 'Atavika-rajas were reduced to servitude (Paricharikikrita).',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mg-5',
      topicId: 'hist-mauryan-gupta',
      subjectId: 'history',
      question:
        'With reference to Gupta-period administration and society, what were "Kulyavapa" and "Dronavapa"?',
      options: [
        'Guilds of silk weavers and oil-pressers',
        'Units of land measurement used in Bengal copper-plate charters',
        'Judicial officers appointed in provincial Bhuktis',
        'Types of forced labour levied on crown lands',
      ],
      correctIndex: 1,
      explanation:
        'Damodarpur, Faridpur, and Paharpur copper plates from Bengal record land sales and grants measured in Kulyavapa, Dronavapa, and Adhavapa—denoting the area of land sown with one kulya, drona, or adhaka of seed grain.',
      incorrectOptionExplanations: {
        0: 'Artisan and merchant guilds were called Shreni or Nigama (e.g., Mandasor silk-weavers guild).',
        2: 'Provincial governors were Uparikas and district officers were Vishayapatis.',
        3: 'Forced labour was termed Vishti.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
