import type { StudyTopic } from '../../types/content';

export const histBhaktiSufiArtCulture: StudyTopic = {
  id: 'hist-bhakti-sufi-art-culture',
  subjectId: 'history',
  unitId: 'hist-u1',
  unitTitle: 'Ancient & Medieval India, Art & Culture',
  chapterId: 'hist-c5',
  chapterTitle: 'Indian Art, Architecture & Bhakti-Sufi Traditions',
  title: 'Indian Art, Architecture, Literature & Bhakti-Sufi Traditions',
  description:
    'Comprehensive synthesis of Indian cultural heritage covering Nagara, Dravida, and Vesara temple architecture; Buddhist-Jain rock-cut caves and sculptural schools (Gandhara, Mathura, Amaravati, Chola bronzes); Indo-Islamic and Mughal architecture; miniature painting, classical music and dance traditions; and the Nirguna/Saguna Bhakti, Virashaiva, Sikh, and Sufi Silsilah movements.',
  syllabusMapping: ['upsc-gs1-art-culture'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 65,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'indian-society',
      rationale:
        'Bhakti and Sufi traditions questioned caste hierarchy, fostered vernacular literary cultures, and created shared sacred spaces across communities.',
    },
    {
      subjectId: 'geography',
      rationale:
        'Regional availability of building stones (Chunar sandstone, Odisha laterite/khondalite, Deccan basalt, Hoysala chloritic schist, Makrana marble) shaped architectural styles.',
    },
  ],
  importantFacts: [
    'Indian temple architecture crystallized into three canonical styles: Nagara (northern curvilinear Shikhara, no boundary walls), Dravida (southern pyramidal Vimana, monumental Gopuram gateways, water tank), and Vesara (Deccan hybrid with stellate plans under Chalukyas and Hoysalas).',
    'Gandhara art (grey schist, Greco-Roman realism, wavy hair, muscular drapery), Mathura art (red spotted sandstone, indigenous Yaksha/spiritual radiance), and Amaravati art (white marble/limestone, dynamic narrative reliefs) represent the three major Post-Mauryan sculptural schools.',
    'Indo-Islamic architecture introduced the arcuate system (true arch and dome supported by squinches/pendentives), lime-gypsum mortar, Pietra Dura stone inlay, Arabesque geometric/floral motifs, and Charbagh gardens.',
    'The Bhakti movement originated in early medieval Tamilakam with the Vaishnava Alvars (12 saints, Nalayira Divya Prabandham) and Shaiva Nayanars (63 saints, Tevaram), later migrating north through Ramananda, Kabir, Nanak, Tulsidas, and Chaitanya.',
    'Vedantic philosophical responses to Bhakti ranged from Shankara’s Advaita (non-dualism) to Ramanuja’s Vishishtadvaita (qualified non-dualism), Madhva’s Dvaita (dualism), Nimbarka’s Dvaitadvaita, and Vallabhacharya’s Shuddhadvaita.',
    'Among Sufi Silsilahs in India, the Chishti order (Muinuddin Chishti, Baba Farid, Nizamuddin Auliya) embraced poverty, Sama devotional music, and distance from state power, whereas the Suhrawardi and Naqshbandi orders engaged closely with the Sultanate and Mughal courts.',
    'The Sangeet Natak Akademi recognizes eight classical dance forms: Bharatanatyam, Kathak, Kathakali, Kuchipudi, Odissi, Manipuri, Mohiniyattam, and Sattriya (Assam, founded by Srimanta Sankardev).',
  ],
  sections: [
    {
      id: 'ac-intro',
      heading: '1. Introduction: Material Aesthetics & Devotional Synthesis',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'ac-intro-p1',
          text: 'Indian cultural heritage reflects an extraordinary continuity paired with regional pluralism. From Mauryan stone pillars and Buddhist stupas to Gupta structural temples, Chola bronzes, and Mughal gardens, artistic expression served religious devotion, royal legitimation, and civic aesthetics alike. Simultaneously, the medieval Bhakti and Sufi movements democratized spiritual life by shifting religious discourse from elite Sanskrit and Arabic-Persian scholarship into regional vernaculars—Tamil, Kannada, Marathi, Hindi/Awadhi/Braj, Punjabi, Bengali, and Assamese.',
          keyPoint: true,
        },
        {
          id: 'ac-intro-p2',
          text: 'For UPSC Prelims and Mains GS-I, mastering Indian Heritage requires connecting form to context: understanding why Deccan Chalukyas fused northern and southern temple grammars, how lime mortar revolutionized Sultanate vaulting, and how Nirguna saints and Chishti Khanqahs reshaped popular social attitudes toward caste, gender, and sectarian boundaries.',
        },
      ],
    },
    {
      id: 'ac-temples',
      heading: '2. Temple Architecture: Nagara, Dravida & Vesara Styles',
      kind: 'classification',
      paragraphs: [
        {
          id: 'ac-tmp-p1',
          text: 'Hindu structural temple architecture evolved from flat-roofed Gupta shrines (Sanchi Temple 17, Tigawa) and early experimentation (Deogarh Dashavatara, Aihole) into three distinct regional canons codified in Shilpa Shastras: Nagara (Himalayas to Vindhyas), Dravida (Krishna to Kanyakumari), and Vesara (Vindhyas to Krishna, Deccan). Every classical temple shares core liturgical spaces: the Garbhagriha (sanctum sanctorum housing the deity), Antarala (vestibule), Mandapa (pillared assembly hall), Pradakshinapatha (circumambulatory path), and an elevated superstructure above the sanctum.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'temple-styles-table',
            caption: 'Comparative Architecture of Nagara, Dravida, and Vesara Temples',
            headers: ['Architectural Element', 'Nagara (North India)', 'Dravida (South India)', 'Vesara (Deccan Hybrid)'],
            rows: [
              [
                'Superstructure Profile',
                'Curvilinear Shikhara (Latina, Phamsana, Valabhi modes) crowned by ribbed Amalaka and Kalasha.',
                'Stepped pyramidal Vimana rising in receding storeys (Talas), crowned by octagonal/domical Stupika (Shikhara).',
                'Compact tiered tower combining curvilinear Nagara profile with stepped Dravida horizontal mouldings.',
              ],
              [
                'Plan & Platform',
                'Built on elevated stone plinth (Jagati/Adhishthana) with projections (Pancharatha/Saptaratha); lacks enclosure walls.',
                'Enclosed within massive compound walls entered via towering gateways (Gopurams); lacks high Jagati plinth.',
                'Frequently built on intricate star-shaped (stellate) plans atop high jagati platforms (Hoysala chloritic schist).',
              ],
              [
                'Water Tank & Mandapas',
                'Temple tank usually absent (exception: Modhera Sun Temple); river goddesses Ganga-Yamuna flank doorway.',
                'Sacred stepped tank (Kalyani / Pushkarini) essential inside enclosure; Dwarapalas guard sanctum.',
                'Pillared Navaranga mandapas with lathe-turned bell pillars and rich sculptural friezes.',
              ],
              [
                'Sub-schools & Exemplars',
                'Odisha (Lingaraja, Konark, Jagannath); Khajuraho (Kandariya Mahadeva); Solanki (Modhera, Dilwara).',
                'Pallava (Shore Temple Mahabalipuram), Chola (Brihadishvara Thanjavur), Vijayanagara (Vittala Hampi), Nayaka (Madurai Meenakshi).',
                'Badami/Kalyani Chalukyas (Pattadakal, Ittagi) & Hoysalas (Belur Chennakeshava, Halebidu Hoysaleswara, Somnathpura).',
              ],
            ],
          },
        },
      ],
      subtopics: [
        {
          id: 'ac-temple-subschools',
          heading: 'Regional Temple Sub-Schools & Pallava Evolution',
          paragraphs: [
            {
              id: 'ac-tmp-p2',
              text: 'Within the Nagara tradition, Odisha temples separate the curvilinear Rekha-deul (sanctum) from the pyramidal Pidha-deul (Jagamohana hall) with plain interiors and lavish exteriors. Chandela temples at Khajuraho (e.g., Kandariya Mahadeva) unify sanctum, halls, and transepts into a soaring mountain-range silhouette (Urusringas) on a single high plinth with Pancharatha projections and erotic/celestial Mithuna sculptures. Solanki (Maru-Gurjara) temples of Gujarat-Rajasthan feature intricate marble/sandstone carving, Torana arches, and step-tanks (Modhera, Rani ki Vav).',
            },
            {
              id: 'ac-tmp-p3',
              text: 'In Tamilakam, Pallava architecture progressed across four stylistic stages: Mahendra group (rock-cut Mandapas at Mandagapattu), Narasimha/Mamalla group (monolithic Pancha Rathas and Descent of the Ganga relief at Mahabalipuram), Rajasimha group (structural Shore Temple and Kanchi Kailasanatha), and Nandivarman group. The Imperial Cholas scaled this to monumental heights with Rajaraja I’s Brihadishvara Temple (1010 CE, Thanjavur—66 m granite Vimana with monolithic 80-ton capstone) and Rajendra I’s Gangaikondacholapuram.',
            },
          ],
        },
      ],
    },
    {
      id: 'ac-caves-sculpture',
      heading: '3. Stupas, Rock-Cut Caves & Classical Sculptural Schools',
      kind: 'types',
      paragraphs: [
        {
          id: 'ac-sc-p1',
          text: 'Early Indian monumental art emerged from Buddhist and Jaina patronage. The stupa—originating as a funerary mound housing corporeal relics—standardized at Sanchi, Bharhut, and Amaravati with a hemispherical dome (Anda), square railing atop (Harmika) holding the central shaft (Yashti) and parasols (Chhatras), circumambulatory path (Pradakshinapatha), railing (Vedika), and cardinal gateways (Toranas). Concurrently, Western Ghats and eastern rock-cut architecture carved Chaitya prayer halls (horse-shoe Chaitya window, apsidal vaulted nave, stupa at apse—e.g., Karle, Bhaja, Ajanta Caves 9, 10, 19, 26) and Vihara monasteries.',
        },
        {
          id: 'ac-sc-p2',
          text: 'Rock-cut mastery culminated under the Rashtrakutas at Ellora (a UNESCO site showcasing 34 Buddhist, Hindu, and Jain caves—notably Krishna I’s monolithic Kailasanatha Temple in Cave 16 carved top-down from basalt) and Kalachuri/Vakataka sites like Elephanta (Trimurti Sadashiva), Badami, and Udayagiri-Khandagiri (Jain caves built by Kharavela in Odisha).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'sculpture-schools-table',
            caption: 'Three Major Post-Mauryan Schools of Sculpture & Chola Bronzes',
            headers: ['School & Period', 'Patronage & Medium', 'Iconographic & Stylistic Hallmarks'],
            rows: [
              [
                'Gandhara School (1st–5th c. CE)',
                'Kushanas; bluish-grey schist & stucco in Taxila/Swat/Afghanistan.',
                'Greco-Roman (Hellenistic) realism: muscular anatomy, heavy folded drapery, wavy hair, Ushnisha bun, Apollo-like countenance, minimal halo ornamentation.',
              ],
              [
                'Mathura School (1st–3rd c. CE)',
                'Kushanas; indigenous red spotted sandstone (Sikri).',
                'Indigenous Yaksha lineage; energetic seated Padmasana Buddha with shaven head/snail curls, transparent tight drapery, smiling serene face, ornate halo; served Buddhist, Jain (Sarvatobhadrika), and Hindu deities.',
              ],
              [
                'Amaravati / Vengi School (2nd c. BCE–3rd c. CE)',
                'Satavahanas & Ikshvakus; white marble-like Palnad limestone.',
                'Intricate narrative Jataka medallions with dynamic, crowded, slender figures in Tribhanga motion; both aniconic symbols and iconic Buddhas.',
              ],
              [
                'Chola Bronze Sculpture (9th–13th c. CE)',
                'Imperial Cholas; lost-wax (Madhuchista Vidhana) Panchaloha alloy.',
                'Pinnacle of Indian metal art: Shiva Nataraja (drum Damaru symbolizing creation, fire destruction, Abhaya mudra protection, Apasmara dwarf ignorance), Parvati, and Nayanar saints.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ac-indo-islamic',
      heading: '4. Indo-Islamic & Mughal Architectural Evolution',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'ac-ii-p1',
          text: 'The advent of the Delhi Sultanate synthesized West/Central Asian arcuate construction (true pointed arches, vaults, domes supported on squinches and pendentives, minarets) with indigenous Indian trabeate traditions (pillars, lintels, corbelled brackets, lotus finials, and kalasha). Prohibiting anthropomorphic figuration in sacred buildings, Islamic architecture excelled in geometric Arabesque tracery, calligraphic Quranic bands, Jali lattice screens, and polychrome tile/stone inlay.',
        },
      ],
      bulletPoints: [
        'Mamluk & Khalji Phases: Quwwat-ul-Islam Mosque and Qutb Minar (Aibak & Iltutmish) reused temple spolia with corbelled screens; Balban’s tomb introduced the first true arch; Alauddin Khalji’s Alai Darwaza (1311) introduced the horseshoe-pointed true arch, lotus-bud fringes, and dome on squinches in red sandstone and white marble.',
        'Tughlaq & Lodi Phases: Tughlaqs favoured austere grey quartzite, battered sloping walls (Tughlaqabad, Ghiyasuddin’s tomb), and arch-and-beam combinations; Sayyids and Lodis pioneered octagonal tombs and the true double dome (Sikandar Lodi’s tomb, Moth ki Masjid).',
        'Provincial Styles: Sharqi Jaunpur (Atala Masjid with massive propylon screens, no minarets), Bengal (brick/terracotta, curved Bangla roof cornice at Adina/Shat Gumbad), Malwa (Jahaz Mahal, Hindola Mahal), Gujarat (intricate stone jalis at Sidi Saiyyid Mosque), and Bijapur (Adil Shahi Gol Gumbaz—world’s second-largest pre-modern masonry dome with Whispering Gallery).',
        'Mughal Climax: Humayun’s Tomb (1560s—charbagh garden tomb, Persian double dome); Akbar’s Fatehpur Sikri (Buland Darwaza, Panch Mahal, Salim Chishti’s marble tomb); Jahangir/Nur Jahan’s Itmad-ud-Daulah tomb (first all-white marble Mughal building with Pietra Dura semi-precious inlay); Shah Jahan’s Taj Mahal (symmetrical Tajganj charbagh, balanced minarets, Pietra Dura, bulbous double dome) and Jama Masjid/Red Fort.',
      ],
    },
    {
      id: 'ac-painting-performing',
      heading: '5. Classical Paintings, Music & Dance Traditions',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ac-pp-p1',
          text: 'Indian visual and performing arts follow shared aesthetic canons—most notably the Sadanga (six limbs of painting enumerated by Vatsyayana/Yashodhara: Rupabheda, Pramanani, Bhava, Lavanya Yojanam, Sadrisyam, Varnikabhanga) and Bharata Muni’s Natyashastra (codifying Rasa theory and Abhinaya).',
        },
      ],
      subtopics: [
        {
          id: 'ac-paintings-summary',
          heading: 'Evolution from Murals to Miniature Schools',
          paragraphs: [
            {
              id: 'ac-pp-p2',
              text: 'Beginning with Upper Palaeolithic/Mesolithic rock shelters at Bhimbetka (Madhya Pradesh), Indian painting achieved classical mural mastery at Ajanta (Maharashtra—tempera technique on mud-plaster depicting Padmapani and Vajrapani Bodhisattvas), Bagh, Badami, Sittanavasal (Pandyas, Jain murals), and Lepakshi (Vijayanagara).',
            },
            {
              id: 'ac-pp-p3',
              text: 'From the 10th–16th centuries, palm-leaf and paper miniatures flourished under the Palas (Buddhist Astasahasrika Prajnaparamita) and Western Indian Jain patrons (Kalpasutra—protruding further eye, angular profiles). Under Akbar’s imperial Tasvir Khana (Mir Sayyid Ali, Abdus Samad, Daswant, Basawan), Mughal miniatures blended Persian delicacy with Indian naturalism and European perspective (Tutiyama, Hamzanama, Akbarnama), reaching portrait and botanical perfection under Jahangir (Ustad Mansur’s flora/fauna, Bichitr, Abul Hasan). Regional dispersal spawned Rajasthani schools (Mewar Ragamala, Bundi, Kota, Kishangarh’s Bani Thani by Nihal Chand), Pahari schools (Basohli bold primary colours, Kangra lyrical Gita Govinda), and Deccani schools (Bijapur, Golconda).',
            },
          ],
        },
        {
          id: 'ac-music-dance',
          heading: 'Classical Music & Eight Classical Dances',
          paragraphs: [
            {
              id: 'ac-pp-p4',
              text: 'Indian classical music diverged after the 13th century into Hindustani (North India—absorbing Persian-Sufi influences via Amir Khusrau’s Khayal/Qawwali/Sitar roots, Tansen’s Dhrupad, Gharana lineages like Gwalior, Agra, Kirana, Patiala) and Carnatic (South India—pure indigenous continuity codified by Purandara Dasa, Venkatamakhin’s 72 Melakarta ragas, and the Musical Trinity of Tyagaraja, Muthuswami Dikshitar, and Syama Sastri; emphasizing Kriti compositions and fixed Gamakas).',
            },
          ],
          bulletPoints: [
            'Eight Classical Dances (Sangeet Natak Akademi): Bharatanatyam (Tamil Nadu, Dasiattam/Ekaharya lasya, Alarippu-Tillana), Kathak (North India, Mughal court & Vaishnava fusion, footwork/Tatkar & chakkars), Kathakali (Kerala, dramatic male dance-drama, elaborate facial Aharya), Kuchipudi (Andhra Pradesh, Siddhendra Yogi, Tarangam dancing on brass plate), Odissi (Odisha, Tribhanga posture, Gita Govinda), Manipuri (Manipur, Lai Haraoba & Raslila, gentle Pung drums), Mohiniyattam (Kerala, graceful Lasya solo in Kasavu sari), and Sattriya (Assam, 15th c. Ankia Nat/Bhaona by Srimanta Sankardev).',
          ],
        },
      ],
    },
    {
      id: 'ac-bhakti-evolution',
      heading: '6. Historical Development of the Bhakti Movement',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'ac-bh-p1',
          text: 'The Bhakti movement—advocating intense personal devotion (Bhakti) directly between devotee and deity without elaborate Vedic sacrificial mediation—emerged in Tamilakam between the 6th and 9th centuries CE under the 12 Vaishnava Alvars (anthology Nalayira Divya Prabandham; including woman mystic Andal) and 63 Shaiva Nayanars (Appar, Sambandar, Sundarar, Manikkavachakar—Tevaram and Tiruvachakam; including Karaikkal Ammaiyar). Both challenged caste exclusivism and Buddhist/Jain asceticism through ecstatic Tamil hymns.',
          keyPoint: true,
        },
        {
          id: 'ac-bh-p2',
          text: 'From South India, Bhakti travelled through the Deccan and Maharashtra into northern and eastern India between the 12th and 17th centuries. Philosophically, southern Acharyas provided systematic Vedantic foundations for devotion against Shankara’s pure non-dualism (Advaita—Nirguna Brahman and Maya illusion): Ramanuja (11th–12th c., Vishishtadvaita—qualified non-dualism), Madhva (13th c., Dvaita—dualism of Jiva and Ishvara), Nimbarka (Dvaitadvaita), and Vallabhacharya (Shuddhadvaita and Pushtimarga).',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'bhakti-sufi-timeline',
          title: 'Chronological Spread of Bhakti and Sufi Movements in India',
          items: [
            {
              yearOrPeriod: '6th–9th c. CE',
              event: 'Alvars & Nayanars (Tamilakam)',
              significance:
                'Earliest vernacular Bhakti movement; composed Nalayira Divya Prabandham and Tevaram.',
            },
            {
              yearOrPeriod: '12th c. CE',
              event: 'Basavanna & Virashaiva Movement (Karnataka)',
              significance:
                'Rejected Brahminical rituals, caste, and image worship via Kannada Vachanas and Anubhava Mandapa.',
            },
            {
              yearOrPeriod: '1190s–1325 CE',
              event: 'Chishti & Suhrawardi Foundations',
              significance:
                'Khwaja Muinuddin Chishti at Ajmer; Baba Farid; Nizamuddin Auliya at Delhi; Bahauddin Zakariya at Multan.',
            },
            {
              yearOrPeriod: '13th–17th c. CE',
              event: 'Maharashtra Dharma (Varkari Tradition)',
              significance:
                'Jnaneshwar (Jnaneshwari), Namdev, Eknath, and Tukaram (Abhangas) centred around Vithoba of Pandharpur.',
            },
            {
              yearOrPeriod: '15th–16th c. CE',
              event: 'Northern Nirguna & Saguna Zenith',
              significance:
                'Ramananda, Kabir, Ravidas, Guru Nanak, Vallabhacharya, Surdas, Mirabai, Chaitanya Mahaprabhu, Sankardev, and Tulsidas.',
            },
          ],
        },
      ],
    },
    {
      id: 'ac-nirguna-saguna-sikh',
      heading: '7. Nirguna vs Saguna Bhakti, Virashaivism & Rise of Sikhism',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'ac-ns-p1',
          text: 'Northern Indian Bhakti branched into two complementary streams: Nirguna Bhakti (worship of a formless, attribute-less Supreme Being, vehemently rejecting caste, idol worship, and clerical authority) and Saguna Bhakti (devotion to an anthropomorphic incarnation such as Rama or Krishna, retaining temple/iconography and generally operating within reformed social bounds).',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'ac-bhakti-key-streams',
          heading: 'Key Regional Streams & Sikh Institutionalization',
          paragraphs: [
            {
              id: 'ac-ns-p2',
              text: 'In Karnataka, Basavanna (12th century) led the Virashaiva (Lingayat) movement, wearing a personal Ishtalinga, preaching equality through Kannada Vachanas (including woman saint Akka Mahadevi), and encouraging widow remarriage while opposing post-puberty marriage and caste pollution. In Maharashtra, the Varkari cult of Vithoba at Pandharpur unified diverse castes—tailor Namdev, potter Gora, untouchable Chokhamela, and peasant Tukaram.',
            },
          ],
          bulletPoints: [
            'Nirguna Pioneers: Kabir (15th c. Benares weaver; verses in Bijak, Kabir Granthavali, and Adi Granth; attacked both Pandit and Qazi orthodoxy); Guru Nanak (1469–1539, Talwandi; preached Ik Onkar, Nam Simran, Vand Chhako, Sangat & Langar); Ravidas/Raidas (cobbler saint emphasizing Begumpura—a casteless city without sorrow); Dadu Dayal.',
            'Saguna Masters: Ramananda (14th–15th c. bridge from South to North, admitted Kabir/Ravidas/Sena/Dhanna); Tulsidas (Awadhi Ramcharitmanas, Vinaya Patrika); Surdas (Braj Bhasha Sur Sagar); Mirabai (Rajasthani princess devoted to Giridhar Gopal); Chaitanya Mahaprabhu (Bengal Gaudiya Vaishnavism, Kirtan ecstasy, Achintya Bhedabheda); Srimanta Sankardev (Assam Ekasarana Dharma, Satras, Namghars).',
            'Evolution of Sikhism: Guru Angad formalized Gurmukhi script; Guru Amar Das institutionalized Langar and Manjis; Guru Ram Das founded Amritsar; Guru Arjan Dev compiled the Adi Granth (1604, including verses of Kabir, Farid, Namdev, Ravidas) and completed Harmandir Sahib; Guru Hargobind adopted Miri-Piri; Guru Gobind Singh instituted the Khalsa Panth on Baisakhi 1699 (Five Ks, Guru Granth Sahib as eternal Guru).',
          ],
        },
      ],
    },
    {
      id: 'ac-sufism',
      heading: '8. Sufism in India: Khanqahs, Silsilahs & Syncretic Idioms',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'ac-suf-p1',
          text: 'Sufism (Tasawwuf) represented the mystical inward dimension of Islam, seeking direct experiential union (Fana) with God through love (Ishq), remembrance (Zikr), and guidance of a spiritual master (Pir/Murshid) by disciples (Murids) inside hospices called Khanqahs. By the 12th century, Sufis organized into twelve major orders (Silsilahs), broadly divided into Ba-shara (observing Islamic Sharia) and Be-shara (wandering Qalandars/Madaris outside strict Sharia).',
        },
        {
          id: 'ac-suf-p2',
          text: 'A central philosophical tension divided Indian Sufis between Wahdat-ul-Wujud ("Unity of Being", articulated by Ibn Arabi and favoured by Chishtis and Dara Shikoh, seeing creation as God’s manifestation akin to Advaita) and Wahdat-ul-Shuhud ("Unity of Witness/Apparentism", championed by Naqshbandi Shaikh Ahmad Sirhindi Mujaddid-i-Alf-i-Sani, insisting the Creator remains distinct from creation).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'sufi-silsilahs-table',
            caption: 'Major Sufi Silsilahs in Medieval India',
            headers: ['Silsilah', 'Key Indian Masters', 'Attitude to State & Wealth', 'Distinctive Practices & Texts'],
            rows: [
              [
                'Chishti',
                'Muinuddin Chishti (Ajmer), Qutbuddin Bakhtiyar Kaki, Baba Farid (Pakpattan), Nizamuddin Auliya (Delhi), Gesudaraz (Gulbarga).',
                'Strict Faqr (voluntary poverty); refused land grants (Ihya) and royal court interference.',
                'Open Khanqah langar; Sama (devotional music/Qawwali); Hindavi poetry (Baba Farid in Adi Granth, Amir Khusrau).',
              ],
              [
                'Suhrawardi',
                'Bahauddin Zakariya (Multan), Jalaluddin Tabrizi, Ruknuddin.',
                'Accepted state titles (Shaikh-ul-Islam), wealth, and political offices.',
                'Centered in Sindh/Punjab; emphasized systematic scholarship and orthodox Sharia observance.',
              ],
              [
                'Qadiri',
                'Shah Niamatullah, Miyan Mir (invited to lay Harmandir Sahib foundation), Mullah Shah Badakhshi.',
                'Mixed; close intellectual rapport with Prince Dara Shikoh and Jahanara.',
                'Synthesized Sufi thought with Upanishadic Vedanta (Dara Shikoh’s Majma-ul-Bahrain & Sirr-i-Akbar).',
              ],
              [
                'Naqshbandi',
                'Khwaja Baqi Billah, Shaikh Ahmad Sirhindi, Shah Waliullah.',
                'Actively sought to influence Mughal rulers toward Sunni orthodoxy.',
                'Rejected Sama; silent Zikr; championed Wahdat-ul-Shuhud against Akbar’s Sulh-i-Kul.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ac-assessment',
      heading: '9. Historical Impact & Limits of Medieval Syncretism',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'ac-lim-p1',
          text: 'Bhakti and Sufi traditions transformed Indian cultural life: they elevated vernacular languages into literary vehicles, fostered shared pilgrimage spaces (Dargahs visited across faiths during Urs celebrations), gave devotional voices to women (Andal, Mirabai, Lal Ded, Akka Mahadevi, Janabai, Bibi Fatima Sam) and oppressed artisan castes, and softened rigid communal barriers in everyday life.',
        },
        {
          id: 'ac-lim-p2',
          text: 'At the same time, historians note structural boundaries. Many Saguna Bhakti sects eventually re-accommodated caste endogamy and temple exclusions, while some Sufi lineages (such as Naqshbandis and certain Chishti-Sabiri branches) reinforced doctrinal boundaries or accepted royal patronage. Even Kabir’s radical followers (Kabirpanthis) and Lingayats gradually crystalized into endogamous communities—underscoring how resilient caste structures proved despite powerful devotional egalitarianism.',
        },
      ],
    },
    {
      id: 'ac-revision',
      heading: '10. Exam Relevance & Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'ac-rev-p1',
          text: 'For Prelims, revise Sufi archival genres (Malfuzat = recorded conversations of Pirs, Maktubat = letters, Tazkira = biographical anthologies), architectural terms (Amalaka, Gopuram, Pishtaq, Pietra Dura, Arabesque, Charbagh), Vedantic philosophies (Advaita, Vishishtadvaita, Dvaita, Shuddhadvaita), and UNESCO heritage monuments.',
        },
        {
          id: 'ac-rev-p2',
          text: 'For Mains GS-I, link material patronage to artistic styles (Gupta structural shifts, Chola temple-state integration, Mughal imperial cosmopolitanism) and frame Bhakti-Sufi traditions as an indigenous socio-cultural renaissance balancing protest and assimilation.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-ac-ncert-finearts',
      title: 'An Introduction to Indian Art Part I (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 3–8: Mauryan, Post-Mauryan, Ajanta, Temple Architecture & Indo-Islamic Architecture',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ac-ncert-bhakti',
      title: 'Themes in Indian History Part II (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 6: Bhakti-Sufi Traditions — Changes in Religious Beliefs and Devotional Texts',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ac-chandra',
      title: 'History of Medieval India (800–1700)',
      institution: 'Satish Chandra / Orient BlackSwan',
      chapterOrDocument: 'Cultural and Religious Developments: Bhakti, Sufism, Architecture, Painting & Music',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-ac-1',
      topicId: 'hist-bhakti-sufi-art-culture',
      subjectId: 'history',
      question:
        'Which of the following architectural features correctly distinguishes the Nagara temple style from the Dravida temple style?',
      options: [
        'Nagara temples always possess towering entrance Gopurams and a compound wall, whereas Dravida temples lack enclosure walls.',
        'Nagara temples feature a curvilinear Shikhara crowned by a ribbed Amalaka, whereas Dravida temples feature a stepped pyramidal Vimana.',
        'Dravida temples strictly forbid temple water tanks (Kalyanis), whereas Nagara temples mandate them.',
        'Vesara temples originated in Odisha as pure wooden structures without stone masonry.',
      ],
      correctIndex: 1,
      explanation:
        'The canonical distinction is that Nagara sanctuaries rise with a curvilinear Shikhara topped by a disc-shaped Amalaka and Kalasha, while Dravida sanctuaries feature a stepped pyramidal Vimana topped by an octagonal/domical Shikhara (Stupika), enclosed by Gopuram walls and typically housing a temple tank.',
      incorrectOptionExplanations: {
        0: 'This reverses the features: Dravida temples have enclosure walls and monumental Gopurams, whereas Nagara temples typically lack boundary walls.',
        2: 'Sacred water tanks (Kalyanis/Pushkarinis) are characteristic of Dravida temple complexes.',
        3: 'Vesara developed in the Deccan (Chalukyas and Hoysalas) by blending Nagara and Dravida forms in stone.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ac-2',
      topicId: 'hist-bhakti-sufi-art-culture',
      subjectId: 'history',
      question:
        'Consider the following pairs of Vedantic Bhakti philosophers and their doctrinal schools:\n1. Ramanujacharya — Vishishtadvaita (Qualified Non-Dualism)\n2. Madhvacharya — Dvaita (Dualism)\n3. Vallabhacharya — Shuddhadvaita (Pure Non-Dualism)\nWhich of the pairs given above are correctly matched?',
      options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
      correctIndex: 3,
      explanation:
        'All three pairs are exact: Ramanuja propounded Vishishtadvaita, Madhva propounded Dvaita, and Vallabhacharya propounded Shuddhadvaita (Pushtimarga).',
      incorrectOptionExplanations: {
        0: 'Pair 3 is also correct; Vallabhacharya founded Shuddhadvaita.',
        1: 'Pair 1 is also correct; Ramanuja formulated Vishishtadvaita.',
        2: 'Pair 2 is also correct; Madhva formulated Dvaita.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ac-3',
      topicId: 'hist-bhakti-sufi-art-culture',
      subjectId: 'history',
      question:
        'In medieval Sufi literary culture, what were "Malfuzat" texts?',
      options: [
        'Collections of letters written by Sufi masters to disciples and rulers on doctrinal questions',
        'Recorded conversations and discourses of Sufi saints compiled by their disciples',
        'Imperial land-grant deeds issued by Sultans for Khanqah maintenance',
        'Musical treatises governing Carnatic Melakarta scales',
      ],
      correctIndex: 1,
      explanation:
        'Malfuzat (such as Fawaid-ul-Fuad, recording Nizamuddin Auliya’s conversations compiled by Amir Hasan Sijzi) are verbatim/reconstructed discourses of Sufi masters. Letters are Maktubat, and biographical compendia are Tazkiras.',
      incorrectOptionExplanations: {
        0: 'Letters written by Sufi masters (e.g., Shaikh Ahmad Sirhindi’s Maktubat-i-Imam Rabbani) are termed Maktubat.',
        2: 'Tax-free charitable grants were termed Madad-i-Maash or Suyurghal.',
        3: 'Melakarta raga classification appears in Venkatamakhin’s Chaturdandi Prakasika.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ac-4',
      topicId: 'hist-bhakti-sufi-art-culture',
      subjectId: 'history',
      question:
        'Which classical Indian dance form evolved in the 15th-century Vaishnava monasteries (Satras) of Assam under Srimanta Sankardev?',
      options: ['Manipuri', 'Odissi', 'Sattriya', 'Kuchipudi'],
      correctIndex: 2,
      explanation:
        'Sattriya was introduced by 15th-century Assamese Vaishnava reformer Srimanta Sankardev as part of Ankia Nat (one-act devotional plays) performed in Satras and Namghars, and was recognized as India’s eighth classical dance by Sangeet Natak Akademi in 2000.',
      incorrectOptionExplanations: {
        0: 'Manipuri developed in Manipur around Lai Haraoba and Vaishnava Raslila.',
        1: 'Odissi originated in Odisha temple traditions (Maharis and Gotipuas).',
        3: 'Kuchipudi originated in Andhra Pradesh under Siddhendra Yogi.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-ac-5',
      topicId: 'hist-bhakti-sufi-art-culture',
      subjectId: 'history',
      question:
        'With reference to Indo-Islamic and Mughal architecture, which monument is the earliest surviving Mughal structure built wholly in white marble and employing extensive Pietra Dura (Parchin Kari) inlay work?',
      options: [
        'Humayun’s Tomb, Delhi',
        'Tomb of Itmad-ud-Daulah, Agra',
        'Alai Darwaza, Delhi',
        'Gol Gumbaz, Bijapur',
      ],
      correctIndex: 1,
      explanation:
        'Commissioned by Nur Jahan for her father Mirza Ghiyas Beg (Itmad-ud-Daulah) between 1622 and 1628 at Agra, this tomb marks the transition from Akbar’s red sandstone phase to Shah Jahan’s white marble style, featuring extensive Pietra Dura inlay.',
      incorrectOptionExplanations: {
        0: 'Humayun’s Tomb (1560s) is constructed primarily of red sandstone with white marble trim, not wholly white marble.',
        2: 'Alai Darwaza (1311) was built by Alauddin Khalji in red sandstone and white marble before Mughal Pietra Dura.',
        3: 'Gol Gumbaz (Bijapur) is built of dark grey basalt and plaster in the Deccani Adil Shahi style.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
