import type { StudyTopic } from '../../types/content';

export const histMedievalSultanateMughal: StudyTopic = {
  id: 'hist-medieval-sultanate-mughal',
  subjectId: 'history',
  unitId: 'hist-u1',
  unitTitle: 'Ancient & Medieval India, Art & Culture',
  chapterId: 'hist-c4',
  chapterTitle: 'Delhi Sultanate, Vijayanagara & Mughal Empire',
  title: 'Delhi Sultanate, Vijayanagara & Mughal Empire: Polity, Agrarian Systems & Imperial Crisis',
  description:
    'Comprehensive study of Medieval Indian statecraft from the Delhi Sultanate (Mamluk, Khalji, Tughlaq, Sayyid, Lodi), Iqta administration, and peninsular powers (Vijayanagara Nayankara and Bahmani Sultanate) to the Mughal Empire (Babur to Aurangzeb), Mansabdari-Jagirdari, Todar Mal’s Zabti system, Maratha Swarajya, and the 18th-century crisis.',
  syllabusMapping: ['upsc-pre-hist-ancient-med'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 65,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'economics',
      rationale:
        'Medieval monetization (Silver Tanka, Sher Shah’s Rupiya), Hundi/Sarraf credit networks, and agrarian tax extraction (Kharaj, Zabti) shaped early modern Indian markets.',
    },
    {
      subjectId: 'polity',
      rationale:
        'Subah-Sarkar-Pargana territorial hierarchy and district offices (Amil, Qanungo, Faujdar) laid administrative foundations inherited and adapted by colonial and modern Indian districts.',
    },
  ],
  importantFacts: [
    'The Delhi Sultanate (1206–1526) comprised five dynasties—Mamluk/Ilbari (1206–1290), Khalji (1290–1320), Tughlaq (1320–1414), Sayyid (1414–1451), and Lodi (1451–1526)—and institutionalized the Iqta revenue-cum-military assignment system under Iltutmish.',
    'Alauddin Khalji introduced market price controls (Shahna-i-Mandi), land measurement (Masahat) fixing revenue at 50% of produce, and military branding (Dagh) and descriptive rolls (Chehra/Huliya).',
    'The Vijayanagara Empire (founded 1336 by Harihara I and Bukka I) reached its zenith under Krishnadevaraya (Tuluva dynasty, author of Amuktamalyada), relying militarily on the Amara-nayaka (Nayankara) system before its 1565 defeat at Talikota (Rakshasi-Tangadi).',
    'Sher Shah Suri (1540–1545) standardized the silver Rupiya, codified Patta-Qabuliyat land agreements, and built sarais along the Sadak-i-Azam (Grand Trunk Road), providing the administrative blueprint for Akbar.',
    'Akbar’s Mansabdari system ranked officials via dual numerical grades—Zat (personal status/salary) and Sawar (cavalry contingent)—paid either in cash (Naqdi) or via revenue assignments (Jagirs).',
    'Raja Todar Mal’s Dahsala (Zabti) system (1580) averaged crop yields and prices over ten years (1570–1580), classifying agricultural land into Polaj, Parauti, Chachar, and Banjar.',
    'Irfan Habib and Satish Chandra explained the Mughal decline via an interlocking Jagirdari (Bejagiri—shortage of paibaqi jagirs after Deccan conquests) and Agrarian Crisis, compounded by Maratha, Sikh, and Jat resistance.',
  ],
  sections: [
    {
      id: 'med-intro',
      heading: '1. Introduction: Early Medieval Transitions to Indo-Islamic Statecraft',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'med-intro-p1',
          text: 'Between 1200 and 1750 CE, India experienced profound political centralization, agrarian expansion, and institutional synthesis. Preceded by the Tripartite Struggle (Palas, Pratiharas, Rashtrakutas) in the north and the Chola imperial state in the south—famous for village self-government (Ur and Sabha documented in the Uttaramerur inscriptions of Parantaka I)—the decisive political turning point arrived with the Second Battle of Tarain (1192), in which Muhammad Ghuri defeated Prithviraj Chauhan.',
          keyPoint: true,
        },
        {
          id: 'med-intro-p2',
          text: 'Over the ensuing five centuries, the Delhi Sultanate (1206–1526), peninsular kingdoms of Vijayanagara and Bahmani (14th–16th centuries), and the Mughal Empire (1526–1857) forged sophisticated fiscal-military bureaucracies, standardized silver-copper currencies, integrated rural agrarian surpluses into long-distance commercial networks, and generated enduring Indo-Persian and regional administrative vocabularies.',
        },
      ],
    },
    {
      id: 'med-sultanate-timeline',
      heading: '2. Political Trajectory of the Delhi Sultanate (1206–1526)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'med-sul-p1',
          text: 'Following Ghuri’s assassination in 1206, his slave-general Qutbuddin Aibak established the Delhi Sultanate. His successor Iltutmish (1211–1236) consolidated northern India, secured investiture from the Abbasid Caliph, introduced standard silver Tanka and copper Jital coins, and organized the elite Turkic corps of forty nobles (Turkan-i-Chahalgani). After the brief, contested reign of Razia Sultan (1236–1240)—the sole woman ruler of the Delhi Sultanate—Ghiyasuddin Balban (1266–1287) crushed the Chahalgani, articulated divine-aura kingship (Zill-i-Ilahi), and enforced Sijda and Paibos.',
        },
        {
          id: 'med-sul-p2',
          text: 'Under the Khaljis (1290–1320), Alauddin Khalji repulsed devastating Mongol invasions, conquered Gujarat, Ranthambhor, Chittor, and Malwa, and dispatched Malik Kafur to subdue Devagiri, Warangal, Dwarasamudra, and Madurai—converting southern rulers into tributaries. The Tughlaqs (1320–1414) shifted toward direct annexation of the Deccan under Muhammad bin Tughlaq (1325–1351), whose ambitious experiments—transfer of capital to Daulatabad (Devagiri), bronze token currency, Doab tax hike during famine, and Khorasan expedition—provoked widespread rebellions that spawned the independent Bahmani (1347) and Vijayanagara (1336) states. Firuz Shah Tughlaq (1351–1388) placated nobles and ulema via hereditary iqtas, extensive canals, and Jizya on Brahmanas, before Timur’s 1398 sack shattered Delhi.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'med-sultanate-mughal-timeline',
          title: 'Key Political Milestones: Sultanate, Vijayanagara & Mughal Eras',
          items: [
            {
              yearOrPeriod: '1206–1290',
              event: 'Mamluk (Ilbari) Dynasty',
              significance:
                'Aibak, Iltutmish (Iqta & Tanka/Jital), Razia Sultan, Balban (centralized monarchy & Mongol frontier defence).',
            },
            {
              yearOrPeriod: '1296–1316',
              event: 'Alauddin Khalji',
              significance:
                'Market regulations, Masahat revenue assessment, Dagh-Chehra army reforms, and Malik Kafur’s southern campaigns.',
            },
            {
              yearOrPeriod: '1325–1388',
              event: 'Muhammad bin Tughlaq & Firuz Shah Tughlaq',
              significance:
                'Daulatabad capital shift, token currency, Diwan-i-Amir-Kohi; followed by Firuz’s canal works and hereditary Iqta concessions.',
            },
            {
              yearOrPeriod: '1336 & 1347',
              event: 'Founding of Vijayanagara & Bahmani Kingdoms',
              significance:
                'Harihara & Bukka (1336) and Alauddin Hasan Bahman Shah (1347) established competing peninsular empires across the Tungabhadra-Krishna Doab.',
            },
            {
              yearOrPeriod: '1526 & 1540–45',
              event: 'First Battle of Panipat & Sur Interregnum',
              significance:
                'Babur defeated Ibrahim Lodi using artillery/tulughma (1526); Sher Shah Suri ousted Humayun (1540) and built lasting revenue/currency reforms.',
            },
            {
              yearOrPeriod: '1556–1605',
              event: 'Reign of Akbar',
              significance:
                'Panipat II (1556); Mansabdari & Dahsala (1580); Rajput alliance; Ibadat Khana & Sulh-i-Kul imperial ideology.',
            },
            {
              yearOrPeriod: '1658–1707',
              event: 'Reign of Aurangzeb',
              significance:
                'Peak territorial extent (Bijapur 1686, Golconda 1687), reimposition of Jizya (1679), Maratha conflict & Jagirdari crisis.',
            },
          ],
        },
      ],
    },
    {
      id: 'med-sultanate-admin',
      heading: '3. Delhi Sultanate Governance, Iqta System & Economic Innovations',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'med-sa-p1',
          text: 'The central administration of the Delhi Sultanate revolved around four principal ministries: Diwan-i-Wizarat (finance and revenue under the Wazir), Diwan-i-Arz (military recruitment, inspection, and pay under Ariz-i-Mamalik, created by Balban), Diwan-i-Insha (royal correspondence under Dabir-i-Khas), and Diwan-i-Risalat (religious affairs/appeals, often linked with Sadr-us-Sudur and Qazi-ul-Quzat). Alauddin added Diwan-i-Mustakhraj (arrears recovery) and Diwan-i-Riyasat (market supervision), while Muhammad bin Tughlaq established Diwan-i-Amir-Kohi (agricultural loans/Sondhar).',
        },
        {
          id: 'med-sa-p2',
          text: 'Territorially, the Sultanate rested on the Iqta system: non-hereditary, transferable assignments of land revenue (not ownership of land) granted to military commanders (Iqtadars / Muqtis / Walis). The Muqti collected revenue, maintained a fixed cavalry contingent, met administrative expenses, and remitted the surplus (Fawazil) to the central treasury. Under Alauddin Khalji and Ghiyasuddin/Muhammad Tughlaq, strict central auditing separated army payment from Muqti discretion; under Firuz Tughlaq, iqtas became practically hereditary (Wajh), weakening central authority.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Alauddin’s Agrarian & Market Reforms: Abolished privileges of village intermediaries (Khuts, Muqaddams, Chaudhuris); assessed land by Biswa measurement; established three regulated Delhi markets (grain, cloth/sugar, horses/slaves/cattle) under Shahna-i-Mandi and Barids (intelligence officers) to sustain a huge standing army paid in cash.',
        'Taxation Categories: Kharaj (land tax, 1/3rd to 1/2), Khums (1/5th war booty—Alauddin & MBT inverted it to 4/5th state share), Zakat (religious tax on Muslims), and Jizya (poll tax on non-Muslims/Zimmis).',
        'Technological Shifts (Irfan Habib): Diffusion of the geared Persian wheel (Saqiya/Araghatta), treadle loom and cotton-carder’s bow, spinning wheel (Charkha), lime-mortar true arches/domes, and paper manufacture stimulated urban craft expansion.',
      ],
    },
    {
      id: 'med-vijayanagara-bahmani',
      heading: '4. Vijayanagara & Bahmani Kingdoms in Peninsular India',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'med-vb-p1',
          text: 'Founded in 1336 by Harihara I and Bukka I (originally Kakatiya/Kampili officers guided by sage Vidyaranya), the Vijayanagara Empire was ruled sequentially by four dynasties—Sangama, Saluva, Tuluva, and Aravidu—from its fortified capital Hampi on the Tungabhadra. Its political zenith occurred under Krishnadevaraya (1509–1529, Tuluva), who recovered the fertile Raichur Doab, defeated Gajapati rulers of Odisha, patronized Telugu and Sanskrit scholarship (composing Amuktamalyada and maintaining the Ashtadiggajas), and maintained cordial trade ties with Portuguese Goa for Arabian warhorses.',
          keyPoint: true,
        },
        {
          id: 'med-vb-p2',
          text: 'Vijayanagara’s signature military-administrative institution was the Amara-nayaka (Nayankara) system, bearing structural similarities to the Delhi Sultanate’s Iqta. Military commanders (Nayakas) received territories (Amaram) to govern and collect revenue, retaining a part for personal upkeep and maintaining a stipulated quota of troops, elephants, and horses for the Raya, while sending annual tribute (Kappam) and maintaining irrigation tanks. At the village level, hereditary groups of 12 village servants (Ayagars) replaced earlier Chola autonomous assemblies. Following the catastrophic defeat at the Battle of Talikota / Rakshasi-Tangadi (1565) by a coalition of Deccan Sultanates, the empire fractured into independent Nayaka states (Madurai, Thanjavur, Gingee).',
        },
        {
          id: 'med-vb-p3',
          text: 'North of the Krishna stood the Bahmani Sultanate (founded 1347 by Alauddin Hasan Bahman Shah at Gulbarga, later Bidar). Its administrative peak came under Persian wazir Mahmud Gawan (1463–1481), who divided the kingdom into eight manageable Tarafs, curtailed Tarafdar autonomy by reserving royal Khalisa lands, and measured agricultural holdings—while navigating fierce factional rivalry between Deccanis (local/Habshi nobles) and Afaqis (foreigners/Pardesis). After Gawan’s execution, Bahmani splintered into five Deccan Sultanates: Bijapur (Adil Shahi), Golconda (Qutb Shahi), Ahmadnagar (Nizam Shahi), Bidar (Barid Shahi), and Berar (Imad Shahi).',
        },
      ],
    },
    {
      id: 'med-mughal-expansion',
      heading: '5. The Mughal Empire: Conquest, Sur Blueprint & Imperial Consolidation',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'med-mg-p1',
          text: 'Zahiruddin Muhammad Babur, a Timurid prince ousted from Fergana, defeated Ibrahim Lodi at the First Battle of Panipat (1526) using tactical Tulughma flanking manoeuvres and Ottoman-style Rumi wagon-artillery (Ustad Ali and Mustafa), followed by victories over Rana Sanga at Khanwa (1527), Medini Rai at Chanderi (1528), and Afghan confederates at Ghaghra (1529). His son Humayun lost the throne at Chausa (1539) and Kannauj/Bilgram (1540) to the Afghan strategist Sher Shah Suri before briefly reclaiming Delhi in 1555.',
        },
        {
          id: 'med-mg-p2',
          text: 'Though Sher Shah ruled only five years (1540–1545), his administrative genius laid the institutional bedrock for Akbar: he standardized the silver Rupiya (178 grains) and copper Dam, replaced crop-sharing with measurement-based Zabti assessment (Rai schedules) backed by written Patta (title deed) and Qabuliyat (agreement), tightened provincial Pargana/Sarkar accountability (Shiqdar, Munsif, Amin), enforced local policing responsibility (Muqaddams held liable for thefts), and constructed highways lined with 1,700 fortified Sarais.',
        },
        {
          id: 'med-mg-p3',
          text: 'Accession of 13-year-old Akbar in 1556 (guided initially by Bairam Khan at Panipat II against Hemu) inaugurated India’s most durable early modern empire. Akbar combined military conquest (Malwa, Gondwana, Gujarat 1572, Bengal 1576, Kabul, Kashmir, Sindh, Khandesh, Ahmadnagar) with deep political integration: matrimonial and Mansab alliances with Rajputs (Kachwahas of Amber, Bikaner, Jaisalmer—though Mewar under Maharana Pratap resisted at Haldighati 1576), abolition of pilgrimage tax (1563) and Jizya (1564), religious dialogues at the Ibadat Khana (1575), the Mahzar infallibility decree (1579), and the ideological doctrine of Sulh-i-Kul (universal peace/tolerance) alongside Tauhid-i-Ilahi (Din-i-Ilahi, 1582).',
          keyPoint: true,
        },
        {
          id: 'med-mg-p4',
          text: 'Jahangir (1605–1627) maintained Akbar’s broad framework (introducing the Du-Aspah Sih-Aspah cavalry rank and witnessing Nur Jahan’s junta and English East India Company embassies of Hawkins and Sir Thomas Roe). Shah Jahan (1628–1658) brought Mughal architecture to its marble zenith while contending with Qandahar losses and Deccan campaigns. Aurangzeb Alamgir (1658–1707), emerging victorious in the War of Succession (Samugarh 1658), reversed Akbar’s conciliatory policies—reimposing Jizya (1679), executing Guru Tegh Bahadur (1675), alienating Rathor Rajputs, and spending his final 26 years in the Deccan annexing Bijapur (1686) and Golconda (1687) while locked in an exhausting war of attrition with the Marathas.',
        },
      ],
    },
    {
      id: 'med-mughal-institutions',
      heading: '6. Mughal Imperial Institutions: Mansabdari, Jagirdari & Dahsala Revenue',
      kind: 'classification',
      paragraphs: [
        {
          id: 'med-mi-p1',
          text: 'Mughal stability rested on three interlocking pillars: a unified civilian-military bureaucracy (Mansabdari), a revenue-assignment mechanism (Jagirdari), and a scientific agrarian assessment system (Zabti/Dahsala). Unlike European feudalism, Mansabdars were imperial servants subject to transfer every 3–4 years and the law of Escheat (Zabt—where the emperor audited and reclaimed deceased nobles’ state debts/assets).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'med-mughal-admin-hierarchy',
          title: 'Mughal Central, Provincial & Local Administrative Hierarchy',
          root: {
            label: 'Padshah (Emperor)',
            note: 'Absolute sovereign; Jharokha Darshan & Diwan-i-Khas',
            children: [
              {
                label: 'Central Ministries',
                children: [
                  { label: 'Diwan-i-Ala / Wazir', note: 'Head of revenue & finance (Khalisa & Jagir)' },
                  { label: 'Mir Bakshi', note: 'Head of military dept, Mansab appointments, Dagh & intelligence (Waqia-navis)' },
                  { label: 'Mir Saman (Khan-i-Saman)', note: 'Imperial household & Karkhanas (state workshops)' },
                  { label: 'Sadr-us-Sudur & Qazi-ul-Quzat', note: 'Religious grants (Madad-i-Maash / Suyurghal) & judiciary' },
                ],
              },
              {
                label: 'Subah (Province — 12 under Akbar, 15 later)',
                note: 'Dual check-and-balance: Subahdar (executive) & Diwan (revenue)',
                children: [
                  {
                    label: 'Sarkar (District)',
                    note: 'Faujdar (law & order) & Amalguzar / Amil (revenue collection)',
                    children: [
                      {
                        label: 'Pargana (Sub-district)',
                        note: 'Shiqdar (executive), Amil (revenue), Qanungo (hereditary revenue records), Fotadar (treasurer)',
                        children: [
                          {
                            label: 'Mauza / Grama (Village)',
                            note: 'Muqaddam (headman) & Patwari (village accountant)',
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        },
      ],
      subtopics: [
        {
          id: 'med-mansab-zabt-details',
          heading: 'Mechanics of Mansab, Jagir & Todar Mal’s Dahsala (1580)',
          paragraphs: [
            {
              id: 'med-mi-p2',
              text: 'Introduced in 1571–75 and refined in 1595–96, Akbar’s Mansabdari ranked every officer from 10 to 5,000 (later 7,000 for highest princes/nobles like Mirza Aziz Koka and Raja Man Singh) on two numerical scales: Zat (determining personal rank, court precedence, and personal salary) and Sawar (specifying the exact number of horsemen to be maintained, verified through Dagh branding and Chehra descriptive rolls). Under Shah Jahan, the "Month-Scale" ratio (e.g., 6-month or 4-month jagirs) adjusted trooper obligations to actual Jama vs Hasil (assessed vs realized revenue) shortfalls.',
            },
            {
              id: 'med-mi-p3',
              text: 'Revenue lands were divided into Khalisa (imperial crown lands) and Jagir (assigned to Mansabdars—mostly transferable Tankhwah Jagirs, though Rajput chiefs retained ancestral hereditary Watan Jagirs). To assess revenue fairly, Raja Todar Mal instituted the Ain-i-Dahsala (1580): calculating a 10-year (1570–1580) average of local crop yields and market prices across Dastur circles, fixing the state demand at one-third (1/3) in cash (Dastur-ul-Amal). Land was graded by continuity of cultivation: Polaj (annually cultivated), Parauti (left fallow 1–2 years to recover), Chachar (3–4 years fallow), and Banjar (5+ years uncultivated, taxed progressively at concessional rates to encourage reclamation). Alternative methods included Batai/Ghallabakshi (crop sharing) and Kankut/Nasaq (rough estimate).',
            },
          ],
        },
      ],
    },
    {
      id: 'med-comparison',
      heading: '7. Comparative Matrix: Iqta vs Nayankara vs Mansabdari-Jagirdari',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'med-comp-p1',
          text: 'Comparing the three great military-fiscal assignment systems of medieval India clarifies how central states balanced military mobilization against regional centrifugal tendencies.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'med-fiscal-systems-table',
            caption: 'Comparison of Medieval Military-Fiscal Assignment Systems',
            headers: ['Feature', 'Delhi Sultanate (Iqta)', 'Vijayanagara (Amara-nayaka)', 'Mughal (Mansabdari-Jagirdari)'],
            rows: [
              [
                'Primary Purpose',
                'Provincial governance, revenue extraction & troop maintenance.',
                'Military mobilization, frontier defence & tank irrigation management.',
                'Unified civil-military ranking (Zat/Sawar) preventing regional fiefs.',
              ],
              [
                'Transferability & Heritability',
                'Transferable under strong Sultans (Iltutmish, Alauddin); became hereditary under Firuz Tughlaq.',
                'Formally royal grants, but in practice became largely hereditary among powerful Nayaka lineages.',
                'Strictly non-hereditary & periodically transferred (except Watan Jagirs); subject to Escheat.',
              ],
              [
                'Separation of Powers',
                'Muqti held both executive, fiscal, and military command over the iqta.',
                'Nayaka combined military, judicial, and revenue authority within Amaram.',
                'Strict separation at provincial/district level (Subahdar vs Diwan; Faujdar vs Amil); Jagirdar had no permanent judicial/policing title.',
              ],
              [
                'Fiscal Auditing',
                'Surplus (Fawazil) owed to Delhi; strict auditing under Balban/Alauddin/MBT.',
                'Fixed annual tribute (Kappam) paid to Raya rather than full surplus auditing.',
                'Detailed Jama-dami valuation and Month-Scale adjustments under Diwan-i-Ala.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'med-economy-marathas',
      heading: '8. Agrarian Society, Commercial Networks & Maratha Swarajya',
      kind: 'characteristics',
      paragraphs: [
        {
          id: 'med-ec-p1',
          text: 'Mughal India was predominantly agrarian yet heavily monetized and commercially integrated. Peasantry differentiated between Khudkasht (resident owners cultivating their own land with occupancy rights) and Pahikasht (non-resident migrant tenants). Rural Zamindars—holding hereditary Milkiyat rights and collecting revenue in exchange for Nankar/Malikana shares—acted as crucial intermediaries. Meanwhile, specialized artisanal production (muslin of Dhaka, calico of Gujarat, indigo of Bayana and Sarkhej, saltpetre of Bihar) flowed through ports like Surat, Masulipatnam, and Hooghly, supported by Sarraf money-changers and Hundi bills of exchange that integrated India into global silver flows (noted by François Bernier and Jean-Baptiste Tavernier).',
        },
        {
          id: 'med-ec-p2',
          text: 'In the Deccan, Chhatrapati Shivaji Maharaj (1627–1680; coronation at Raigad 1674) forged an autonomous Maratha state (Swarajya) grounded in guerrilla mobility (Ganimi Kava), hill forts, a disciplined Ashtapradhan council (Peshwa, Amatya, Mantri, Sachiv, Sumant, Senapati, Panditrao, Nyayadhish), cash-paid soldiers rather than hereditary Saranjams, direct Kathi land measurement (30–40% share under Annaji Datto), and levies of Chauth (25%) and Sardeshmukhi (10%) on adjacent Mughal territories.',
        },
      ],
    },
    {
      id: 'med-crisis',
      heading: '9. The 18th-Century Mughal Crisis: Historiographical Perspectives',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'med-cr-p1',
          text: 'Within decades of Aurangzeb’s death in 1707, the Mughal Empire fragmented into autonomous successor states (Bengal under Murshid Quli Khan, Awadh under Saadat Khan, Hyderabad under Nizam-ul-Mulk Asaf Jah), Maratha confederate expansion under the Peshwas, and warrior states (Punjab Sikhs, Mysore), compounded by Nadir Shah’s 1739 invasion (Karnal) and Ahmad Shah Abdali’s victory over the Marathas at Panipat III (1761).',
        },
        {
          id: 'med-cr-p2',
          text: 'Modern historiography rejects simplistic communal explanations and emphasizes structural contradictions: Satish Chandra identified the "Jagirdari Crisis"—Aurangzeb’s expansion of the Mansabdari ranks to absorb Deccani nobles outstripped available revenue-yielding Paibaqi jagirs, triggering intense court factionalism (Irani, Turani, Hindustani blocs) and "Bejagiri" (jagirdars without jagirs). Irfan Habib extended this into an "Agrarian Crisis": frequent Jagir transfers incentivized Jagirdars to rack-rent peasants ruthlessly, driving Khudkasht cultivators into armed rebellion alongside Jats, Satnamis, Sikhs, and Marathas. Revisionists (Muzaffar Alam, C.A. Bayly) add that many 18th-century regions actually experienced economic vitality and regional commercialization rather than uniform anarchy.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'med-revision',
      heading: '10. Exam Relevance & Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'med-rev-p1',
          text: 'For Prelims, memorize official designations across dynasties (Diwan-i-Arz, Diwan-i-Kohi, Shahna-i-Mandi, Mir Bakshi, Mir Saman, Faujdar, Amalguzar, Qanungo, Muqaddam, Ashtapradhan), Vijayanagara travellers (Nicolo Conti, Abdur Razzaq, Domingo Paes, Fernao Nuniz), and Mughal revenue grades (Polaj, Parauti, Chachar, Banjar).',
        },
        {
          id: 'med-rev-p2',
          text: 'For Mains GS-I, trace institutional continuity from Alauddin’s market-measurement apparatus and Sher Shah’s Sarkar-Pargana reforms to Akbar’s Dahsala and Mansabdari, and synthesize the Jagirdari-Agrarian crisis vs regional vitality debate for the 18th century.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-med-chandra',
      title: 'History of Medieval India (800–1700)',
      institution: 'Satish Chandra / Orient BlackSwan',
      chapterOrDocument: 'Chapters 5–18: Delhi Sultanate, Vijayanagara & Bahmani, Struggle for Empire, and Mughal Consolidation & Climax',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-med-ncert',
      title: 'Themes in Indian History Part II (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 7–9: An Imperial Capital: Vijayanagara; Peasants, Zamindars and the State; Kings and Chronicles',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-med-habib',
      title: 'The Agrarian System of Mughal India (1556–1707)',
      institution: 'Irfan Habib / Oxford University Press',
      chapterOrDocument: 'Land Revenue Administration, Jagirdari System, and the Agrarian Crisis',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-med-1',
      topicId: 'hist-medieval-sultanate-mughal',
      subjectId: 'history',
      question:
        'In the administrative apparatus of the Delhi Sultanate, what did the term "Fawazil" denote?',
      options: [
        'A religious tax levied on Muslim property holders',
        'Excess revenue remitted by an Iqtadar/Muqti to the central treasury after deducting sanctioned troop and administrative expenses',
        'Branded warhorses maintained under Alauddin Khalji’s military reforms',
        'Interest-free agricultural loans advanced by Muhammad bin Tughlaq',
      ],
      correctIndex: 1,
      explanation:
        'Under the Iqta system, the Muqti collected revenue from his assigned territory, paid his soldiers and administrative costs, and was obliged to transmit the surplus balance—termed Fawazil—to the Sultan’s central treasury.',
      incorrectOptionExplanations: {
        0: 'The religious tax on Muslims was Zakat (or Ushr on land held by Muslims).',
        2: 'Horse branding was Dagh, and descriptive soldier rolls were Chehra/Huliya.',
        3: 'Agricultural taccavi loans distributed via Diwan-i-Amir-Kohi were called Sondhar.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-med-2',
      topicId: 'hist-medieval-sultanate-mughal',
      subjectId: 'history',
      question:
        'Which of the following pairs of medieval departments and their founding rulers are correctly matched?\n1. Diwan-i-Arz (Military Department) — Ghiyasuddin Balban\n2. Diwan-i-Mustakhraj (Arrears Recovery) — Alauddin Khalji\n3. Diwan-i-Amir-Kohi (Agricultural Development) — Muhammad bin Tughlaq\n4. Diwan-i-Khairat (Charity Department) — Firuz Shah Tughlaq',
      options: ['1 and 2 only', '1, 2 and 3 only', '2, 3 and 4 only', '1, 2, 3 and 4'],
      correctIndex: 3,
      explanation:
        'All four matches are accurate: Balban created a separate military department (Diwan-i-Arz); Alauddin set up Diwan-i-Mustakhraj to audit revenue collectors; Muhammad bin Tughlaq created Diwan-i-Amir-Kohi for agricultural expansion; and Firuz Shah Tughlaq established Diwan-i-Khairat and Dar-ul-Shafa.',
      incorrectOptionExplanations: {
        0: 'Pairs 3 and 4 are also correctly matched to Muhammad bin Tughlaq and Firuz Shah Tughlaq.',
        1: 'Pair 4 is also correct; Firuz Shah Tughlaq instituted Diwan-i-Khairat for marriage grants and poor relief.',
        2: 'Pair 1 is also correct; Balban separated military administration from the Wazir via Diwan-i-Arz.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-med-3',
      topicId: 'hist-medieval-sultanate-mughal',
      subjectId: 'history',
      question:
        'Under Raja Todar Mal’s Zabti/Dahsala land revenue settlement (1580), agricultural land left fallow for three to four years before being brought back under the plough was classified as:',
      options: ['Polaj', 'Parauti', 'Chachar', 'Banjar'],
      correctIndex: 2,
      explanation:
        'In Akbar’s fourfold land classification: Polaj was cultivated annually; Parauti was left fallow for 1–2 years; Chachar was left fallow for 3–4 years; and Banjar remained uncultivated for 5 years or more.',
      incorrectOptionExplanations: {
        0: 'Polaj was the most fertile category cultivated continuously every year.',
        1: 'Parauti was left uncultivated briefly (1–2 years) to regain fertility and paid full rate when cultivated.',
        3: 'Banjar was uncultivated wasteland left fallow for five years or longer.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-med-4',
      topicId: 'hist-medieval-sultanate-mughal',
      subjectId: 'history',
      question:
        'Consider the following statements regarding the Vijayanagara Empire:\n1. The Amara-nayakas were military commanders granted territories (Amaram) by the Raya, holding revenue and military duties.\n2. Krishnadevaraya of the Tuluva dynasty authored the Sanskrit play Jambavati Kalyanam and the Telugu work Amuktamalyada.\n3. Portuguese travellers Domingo Paes and Fernao Nuniz visited Vijayanagara during the 16th century.\nWhich of the statements given above are correct?',
      options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
      correctIndex: 3,
      explanation:
        'All three statements are accurate. The Amara-nayaka (Nayankara) system anchored Vijayanagara military-fiscal governance; Krishnadevaraya wrote Amuktamalyada (Telugu) and Jambavati Kalyanam (Sanskrit); and Domingo Paes (during Krishnadevaraya’s reign) and Fernao Nuniz (during Achyuta Deva Raya’s reign) left vivid eyewitness accounts.',
      incorrectOptionExplanations: {
        0: 'Statement 3 is also correct; both Paes and Nuniz visited Vijayanagara in the 16th century.',
        1: 'Statement 1 is also correct; Amara-nayakas were central to Vijayanagara administration.',
        2: 'Statement 2 is also correct; Krishnadevaraya was an accomplished bilingual poet-king.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-med-5',
      topicId: 'hist-medieval-sultanate-mughal',
      subjectId: 'history',
      question:
        'In the Mughal Empire, how did a "Watan Jagir" differ from a standard "Tankhwah Jagir"?',
      options: [
        'Watan Jagirs were awarded exclusively to Muslim Ulema for charitable maintenance.',
        'Watan Jagirs were hereditary ancestral domains retained by autonomous chiefs (such as Rajput Rajas) on accepting Mughal suzerainty, unlike transferable Tankhwah Jagirs.',
        'Watan Jagirs paid revenue solely in kind rather than cash.',
        'Watan Jagirs were exempt from maintaining any cavalry contingents.',
      ],
      correctIndex: 1,
      explanation:
        'Standard Tankhwah Jagirs were granted in lieu of salary and transferred every few years to prevent local entrenchment. By contrast, Watan Jagirs recognized the ancestral hereditary homeland of tributary Rajput and regional rajas who joined the Mansabdari fold, supplemented by additional Tankhwah Jagirs outside their homeland.',
      incorrectOptionExplanations: {
        0: 'Charitable revenue-free grants to scholars and ulema were termed Madad-i-Maash or Suyurghal.',
        2: 'Revenue collection norms varied locally; the defining distinction of Watan Jagir was heritability.',
        3: 'Rajput Watan-Jagirdars held Mansab ranks with heavy Sawar cavalry obligations.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
