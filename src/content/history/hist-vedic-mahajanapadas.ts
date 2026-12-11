import type { StudyTopic } from '../../types/content';

export const histVedicMahajanapadas: StudyTopic = {
  id: 'hist-vedic-mahajanapadas',
  subjectId: 'history',
  unitId: 'hist-u1',
  unitTitle: 'Ancient & Medieval India, Art & Culture',
  chapterId: 'hist-c2',
  chapterTitle: 'Vedic Age, Heterodox Sects & Mahajanapadas',
  title: 'Vedic Age, Heterodox Traditions (Buddhism & Jainism) & Mahajanapadas',
  description:
    'Comprehensive textbook analysis of Early and Later Vedic polity, society, economy, and religion; archaeological horizons (PGW and NBPW); the Second Urbanization; Sixteen Mahajanapadas and rise of Magadha; and the philosophy, councils, and sectarian evolution of Buddhism, Jainism, Ajivikas, and Charvakas.',
  syllabusMapping: ['upsc-pre-hist-ivc'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 55,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'indian-society',
      rationale:
        'Transition from fluid Rigvedic occupational divisions to birth-based Varna hierarchy, Gotra exogamy, and heterodox egalitarian challenges shaped Indian social stratification.',
    },
    {
      subjectId: 'polity',
      rationale:
        'Vedic assemblies (Sabha, Samiti, Vidatha) and Gana-Sangha oligarchic deliberations provide indigenous historical antecedents to deliberative governance.',
    },
  ],
  importantFacts: [
    'The Rigveda (10 Mandalas, 1,028 hymns) belongs to the Early Vedic period (c. 1500–1000 BCE) centred in the Sapta Sindhu region; Mandalas II–VII are the oldest "Family Books", while Mandala X contains the Purushasukta mentioning the four varnas.',
    'Painted Grey Ware (PGW) pottery and early iron metallurgy (Krishna/Shyama Ayas) correlate archaeologically with the Later Vedic phase (c. 1000–600 BCE) in the Ganga-Yamuna Doab.',
    'The Second Urbanization (c. 6th century BCE) in the middle Ganga plains was catalysed by iron ploughshares, wet-paddy transplantation, Northern Black Polished Ware (NBPW), and punch-marked silver coins (Karshapana).',
    'The Buddhist text Anguttara Nikaya and Jaina text Bhagavati Sutra enumerate the Sixteen Mahajanapadas, divided between hereditary monarchies (Rajya) like Magadha and Kosala, and oligarchic republics (Gana-Sanghas) like Vajji and Malla.',
    'Buddhism rests on the Four Noble Truths (Arya Satyas), the Eightfold Path (Ashtangika Marga), and Pratityasamutpada (dependent origination); its Tri-Pitaka canon (Vinaya, Sutta, Abhidhamma) was compiled across four major Buddhist Councils.',
    'Jainism emphasizes Triratna (Right Faith, Knowledge, Conduct), Pancha Mahavratas (with Brahmacharya added by Mahavira), and the epistemological doctrines of Anekantavada (many-sided reality) and Syadvada (conditional predication).',
    'Magadha’s rise from Bimbisara (Haryanka) through Ajatashatru and Shishunaga to Mahapadma Nanda (Nanda dynasty) owed to rich iron deposits in Jharkhand, fertile Ganga alluvium, riverine fortress capitals (Rajagriha and Pataliputra), and war elephants.',
  ],
  sections: [
    {
      id: 'vedic-intro',
      heading: '1. Introduction: From Pastoral Tribes to Territorial States',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'vm-intro-p1',
          text: 'The millennium following the decline of Mature Harappan cities (c. 1500–500 BCE) witnessed a profound civilizational transformation in northern India: from semi-nomadic Indo-Aryan pastoral clans in the Sapta Sindhu (land of seven rivers) to settled iron-using agrarian kingdoms in the Ganga-Yamuna Doab, culminating in the "Second Urbanization" and the emergence of the Sixteen Mahajanapadas in the 6th century BCE.',
          keyPoint: true,
        },
        {
          id: 'vm-intro-p2',
          text: 'Linguistic similarities among Sanskrit, Avestan, Greek, and Latin led philologists (beginning with Sir William Jones in 1786) to posit an Indo-European language family. Modern genetic, linguistic, and archaeological syntheses (such as Rakhigarhi and Central Asian steppe ancient DNA studies) indicate gradual migrations and cultural interactions of Indo-Aryan speakers from the Eurasian steppe through Bactria-Margiana into northwestern South Asia around 2000–1500 BCE, blending with local post-Harappan populations.',
        },
      ],
      callout: {
        title: 'Historiographical Caution: "Aryan" as a Linguistic Category',
        body: 'In the Rigveda, the term "Arya" denotes a cultural and linguistic community ("noble" or speakers of Indo-Aryan speech), NOT a biological race. Modern historiography rejects 19th-century racial theories and emphasizes multi-layered cultural synthesis across northwestern and Gangetic India.',
        variant: 'dispute',
      },
    },
    {
      id: 'vedic-literature',
      heading: '2. Stratification of Vedic Literature & Archaeological Horizons',
      kind: 'classification',
      paragraphs: [
        {
          id: 'vm-lit-p1',
          text: 'Vedic literature was transmitted orally for centuries as Shruti ("that which is heard", considered eternal revelation) before being codified in writing. It comprises four Samhitas (collections of hymns and chants), followed by prose commentaries—Brahmanas (ritual manuals), Aranyakas ("forest books" for hermits bridging ritual and philosophy), and Upanishads (philosophical dialogues culminating in Vedanta). Later explanatory texts composed by human authors are classified as Smriti ("that which is remembered"), including the six Vedangas (Shiksha, Kalpa, Vyakarana, Nirukta, Chhanda, Jyotisha), Sutras, and Epics.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'vedic-texts-table',
            caption: 'Chronological & Thematic Classification of Vedic Literature',
            headers: ['Textual Layer', 'Key Works / Divisions', 'Core Content & Historical Significance'],
            rows: [
              [
                'Rigveda Samhita',
                '10 Mandalas, 1,028 hymns (Suktas); Mandalas II–VII oldest ("Family Books"); Mandala IX dedicated to Soma; Mandala X latest.',
                'Primary source for Early Vedic pastoralism, tribal wars (Dasharajna / Battle of Ten Kings on Parushni), and Purushasukta (X.90).',
              ],
              [
                'Samaveda Samhita',
                '1,549 verses (mostly borrowed from Rigveda) set to musical notation.',
                'Foundation of Indian classical vocal music (Gandharvaveda); chanted by Udgatri priests.',
              ],
              [
                'Yajurveda Samhita',
                'Shukla (White, Vajasaneyi) and Krishna (Black, Taittiriya/Maitrayani) recensions.',
                'Prose formulas and mantras for sacrificial performance by Adhvaryu priests.',
              ],
              [
                'Atharvaveda Samhita',
                '20 books of charms, spells, healing hymns, and speculative philosophy.',
                'Reflects popular beliefs, folk medicine (Ayurveda roots), and non-priestly traditions; first mentions Anga and Magadha.',
              ],
              [
                'Brahmanas & Aranyakas',
                'Aitareya, Shatapatha, Taittiriya, Gopatha.',
                'Elaborate sacrificial theology (Shatapatha Brahmana narrates Videha Madhava’s eastward expansion to Sadanira/Gandak).',
              ],
              [
                'Upanishads (Vedanta)',
                'Brihadaranyaka, Chandogya, Katha, Mundaka ("Satyameva Jayate"), Mandukya.',
                'Critique of mechanical sacrifice; doctrine of Brahman (universal reality), Atman (self), Karma, and Samsara (transmigration).',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'early-vs-later-vedic',
      heading: '3. Early Vedic vs Later Vedic Society, Polity, Economy & Religion',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'vm-comp-p1',
          text: 'Comparing the Early Vedic period (c. 1500–1000 BCE, Sapta Sindhu) with the Later Vedic period (c. 1000–600 BCE, Kuru-Panchala and upper/middle Ganga basin) reveals a decisive shift from egalitarian tribal pastoralism to stratified agrarian chiefdoms and proto-states.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'early-later-vedic-table',
            caption: 'Structural Transformation from Early Vedic to Later Vedic Period',
            headers: ['Dimension', 'Early Vedic Period (c. 1500–1000 BCE)', 'Later Vedic Period (c. 1000–600 BCE)'],
            rows: [
              [
                'Geography & Material Culture',
                'Sapta Sindhu (Indus & tributaries); Ochre Coloured Pottery / copper-bronze (Ayas).',
                'Ganga-Yamuna Doab (Kuru-Panchala) extending to Kosala/Videha; Painted Grey Ware (PGW) and Iron (Shyama/Krishna Ayas).',
              ],
              [
                'Polity & Assemblies',
                'Kin-based Jana led by Rajan (Gopati); no standing army or regular taxes (voluntary Bali); active Sabha, Samiti, Vidatha, Gana (women attended Sabha/Vidatha).',
                'Territorial Janapada/Rashtra; hereditary kingship bolstered by Rajasuya, Ashvamedha, Vajapeya sacrifices; Vidatha vanished; Sabha/Samiti aristocratic; regular taxes (Bali, Bhaga) collected by Bhagadugha.',
              ],
              [
                'Economy',
                'Predominantly pastoral; cattle (Go) as wealth measure (Gomat, Gavishti = war for cows); limited shifting barley (Yava) cultivation.',
                'Settled plough agriculture (6–24 oxen yoked); wheat, barley, and rice (Vrihi); craft specialization (Nishka, Satamana metallic units); no true coinage yet.',
              ],
              [
                'Social Structure & Women',
                'Flexible, occupation-based divisions; no rigid birth hierarchy; women composed hymns (Ghosha, Lopamudra, Apala), underwent Upanayana, no Sati or child marriage.',
                'Birth-based Chaturvarna (Brahmana, Kshatriya, Vaishya, Shudra); Gotra exogamy & early Ashrama framework; women barred from Upanayana and assemblies (though Gargi and Maitreyi debated philosophy).',
              ],
              [
                'Religion',
                'Personified natural forces: Indra (Purandara, 250 hymns), Agni (200), Varuna (Rta), Soma, Ushas; simple domestic prayers for Praja & Pashu.',
                'Rise of Prajapati (creator), Vishnu, Rudra; Pushan as Shudra deity; expensive priestly Yajnas; parallel Upanishadic reaction emphasizing Jnana and Moksha.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'second-urbanization-mahajanapadas',
      heading: '4. Second Urbanization & Sixteen Mahajanapadas (c. 600–321 BCE)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'vm-su-p1',
          text: 'Around 600 BCE, the middle Ganga plains (eastern Uttar Pradesh and Bihar) experienced India’s Second Urbanization. As R.S. Sharma emphasized, widespread use of iron axes for clearing dense alluvial forests and iron ploughshares for tilling heavy clay soils—combined with labour-intensive wet-paddy transplantation—generated large agrarian surpluses. These surpluses sustained urban artisans, specialized guilds (Shrenis under Jetthaka/Sreshthi), long-distance trade along the Uttarapatha and Dakshinapatha routes, silver/copper punch-marked coins (Karshapana), and a deluxe ceramic tradition called Northern Black Polished Ware (NBPW).',
          keyPoint: true,
        },
        {
          id: 'vm-su-p2',
          text: 'Sixteen major territorial states—the Solasa Mahajanapadas—emerged across northern and central India, documented in the Buddhist Anguttara Nikaya and Jaina Bhagavati Sutra. Politically, they fell into two distinct forms: hereditary monarchies (Rajya) concentrated in the Ganga core (Magadha, Kosala, Vatsa, Avanti), and non-monarchical oligarchic republics (Gana-Sanghas) located mainly on the Himalayan foothills and northwestern fringes (Vajji, Malla, Shakya, Koliya, Kamboja). In Gana-Sanghas, power rested in assemblies (Santhagara) of Kshatriya clan elders who elected a presiding Raja and decided affairs by majority vote (Chhanda) using wooden pins (Salaka).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'mahajanapadas-table',
            caption: 'Key Mahajanapadas, Capitals, and Political Systems',
            headers: ['Mahajanapada', 'Capital(s)', 'Polity Type', 'Historical Highlights'],
            rows: [
              ['Magadha', 'Rajagriha (Girivraja), later Pataliputra', 'Monarchy', 'Emerged as supreme imperial power under Haryankas, Shishunagas, and Nandas.'],
              ['Kosala', 'Shravasti (North), Kushavati (South)', 'Monarchy', 'Ruled by Prasenajit (contemporary of Buddha); included Kapilavastu of Shakyas.'],
              ['Vatsa', 'Kaushambi (Yamuna)', 'Monarchy', 'Ruled by Udayana; famous for fine cotton textiles and literary legends (Svapnavasavadatta).'],
              ['Avanti', 'Ujjayini (North), Mahishmati (South)', 'Monarchy', 'Ruled by Pradyota; ironworking centre and Magadha’s chief western rival.'],
              ['Vajji (Vriji)', 'Vaishali', 'Gana-Sangha (Confederacy)', 'Eight-clan confederacy led by Lichchhavis; stoutly resisted Ajatashatru for 16 years.'],
              ['Malla', 'Kusinara & Pava', 'Gana-Sangha', 'Sites of Mahavira’s Nirvana (Pava) and Buddha’s Mahaparinirvana (Kusinara).'],
              ['Gandhara & Kamboja', 'Taxila / Rajapura', 'Monarchy / Sangha', 'Northwestern crossroads; Taxila emerged as premier learning centre; annexed by Achaemenid Persia.'],
              ['Assaka (Ashmaka)', 'Potana / Potali (Godavari)', 'Monarchy', 'Only Mahajanapada situated south of the Vindhyas in the Deccan.'],
            ],
          },
        },
      ],
    },
    {
      id: 'rise-of-magadha',
      heading: '5. Rise of Magadha Imperialism & Foreign Invasions',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'vm-mag-p1',
          text: 'Over two centuries (c. 544–321 BCE), Magadha absorbed Anga, Kosala, Vaishali, and Avanti to forge North India’s first pan-regional empire. This ascendancy rested on both dynamic leadership and structural advantages: proximity to rich iron ore deposits in southern Bihar/Jharkhand (for superior weapons and tools), fertile Ganga alluvial soils yielding three annual harvests, strategic riverine capitals—Rajagriha ringed by five hills and Pataliputra functioning as a natural water-fort (Jaladurga) at the confluence of the Ganga, Son, and Gandak—abundant war elephants from eastern forests, and an unorthodox social ethos less constrained by rigid Brahmanical taboos on trade and mobility.',
          keyPoint: true,
        },
        {
          id: 'vm-mag-p2',
          text: 'Concurrently, northwestern India fell under external empires. The Achaemenid Emperor Darius I annexed Gandhara and Sindhu around 516 BCE (forming Persia’s richest 20th satrapy, introducing Kharoshthi script and Aramaic administrative idioms). In 327–325 BCE, Alexander of Macedon crossed the Hindu Kush, defeated Porus at the Battle of the Hydaspes (Jhelum, 326 BCE), and retreated from the Beas (Hyphasis) when his troops balked at confronting the formidable Nanda army.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'magadha-timeline',
          title: 'Political Consolidation of Magadha (c. 544–321 BCE)',
          items: [
            {
              yearOrPeriod: '544–492 BCE',
              event: 'Bimbisara (Haryanka Dynasty)',
              significance:
                'Conquered Anga (Champa port); forged matrimonial alliances with Kosala, Lichchhavi, and Madra; dispatched physician Jivaka to Avanti.',
            },
            {
              yearOrPeriod: '492–460 BCE',
              event: 'Ajatashatru (Haryanka Dynasty)',
              significance:
                'Annexed Kosala and defeated the Vajji confederacy using Mahashilakantaka (catapult) and Rathamusala (scythed chariot); hosted First Buddhist Council at Rajagriha.',
            },
            {
              yearOrPeriod: '460–413 BCE',
              event: 'Udayin & Late Haryankas',
              significance:
                'Udayin shifted the imperial capital from Rajagriha to Pataliputra (Kusumapura) at the Ganga-Son confluence.',
            },
            {
              yearOrPeriod: '413–345 BCE',
              event: 'Shishunaga Dynasty',
              significance:
                'Shishunaga finally crushed the Pradyota dynasty of Avanti; Kalashoka hosted the Second Buddhist Council at Vaishali (383 BCE).',
            },
            {
              yearOrPeriod: '345–321 BCE',
              event: 'Nanda Dynasty (Mahapadma Nanda & Dhana Nanda)',
              significance:
                'First non-Kshatriya empire builders; Mahapadma Nanda ("Ekarat", "Sarvakshatrantaka") conquered Kalinga (Hathigumpha inscription reference) and built massive standing army and canal network.',
            },
          ],
        },
      ],
    },
    {
      id: 'buddhism',
      heading: '6. Buddhism: Philosophy, Sangha, Literature & Councils',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'vm-bud-p1',
          text: 'Founded by Siddhartha Gautama (c. 563–483 BCE), born in the Shakya clan at Lumbini, Buddhism emerged as a rationalist ethical protest against Vedic animal sacrifice, priestly monopoly, and birth-based Varna discrimination. After attaining Bodhi (enlightenment) at Bodh Gaya, the Buddha delivered his first sermon—Dhammachakkappavattana ("Turning the Wheel of Law")—at Sarnath and passed into Mahaparinirvana at Kusinara.',
        },
        {
          id: 'vm-bud-p2',
          text: 'Buddhist philosophy rejects both eternalism and nihilism, advocating the Middle Path (Majjhima Patipada). It posits three universal marks of existence (Tilakkhana): Anicca (impermanence), Dukkha (suffering/unsatisfactoriness), and Anatta (non-self—denial of an immutable Atman). Central to Buddhist causality is Pratityasamutpada (Dependent Origination): everything arises in dependence upon conditions, summarized in the Twelve Nidanas.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'vm-bud-doctrines',
          heading: 'Core Doctrines, Tri-Pitaka & Sectarian Evolution',
          paragraphs: [
            {
              id: 'vm-bud-p3',
              text: 'The Four Noble Truths (Arya Satyas) diagnose existence: (1) Life entails Dukkha; (2) Its root cause is Tanha (craving/attachment); (3) Cessation of craving ends suffering (Nirvana); (4) The path to cessation is the Noble Eightfold Path (Right View, Resolve, Speech, Action, Livelihood, Effort, Mindfulness, Concentration). The monastic Sangha admitted members regardless of caste (and later women as Bhikkhunis after Ananda’s intercession for Mahapajapati Gotami).',
            },
            {
              id: 'vm-bud-p4',
              text: 'Over centuries, Buddhism diversified into Hinayana/Theravada (focusing on individual Arhat liberation, Pali Tri-Pitaka, and Buddha as human teacher), Mahayana (emerging around the 1st century CE, prioritizing the compassionate Bodhisattva ideal, Sanskrit texts, deification of Buddha, and Madhyamaka Shunyata of Nagarjuna and Yogachara Vijnanavada of Asanga-Vasubandhu), and Vajrayana (tantric esoteric practices flourishing in Pala Bengal and Tibet).',
            },
          ],
          bulletPoints: [
            'Tri-Pitaka (Pali Canon): Vinaya Pitaka (monastic rules, Patimokkha), Sutta Pitaka (5 Nikayas including Digha, Majjhima, Khuddaka/Jatakas), and Abhidhamma Pitaka (scholastic philosophy).',
            'First Council (Rajagriha, 483 BCE, patron Ajatashatru, chair Mahakassapa): Compiled Sutta (Ananda) and Vinaya (Upali).',
            'Second Council (Vaishali, 383 BCE, patron Kalashoka, chair Sabakami): Schism between Sthaviravadins (elders) and Mahasanghikas over monastic discipline.',
            'Third Council (Pataliputra, c. 250 BCE, patron Ashoka, chair Moggaliputta Tissa): Compiled Kathavatthu (Abhidhamma) and dispatched Dhamma missions.',
            'Fourth Council (Kundalavana, Kashmir, c. 1st–2nd c. CE, patron Kanishka, chair Vasumitra & Ashvaghosha): Formalized Sarvastivada/Mahayana Sanskrit traditions.',
          ],
        },
      ],
    },
    {
      id: 'jainism',
      heading: '7. Jainism: Tirthankaras, Metaphysics, Ethics & Sects',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'vm-jain-p1',
          text: 'Jainism traces its spiritual lineage to 24 Tirthankaras ("ford-makers"), beginning with Rishabhanatha (Adinatha), continuing through Parshvanatha (23rd, 8th century BCE, who taught four vows), and culminating with Vardhamana Mahavira (24th, c. 540–468 BCE, born at Kundagrama near Vaishali in the Jnatrika clan), who attained Kaivalya (omniscience) at Jambhikagrama on the Rijupalika river and passed away at Pava.',
        },
        {
          id: 'vm-jain-p2',
          text: 'Unlike Buddhism, Jainism affirms eternal souls (Jivas) trapped in matter (Ajiva) by subtle karmic particles, while rejecting a creator God (Ishvara). Liberation (Moksha) requires stopping new karmic influx (Samvara) and shedding accumulated karma (Nirjara) through severe asceticism, non-violence (Ahimsa), and the Triratna (Three Jewels): Samyak Darshana (Right Faith), Samyak Jnana (Right Knowledge), and Samyak Charitra (Right Conduct).',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Pancha Mahavratas (Five Great Vows): Ahimsa (non-injury), Satya (truth), Asteya (non-stealing), Aparigraha (non-possession), and Brahmacharya (celibacy, added by Mahavira). Householders observe gentler Anuvratas.',
        'Anekantavada & Syadvada: Reality is multifaceted (Anekantavada), and every human judgment is conditional ("Syad" — perhaps/from a certain standpoint, expressed in Saptabhangi Naya).',
        'Great Schism (c. 300 BCE): During a 12-year Magadhan famine, Bhadrabahu led followers south to Shravanabelagola; upon return, disagreements with Sthulabhadra’s northern followers split the order into Digambaras ("sky-clad", strict nudity, believe women cannot attain liberation directly) and Shvetambaras ("white-clad", accept 19th Tirthankara Mallinatha as female).',
        'Jaina Councils: First at Pataliputra (c. 300 BCE, Sthulabhadra) compiled 12 Angas (rejected by Digambaras); Second at Vallabhi (512 CE, Devardhi Kshamashramana) finalized Shvetambara Ardhamagadhi Agamas.',
      ],
    },
    {
      id: 'other-heterodox',
      heading: '8. Other Shramana & Materialist Traditions (Ajivikas & Charvakas)',
      kind: 'types',
      paragraphs: [
        {
          id: 'vm-het-p1',
          text: 'The 6th century BCE intellectual ferment produced over 60 heterodox Shramana movements documented in Buddhist texts like the Samannaphala Sutta. Alongside Buddhism and Jainism, the Ajivika and Charvaka (Lokayata) schools exerted major philosophical influence.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'heterodox-comparison-table',
            caption: 'Comparative Matrix of Major Heterodox Philosophical Schools',
            headers: ['School / Founder', 'Core Metaphysics', 'View on Karma, Soul & Authority', 'Key Patronage / Texts'],
            rows: [
              [
                'Buddhism (Siddhartha Gautama)',
                'Pratityasamutpada, Anicca, Anatta; Middle Path.',
                'Accepts Karma & rebirth without permanent soul (Atman); rejects Vedas and caste hierarchy.',
                'Bimbisara, Ashoka, Kanishka; Pali Tri-Pitaka, Sanskrit Mahayana Sutras.',
              ],
              [
                'Jainism (Mahavira / 24 Tirthankaras)',
                'Dualism of Jiva & Ajiva; Anekantavada & Syadvada.',
                'Accepts eternal Jivas & physical Karma; extreme Ahimsa; rejects Vedas and creator God.',
                'Chandragupta Maurya, Kharavela, Chalukyas; Agamas in Ardhamagadhi.',
              ],
              [
                'Ajivika (Makkhali Gosala)',
                'Niyati (absolute fatalism/cosmic determinism).',
                'Believes human effort cannot alter destiny; practiced severe nudity and asceticism.',
                'Ashoka & Dasharatha donated Barabar/Nagarjuni rock-cut caves; Bindusara favoured them.',
              ],
              [
                'Charvaka / Lokayata (Brihaspati / Ajita Kesakambali)',
                'Radical materialism (only 4 elements: earth, water, fire, air; no Akasha).',
                'Only Pratyaksha (direct perception) is valid; rejects soul, Karma, afterlife, heaven, and Vedas.',
                'Known mainly through critiques in Sarvadarshanasamgraha and Buddhist/Brahminical texts.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'heterodox-impact',
      heading: '9. Socio-Economic Drivers & Historical Limitations',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'vm-imp-p1',
          text: 'Why did Buddhism and Jainism gain rapid patronage in the Ganga valley? Agrarian expansion needed draught cattle protected from Vedic slaughter—making Ahimsa economically vital. Meanwhile, wealthy Vaishya merchants (Setthis) resented their third-tier Varna status and Brahmanical strictures against usury and sea travel; both heterodox orders welcomed mercantile donations, permitted money-lending indirectly through lay patrons, and preached in vernacular Pali and Ardhamagadhi rather than esoteric Sanskrit.',
        },
        {
          id: 'vm-imp-p2',
          text: 'Yet historians note important boundaries: while Buddhism and Jainism rejected spiritual superiority by birth within the monastic Sangha, neither launched a program to abolish lay caste hierarchies, slavery, or patriarchal household structures (barring debtors, slaves, and soldiers from ordination without master/state permission). Over time, monastic wealth, Sanskritization, and Bhakti revival reshaped their fortunes in mainland India.',
        },
      ],
    },
    {
      id: 'vm-revision',
      heading: '10. Exam Relevance & Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'vm-rev-p1',
          text: 'Prelims frequently tests Vedic officer terms (Sangrihitri = treasurer, Bhagadugha = tax collector, Gramani = village head, Takshan = carpenter), river identifications (Vitasta = Jhelum, Askini = Chenab, Parushni = Ravi, Vipasha = Beas, Shutudri = Sutlej), and Buddhist/Jaina philosophical distinctions (Anatta vs eternal Jiva, Syadvada vs Niyati, Bodhisattvas like Avalokiteshvara, Manjushri, Maitreya).',
        },
        {
          id: 'vm-rev-p2',
          text: 'For Mains GS-I, connect technological change (iron + wet paddy) directly to social stratification, surplus extraction, coinage, urbanism, and the rise of Shramana philosophies as a coherent material-intellectual transformation.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-vm-sharma',
      title: 'India’s Ancient Past',
      institution: 'R.S. Sharma / Oxford University Press',
      chapterOrDocument: 'Chapters 10–15: The Rigvedic Age, Later Vedic Phase, Jainism & Buddhism, Territorial States and Magadha',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-vm-singh',
      title: 'A History of Ancient and Early Medieval India',
      institution: 'Upinder Singh / Pearson Education',
      chapterOrDocument: 'Chapters 5 & 6: The Vedic Corpus & Cities, Kings, and Renunciants (c. 600–300 BCE)',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-vm-ncert',
      title: 'Themes in Indian History Part I (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 2 & Chapter 4: Kings, Farmers and Towns; Thinkers, Beliefs and Buildings',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-vm-1',
      topicId: 'hist-vedic-mahajanapadas',
      subjectId: 'history',
      question:
        'Which of the following statements accurately contrasts the Early Vedic and Later Vedic periods?',
      options: [
        'The Vidatha assembly gained dominance in the Later Vedic period while the Sabha disappeared.',
        'Iron metallurgy (Shyama Ayas) and Painted Grey Ware (PGW) characterize the Later Vedic horizon, whereas Rigvedic economy was predominantly pastoral.',
        'Regular land taxes like Bhaga and Bali were collected by a standing bureaucracy in the Early Vedic period.',
        'Hereditary Chaturvarna based strictly on birth was completely absent in the Purushasukta of Mandala X.',
      ],
      correctIndex: 1,
      explanation:
        'Archaeologically, the Later Vedic period (c. 1000–600 BCE) in the Ganga-Yamuna Doab correlates with Painted Grey Ware (PGW) and iron tools (Shyama/Krishna Ayas), marking a transition from Early Vedic pastoralism to settled agriculture.',
      incorrectOptionExplanations: {
        0: 'It was the Vidatha that disappeared in the Later Vedic period, while Sabha and Samiti survived in more aristocratic forms.',
        2: 'In the Early Vedic period, Bali was a voluntary offering and there was no standing bureaucracy; regular collection emerged in the Later Vedic phase.',
        3: 'The Purushasukta hymn in the 10th Mandala (a later addition to the Rigveda) contains the earliest textual reference to the four varnas.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-vm-2',
      topicId: 'hist-vedic-mahajanapadas',
      subjectId: 'history',
      question:
        'With reference to the Sixteen Mahajanapadas of the 6th century BCE, which of the following was the ONLY Mahajanapada located south of the Vindhyas?',
      options: ['Chedi', 'Avanti', 'Assaka (Ashmaka)', 'Surasena'],
      correctIndex: 2,
      explanation:
        'Assaka (or Ashmaka), with its capital at Potana/Potali along the Godavari river basin, was the sole Mahajanapada situated in the Deccan south of the Vindhyas.',
      incorrectOptionExplanations: {
        0: 'Chedi lay in the Bundelkhand region of central India with its capital at Shuktimati.',
        1: 'Avanti lay in western Madhya Pradesh (Malwa) with capitals at Ujjayini and Mahishmati.',
        3: 'Surasena was located in the Braj region around Mathura.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-vm-3',
      topicId: 'hist-vedic-mahajanapadas',
      subjectId: 'history',
      question:
        'Consider the following philosophical concepts and their corresponding traditions:\n1. Syadvada and Anekantavada — Jainism\n2. Pratityasamutpada and Anatta — Buddhism\n3. Niyati (strict cosmic determinism) — Ajivika\nWhich of the pairs given above are correctly matched?',
      options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
      correctIndex: 3,
      explanation:
        'All three pairs are exact matches: Jainism developed Anekantavada (plurality of viewpoints) and Syadvada (conditional predication); Buddhism teaches Pratityasamutpada (dependent origination) and Anatta (non-self); and Makkhali Gosala’s Ajivika sect taught absolute Niyati determinism.',
      incorrectOptionExplanations: {
        0: 'Pair 3 is also correct; the Ajivika sect founded by Makkhali Gosala centred on Niyati.',
        1: 'Pair 1 is also correct; Syadvada and Anekantavada are hallmark Jaina epistemological doctrines.',
        2: 'Pair 2 is also correct; Pratityasamutpada and Anatta are foundational Buddhist doctrines.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-vm-4',
      topicId: 'hist-vedic-mahajanapadas',
      subjectId: 'history',
      question:
        'During which Buddhist Council did the first major monastic split occur between the Sthaviravadins (Theravadins) and the Mahasanghikas?',
      options: [
        'First Buddhist Council at Rajagriha',
        'Second Buddhist Council at Vaishali',
        'Third Buddhist Council at Pataliputra',
        'Fourth Buddhist Council in Kashmir',
      ],
      correctIndex: 1,
      explanation:
        'The Second Buddhist Council held at Vaishali around 383 BCE under King Kalashoka saw a schism over ten points of monastic discipline (Vinaya), dividing the Sangha into orthodox Sthaviravadins and progressive Mahasanghikas.',
      incorrectOptionExplanations: {
        0: 'The First Council at Rajagriha (483 BCE) compiled the Sutta and Vinaya Pitakas without a sectarian split.',
        2: 'The Third Council at Pataliputra under Ashoka compiled the Kathavatthu and expelled heretics, reinforcing Theravada orthodoxy.',
        3: 'The Fourth Council under Kanishka formalized Mahayana and Sarvastivada Sanskrit traditions much later.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-vm-5',
      topicId: 'hist-vedic-mahajanapadas',
      subjectId: 'history',
      question:
        'Which Magadhan ruler shifted the imperial capital from hill-ringed Rajagriha to Pataliputra at the confluence of the Ganga and Son rivers?',
      options: ['Bimbisara', 'Ajatashatru', 'Udayin', 'Mahapadma Nanda'],
      correctIndex: 2,
      explanation:
        'While Ajatashatru fortified the village of Pataligrama to campaign against the Vajjis, it was his son and successor Udayin (c. 460–444 BCE) who formally transferred the Magadhan capital from Rajagriha to Pataliputra.',
      incorrectOptionExplanations: {
        0: 'Bimbisara ruled from Rajagriha (Girivraja) and conquered Anga.',
        1: 'Ajatashatru built a fortified military base at Pataligrama, but continued to govern from Rajagriha.',
        3: 'Mahapadma Nanda founded the Nanda dynasty over a century later when Pataliputra was already the established capital.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
