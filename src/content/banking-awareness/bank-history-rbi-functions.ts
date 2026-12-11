import type { StudyTopic } from '../../types/content';

export const bankHistoryRbiFunctions: StudyTopic = {
  id: 'bank-history-rbi-functions',
  subjectId: 'banking-awareness',
  unitId: 'bank-u1',
  unitTitle: 'Banking History, Structure, Law & Terminology',
  chapterId: 'bank-c1',
  chapterTitle: 'History of Indian Banking & RBI Functions',
  title: 'History of Indian Banking & Functions of the Reserve Bank of India',
  description:
    'Comprehensive textbook coverage of Indian banking evolution from Presidency Banks to PSB mega-mergers, nationalization waves, the RBI Act 1934, Central Board governance, and RBI’s monetary, currency, sovereign debt, supervisory, and FX functions.',
  syllabusMapping: ['rbi-p1-ga-banking', 'sbi-po-banking-structure', 'ibps-clerk-markets'],
  examTags: [
    'RBI Grade B Phase I',
    'RBI Grade B Finance',
    'SBI PO',
    'SBI Clerk',
    'IBPS PO',
    'IBPS Clerk',
    'IBPS RRB PO',
    'IBPS RRB Clerk',
  ],
  difficulty: 'foundation',
  estimatedMinutes: 35,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'The Bank of Hindustan (1770, Calcutta) was the first bank established in India; Oudh Commercial Bank (1881) was the first limited-liability bank managed by Indians, while Punjab National Bank (1894) was the first bank established purely with Indian capital.',
    'The three Presidency Banks (Bengal 1806/1809, Bombay 1840, Madras 1843) were amalgamated on 27 January 1921 into the Imperial Bank of India, which was subsequently nationalized as the State Bank of India on 1 July 1955 under the SBI Act, 1955.',
    'Following the Hilton Young Commission (1926) recommendations, the RBI Act, 1934 was enacted and the Reserve Bank of India commenced operations on 1 April 1935 in Calcutta with ₹5 crore share capital; it was nationalized effective 1 January 1949.',
    'India’s bank nationalization occurred in two major waves: 14 major commercial banks (deposits ≥ ₹50 crore) on 19 July 1969, and 6 more banks (deposits ≥ ₹200 crore) on 15 April 1980; post-2017–2020 consolidations reduced Public Sector Banks from 27 to 12.',
    'Under Section 22 of the RBI Act, 1934, RBI holds the sole right to issue banknotes in India (up to ₹10,000 denomination under Section 24), whereas ₹1 notes and all coins are issued by the Government of India (Ministry of Finance) under the Coinage Act, 2011.',
    'Since 1956–57, RBI issues currency under the Minimum Reserve System (Section 33), requiring a minimum backing of ₹200 crore—at least ₹115 crore in gold coin/bullion and ₹85 crore in foreign securities.',
  ],
  sections: [
    {
      id: 'bhr-colonial-origins',
      heading: '1. Colonial Origins & Early Indian Joint-Stock Banking (1770–1921)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'bhr-p1',
          text: 'Modern joint-stock banking in India emerged under European agency houses in late-eighteenth-century Bengal. The Bank of Hindustan (established 1770 in Calcutta by Alexander & Co., liquidated 1832) is widely recognized as India’s earliest modern bank, followed by the General Bank of India (1786). To finance colonial trade and government expenditure, the East India Company chartered three semi-public Presidency Banks: the Bank of Calcutta (1806, renamed Bank of Bengal in 1809), the Bank of Bombay (1840), and the Bank of Madras (1843).',
          keyPoint: true,
        },
        {
          id: 'bhr-p2',
          text: 'Initially, the Presidency Banks even issued paper currency until the Paper Currency Act of 1861 vested note-issue monopoly in the colonial government. Meanwhile, the Joint Stock Companies Act of 1860 introduced limited liability, catalyzing Indian-owned banking enterprises. Allahabad Bank (1865, oldest surviving joint-stock bank still operating until its 2020 merger with Indian Bank), Oudh Commercial Bank (1881, first limited-liability bank with Indian management), and Punjab National Bank (1894, founded in Lahore by Lala Lajpat Rai and Dyal Singh Majithia with wholly Indian capital) marked major milestones.',
        },
        {
          id: 'bhr-p3',
          text: 'The Swadeshi Movement (1906–1911) spurred a wave of indigenous banks including Bank of India (1906), Canara Bank (1906), Indian Bank (1907), Bank of Baroda (1908), and Central Bank of India (1911—often called the first truly Swadeshi bank wholly owned and managed by Indians). Yet the absence of a central bank caused severe banking crises between 1913 and 1917, prompting the amalgamation of the three Presidency Banks on 27 January 1921 into the Imperial Bank of India, which performed quasi-central banking duties alongside commercial banking until 1935.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'bhr-banking-timeline',
          title: 'Milestone Chronology of Indian Banking & RBI Evolution',
          items: [
            {
              yearOrPeriod: '1770 & 1806–1843',
              event: 'Bank of Hindustan & Presidency Banks',
              significance: 'Origins of modern banking (1770); Bank of Bengal (1806/09), Bombay (1840), and Madras (1843) chartered.',
            },
            {
              yearOrPeriod: '1881 & 1894',
              event: 'Oudh Commercial Bank & Punjab National Bank',
              significance: 'Rise of Indian-managed (1881) and wholly Indian-capitalized (1894) commercial banks.',
            },
            {
              yearOrPeriod: '1921 & 1926',
              event: 'Imperial Bank of India & Hilton Young Commission',
              significance: 'Presidency Banks merged (1921); Royal Commission (1926) recommended an independent central bank.',
            },
            {
              yearOrPeriod: '1934–1935 & 1949',
              event: 'RBI Act 1934, Launch & Nationalization',
              significance: 'RBI commenced 1 April 1935; BR Act enacted March 1949; RBI nationalized 1 January 1949.',
            },
            {
              yearOrPeriod: '1955 & 1969 / 1980',
              event: 'Creation of SBI & Two Bank Nationalization Waves',
              significance: 'SBI created 1 July 1955; 14 banks nationalized (1969) and 6 more (1980) to expand rural/social credit.',
            },
            {
              yearOrPeriod: '2017–2020',
              event: 'SBI Associate Merger & Mega PSB Consolidation',
              significance: '5 Associates + BMB merged into SBI (2017); 10 PSBs merged into 4 (2020), leaving 12 Public Sector Banks.',
            },
          ],
        },
      ],
    },
    {
      id: 'bhr-nationalization-consolidation',
      heading: '2. Creation of SBI, Bank Nationalization & PSB Mega-Mergers',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'bhr-p4',
          text: 'At Independence, commercial banking remained concentrated in metropolitan centres and large industrial houses, starving agriculture and small industry of credit. Acting on the All-India Rural Credit Survey Committee (A.D. Gorwala Committee, 1951–54), Parliament passed the State Bank of India Act, 1955, transforming the Imperial Bank of India into the State Bank of India (SBI) on 1 July 1955 with majority RBI/Government ownership. In 1959, the SBI (Subsidiary Banks) Act brought eight (later seven) princely-state banks under SBI as Associate Banks.',
          keyPoint: true,
        },
        {
          id: 'bhr-p5',
          text: 'After an experiment with "Social Control" over private banks in 1968 failed to rapidly reorient credit, the Government issued the Banking Companies (Acquisition and Transfer of Undertakings) Ordinance on 19 July 1969, nationalizing 14 major private banks with deposits of ₹50 crore or more. A second wave on 15 April 1980 nationalized 6 additional private banks with deposits of ₹200 crore or more (raising the public sector share of banking assets above 90%). In 1993, loss-making New Bank of India was merged into Punjab National Bank, reducing nationalized banks from 20 to 19.',
        },
        {
          id: 'bhr-p6',
          text: 'To build globally competitive balance sheets and eliminate overlapping branch networks, the Government executed landmark consolidations: in April 2017, SBI absorbed its five remaining Associate Banks (State Bank of Bikaner & Jaipur, Hyderabad, Mysore, Patiala, Travancore) and Bharatiya Mahila Bank (BMB); in April 2019, Vijaya Bank and Dena Bank merged into Bank of Baroda; and effective 1 April 2020, ten PSBs were consolidated into four anchor banks—bringing total Public Sector Banks down from 27 (in 2017) to 12 today (SBI + 11 Nationalized Banks).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'psb-consolidation-table',
            caption: '2019–2020 Public Sector Bank Mega-Consolidation Architecture',
            headers: ['Anchor Bank', 'Amalgamated / Transferor Banks', 'Effective Date & Resulting Status'],
            rows: [
              ['Bank of Baroda', 'Vijaya Bank + Dena Bank', '1 April 2019 — First three-way PSB merger'],
              ['Punjab National Bank', 'Oriental Bank of Commerce + United Bank of India', '1 April 2020 — 2nd largest PSB'],
              ['Canara Bank', 'Syndicate Bank', '1 April 2020 — Major southern-western franchise'],
              ['Union Bank of India', 'Andhra Bank + Corporation Bank', '1 April 2020 — Expanded pan-India scale'],
              ['Indian Bank', 'Allahabad Bank', '1 April 2020 — Complementary north-south footprint'],
              ['Independent PSBs (Unmerged in 2019–20)', 'SBI (merged Associates in 2017), Bank of India, Central Bank of India, Indian Overseas Bank, UCO Bank, Bank of Maharashtra, Punjab & Sind Bank', 'Total 12 PSBs operating in India'],
            ],
          },
        },
      ],
    },
    {
      id: 'bhr-rbi-genesis-governance',
      heading: '3. Genesis, Ownership & Governance Structure of the RBI',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bhr-p7',
          text: 'The Reserve Bank of India was established on the recommendations of the Hilton Young Commission (Royal Commission on Indian Currency and Finance, 1926). Following the passage of the Reserve Bank of India Act, 1934 (enacted 6 March 1934), the RBI commenced operations on 1 April 1935 as a privately owned shareholders’ bank with a paid-up share capital of ₹5 crore (divided into 5 lakh shares of ₹100 each). Its original Central Office in Calcutta permanently shifted to Bombay (Mumbai) in 1937. Sir Osborne Smith served as the first Governor (1935–37), while Sir C.D. Deshmukh became the first Indian Governor (1943–49).',
          keyPoint: true,
        },
        {
          id: 'bhr-p8',
          text: 'Under the Reserve Bank (Transfer to Public Ownership) Act, 1948, RBI was nationalized effective 1 January 1949, transferring 100% ownership to the Government of India. General superintendence and direction of the Bank’s affairs rest with the Central Board of Directors constituted under Section 8 of the RBI Act, 1934, which may comprise up to 21 members appointed/nominated for four-year terms (five years max for Governor/Deputy Governors).',
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'rbi-governance-hierarchy',
          title: 'RBI Governance Structure (Section 8 & 9, RBI Act 1934) & Wholly Owned Subsidiaries',
          root: {
            label: 'Reserve Bank of India (100% Government of India Owned)',
            note: 'HQ: Mumbai; 4 Zonal/Regional Training & Supervisory footprint',
            children: [
              {
                label: 'Central Board of Directors (Up to 21 Members, Sec 8)',
                children: [
                  { label: 'Official Directors (Max 5)', note: '1 Governor + up to 4 Deputy Governors (max 5-year tenure)' },
                  { label: 'Non-Official Government Nominees (10)', note: 'Appointed by Central Govt for 4-year terms' },
                  { label: 'Government Officials (2)', note: 'Typically Secretaries from Ministry of Finance' },
                  { label: 'Local Board Nominees (4)', note: '1 Director each from 4 Local Boards (Mumbai, Kolkata, Chennai, New Delhi)' },
                ],
              },
              {
                label: 'Wholly Owned Subsidiaries of RBI',
                children: [
                  { label: 'DICGC (Mumbai)', note: 'Deposit Insurance and Credit Guarantee Corporation (est. 1978)' },
                  { label: 'BRBNMPL (Bengaluru)', note: 'Bharatiya Reserve Bank Note Mudran Pvt. Ltd. (est. 1995)' },
                  { label: 'ReBIT (Mumbai)', note: 'Reserve Bank Information Technology Pvt. Ltd. (cyber & IT)' },
                  { label: 'IFTAS (Mumbai)', note: 'Indian Financial Technology & Allied Services (INFINET, SFMS)' },
                  { label: 'RBIH (Bengaluru)', note: 'Reserve Bank Innovation Hub (FinTech & financial inclusion)' },
                ],
              },
            ],
          },
        },
      ],
      callout: {
        title: 'Exam Trap: Former vs Current RBI Subsidiaries',
        body: 'RBI previously held stakes in SBI, NABARD, and National Housing Bank (NHB). All three stakes were divested to the Government of India—SBI in 2007, NABARD’s remaining 0.4% in 2018, and NHB’s 100% in 2019—following the Narasimham Committee II principle that the central bank should not own entities it regulates or refinances.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'bhr-rbi-statutory-provisions',
      heading: '4. Core Statutory Framework: RBI Act 1934 & BR Act 1949',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'bhr-p9',
          text: 'The RBI draws its twin powers from the Reserve Bank of India Act, 1934 (monetary policy, currency issue, banker to government, CRR, and NBFC regulation under Chapter IIIB) and the Banking Regulation Act, 1949 (bank licensing, capital/SLR norms, branch policy, inspection, governance, and resolution). Originally enacted as the Banking Companies Act, 1949, it was renamed the Banking Regulation Act effective 1 March 1966 when co-operative banks were brought within its ambit via Section 56.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'rbi-br-sections-table',
            caption: 'High-Yield Statutory Sections of RBI Act, 1934 & Banking Regulation Act, 1949',
            headers: ['Statute & Section', 'Subject Matter', 'Operational Significance'],
            rows: [
              ['RBI Act, Sec 17 & 18', 'Permissible Business & Emergency Advances', 'Defines eligible rediscounting/repo operations and Lender of Last Resort (Sec 18) liquidity support.'],
              ['RBI Act, Sec 17(5)', 'Ways and Means Advances (WMA)', 'Short-term temporary advances to Central and State Governments repayable within 3 months.'],
              ['RBI Act, Sec 20, 21 & 21A', 'Banker to the Government', 'Obligates RBI to manage Central Govt (Secs 20–21) and State Govt (Sec 21A agreements) banking & public debt.'],
              ['RBI Act, Sec 22 & 24', 'Currency Issue Monopoly & Denominations', 'Sole right to issue banknotes (Sec 22) in denominations ₹2 to ₹10,000 (Sec 24).'],
              ['RBI Act, Sec 33 & 42', 'Note Issue Backing & CRR', 'Minimum Reserve System of ₹200 cr (Sec 33); mandatory Cash Reserve Ratio for Scheduled Banks (Sec 42).'],
              ['RBI Act, Sec 45ZA–45ZO', 'Inflation Targeting & MPC', 'Inserted via Finance Act 2016: 4% (±2%) CPI target and 6-member Monetary Policy Committee.'],
              ['BR Act, Sec 22 & 23', 'Bank & Branch Licensing', 'Empowers RBI to license banking companies (Sec 22) and regulate branch expansion (Sec 23).'],
              ['BR Act, Sec 24 & 26A', 'SLR & Unclaimed Deposits (DEAF)', 'Mandates Statutory Liquidity Ratio up to 40% ceiling (Sec 24); transfers 10-year unclaimed deposits to DEAF (Sec 26A).'],
              ['BR Act, Sec 35, 35A & 35AA', 'Inspection, Directions & IBC Triggers', 'Authorizes RBI inspections (35), binding public-interest directions (35A), and directing banks to initiate IBC (35AA).'],
            ],
          },
        },
      ],
    },
    {
      id: 'bhr-monetary-authority',
      heading: '5. Monetary Authority & Flexible Inflation Targeting (FIT)',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'bhr-p10',
          text: 'The Finance Act, 2016 amended the Preamble of the RBI Act, 1934 to establish price stability as the primary objective of monetary policy while keeping in mind the objective of growth. Under Section 45ZA, the Central Government in consultation with RBI fixes the inflation target once every five years—currently set at 4% Consumer Price Index (CPI-Combined) headline inflation with a tolerance band of ±2% (i.e., 2% to 6%).',
          keyPoint: true,
        },
        {
          id: 'bhr-p11',
          text: 'Policy rates are decided by the six-member Monetary Policy Committee (MPC) under Section 45ZB: three RBI officials (Governor as ex-officio Chairperson, Deputy Governor in charge of monetary policy, and one Central Board-nominated RBI officer) and three external members appointed by the Central Government for four-year non-renewable terms. Decisions are taken by majority vote, with the Governor exercising a second or casting vote in case of a tie. Failure to keep average CPI inflation within 2%–6% for three consecutive quarters triggers a statutory accountability report to the Central Government.',
        },
      ],
      bulletPoints: [
        'Policy Repo Rate: The benchmark overnight interest rate at which RBI injects liquidity against eligible G-Sec collateral under the Liquidity Adjustment Facility (LAF).',
        'Standing Deposit Facility (SDF): Introduced in April 2022 as the floor of the LAF corridor (25 bps below Repo), allowing RBI to absorb liquidity without providing G-Sec collateral.',
        'Marginal Standing Facility (MSF): Penal overnight borrowing window (25 bps above Repo) enabling banks to dip into SLR holdings up to prescribed limits during acute liquidity stress.',
        'Cash Reserve Ratio (CRR): Share of Net Demand and Time Liabilities (NDTL) held as cash balances with RBI (earns zero interest; no statutory floor/ceiling since 2006 amendment).',
        'Statutory Liquidity Ratio (SLR): Share of NDTL maintained in unencumbered cash, gold, or approved G-Secs/T-Bills (statutory cap 40% under Sec 24 BR Act; floor removed in 2007).',
      ],
    },
    {
      id: 'bhr-currency-management',
      heading: '6. Issuer of Currency, Minimum Reserve System & Printing Infrastructure',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'bhr-p12',
          text: 'Under Section 22 of the RBI Act, 1934, RBI has the sole authority to issue banknotes in India, while Section 24 permits denominations of ₹2, ₹5, ₹10, ₹20, ₹50, ₹100, ₹200, ₹500, ₹1,000, ₹2,000, ₹5,000, and ₹10,000 (unless discontinued by notification). Conversely, ₹1 notes and all coins (up to ₹1,000 under the Coinage Act, 2011) are issued by the Government of India through the Ministry of Finance; ₹1 notes bear the signature of the Finance Secretary, whereas all other banknotes are signed by the RBI Governor. RBI acts as the distributing agent for coins and ₹1 notes.',
          keyPoint: true,
        },
        {
          id: 'bhr-p13',
          text: 'Currency backing transitioned from the Proportional Reserve System (1935–1956, requiring 40% gold/sterling backing) to the Minimum Reserve System (MRS) in October 1956 (stabilized in 1957). Under Section 33(2) of the RBI Act, the Issue Department must maintain a minimum aggregate reserve of ₹200 crore—comprising at least ₹115 crore in gold coin and bullion and at least ₹85 crore in foreign securities—with no upper cap on currency issuance beyond this floor.',
        },
      ],
      subtopics: [
        {
          id: 'bhr-presses-mints',
          heading: 'Banknote Printing Presses, Security Paper & Coin Mints',
          paragraphs: [
            {
              id: 'bhr-p14',
              text: 'Currency production is split between Government-owned SPMCIL (Security Printing and Minting Corporation of India Ltd) and RBI-owned BRBNMPL (Bharatiya Reserve Bank Note Mudran Pvt. Ltd.), while distribution across India relies on RBI Issue Offices and over 2,800 bank-operated Currency Chests.',
            },
          ],
          bulletPoints: [
            '4 Banknote Printing Presses: Nashik (Maharashtra) and Dewas (Madhya Pradesh) operated by SPMCIL; Mysuru (Karnataka) and Salboni (West Bengal) operated by BRBNMPL.',
            '4 Coin Mints (SPMCIL): Mumbai (Maharashtra), Alipore/Kolkata (West Bengal), Saifabad & Cherlapally/Hyderabad (Telangana), and Noida (Uttar Pradesh).',
            'Paper & Ink Mills: Security Paper Mill at Narmadapuram/Hoshangabad (SPMCIL) and Bank Note Paper Mill India Pvt. Ltd. (BNPMIPL, JV of SPMCIL & BRBNMPL) at Mysuru; Varnika ink unit at Mysuru.',
            'Clean Note Policy (1999) & Note Refund Rules: Prohibit stapling/writing on notes; empower bank branches to exchange soiled and mutilated notes.',
          ],
        },
      ],
    },
    {
      id: 'bhr-govt-banker-lolr-fx',
      heading: '7. Banker to Government, Banker’s Bank, Regulator & FX Custodian',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'bhr-p15',
          text: 'As Banker to the Government (Sections 20, 21, and 21A), RBI manages the banking accounts, receipts, payments, and public debt issuances (dated G-Secs, T-Bills, and State Government Securities) of the Central Government and all State Governments (with Sikkim having a limited arrangement). Temporary cash-flow mismatches are bridged via Ways and Means Advances (WMA) under Section 17(5), repayable within three months, alongside a Special Drawing Facility (SDF) backed by G-Sec holdings.',
        },
        {
          id: 'bhr-p16',
          text: 'As Banker’s Bank and Lender of Last Resort (LOLR), RBI holds commercial banks’ CRR balances, settles interbank obligations through RTGS/NEFT, and stands ready under Sections 17 and 18 to supply emergency liquidity to solvent but temporarily illiquid banks against sound collateral—preventing systemic contagion.',
        },
        {
          id: 'bhr-p17',
          text: 'As Regulator and Supervisor under the BR Act, 1949 and RBI Act, 1934, RBI oversees Scheduled Commercial Banks, RRBs, Co-operative Banks, AIFIs, NBFCs, and Payment Systems (PSS Act, 2007). As Custodian of Foreign Exchange Reserves under the Foreign Exchange Management Act (FEMA), 1999, RBI administers the Liberalised Remittance Scheme (LRS, USD 250,000 per resident individual per financial year), manages Exchange Earners’ Foreign Currency (EEFC) rules, and intervenes in spot/forward FX markets to curb excessive rupee volatility without targeting a fixed rate. India’s Forex Reserves comprise four components: Foreign Currency Assets (FCA), Gold, Special Drawing Rights (SDRs), and Reserve Tranche Position (RTP) with the IMF.',
        },
      ],
    },
    {
      id: 'bhr-autonomy-reforms',
      heading: '8. Central Bank Autonomy, Economic Capital & Modern Reforms',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'bhr-p18',
          text: 'Balancing operational independence with democratic accountability has periodically tested RBI–Government relations. Section 7 of the RBI Act, 1934 empowers the Central Government, after consultation with the Governor, to issue directions to the RBI in the public interest—a reserve power never formally invoked in practice, though debated extensively in 2018 over surplus transfers, PCA norms, and MSME liquidity.',
        },
        {
          id: 'bhr-p19',
          text: 'To depoliticize surplus transfers, the Bimal Jalan Committee on the Economic Capital Framework (2019) mandated maintaining RBI’s Contingent Risk Buffer (CRB) within 5.5%–6.5% of its balance sheet (with realised equity at least 5.5%), transferring only excess net income to the Government. Simultaneously, RBI’s Utkarsh 2.0 (2023–2025) strategy, the Unified Department of Supervision & Regulation, RBI Retail Direct for retail G-Sec participation, and Central Bank Digital Currency (e₹) pilots reflect its modernization into a full-spectrum digital-age central bank.',
        },
      ],
    },
    {
      id: 'bhr-revision-summary',
      heading: '9. Revision Summary & High-Yield Exam Checklist',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bhr-p20',
          text: 'Master the exact chronological milestones (1770 Bank of Hindustan → 1806/1840/1843 Presidency Banks → 1921 Imperial Bank → 1934/1935 RBI → 1949 RBI Nationalization & BR Act → 1955 SBI → 1969/1980 Nationalizations → 2017–2020 PSB consolidation to 12 PSBs), the statutory split between RBI Act 1934 and BR Act 1949, ₹200 crore Minimum Reserve System (₹115 cr gold + ₹85 cr FX), ₹1 Finance Secretary signature vs Governor signature, and the four components of Forex Reserves.',
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-bhr-rbi-act',
      title: 'The Reserve Bank of India Act, 1934 (Act No. 2 of 1934)',
      institution: 'Reserve Bank of India / India Code (Ministry of Law & Justice)',
      chapterOrDocument: 'Sections 8, 17, 18, 20–24, 33, 42, and Chapter IIIF (45ZA–45ZO)',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bhr-br-act',
      title: 'The Banking Regulation Act, 1949 (Act No. 10 of 1949)',
      institution: 'India Code / Reserve Bank of India',
      chapterOrDocument: 'Licensing, SLR (Sec 24), Inspection (Sec 35), Directions (Sec 35A) & DEAF (Sec 26A)',
      url: 'https://www.indiacode.nic.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bhr-rbi-functions',
      title: 'Functions and Working of the Reserve Bank of India (History, Currency & Monetary Policy)',
      institution: 'Reserve Bank of India (RBI)',
      chapterOrDocument: 'RBI Museum & Official Functions Compendium',
      url: 'https://www.rbi.org.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-bank-hist-1',
      topicId: 'bank-history-rbi-functions',
      subjectId: 'banking-awareness',
      question:
        'Under the Minimum Reserve System (Section 33 of the RBI Act, 1934) governing currency note issuance in India, what is the minimum mandatory reserve composition?',
      options: [
        '₹200 crore total, comprising at least ₹115 crore in gold coin/bullion and ₹85 crore in foreign securities',
        '₹500 crore total, comprising 100% sovereign gold bonds',
        '40% of total currency in circulation backed by silver and sterling securities',
        '₹100 crore total, comprising ₹50 crore in gold and ₹50 crore in domestic equity',
      ],
      correctIndex: 0,
      explanation:
        'Since 1956–57, RBI follows the Minimum Reserve System under Section 33 of the RBI Act, 1934, requiring a minimum reserve of ₹200 crore—at least ₹115 crore in gold coin and bullion and ₹85 crore in foreign securities.',
      incorrectOptionExplanations: {
        1: 'The statutory threshold is ₹200 crore, not ₹500 crore in sovereign gold bonds.',
        2: 'The 40% Proportional Reserve System operated from 1935 until 1956, when it was replaced by the Minimum Reserve System.',
        3: 'The ₹200 crore floor requires ₹115 crore gold and ₹85 crore foreign securities, never domestic equity.',
      },
      difficulty: 'foundation',
      examRelevance: ['SBI PO', 'IBPS Clerk', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-hist-2',
      topicId: 'bank-history-rbi-functions',
      subjectId: 'banking-awareness',
      question:
        'Which of the following combinations accurately represents the 1 April 2020 Public Sector Bank amalgamation with Punjab National Bank as the anchor bank?',
      options: [
        'Vijaya Bank and Dena Bank',
        'Oriental Bank of Commerce and United Bank of India',
        'Andhra Bank and Corporation Bank',
        'Syndicate Bank and Allahabad Bank',
      ],
      correctIndex: 1,
      explanation:
        'Effective 1 April 2020, Oriental Bank of Commerce and United Bank of India were amalgamated into Punjab National Bank.',
      incorrectOptionExplanations: {
        0: 'Vijaya Bank and Dena Bank merged into Bank of Baroda effective 1 April 2019.',
        2: 'Andhra Bank and Corporation Bank merged into Union Bank of India effective 1 April 2020.',
        3: 'Syndicate Bank merged into Canara Bank, while Allahabad Bank merged into Indian Bank on 1 April 2020.',
      },
      difficulty: 'foundation',
      examRelevance: ['IBPS Clerk', 'SBI PO', 'IBPS RRB Clerk'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-hist-3',
      topicId: 'bank-history-rbi-functions',
      subjectId: 'banking-awareness',
      question:
        'Which of the following entities is NOT currently a wholly owned subsidiary of the Reserve Bank of India?',
      options: [
        'Deposit Insurance and Credit Guarantee Corporation (DICGC)',
        'Bharatiya Reserve Bank Note Mudran Private Limited (BRBNMPL)',
        'National Housing Bank (NHB)',
        'Reserve Bank Information Technology Private Limited (ReBIT)',
      ],
      correctIndex: 2,
      explanation:
        'RBI divested its entire 100% equity stake in the National Housing Bank (NHB) to the Government of India in 2019 (following earlier divestments of SBI and NABARD). DICGC, BRBNMPL, ReBIT, IFTAS, and RBIH remain wholly owned subsidiaries of RBI.',
      incorrectOptionExplanations: {
        0: 'DICGC (established 1978) is a wholly owned subsidiary of the RBI.',
        1: 'BRBNMPL (established 1995) is a wholly owned subsidiary operating note presses at Mysuru and Salboni.',
        3: 'ReBIT is a wholly owned IT and cybersecurity subsidiary of the RBI.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Phase I', 'SBI PO', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-hist-4',
      topicId: 'bank-history-rbi-functions',
      subjectId: 'banking-awareness',
      question:
        'Under Section 24 of the RBI Act, 1934 and the Coinage Act, 2011, who issues the ₹1 currency note and whose signature does it carry?',
      options: [
        'Issued by RBI; signed by the RBI Governor',
        'Issued by the Government of India (Ministry of Finance); signed by the Finance Secretary',
        'Issued by SPMCIL; signed by the Chairman of SBI',
        'Issued by NABARD; signed by the Union Finance Minister',
      ],
      correctIndex: 1,
      explanation:
        'One-rupee notes and all coins are issued by the Government of India (Ministry of Finance) under the Coinage Act, 2011, and ₹1 notes carry the signature of the Finance Secretary; all higher-denomination banknotes (₹2 and above) are issued by RBI and signed by the RBI Governor.',
      incorrectOptionExplanations: {
        0: 'RBI issues banknotes of ₹2 and above under Section 22/24 of the RBI Act, not ₹1 notes.',
        2: 'SPMCIL prints notes/mints coins as a PSU; SBI has no currency-issuing authority.',
        3: 'NABARD is an agricultural/rural AIFI, and the Finance Minister does not sign currency notes.',
      },
      difficulty: 'foundation',
      examRelevance: ['IBPS Clerk', 'SBI Clerk', 'IBPS RRB Clerk'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-bank-hist-5',
      topicId: 'bank-history-rbi-functions',
      subjectId: 'banking-awareness',
      question:
        'With reference to the RBI’s Monetary Policy Committee (MPC) under Section 45ZB of the RBI Act, 1934, which statement is CORRECT?',
      options: [
        'It consists of 5 members nominated solely by the Ministry of Finance.',
        'It consists of 6 members (3 from RBI and 3 external Government nominees), and the RBI Governor holds a casting vote in case of a tie.',
        'External members serve for an unlimited number of consecutive 5-year terms.',
        'Its statutory CPI inflation target is 6% ± 3%.',
      ],
      correctIndex: 1,
      explanation:
        'Section 45ZB establishes a 6-member MPC (Governor, Deputy Governor in charge of monetary policy, one RBI officer, and 3 external members). Each member has one vote, and in the event of a tie, the Governor has a second/casting vote.',
      incorrectOptionExplanations: {
        0: 'MPC has 6 members equally split between 3 RBI officials and 3 external Government-appointed experts.',
        2: 'External MPC members hold office for 4 years and are not eligible for re-appointment.',
        3: 'The statutory Flexible Inflation Targeting goal is 4% CPI inflation with a ±2% tolerance band (2%–6%).',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B Finance', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};

export default bankHistoryRbiFunctions;
