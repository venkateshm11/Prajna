import type { StudyTopic } from '../../types/content';

export const econFiscalPolicyBudget: StudyTopic = {
  id: 'econ-fiscal-policy-budget',
  subjectId: 'economics',
  unitId: 'econ-u2',
  unitTitle: 'Monetary, Fiscal & Development Policy',
  chapterId: 'econ-c5',
  chapterTitle: 'Fiscal Policy, Union Budget, Taxation & FRBM',
  title: 'Fiscal Policy, Union Budget, Taxation, GST, Deficits & FRBM Framework',
  description:
    'Complete reference on constitutional budget provisions (Articles 110–117, 265–267), Revenue vs Capital accounts, deficit formulas, fiscal multiplier and crowding-out, GST and Finance Commission devolution, FRBM Act 2003, N.K. Singh Committee (2017), and off-budget borrowing.',
  syllabusMapping: ['upsc-gs3-econ-fiscal', 'rbi-p1-ga-monetary', 'rbi-esi-monetary-fiscal'],
  examTags: [
    'UPSC Prelims',
    'UPSC Mains GS III',
    'RBI Grade B Phase I',
    'RBI Grade B ESI',
    'SBI PO',
    'IBPS PO',
    'IBPS RRB PO',
  ],
  difficulty: 'intermediate',
  estimatedMinutes: 38,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'polity',
      rationale:
        'Budget enactment intertwines with Money Bills (Art 110), Demands for Grants, Cut Motions, Parliamentary Funds (Arts 266–267), and Article 280 Finance Commission.',
    },
    {
      subjectId: 'finance',
      rationale:
        'Central and State fiscal deficits drive sovereign G-Sec and SDL issuance, shaping bond market yields and bank SLR portfolios.',
    },
  ],
  importantFacts: [
    'Article 112 of the Constitution terms the Union Budget the "Annual Financial Statement" laid before both Houses of Parliament (for States, Article 202 applies).',
    'Article 265 mandates that no tax shall be levied or collected except by authority of law; Article 266(1) establishes the Consolidated Fund of India, Article 266(2) the Public Account, and Article 267 the Contingency Fund.',
    'Capital Receipts either create a debt liability (G-Secs, T-Bills, small savings) or reduce financial assets (disinvestment proceeds, loan recoveries).',
    'Primary Deficit = Fiscal Deficit − Interest Payments, isolating current-year fiscal stance from legacy debt-service obligations.',
    'The FRBM Act, 2003 (effective July 2004) prohibited primary RBI subscription to Central Government securities from April 2006 (ending automatic deficit monetization except in exceptional circumstances).',
    'The N.K. Singh FRBM Review Committee (2017) recommended a combined Debt-to-GDP anchor of 60% (40% Centre, 20% States) and an escape clause capped at 0.5% of GDP.',
    'The 101st Constitutional Amendment Act, 2016 introduced GST and established the federal GST Council under Article 279A.',
  ],
  sections: [
    {
      id: 'fp-constitutional',
      heading: '1. Constitutional Architecture of Budgeting & Public Funds',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'fp-p1',
          text: 'Fiscal policy encompasses government decisions on taxation, public expenditure, subsidies, and public debt to stabilize business cycles (counter-cyclical policy), allocate resources toward public goods, and promote equity. In India, parliamentary control over the public purse rests on strict constitutional safeguards.',
          keyPoint: true,
        },
        {
          id: 'fp-p2',
          text: 'Under Article 112, the Annual Financial Statement distinguishes expenditure "charged" upon the Consolidated Fund of India (non-votable to protect institutional independence—emoluments of President, Supreme Court judges, CAG, UPSC, and debt servicing—though open to discussion) from "voted" expenditure presented as Demands for Grants (Article 113, voted exclusively in Lok Sabha, where MPs may move Policy, Economy, or Token Cut Motions). No money can be withdrawn from the Consolidated Fund of India without an Appropriation Act (Article 114).',
        },
      ],
      bulletPoints: [
        'Three Public Funds: Consolidated Fund of India (Art 266(1) — all revenues, loans raised, loan recoveries; requires parliamentary appropriation); Public Account of India (Art 266(2) — provident funds, small savings, postal deposits held as banker/trustee; executive withdrawal without parliamentary vote); Contingency Fund of India (Art 267 — imprest at President’s disposal for unforeseen urgent expenditure, subsequently recouped by Parliament).',
        '2017–18 Budget Reforms: Merger of the separate Railway Budget (separated in 1924 via Acworth Committee) into the General Union Budget; advancement of Budget presentation from last working day of February to 1 February (to enable funds flow from 1 April without routine Vote on Account); abolition of the artificial Plan vs Non-Plan expenditure distinction in favour of Revenue vs Capital classification.',
      ],
    },
    {
      id: 'fp-accounts',
      heading: '2. Revenue vs Capital Accounts & Modern Budgeting Formats',
      kind: 'classification',
      paragraphs: [
        {
          id: 'fp-p3',
          text: 'Every receipt and expenditure in the Union Budget is classified into either the Revenue Account (current, recurring flows that do not alter asset/liability balance sheets) or the Capital Account (flows that create or liquidate assets or liabilities). Evaluating fiscal quality requires examining Capital Expenditure (Capex)—which yields higher long-term growth multipliers—versus Revenue Expenditure.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'budget-accounts-table',
            caption: 'Revenue Account vs Capital Account in Government Budgeting',
            headers: ['Account Component', 'Balance-Sheet Criterion', 'Concrete Budget Examples'],
            rows: [
              [
                'Revenue Receipts',
                'Neither creates a repayment liability nor reduces financial assets; recurring.',
                'Tax Revenue (Income Tax, Corporate Tax, CGST, Customs, Union Excise) + Non-Tax Revenue (RBI surplus transfer, PSU dividends, interest receipts, spectrum fees).',
              ],
              [
                'Revenue Expenditure',
                'Does not create physical/financial assets or reduce liabilities.',
                'Salaries, pensions, interest payments, subsidies (food, fertilizer, LPG), routine defence upkeep, revenue grants to states.',
              ],
              [
                'Capital Receipts',
                'Either creates a debt liability OR reduces government assets.',
                'Debt-creating: Market borrowings (G-Secs), T-Bills, external loans, small savings; Non-Debt: Disinvestment/privatization proceeds, recovery of loans.',
              ],
              [
                'Capital Expenditure',
                'Creates long-term physical/financial assets OR reduces debt liabilities.',
                'Highways, railways, ports, defence equipment, PSU equity infusion, capital loans to States (e.g., 50-year interest-free capex loans).',
              ],
            ],
          },
        },
      ],
      subtopics: [
        {
          id: 'fp-budget-types',
          heading: 'Types of Budgeting Practices',
          paragraphs: [
            {
              id: 'fp-p3a',
              text: 'Beyond traditional line-item input budgeting, public finance employs specialized budgeting frameworks:',
            },
          ],
          bulletPoints: [
            'Zero-Based Budgeting (ZBB): Every expenditure item must be justified from scratch each cycle rather than incrementally updating the previous year’s baseline.',
            'Outcome / Performance Budgeting: Links financial outlays directly to measurable physical outputs and socio-economic outcomes (Union Budget integrates an Outcome Budget framework).',
            'Gender Budgeting: Tracks allocations specifically benefiting women and girls (Part A: 100% women-specific schemes; Part B: 30–99% allocation schemes) via the Gender Budget Statement.',
          ],
        },
      ],
    },
    {
      id: 'fp-deficits',
      heading: '3. Deficit Metrics, Fiscal Multipliers & Debt Sustainability',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'fp-p4',
          text: 'Fiscal sustainability hinges on both the size and composition of deficits. When Revenue Deficit is high, the government is borrowing merely to fund current consumption ("dissaving"). By contrast, borrowing for productive Capex raises future GDP growth and tax capacity. Under standard Keynesian macroeconomics, the Government Expenditure Multiplier exceeds the Tax Multiplier in magnitude because part of any tax cut is saved rather than spent.',
          keyPoint: true,
        },
        {
          id: 'fp-p5',
          text: 'Fiscal policy interacts directly with private investment: excessive government borrowing in a near-full-employment economy can drive up G-Sec yields and interest rates, "crowding out" private capex. Conversely, during demand slumps, public infrastructure investment can "crowd in" private investment by lifting demand and lowering logistics costs. Under Ricardian Equivalence, strictly forward-looking households save tax cuts today anticipating higher taxes tomorrow, neutralizing debt-financed fiscal stimulus—though liquidity constraints limit its full operation in India.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'fp-formulas',
          title: 'Key Government Deficit, Multiplier & Debt Sustainability Formulas',
          formulas: [
            {
              name: 'Revenue Deficit (RD) & Effective Revenue Deficit (ERD)',
              expression: 'RD = Revenue Expenditure − Revenue Receipts;  ERD = RD − Grants for Creation of Capital Assets',
              variables: 'ERD introduced in Union Budget 2011–12',
              interpretation:
                'RD measures government dissaving; ERD adjusts for central capital grants transferred to states/UTs.',
            },
            {
              name: 'Fiscal Deficit (FD)',
              expression: 'FD = Total Expenditure − (Revenue Receipts + Non-Debt Capital Receipts)',
              variables: 'Non-debt capital receipts = disinvestment + loan recoveries',
              interpretation:
                'Equals total net borrowing requirement of the government from domestic and external sources.',
            },
            {
              name: 'Primary Deficit (PD)',
              expression: 'PD = Fiscal Deficit − Interest Payments',
              variables: 'Interest payments reflect servicing of accumulated historical debt',
              interpretation:
                'A zero Primary Deficit means new borrowing is used solely to pay interest on past debt, not current non-interest spending.',
            },
            {
              name: 'Domar Debt Sustainability Condition & Multipliers',
              expression: 'Debt-GDP stabilizes when Primary Balance >= (r − g) * d;  k_G = 1 / (1 − MPC)',
              variables: 'r = real interest rate, g = real GDP growth rate, d = debt/GDP, k_G = spending multiplier',
              interpretation:
                'When nominal/real growth (g) exceeds cost of borrowing (r), debt-to-GDP declines even with modest primary deficits.',
            },
          ],
        },
      ],
    },
    {
      id: 'fp-taxation-gst',
      heading: '4. Taxation Principles, GST Architecture & Finance Commission',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'fp-p6',
          text: 'Taxes are compulsory unrequited payments split into Direct Taxes (impact and incidence on the same entity—Personal Income Tax, Corporate Tax, Capital Gains Tax; generally progressive) and Indirect Taxes (burden shifted forward onto consumers—GST, Customs, Excise on fuel/alcohol; often regressive unless necessities are exempted). Tax Buoyancy measures total percentage change in tax revenue (including discretionary rate/base changes) per 1% GDP growth, whereas Tax Elasticity strips out discretionary policy changes to measure automatic revenue responsiveness.',
        },
        {
          id: 'fp-p7',
          text: 'Implemented on 1 July 2017 via the 101st Constitutional Amendment Act (2016), the Goods and Services Tax (GST) unified fragmented central and state indirect taxes into a destination-based value-added tax allowing seamless Input Tax Credit (ITC) across supply chains. Petroleum crude, high-speed diesel, petrol, ATF, natural gas, and alcohol for human consumption remain outside GST currently.',
        },
      ],
      bulletPoints: [
        'GST Council (Article 279A): Federal body chaired by the Union Finance Minister with Union MoS (Finance) and State Finance/Taxation Ministers; Centre holds one-third voting weight and States collectively hold two-thirds, with decisions requiring a three-fourths majority.',
        'GST Components: CGST (Centre) + SGST/UTGST (States/UTs) on intra-state supplies; IGST (collected by Centre and apportioned to destination State) on inter-state supplies and imports.',
        'Laffer Curve & Inverted Duty Structure: The Laffer Curve posits an optimal tax rate beyond which excessive rates reduce total revenue via evasion and disincentivized work; Inverted Duty Structure occurs when inputs attract a higher GST rate than the finished output, blocking ITC refunds and hurting domestic manufacturing.',
        'Finance Commission (Article 280): Quasi-judicial constitutional body appointed every 5 years to recommend vertical devolution (share of States in divisible central tax pool—41% under 15th FC after adjusting 1% for J&K/Ladakh UTs) and horizontal devolution across States, plus grants-in-aid.',
      ],
    },
    {
      id: 'fp-frbm',
      heading: '5. FRBM Act, 2003 & N.K. Singh Committee Reforms',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'fp-p8',
          text: 'Enacted in August 2003 (effective July 2004), the Fiscal Responsibility and Budget Management (FRBM) Act institutionalized rule-based fiscal discipline—mandating annual presentation of the Medium-Term Fiscal Policy Statement, Fiscal Policy Strategy Statement, and Macroeconomic Framework Statement alongside the Budget.',
          keyPoint: true,
        },
        {
          id: 'fp-p9',
          text: 'Crucially, Section 5 of the FRBM Act barred the RBI from subscribing to primary issues of Central Government securities from April 2006 (except on grounds of national security/calamity or exceptional market disruption), cleanly separating debt monetization from monetary policy. The N.K. Singh FRBM Review Committee (2017, enacted via Finance Act 2018 amendments) pivoted from rigid annual deficit rules to a medium-term Debt-to-GDP anchor of 60% (40% Centre, 20% States), retained Fiscal Deficit as the operational target, eliminated the statutory Revenue Deficit elimination target, and introduced a 0.5% GDP Escape Clause for severe output shocks, structural reforms, war, or agricultural collapse.',
        },
      ],
    },
    {
      id: 'fp-challenges',
      heading: '6. Fiscal Challenges: Off-Budget Borrowing, Cesses & Quality of Spending',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'fp-p10',
          text: 'Fiscal transparency and federal equity remain central policy debates in India:',
        },
      ],
      bulletPoints: [
        'Off-Budget / Extra-Budgetary Resources (EBR): Routing sovereign-serviced borrowings through PSUs (historically FCI food subsidy arrears or NHAI/IRFC bonds) understates headline fiscal deficit—addressed significantly since FY2021–22 by bringing FCI food-subsidy loans onto the Union Budget.',
        'Non-Shareable Cesses & Surcharges: Under Article 270, cesses and surcharges go exclusively to the Centre outside the divisible pool shared with States, creating vertical fiscal friction.',
        'Subsidy Rationalization vs Targeted DBT: Reorienting untargeted price subsidies (fertilizer, power) toward Aadhaar-linked Direct Benefit Transfer (DBT) and productive capital infrastructure.',
        'Sub-National Fiscal Stress: State DISCOM losses, old pension liabilities, and unconditional cash transfers risk crowding out state-level health, education, and capex.',
      ],
    },
    {
      id: 'fp-summary',
      heading: '7. Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'fp-p11',
          text: 'Review these high-yield constitutional Articles, deficit equations, and committee benchmarks before every exam:',
        },
      ],
      bulletPoints: [
        'Articles: 110 (Money Bill), 112 (Annual Financial Statement), 114 (Appropriation), 265 (Tax authority), 266 (CFI & Public Account), 267 (Contingency Fund), 279A (GST Council), 280 (Finance Commission).',
        'Disinvestment = Non-Debt Capital Receipt; RBI Dividend = Revenue (Non-Tax) Receipt.',
        'Primary Deficit = Fiscal Deficit − Interest Payments.',
        'N.K. Singh Committee = 60% General Govt Debt/GDP anchor (40% Centre + 20% States) + 0.5% GDP Escape Clause.',
        '101st Amendment = GST (destination-based indirect tax; 1/3 Centre + 2/3 States voting weight in GST Council; 3/4 majority required).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-fp-ncert',
      title: 'Introductory Macroeconomics (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapter 5: Government Budget and the Economy',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-fp-dea',
      title: 'Report of the FRBM Review Committee (N.K. Singh Committee)',
      institution: 'Department of Economic Affairs, Ministry of Finance, Government of India',
      chapterOrDocument: 'Volume I: Responsible Growth — A Debt and Fiscal Framework for 21st Century India (2017)',
      url: 'https://dea.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-fp-budget',
      title: 'Union Budget Documents & FRBM Statements',
      institution: 'Ministry of Finance, Government of India',
      chapterOrDocument: 'Budget at a Glance, Receipt Budget & Medium-Term Fiscal Policy Statement',
      url: 'https://www.indiabudget.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-econ-fp-1',
      topicId: 'econ-fiscal-policy-budget',
      subjectId: 'economics',
      question:
        'If a country’s Primary Deficit is zero, what does this imply about its fiscal position?',
      options: [
        'Total government revenue equals total government expenditure.',
        'The government’s borrowing requirement is exactly equal to its interest payments on past debt.',
        'Revenue receipts exceed capital expenditure.',
        'Public debt has fallen to zero.',
      ],
      correctIndex: 1,
      explanation:
        'Since Primary Deficit = Fiscal Deficit − Interest Payments, a zero Primary Deficit means Fiscal Deficit equals Interest Payments—meaning all new borrowing goes strictly toward servicing past debt.',
      incorrectOptionExplanations: {
        0: 'Total revenue equaling total expenditure implies zero Fiscal Deficit, not merely zero Primary Deficit.',
        2: 'Primary Deficit compares Fiscal Deficit with interest payments, not Revenue Receipts with Capital Expenditure.',
        3: 'If interest payments are positive, accumulated public debt must also be positive.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-fp-2',
      topicId: 'econ-fiscal-policy-budget',
      subjectId: 'economics',
      question:
        'Which of the following is classified as a Non-Debt Capital Receipt in the Union Budget?',
      options: [
        'Dividends received from Public Sector Banks',
        'Goods and Services Tax (GST) collections',
        'Proceeds from disinvestment of equity in a Public Sector Undertaking',
        'Issuance of 10-year dated Government Securities',
      ],
      correctIndex: 2,
      explanation:
        'Disinvestment proceeds reduce government financial assets without creating a repayment obligation, making them Non-Debt Capital Receipts. Dividends and GST are Revenue Receipts, while G-Secs are Debt-creating Capital Receipts.',
      incorrectOptionExplanations: {
        0: 'PSU/PSB dividends are recurring Non-Tax Revenue Receipts.',
        1: 'GST is a Tax Revenue Receipt.',
        3: 'Dated Government Securities create future repayment liabilities and are Debt-creating Capital Receipts.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'SBI PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-fp-3',
      topicId: 'econ-fiscal-policy-budget',
      subjectId: 'economics',
      question:
        'Which committee recommended shifting India’s fiscal anchor to a combined Debt-to-GDP ratio of 60% (40% Centre and 20% States) alongside an escape clause?',
      options: [
        'Urjit Patel Committee',
        'N.K. Singh FRBM Review Committee',
        'Narasimham Committee II',
        'Vijay Kelkar Task Force on Indirect Taxes',
      ],
      correctIndex: 1,
      explanation:
        'The FRBM Review Committee chaired by N.K. Singh (submitted 2017) proposed a 60% general government debt-to-GDP anchor and a 0.5% GDP escape clause for structural reforms, war, or severe output shocks.',
      incorrectOptionExplanations: {
        0: 'The Urjit Patel Committee (2014) recommended Flexible Inflation Targeting and the MPC for RBI monetary policy.',
        2: 'Narasimham Committee II (1998) focused on banking sector reforms, CRAR, and LAF.',
        3: 'The Vijay Kelkar Task Force (2002) focused on direct/indirect tax reforms and GST blueprint.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-fp-4',
      topicId: 'econ-fiscal-policy-budget',
      subjectId: 'economics',
      question:
        'Under Article 112 of the Constitution of India, expenditure "charged" upon the Consolidated Fund of India is:',
      options: [
        'Submitted to the vote of the Lok Sabha and can be reduced by Cut Motions',
        'Not submitted to the vote of Parliament, though it can be discussed in either House',
        'Operated solely by the RBI Governor without Parliamentary disclosure',
        'Excluded from the Annual Financial Statement',
      ],
      correctIndex: 1,
      explanation:
        'Charged expenditure (such as salaries of the President, Supreme Court judges, CAG, and debt service charges) is non-votable in Parliament to safeguard institutional independence, though it may be discussed.',
      incorrectOptionExplanations: {
        0: 'Cut Motions and Lok Sabha voting apply only to "voted" Demands for Grants under Article 113, not charged expenditure.',
        2: 'Charged expenditure is part of the Union Budget presented to Parliament and audited by the CAG.',
        3: 'Article 112 explicitly requires the Annual Financial Statement to show charged expenditure separately from voted expenditure.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III', 'IBPS PO'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-fp-5',
      topicId: 'econ-fiscal-policy-budget',
      subjectId: 'economics',
      question:
        'Under Article 279A of the Constitution of India, what voting rule governs decisions taken by the Goods and Services Tax (GST) Council?',
      options: [
        'Simple majority with the Union Finance Minister holding 50% weightage',
        'Three-fourths majority of weighted votes, where the Central Government holds one-third weightage and all State Governments together hold two-thirds weightage',
        'Two-thirds majority of members present and voting, with one-member-one-vote parity',
        'Unanimous consent of all States and Union Territories',
      ],
      correctIndex: 1,
      explanation:
        'Article 279A(9) stipulates that every decision of the GST Council requires a majority of not less than three-fourths of the weighted votes of members present and voting, with the Central Government vote carrying 1/3 weight and State Governments combined carrying 2/3 weight.',
      incorrectOptionExplanations: {
        0: 'The Centre holds 1/3 (33.33%) weight, not 50%, ensuring neither Centre nor States can pass decisions unilaterally.',
        2: 'Votes are weighted between Centre and States rather than equal one-vote-per-member.',
        3: 'Although the Council operates largely by consensus in practice, the constitutional voting threshold is 3/4 weighted majority, not unanimity.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
