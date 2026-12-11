import type { StudyTopic } from '../../types/content';

export const econAgricultureIndustryInfra: StudyTopic = {
  id: 'econ-agriculture-industry-infra',
  subjectId: 'economics',
  unitId: 'econ-u3',
  unitTitle: 'Sectoral Economy & External Sector',
  chapterId: 'econ-c8',
  chapterTitle: 'Agriculture, Industry, MSMEs & Infrastructure',
  title: 'Agriculture, MSP/PDS, Industrial Policy, MSMEs, Infrastructure & PPP Models',
  description:
    'Comprehensive coverage of Indian agriculture (land reforms, Green Revolution, CACP MSP cost concepts A2/A2+FL/C2, NFSA/PDS/FCI, e-NAM, agri-credit, subsidies), Industrial Policy (1956–1991, PLI, Eight Core Industries, MSME composite criteria), and Infrastructure financing & PPP models (EPC, BOT, HAM, TOT, VGF, PM Gati Shakti, NIP, NaBFID).',
  syllabusMapping: ['upsc-gs3-econ-national-income', 'rbi-esi-monetary-fiscal'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
  difficulty: 'intermediate',
  estimatedMinutes: 38,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'geography',
      rationale:
        'Cropping patterns, irrigation networks, mineral belts, and industrial corridors are grounded in India’s physical and resource geography.',
    },
    {
      subjectId: 'banking-awareness',
      rationale:
        'Priority Sector Lending (18% agriculture, 7.5% micro-enterprises), Kisan Credit Card, NABARD RIDF, and TReDS link sectoral output to bank credit.',
    },
    {
      subjectId: 'finance',
      rationale:
        'Infrastructure funding utilizes long-term DFIs (NaBFID), InvITs, REITs, municipal bonds, and asset monetization (TOT/NMP).',
    },
  ],
  importantFacts: [
    'Agriculture employs the largest share of India’s workforce while contributing a much smaller share of GVA, highlighting persistent disguised unemployment and low farm labour productivity.',
    'The Commission for Agricultural Costs and Prices (CACP) recommends Minimum Support Prices (MSP) for 22 mandated crops plus Fair and Remunerative Price (FRP) for sugarcane, using A2, A2+FL, and C2 cost concepts.',
    'The National Food Security Act (NFSA), 2013 legally entitles up to 75% of the rural population and 50% of the urban population to subsidized foodgrains under the Targeted PDS.',
    'The Eight Core Industries—Coal, Crude Oil, Natural Gas, Refinery Products, Fertilizers, Steel, Cement, and Electricity—carry a combined weight of 40.27% in the Index of Industrial Production (IIP, 2011–12 base).',
    'Effective July 2020, India adopted unified composite MSME classification criteria combining Investment in Plant & Machinery/Equipment and Annual Turnover across manufacturing and services.',
    'Under the Hybrid Annuity Model (HAM) for highways, the government funds 40% of project cost during construction and pays the remaining 60% in semi-annual inflation-indexed annuities while retaining toll-collection risk.',
  ],
  sections: [
    {
      id: 'aii-agriculture-structure',
      heading: '1. Structural Profile of Indian Agriculture, Land Reforms & Green Revolution',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'aii-p1',
          text: 'Indian agriculture exhibits a classic structural asymmetry: while its share in national Gross Value Added (GVA) has declined steadily over decades of development, it still absorbs over two-fifths of the country’s workforce—creating depressed farm incomes and disguised unemployment. Over 86% of operational landholdings belong to small and marginal farmers (<2 hectares), limiting economies of scale and mechanization.',
          keyPoint: true,
        },
        {
          id: 'aii-p2',
          text: 'Post-independence Land Reforms pursued four pillars: (1) Abolition of intermediaries (Zamindari, Mahalwari, Ryotwari tenures); (2) Tenancy reforms (security of tenure, fair rent, ownership rights—most successful in West Bengal’s Operation Barga and Kerala); (3) Land ceilings and redistribution of surplus land; and (4) Consolidation of fragmented holdings (Chakbandi) and modern record digitization (DILRMP, SVAMITVA drone mapping).',
        },
        {
          id: 'aii-p3',
          text: 'The Green Revolution (mid-1960s onward) combined High-Yielding Variety (HYV) dwarf wheat/rice seeds, assured irrigation, chemical fertilizers, and assured MSP procurement—converting India from chronic food-import dependence ("ship-to-mouth") into a net foodgrain exporter. However, its benefits skewed heavily toward Punjab, Haryana, and Western UP and cereal monoculture, causing groundwater depletion, soil salinity, and stagnant pulse/oilseed productivity—driving contemporary emphasis on Crop Diversification, Micro-Irrigation (Per Drop More Crop), and Allied Sectors (dairy/Operation Flood, livestock, fisheries, horticulture).',
        },
      ],
    },
    {
      id: 'aii-msp-pds',
      heading: '2. Agricultural Pricing (MSP), Procurement, Marketing & Input Subsidies',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'aii-p4',
          text: 'Agricultural price policy balances remunerative farmer returns against affordable consumer food security. Based on CACP recommendations, the Cabinet Committee on Economic Affairs (CCEA) announces MSPs ahead of Kharif and Rabi sowing seasons for 22 crops (14 Kharif, 6 Rabi, 2 commercial—copra & raw jute) and Fair & Remunerative Price (FRP) for sugarcane (statutory obligation on sugar mills). Since 2018–19, Union Budgets adopted the principle of setting MSP at least 1.5 times the A2+FL cost of production (distinct from the Swaminathan Commission recommendation of 1.5 times C2).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'cacp-costs-table',
            caption: 'CACP Cost Concepts & Key Agricultural Marketing / Subsidy Frameworks',
            headers: ['Concept / Scheme', 'Definition / Institutional Mechanism', 'Economic Significance & Issues'],
            rows: [
              [
                'Cost A2',
                'Actual paid-out cash and kind expenses (seeds, fertilizers, pesticides, hired labour, leased-in land rent, fuel, irrigation)',
                'Captures out-of-pocket farmer expenditure.',
              ],
              [
                'Cost A2 + FL',
                'A2 plus imputed value of unpaid Family Labour (FL)',
                'Current Union Budget benchmark for fixing MSP >= 1.5 × (A2 + FL).',
              ],
              [
                'Cost C2',
                'A2 + FL plus imputed rental value of owned land and interest on owned fixed capital',
                'Comprehensive economic cost; M.S. Swaminathan Commission recommended MSP >= 1.5 × C2.',
              ],
              [
                'FCI, NFSA 2013 & Shanta Kumar Committee (2015)',
                'FCI procures paddy/wheat at MSP for Central Pool buffer stocks and Targeted PDS under NFSA (75% rural, 50% urban coverage)',
                'Shanta Kumar panel urged unbundling FCI procurement/storage, shifting excess procurement states to decentralized procurement, and piloting DBT food transfers.',
              ],
              [
                'e-NAM, APMC & FPOs',
                'Pan-India electronic trading portal linking APMC mandis; 10,000 Farmer Producer Organizations (FPOs) scheme',
                'Addresses fragmented mandi licensing, middlemen margins, and small-farmer lack of bargaining scale.',
              ],
              [
                'Fertilizer Subsidies & PMFBY',
                'Urea under controlled MRP; P&K fertilizers under Nutrient-Based Subsidy (NBS); Neem-coated urea & PM-PRANAM; PM Fasal Bima Yojana crop insurance',
                'Underpriced urea relative to P&K distorts optimal N:P:K soil ratio (4:2:1), harming soil health and fiscal budgets.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'aii-industry-msme',
      heading: '3. Industrial Policy Evolution, Eight Core Industries & MSMEs',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'aii-p5',
          text: 'India’s industrial trajectory shifted from state-led import substitution under the Industrial Policy Resolution (IPR) 1956—which divided industries into Schedule A (exclusive State monopoly), Schedule B (progressively State-owned), and Schedule C (private sector under strict licensing)—to the landmark New Industrial Policy of July 1991, which abolished industrial licensing (except strategic/hazardous sectors), curbed PSU reservation, ended MRTP asset thresholds, and liberalized FDI.',
        },
        {
          id: 'aii-p6',
          text: 'Contemporary industrial policy emphasizes integrating India into Global Value Chains (GVCs) through "Make in India", Production-Linked Incentive (PLI) schemes across 14 strategic manufacturing sectors (rewarding incremental domestic sales and capex), Semiconductor Mission, Start-Up India, and Insolvency and Bankruptcy Code (IBC 2016) exit reforms.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'msme-core-table',
            caption: 'Revised MSME Composite Classification (Effective July 2020) & Eight Core Industries',
            headers: ['Category / Metric', 'Thresholds / Composition', 'Institutional & Credit Ecosystem'],
            rows: [
              [
                'Micro Enterprise (Composite)',
                'Investment in Plant & Machinery/Equipment <= ₹1 crore AND Annual Turnover <= ₹5 crore',
                'Udyam Registration (paperless); 7.5% ANBC sub-target under Priority Sector Lending.',
              ],
              [
                'Small Enterprise (Composite)',
                'Investment <= ₹10 crore AND Annual Turnover <= ₹50 crore',
                'Eligible under CGTMSE collateral-free guarantee and MUDRA/Stand-Up India.',
              ],
              [
                'Medium Enterprise (Composite)',
                'Investment <= ₹50 crore AND Annual Turnover <= ₹250 crore',
                'Export turnover excluded from turnover cap; TReDS digital invoice discounting tackles delayed corporate payments.',
              ],
              [
                'Eight Core Industries (40.27% of IIP)',
                'Refinery Products (28.04% of Core), Electricity (19.85%), Steel (17.92%), Coal (10.33%), Crude Oil (8.98%), Natural Gas (6.88%), Cement (5.37%), Fertilizers (2.63%)',
                'Compiled monthly by Office of the Economic Adviser (DPIIT) as a leading gauge of industrial momentum.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'aii-infra-ppp',
      heading: '4. Infrastructure Financing, PPP Models & Logistics Transformation',
      kind: 'classification',
      paragraphs: [
        {
          id: 'aii-p7',
          text: 'High-quality physical infrastructure (roads, railways, ports, power, urban transit) and Digital Public Infrastructure (DPI — Aadhaar, UPI, ONDC, Account Aggregator) generate powerful economy-wide "crowding-in" externalities and slash logistics costs. Because infrastructure projects have long gestation periods (15–30 years) and lumpy upfront capex, commercial banks face severe Asset-Liability Mismatch (ALM) when funding them purely with short-term deposits—motivating Public-Private Partnerships (PPPs), Viability Gap Funding (VGF), specialized DFIs like NaBFID (National Bank for Financing Infrastructure and Development, 2021), and capital recycling via InvITs/REITs and the National Monetisation Pipeline (NMP).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'ppp-models-table',
            caption: 'Comparison of Principal Infrastructure Delivery & PPP Models in India',
            headers: ['Model', 'Financing & Construction', 'Revenue / Demand Risk', 'Key Advantage & Use Case'],
            rows: [
              [
                'EPC (Engineering, Procurement, Construction)',
                '100% funded by Government; private contractor only builds to specs',
                '100% Government retains traffic/revenue & O&M risk',
                'Fastest award on low-traffic routes; avoids private financing risk.',
              ],
              [
                'BOT-Toll (Build-Operate-Transfer)',
                '100% financed & built by private concessionaire (often with VGF up to 40%)',
                'Private developer bears traffic/demand & toll-collection risk',
                'Off-budget private capital mobilization; stalled when traffic projections fail.',
              ],
              [
                'BOT-Annuity',
                '100% financed & maintained by private concessionaire',
                'Government pays fixed semi-annual annuity and bears traffic risk',
                'Attracts private builders without exposing them to uncertain traffic volumes.',
              ],
              [
                'HAM (Hybrid Annuity Model)',
                'Government funds 40% during construction; private developer raises 60%',
                'Government collects tolls and pays remaining 60% via inflation-indexed annuities + O&M',
                'Blends EPC & BOT-Annuity; revitalized NHAI highway awards by sharing financial & demand risk.',
              ],
              [
                'TOT (Toll-Operate-Transfer)',
                'Brownfield operational highway bundled & leased for 15–30 years for upfront lump-sum payment',
                'Private investor/InvIT bears future traffic & O&M risk',
                'Core instrument of National Monetisation Pipeline (NMP) to recycle brownfield capital into greenfield builds.',
              ],
            ],
          },
        },
      ],
      bulletPoints: [
        'PM Gati Shakti National Master Plan (2021): GIS-based integrated multimodal planning platform uniting 16+ Ministries to eliminate "silo" execution (e.g., aligning highways, rail freight corridors, ports, and industrial parks).',
        'National Logistics Policy (2022) & Dedicated Freight Corridors (DFCs): Aims to reduce India’s logistics cost toward global benchmarks (~8% of GDP) via Unified Logistics Interface Platform (ULIP) and modal shift from road to rail/coastal shipping.',
        'Viability Gap Funding (VGF): Capital grant (typically up to 20%–40% by Centre/sponsoring authority) to make economically desirable but financially unviable PPP projects bankable.',
      ],
    },
    {
      id: 'aii-challenges',
      heading: '5. Sectoral Bottlenecks & Reform Imperatives',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'aii-p8',
          text: 'Cross-sectoral competitiveness requires resolving linked bottlenecks across farms, factories, and networks:',
        },
      ],
      bulletPoints: [
        'Agriculture: Open-ended paddy/wheat procurement swells FCI stocks and strains groundwater; WTO Amber Box / De Minimis subsidy disputes; inadequate cold-chain & food-processing (<10% processing rate) causing post-harvest losses.',
        'Industry & MSMEs: High cost of capital, regulatory compliance burden ("dwarfism" where firms stay small to keep exemptions), inverted customs duty structures, and low private R&D investment.',
        'Infrastructure & Energy: State power DISCOM financial distress (addressed via RDSS), land acquisition/environmental clearance delays, and shallow municipal/long-term corporate bond markets.',
      ],
    },
    {
      id: 'aii-summary',
      heading: '6. Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'aii-p9',
          text: 'Consolidate these core sectoral metrics, cost formulas, and PPP frameworks:',
        },
      ],
      bulletPoints: [
        'CACP MSP covers 22 crops (+ FRP for sugarcane); current policy fixes MSP >= 1.5 × (A2 + FL).',
        'NFSA 2013 covers up to 75% rural + 50% urban population.',
        'Eight Core Industries = 40.27% of IIP (Refinery Products has the single largest weight within the 8 core industries).',
        'MSME (July 2020): Micro <=1 Cr / 5 Cr; Small <=10 Cr / 50 Cr; Medium <=50 Cr / 250 Cr (Investment / Turnover).',
        'HAM = 40% govt construction grant + 60% govt annuity payments; govt retains toll risk.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-aii-es',
      title: 'Economic Survey — Chapters on Agriculture & Food Management, Industry, and Infrastructure',
      institution: 'Department of Economic Affairs, Ministry of Finance, Government of India',
      chapterOrDocument: 'Sectoral Performance & Policy Reforms',
      url: 'https://www.indiabudget.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-aii-cacp',
      title: 'Price Policy Reports for Kharif and Rabi Crops',
      institution: 'Commission for Agricultural Costs and Prices (CACP), Ministry of Agriculture & Farmers Welfare',
      chapterOrDocument: 'Methodology of Cost Concepts (A2, A2+FL, C2) & MSP Determination',
      url: 'https://cacp.dacnet.nic.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-aii-msme',
      title: 'Notification on Composite Criteria for Classification of MSMEs & Eight Core Industries Index',
      institution: 'Ministry of MSME & Office of the Economic Adviser (DPIIT)',
      chapterOrDocument: 'S.O. 2119(E) MSME Gazette Notification (2020) & ICI Methodology',
      url: 'https://msme.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-econ-aii-1',
      topicId: 'econ-agriculture-industry-infra',
      subjectId: 'economics',
      question:
        'In the CACP’s cost of cultivation methodology for recommending Minimum Support Prices (MSP), what does "Cost A2 + FL" include?',
      options: [
        'Only paid-out cash expenses on seeds and fertilizers, excluding family labour',
        'All paid-out expenses (cash and kind) plus the imputed value of unpaid family labour',
        'Paid-out expenses, family labour, imputed rent on owned land, and imputed interest on owned fixed capital',
        'Only retail transport and post-harvest cold-storage charges',
      ],
      correctIndex: 1,
      explanation:
        'A2 covers actual paid-out costs (inputs, hired labour, leased land rent), and FL adds the imputed value of unpaid family labour. Including imputed rent on owned land and interest on owned capital defines Cost C2.',
      incorrectOptionExplanations: {
        0: 'Paid-out expenses without family labour is Cost A2 alone.',
        2: 'Including imputed rent on owned land and interest on owned fixed capital defines comprehensive Cost C2.',
        3: 'Retail transport and cold storage are post-harvest marketing costs, not A2+FL cultivation cost.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-aii-2',
      topicId: 'econ-agriculture-industry-infra',
      subjectId: 'economics',
      question:
        'Within the Index of Eight Core Industries (carrying 40.27% combined weight in India’s IIP), which single industry holds the highest individual weight?',
      options: ['Electricity', 'Steel', 'Refinery Products', 'Coal'],
      correctIndex: 2,
      explanation:
        'In the Index of Eight Core Industries (base 2011–12), Refinery Products carry the largest weight (28.04% within the core index), followed by Electricity (19.85%) and Steel (17.92%).',
      incorrectOptionExplanations: {
        0: 'Electricity is second-largest within the core index at 19.85%.',
        1: 'Steel ranks third within the core index at 17.92%.',
        3: 'Coal accounts for 10.33% within the eight core industries.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-aii-3',
      topicId: 'econ-agriculture-industry-infra',
      subjectId: 'economics',
      question:
        'Under the Hybrid Annuity Model (HAM) commonly used for national highway construction in India, how are construction funding and toll-collection demand risk shared?',
      options: [
        'The private developer funds 100% of the project and bears all toll-traffic risk.',
        'The Government funds 40% during construction and pays the remaining 60% in annuities while retaining toll-collection risk.',
        'The Government funds 100% upfront and collects no tolls.',
        'A brownfield operational road is leased upfront for 30 years without government capital.',
      ],
      correctIndex: 1,
      explanation:
        'HAM combines EPC (40% government construction support) and BOT-Annuity (60% private-funded, repaid via government annuities), relieving the private concessionaire of traffic/toll-revenue risk.',
      incorrectOptionExplanations: {
        0: '100% private financing with traffic risk describes BOT-Toll.',
        2: '100% upfront government funding describes EPC.',
        3: 'Upfront leasing of brownfield operational assets describes Toll-Operate-Transfer (TOT).',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-aii-4',
      topicId: 'econ-agriculture-industry-infra',
      subjectId: 'economics',
      question:
        'Under the revised MSME composite classification criteria (effective July 2020), an enterprise with ₹8 crore investment in plant and machinery and ₹40 crore annual turnover is classified as:',
      options: [
        'Micro Enterprise',
        'Small Enterprise',
        'Medium Enterprise',
        'Large Corporate Enterprise outside MSME scope',
      ],
      correctIndex: 1,
      explanation:
        'Under the July 2020 composite norms, Small Enterprises have investment <= ₹10 crore AND turnover <= ₹50 crore. Since ₹8 crore <= ₹10 crore and ₹40 crore <= ₹50 crore, the firm qualifies as a Small Enterprise.',
      incorrectOptionExplanations: {
        0: 'Micro thresholds are capped at ₹1 crore investment and ₹5 crore turnover.',
        2: 'Medium covers enterprises exceeding Small limits up to ₹50 crore investment and ₹250 crore turnover.',
        3: 'It comfortably satisfies Small Enterprise thresholds under the MSMED composite criteria.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Phase I', 'RBI Grade B ESI', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-aii-5',
      topicId: 'econ-agriculture-industry-infra',
      subjectId: 'economics',
      question:
        'Which of the following is NOT included among the Eight Core Industries of India’s Index of Industrial Production (IIP)?',
      options: ['Fertilizers', 'Cement', 'Textiles', 'Natural Gas'],
      correctIndex: 2,
      explanation:
        'The Eight Core Industries are Coal, Crude Oil, Natural Gas, Refinery Products, Fertilizers, Steel, Cement, and Electricity. Textiles—while crucial for employment and exports—is not part of the Eight Core Industries index.',
      incorrectOptionExplanations: {
        0: 'Fertilizers (2.63% weight) is one of the Eight Core Industries.',
        1: 'Cement (5.37% weight) is one of the Eight Core Industries.',
        3: 'Natural Gas (6.88% weight) is one of the Eight Core Industries.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
