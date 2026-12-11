import type { StudyTopic } from '../../types/content';

export const histGandhianEraIndependence: StudyTopic = {
  id: 'hist-gandhian-era-independence',
  subjectId: 'history',
  unitId: 'hist-u2',
  unitTitle: 'Modern India, Post-Independence & World History',
  chapterId: 'hist-c8',
  chapterTitle: 'Gandhian Era, Constitutional Acts & Independence',
  title: 'Gandhian Mass Movements, Constitutional Evolution & Indian Independence (1915–1947)',
  description:
    'Exhaustive study of the Gandhian Era: early Satyagrahas (Champaran, Ahmedabad, Kheda), Rowlatt-Khilafat-Non-Cooperation (1919–1922), Swarajists, Revolutionary Phase II (HSRA, Surya Sen) and Left/Peasant/Labour streams, Civil Disobedience and Poona Pact (1930–1934), Constitutional Acts (1919, 1935, Cripps, Cabinet Mission), 1937–39 Ministries, Quit India (1942), Subhas Chandra Bose & INA, post-war upsurges, and Partition & Independence (1947).',
  syllabusMapping: ['upsc-gs1-hist-gandhi'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS I'],
  difficulty: 'intermediate',
  estimatedMinutes: 75,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale:
        'The Government of India Acts of 1919 and 1935, the 1931 Karachi Fundamental Rights Resolution, and the 1946 Cabinet Mission directly shaped India’s federal Constitution and Constituent Assembly.',
    },
    {
      subjectId: 'indian-society',
      rationale:
        'Gandhi-Ambedkar debates culminating in the Poona Pact (1932), Harijan upliftment, women’s massive public entry in CDM/QIM, and peasant/tribal mobilizations reshaped modern Indian society.',
    },
  ],
  importantFacts: [
    'After returning from South Africa on 9 January 1915, Mahatma Gandhi anchored Indian mass politics through three localized Satyagrahas: Champaran (1917, indigo Tinkathia), Ahmedabad Mill Strike (1918, first hunger strike), and Kheda (1918, first non-cooperation).',
    'At the Nagpur INC Session (December 1920), Congress reorganized on linguistic Provincial Congress Committees, instituted 4-anna mass membership, and adopted peaceful and legitimate means for Swaraj under the Non-Cooperation-Khilafat Movement.',
    'The Lahore INC Session (December 1929, President Jawaharlal Nehru) declared Purna Swaraj (complete independence) and celebrated 26 January 1930 as Independence Day, followed by Gandhi’s Dandi Salt March (12 March–6 April 1930).',
    'The Communal Award (August 1932) granted separate electorates to the Depressed Classes, prompting Gandhi’s Yerwada fast and the Poona Pact (September 1932) with Dr. B.R. Ambedkar—replacing separate electorates with increased reserved seats under joint electorates.',
    'The Government of India Act 1935 replaced provincial Dyarchy with Provincial Autonomy, envisaged an All-India Federation (which never materialized), created a Federal Court and RBI, and divided legislative powers into Federal, Provincial, and Concurrent Lists.',
    'The Quit India Resolution (8 August 1942, Gowalia Tank, Bombay) launched "Do or Die" mass resistance, giving rise to underground networks (Aruna Asaf Ali, Usha Mehta, JP) and parallel governments (Ballia, Tamluk, Satara).',
    'Post-World War II upsurges—INA Red Fort Trials (1945), Royal Indian Navy (RIN) Mutiny (February 1946), and Cabinet Mission Plan (1946)—preceded the Mountbatten Plan (3 June 1947) and Indian Independence Act (15 August 1947).',
  ],
  sections: [
    {
      id: 'gan-intro',
      heading: '1. South African Crucible & Early Indian Satyagrahas (1915–1918)',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'gan-intro-p1',
          text: 'Mohandas Karamchand Gandhi transformed Indian nationalism from an elite constitutional pressure group into an unstoppable multi-class mass movement. Forged during twenty-one years in South Africa (1893–1914)—where he founded the Natal Indian Congress (1894), edited Indian Opinion, established Phoenix Settlement and Tolstoy Farm, and led Satyagraha against racial registration and poll taxes—Gandhian praxis rested on Truth (Satya), Non-violence (Ahimsa), moral fearlessness, and Hind Swaraj’s (1909) critique of industrial-colonial modernity.',
          keyPoint: true,
        },
        {
          id: 'gan-intro-p2',
          text: 'Upon returning to India on 9 January 1915 and spending a year touring the country on G.K. Gokhale’s advice, Gandhi tested Satyagraha in three local arenas: (1) Champaran (1917, Bihar, invited by Rajkumar Shukla), challenging the oppressive European indigo planters’ Tinkathia system (cultivating indigo on 3/20th of land), winning 25% illegal-dues refund alongside Rajendra Prasad, J.B. Kripalani, and Mahadev Desai; (2) Ahmedabad Mill Strike (February–March 1918), using his first hunger strike to win a 35% plague-bonus wage hike alongside Anasuya Sarabhai; and (3) Kheda Satyagraha (1918, Gujarat), organizing peasant tax non-payment during crop failure alongside Vallabhbhai Patel and Indulal Yagnik.',
        },
      ],
    },
    {
      id: 'gan-timeline',
      heading: '2. Chronological Arc of the Gandhian Era (1919–1947)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'gan-tl-p1',
          text: 'Gandhi’s political strategy followed a rhythmic "Struggle–Truce–Struggle" (S–T–S) pattern: mobilizing massive active phases (1920–22, 1930–34, 1942) alternating with constructive social work (khadi, Hindu-Muslim unity, anti-untouchability) and constitutional engagement whenever mass energy ebbed.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'gandhian-era-timeline',
          title: 'Major Mass Movements & Constitutional Turning Points (1919–1947)',
          items: [
            {
              yearOrPeriod: '1919–1922',
              event: 'Rowlatt Satyagraha, Jallianwala Bagh & Non-Cooperation–Khilafat',
              significance:
                'First all-India mass mobilization; withdrawn after Chauri Chaura (Feb 1922); followed by Swarajist council entry (1923).',
            },
            {
              yearOrPeriod: '1927–1929',
              event: 'Simon Commission, Nehru Report & Lahore Purna Swaraj',
              significance:
                'All-white Simon Commission boycotted; Bardoli Satyagraha (1928); Lahore INC adopted Purna Swaraj (Dec 1929).',
            },
            {
              yearOrPeriod: '1930–1934',
              event: 'Civil Disobedience Movement, RTCs & Poona Pact',
              significance:
                'Dandi Salt March (1930), Gandhi-Irwin Pact (1931), Karachi Resolution, Communal Award & Poona Pact (1932).',
            },
            {
              yearOrPeriod: '1935–1939',
              event: 'GoI Act 1935, Congress Ministries & Tripuri Crisis',
              significance:
                '28-month Congress ministries in 8 provinces (1937–39); Subhas Bose resigned after Tripuri (1939) to form Forward Bloc.',
            },
            {
              yearOrPeriod: '1940–1942',
              event: 'August Offer, Individual Satyagraha, Cripps & Quit India',
              significance:
                'Quit India Movement (Aug 1942) unleashed leaderless mass rebellion and parallel Prati Sarkars.',
            },
            {
              yearOrPeriod: '1943–1947',
              event: 'INA, RIN Mutiny, Cabinet Mission & Independence',
              significance:
                'Bose’s Azad Hind campaign, post-war naval/INA upsurges, Constituent Assembly (1946), Mountbatten Plan & Partition (1947).',
            },
          ],
        },
      ],
    },
    {
      id: 'gan-ncm-swarajists',
      heading: '3. Non-Cooperation–Khilafat (1919–1922) & Swarajist Politics',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'gan-ncm-p1',
          text: 'The Anarchical and Revolutionary Crimes Act (Rowlatt Act, March 1919)—authorizing detention without trial—triggered Gandhi’s first all-India Rowlatt Satyagraha. In Amritsar, General Dyer’s brutal massacre of unarmed crowds at Jallianwala Bagh on Baisakhi (13 April 1919)—later whitewashed by the Hunter Committee and the House of Lords while Rabindranath Tagore renounced his knighthood—shattered remaining illusions about British justice.',
        },
        {
          id: 'gan-ncm-p2',
          text: 'Simultaneously, British dismemberment of Ottoman Turkey angered Indian Muslims, leading Ali brothers (Muhammad Ali and Shaukat Ali), Maulana Azad, and Hakim Ajmal Khan to form the Khilafat Committee. Gandhi welded Khilafat and Punjab wrongs with Swaraj into the Non-Cooperation Movement (approved at Calcutta Sept 1920 and ratified at Nagpur Dec 1920 under C. Vijayaraghavachariar). Nagpur transformed the INC into a mass party with linguistic Provincial Congress Committees, a 15-member Working Committee, and 4-anna membership. Boycott of foreign cloth (bonfires), schools, courts (C.R. Das, Motilal Nehru, Patel resigned lucrative law practices), and titles swept India alongside local struggles (Awadh Kisan Sabhas, Eka Movement, Moplah Revolt, Akali Gurdwara Reform). Following violent clashes at Chauri Chaura (Gorakhpur, 5 February 1922), Gandhi halted NCM via the Bardoli Resolution.',
          keyPoint: true,
        },
        {
          id: 'gan-ncm-p3',
          text: 'Post-withdrawal, Congress split at Gaya (1922) between "Pro-Changers" (Swarajists led by C.R. Das and Motilal Nehru, forming the Congress-Khilafat Swarajya Party in 1923 to wreck legislatures from within, electing Vithalbhai Patel as Central Legislative Assembly Speaker in 1925 and defeating the Public Safety Bill) and "No-Changers" (Rajendra Prasad, Vallabhbhai Patel, C. Rajagopalachari), who focused on village khadi, anti-untouchability, and Vallabhbhai Patel’s iconic Bardoli Satyagraha (1928) that earned him the title "Sardar".',
        },
      ],
    },
    {
      id: 'gan-rev-left',
      heading: '4. Second-Phase Revolutionaries, Socialist Left, Peasants & Labour',
      kind: 'types',
      paragraphs: [
        {
          id: 'gan-rl-p1',
          text: 'During the 1920s–30s, Indian nationalism broadened ideologically through socialist revolutionaries, trade unions, and Kisan Sabhas influenced by the 1917 Bolshevik Revolution and global anti-imperialism.',
        },
      ],
      bulletPoints: [
        'HRA & HSRA: Founded by Ram Prasad Bismil, Sachindra Sanyal (Bandi Jiwan), and Jogesh Chatterjee (1924, Kanpur), HRA carried out the Kakori train dacoity (1925). Reorganized at Feroz Shah Kotla (Delhi, 1928) by Chandrashekhar Azad, Bhagat Singh, Sukhdev, and Bhagwati Charan Vohra as the Hindustan Socialist Republican Association (HSRA), embracing socialism; avenged Lala Lajpat Rai’s death by killing Saunders (Dec 1928), hurled harmless bombs in the Central Legislative Assembly (April 1929, Bhagat Singh & Batukeshwar Dutt) "to make the deaf hear", and championed secular rationalism (Why I Am an Atheist).',
        'Bengal Revolutionaries: Surya Sen ("Masterda") led the Indian Republican Army in the Chittagong Armoury Raid (April 1930) alongside women revolutionaries Pritilata Waddedar, Kalpana Datta, Santi Ghosh, Suniti Chandheri, and Bina Das.',
        'Left, Labour & Peasant Streams: M.N. Roy co-founded CPI in Tashkent (1920), followed by Kanpur Communist Conference (1925) and Meerut Conspiracy Case (1929); AITUC formed (1920, Lala Lajpat Rai first President); Congress Socialist Party formed inside INC (1934, Acharya Narendra Dev, Jayaprakash Narayan, Minoo Masani); All India Kisan Sabha formed at Lucknow (1936, Swami Sahajanand Saraswati & N.G. Ranga).',
      ],
    },
    {
      id: 'gan-cdm-poona',
      heading: '5. Civil Disobedience (1930–1934), RTCs & the Poona Pact',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'gan-cdm-p1',
          text: 'Appointment of the all-white Simon Commission (1927) united Indian parties in boycott ("Simon Go Back"). In response to Lord Birkenhead’s challenge, Motilal Nehru’s Committee drafted the Nehru Report (1928) proposing Dominion Status, Fundamental Rights, linguistic provinces, and joint electorates with reserved seats—rejected by Jinnah’s Fourteen Points (1929) and deemed insufficient by younger Congress leaders (Jawaharlal Nehru, Subhas Bose). At the Lahore Session (December 1929), Congress demanded Purna Swaraj and hoisted the tricolour on the Ravi banks.',
        },
        {
          id: 'gan-cdm-p2',
          text: 'After Viceroy Irwin ignored Gandhi’s Eleven Demands, Gandhi launched the Civil Disobedience Movement (CDM) via the 241-mile Dandi Salt March (12 March–6 April 1930, Sabarmati to Dandi with 78 satyagrahis)—choosing salt as a universal grievance uniting rich and poor, Hindus and Muslims. CDM scaled far beyond NCM: C. Rajagopalachari marched to Vedaranyam; K. Kelappan led Payyanur; Sarojini Naidu and Imam Saheb led the heroic Dharsana Salt Works raid; Khan Abdul Ghaffar Khan ("Frontier Gandhi") mobilized Khudai Khidmatgars ("Red Shirts") in NWFP; and Rani Gaidinliu led Naga resistance in the northeast.',
          keyPoint: true,
        },
        {
          id: 'gan-cdm-p3',
          text: 'The Gandhi-Irwin Pact (March 1931) suspended CDM for Congress participation in the Second Round Table Conference (London, Sept–Dec 1931), while Karachi INC (March 1931, President Vallabhbhai Patel) adopted landmark resolutions on Fundamental Rights and National Economic Programme. When British PM Ramsay MacDonald announced the Communal Award (August 1932) creating separate electorates for Depressed Classes (Dalits), Gandhi undertook a fast unto death in Yerwada Jail. Through the Poona Pact (24 September 1932), Dr. B.R. Ambedkar and Gandhi agreed to abandon separate electorates in exchange for raising Dalit reserved seats in provincial legislatures from 71 to 147 (and 18% in Central Legislature) within joint Hindu electorates.',
        },
      ],
    },
    {
      id: 'gan-constitutional',
      heading: '6. Constitutional Milestones: 1919, 1935 & Wartime Proposals (1940–1946)',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'gan-con-p1',
          text: 'British constitutional reforms sought to co-opt moderate opinion and provincial elites while preserving ultimate imperial control over defence, finance, and veto powers.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'constitutional-acts-1919-1946',
            caption: 'Evolution of Constitutional Proposals & Acts (1919–1946)',
            headers: ['Act / Proposal', 'Core Constitutional Architecture', 'Nationalist Response & Outcome'],
            rows: [
              [
                'GoI Act 1919 (Montagu-Chelmsford)',
                'Provincial Dyarchy (Transferred vs Reserved subjects); Central bicameralism (Council of State & Legislative Assembly); extended separate electorates to Sikhs, Indian Christians, Anglo-Indians, Europeans; Public Service Commission.',
                'INC condemned as "disappointing and unsatisfactory"; non-cooperation launched; Swarajists contested in 1923.',
              ],
              [
                'GoI Act 1935',
                'Abolished provincial Dyarchy -> Provincial Autonomy; proposed All-India Federation with 3 Lists (Federal, Provincial, Concurrent); Federal Dyarchy; Federal Court (1937) & RBI; Burma separated; ~14% franchise.',
                'INC rejected Federal part (princes didn’t join, so Federation never started), but contested 1937 provincial elections.',
              ],
              [
                'August Offer (1940) & Cripps Mission (1942)',
                'August Offer promised Dominion Status & post-war Constituent Assembly with minority veto. Cripps offered Dominion Status + provincial opt-out right post-WWII.',
                'August Offer rejected -> Individual Satyagraha (Vinoba Bhave 1st, Nehru 2nd). Cripps rejected as "post-dated cheque" -> Quit India.',
              ],
              [
                'Cabinet Mission Plan (1946)',
                'Pethick-Lawrence, Stafford Cripps, A.V. Alexander: rejected Pakistan; proposed weak Centre (Defence, Foreign Affairs, Communications), 3-tier provincial groupings (A, B, C), and indirect election of Constituent Assembly.',
                'Initially accepted by both INC and League, then collapsed over compulsory grouping interpretation, leading to Interim Govt & Direct Action Day.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'gan-1937-tripuri',
      heading: '7. 1937–1939 Congress Ministries & the Tripuri Crisis',
      kind: 'classification',
      paragraphs: [
        {
          id: 'gan-37-p1',
          text: 'Winning sweeping victories in the 1937 provincial elections (forming ministries in 8 provinces—Madras, Bombay, UP, Bihar, CP, Orissa, later NWFP and Assam), Congress ministries demonstrated Indian administrative capability: releasing political prisoners, lifting press bans, enacting tenancy and debt-relief laws, encouraging the Wardha Scheme of Basic Education (Nai Talim), and setting up the National Planning Committee (1938) under Jawaharlal Nehru during Subhas Chandra Bose’s Haripura INC presidency.',
        },
        {
          id: 'gan-37-p2',
          text: 'At the Tripuri INC Session (1939), Subhas Chandra Bose defeated Gandhi-backed Pattabhi Sitaramayya for re-election, advocating an immediate 6-month ultimatum for mass struggle as Europe hurtled toward war. Unable to secure Gandhi’s approval on Working Committee composition (Pant Resolution), Bose resigned, formed the Forward Bloc (1939), and later escaped India (1941) to wage armed struggle abroad. In October–November 1939, Congress ministries resigned after Viceroy Linlithgow dragged India into World War II without consulting Indian representatives.',
        },
      ],
    },
    {
      id: 'gan-qim-ina',
      heading: '8. Quit India Movement (1942), Subhas Bose’s INA & Post-War Upsurges',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'gan-qim-p1',
          text: 'Following Cripps Mission’s collapse and Japanese advances toward Burma, the AICC met at Gowalia Tank Maidan, Bombay on 8 August 1942 to pass the Quit India Resolution, where Gandhi issued the electrifying mantra "Do or Die". Pre-dawn arrests of the entire top leadership on 9 August unleashed a spontaneous, often militant nationwide uprising of students, peasants, and workers across eastern UP, Bihar, Maharashtra, Karnataka, and Odisha—sabotaging railway lines, telegraph poles, and police stations.',
          keyPoint: true,
        },
        {
          id: 'gan-qim-p2',
          text: 'Underground networks led by Jayaprakash Narayan, Ram Manohar Lohia, Aruna Asaf Ali, Sucheta Kripalani, Achyut Patwardhan, and Usha Mehta (operating clandestine Congress Radio) sustained resistance, while parallel autonomous governments (Prati Sarkars) functioned in Ballia (Chittu Pandey), Tamluk/Midnapore (Jatiya Sarkar under Satish Samanta with Matangini Hazra’s martyrdom), Talcher, and Satara (Y.B. Chavan & Nana Patil’s Nyayadan Mandals).',
        },
        {
          id: 'gan-qim-p3',
          text: 'Externally, Subhas Chandra Bose reached Singapore in 1943, assumed leadership of the Indian Independence League (from Rash Behari Bose) and the Azad Hind Fauj / Indian National Army (originally raised by Captain Mohan Singh from Indian POWs), established the Provisional Government of Free India (21 October 1943), raised the Rani of Jhansi Regiment (Captain Lakshmi Sahgal), and marched with the cry "Delhi Chalo" into Kohima and Imphal (1944). Although defeated militarily, the 1945 Red Fort INA Trials (defended by Bhulabhai Desai, Tej Bahadur Sapru, and Nehru) ignited unprecedented patriotic solidarity across all Indian troops and civilians, culminating in the Royal Indian Navy (RIN) Mutiny (18 February 1946, HMIS Talwar, Bombay) and Tebhaga (Bengal) and Telangana (Hyderabad) peasant uprisings.',
        },
      ],
    },
    {
      id: 'gan-partition',
      heading: '9. Communal Polarization, Partition & Independence (1940–1947)',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'gan-part-p1',
          text: 'After 1937 electoral setbacks, the Muslim League under M.A. Jinnah pivoted to the Two-Nation Theory, passing the Lahore Resolution (March 1940) demanding autonomous/independent states in Muslim-majority northwestern and eastern zones. Post-war negotiations failed through the Rajagopalachari Formula (1944), Desai-Liaquat Pact, Shimla Conference / Wavell Plan (1945), and the Cabinet Mission (1946)—which collapsed after Jinnah launched "Direct Action Day" (16 August 1946), unleashing catastrophic communal riots in Calcutta, Noakhali, Bihar, and Punjab.',
        },
        {
          id: 'gan-part-p2',
          text: 'Faced with British Prime Minister Clement Attlee’s February 1947 deadline (withdrawal by June 1948), paralysed Interim Government functioning, and escalating civil war, Congress leaders (Nehru, Patel) reluctantly accepted Viceroy Lord Mountbatten’s 3 June 1947 Plan dividing British India into India and Pakistan (with Punjab and Bengal partitioned via the Radcliffe Boundary Commission). Enacted through the Indian Independence Act 1947, India attained freedom on 15 August 1947 amid the tragic displacement of ~14 million people and mass communal violence—while Gandhi walked barefoot through Noakhali, Calcutta, and Delhi fasting for peace until his assassination on 30 January 1948.',
        },
      ],
    },
    {
      id: 'gan-revision',
      heading: '10. Exam Relevance & Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'gan-rev-p1',
          text: 'For Prelims, master exact chronology (Champaran 1917 -> Ahmedabad/Kheda 1918 -> Rowlatt/Jallianwala 1919 -> Nagpur 1920 -> Chauri Chaura Feb 1922 -> Gaya Dec 1922 -> HRA 1924 -> Kakori 1925 -> Simon 1927 -> HSRA/Nehru Report/Bardoli 1928 -> Lahore 1929 -> Dandi/Chittagong 1930 -> Gandhi-Irwin/Karachi 1931 -> Communal Award/Poona Pact 1932 -> GoI Act 1935 -> Quit India 1942 -> RIN Feb 1946 -> Mountbatten Plan 3 June 1947).',
        },
        {
          id: 'gan-rev-p2',
          text: 'For Mains GS-I, prepare nuanced thematic essays on: (a) how Gandhian Satyagraha and Left/INA/RIN upsurges worked complementarily to break British hegemony; (b) ideological convergence and divergence between Gandhi, Ambedkar, Nehru, and Subhas Bose; and (c) why Partition occurred despite Congress’s secular anti-colonial struggle.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-gan-chandra',
      title: 'India’s Struggle for Independence',
      institution: 'Bipan Chandra et al. / Penguin Books',
      chapterOrDocument: 'Chapters 14–38: From Champaran and Non-Cooperation to Quit India, INA, and Freedom with Partition',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-gan-ncert',
      title: 'Themes in Indian History Part III (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 11 & 12: Mahatma Gandhi and the Nationalist Movement; Framing the Constitution',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-gan-sarkar',
      title: 'Modern India (1885–1947)',
      institution: 'Sumit Sarkar / Macmillan (Pearson)',
      chapterOrDocument: 'Chapters 5–8: Mass Nationalism, Economic Depression & Constitutional Politics, War and Freedom (1917–1947)',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-gan-1',
      topicId: 'hist-gandhian-era-independence',
      subjectId: 'history',
      question:
        'Which of the following statements accurately describes the Poona Pact of September 1932?',
      options: [
        'It confirmed separate communal electorates for the Depressed Classes as proposed by the Communal Award.',
        'It abandoned separate electorates for the Depressed Classes in favour of increased reserved seats within joint Hindu electorates.',
        'It granted complete Dominion Status to India prior to the Third Round Table Conference.',
        'It merged the All-India Muslim League and the Scheduled Castes Federation into the Congress.',
      ],
      correctIndex: 1,
      explanation:
        'Signed between Mahatma Gandhi and Dr. B.R. Ambedkar (with Madan Mohan Malaviya signing on behalf of caste Hindus), the Poona Pact withdrew separate electorates for the Depressed Classes under the Communal Award and raised reserved seats in provincial legislatures from 71 to 147 under a joint electorate system with primary selection panels.',
      incorrectOptionExplanations: {
        0: 'The Pact replaced separate electorates with reserved seats in joint electorates.',
        2: 'The Poona Pact concerned representation of Depressed Classes, not Dominion Status.',
        3: 'Neither the Muslim League nor the Scheduled Castes Federation merged into Congress.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-gan-2',
      topicId: 'hist-gandhian-era-independence',
      subjectId: 'history',
      question:
        'Arrange the following events in correct chronological order:\n1. Gandhi-Irwin Pact\n2. Lahore Session adopting Purna Swaraj\n3. Chittagong Armoury Raid\n4. Karachi Session adopting Fundamental Rights Resolution\nSelect the correct code:',
      options: ['2 - 3 - 1 - 4', '2 - 1 - 3 - 4', '3 - 2 - 1 - 4', '1 - 2 - 4 - 3'],
      correctIndex: 0,
      explanation:
        'Correct sequence: Lahore Session (December 1929) -> Chittagong Armoury Raid by Surya Sen (18 April 1930) -> Gandhi-Irwin Pact (5 March 1931) -> Karachi INC Session (26–31 March 1931).',
      incorrectOptionExplanations: {
        1: 'Chittagong Armoury Raid (April 1930) occurred before the Gandhi-Irwin Pact (March 1931).',
        2: 'Lahore Purna Swaraj (Dec 1929) preceded the Chittagong raid (April 1930).',
        3: 'Gandhi-Irwin Pact (March 1931) came after both Lahore (1929) and Chittagong (1930).',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-gan-3',
      topicId: 'hist-gandhian-era-independence',
      subjectId: 'history',
      question:
        'With reference to the Government of India Act of 1935, which of the following provisions is INCORRECT?',
      options: [
        'It abolished Dyarchy in the provinces and introduced Provincial Autonomy.',
        'It divided legislative subjects into Federal, Provincial, and Concurrent Lists.',
        'Its proposed All-India Federation actually came into full operation in 1937.',
        'It provided for the establishment of a Federal Court and a Reserve Bank of India.',
      ],
      correctIndex: 2,
      explanation:
        'While Provincial Autonomy went into effect in 1937, the All-India Federation clause of the 1935 Act never came into operation because the required proportion of princely states refused to sign Instruments of Accession.',
      incorrectOptionExplanations: {
        0: 'This provision is correct: Dyarchy was shifted from provinces to the proposed Centre, granting Provincial Autonomy.',
        1: 'This provision is correct: the three-list legislative division originated in the 1935 Act.',
        3: 'This provision is correct: the Federal Court began in 1937 and the RBI was established under the RBI Act 1934 / 1935 framework.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-gan-4',
      topicId: 'hist-gandhian-era-independence',
      subjectId: 'history',
      question:
        'During the Quit India Movement (1942), parallel national governments (Prati Sarkars) functioned in several regions. Which of the following pairs of locations and leaders is INCORRECTLY matched?',
      options: [
        'Ballia (eastern UP) — Chittu Pandey',
        'Tamluk (Midnapore, Bengal) — Jatiya Sarkar (Satish Chandra Samanta)',
        'Satara (Maharashtra) — Nana Patil and Y.B. Chavan',
        'Dandi (Gujarat) — Khan Abdul Ghaffar Khan',
      ],
      correctIndex: 3,
      explanation:
        'Khan Abdul Ghaffar Khan led the Khudai Khidmatgars in the North-West Frontier Province (NWFP), not a Quit India parallel government at Dandi. Ballia (Chittu Pandey), Tamluk Jatiya Sarkar (Satish Samanta), and Satara Prati Sarkar (Nana Patil) were the three most famous parallel governments of 1942.',
      incorrectOptionExplanations: {
        0: 'Chittu Pandey led the brief August 1942 parallel government in Ballia.',
        1: 'Satish Chandra Samanta led the Tamluk Jatiya Sarkar in Midnapore (1942–44).',
        2: 'Nana Patil and Y.B. Chavan led the longest-running Satara Prati Sarkar (1943–46).',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-gan-5',
      topicId: 'hist-gandhian-era-independence',
      subjectId: 'history',
      question:
        'Which of the following proposals did the Cabinet Mission Plan (1946) explicitly REJECT?',
      options: [
        'A three-tier federal union controlling Defence, Foreign Affairs, and Communications',
        'Grouping of provincial assemblies into Sections A, B, and C',
        'Creation of a fully sovereign independent state of Pakistan',
        'Formation of a Constituent Assembly elected indirectly by provincial assemblies',
      ],
      correctIndex: 2,
      explanation:
        'The Cabinet Mission (Pethick-Lawrence, Stafford Cripps, A.V. Alexander) explicitly rejected the demand for a sovereign Pakistan on demographic, administrative, and defence grounds, proposing instead a three-tier union with provincial groupings A, B, and C and an indirectly elected Constituent Assembly.',
      incorrectOptionExplanations: {
        0: 'A weak three-subject Union Centre was a core feature of the Cabinet Mission Plan.',
        1: 'Grouping into Sections A (Hindu-majority), B (NW Muslim-majority), and C (Bengal-Assam) was proposed by the Mission.',
        3: 'The Constituent Assembly of India was constituted precisely under the Cabinet Mission’s indirect election formula.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
