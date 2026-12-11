import type { StudyTopic } from '../../types/content';

export const econPlanningReformsGrowth: StudyTopic = {
  id: 'econ-planning-reforms-growth',
  subjectId: 'economics',
  unitId: 'econ-u2',
  unitTitle: 'Monetary, Fiscal & Development Policy',
  chapterId: 'econ-c6',
  chapterTitle: 'Economic Growth, Planning, NITI Aayog & 1991 Reforms',
  title: 'Economic Growth Models, Development Indices, Five-Year Plans, NITI Aayog & 1991 LPG Reforms',
  description:
    'Comprehensive coverage of Growth vs Development, Harrod-Domar/ICOR, Solow & Endogenous Growth models, HDI/MPI/Gini indices, history of Indian Five-Year Plans, NITI Aayog vs Planning Commission, and the 1991 Balance of Payments crisis and LPG structural reforms.',
  syllabusMapping: ['upsc-gs3-econ-national-income', 'rbi-esi-growth-ni'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
  difficulty: 'intermediate',
  estimatedMinutes: 36,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'history',
      rationale:
        'Post-independence economic consolidation, the Nehru-Mahalanobis strategy, Green Revolution, and 1991 liberalization form core chapters of contemporary Indian history.',
    },
    {
      subjectId: 'governance',
      rationale:
        'NITI Aayog’s shift from centralized fund allocation to cooperative and competitive federalism reshaped Centre-State policy design.',
    },
  ],
  importantFacts: [
    'The Harrod-Domar identity relates GDP growth rate (g) directly to the savings/investment rate (s) divided by the Incremental Capital-Output Ratio (ICOR): g = s / ICOR.',
    'The First Five-Year Plan (1951–56) drew on the Harrod-Domar model prioritizing agriculture and irrigation, whereas the Second Five-Year Plan (1956–61) followed the P.C. Mahalanobis heavy-industry model.',
    'Plan Holidays operated during 1966–69 (three Annual Plans) amid the 1965 war, severe droughts, and foreign exchange stress, coinciding with the launch of the Green Revolution.',
    'NITI Aayog (National Institution for Transforming India) replaced the 65-year-old Planning Commission on 1 January 2015 via a Union Cabinet Resolution as an advisory think-tank without financial grant-making powers.',
    'India’s 1991 economic crisis saw foreign exchange reserves drop to barely two weeks of import cover, prompting IMF emergency support and the Liberalization, Privatization, and Globalization (LPG) package.',
    'The Narasimham Committee I (1991) and II (1998) anchored financial-sector liberalization—phased reduction of CRR/SLR, entry of private banks, capital adequacy (CRAR), and NPA recognition norms.',
  ],
  sections: [
    {
      id: 'prg-growth-models',
      heading: '1. Economic Growth vs Development & Classical/Modern Growth Models',
      kind: 'definitions',
      paragraphs: [
        {
          id: 'prg-p1',
          text: 'Economic Growth is a quantitative, uni-dimensional measure of sustained expansion in real GDP or real per capita output. Economic Development is a broader, normative, multi-dimensional process encompassing structural transformation (shifting labour from low-productivity agriculture to manufacturing/services), poverty reduction, equitable distribution, environmental sustainability, and expansion of human capabilities—articulated by Amartya Sen’s Capability Approach ("Development as Freedom").',
          keyPoint: true,
        },
        {
          id: 'prg-p2',
          text: 'Growth theory evolved from capital-accumulation models to innovation-driven frameworks. The Harrod-Domar Model emphasized raising savings/investment rates and lowering the Incremental Capital-Output Ratio (ICOR). The Solow-Swan Neoclassical Model introduced diminishing returns to capital, demonstrating that capital deepening alone eventually reaches a steady state; sustained long-run per-capita growth depends on Total Factor Productivity (TFP) / exogenous technological progress. Endogenous Growth Theory (Paul Romer, Robert Lucas) internalized technology via human capital, R&D spillovers, and increasing returns to knowledge.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'prg-growth-formulas',
          title: 'Core Growth Accounting & Development Formulas',
          formulas: [
            {
              name: 'Harrod-Domar / ICOR Identity',
              expression: 'g = s / ICOR,  where ICOR = Delta K / Delta Y',
              variables: 'g = real GDP growth rate, s = Investment-to-GDP ratio, ICOR = extra capital needed per unit of extra output',
              interpretation:
                'Lower ICOR implies higher capital efficiency; raising investment (s) or improving productivity (lowering ICOR) accelerates growth.',
            },
            {
              name: 'Solow Growth Accounting (Cobb-Douglas)',
              expression: 'Delta Y/Y = Delta A/A + alpha*(Delta K/K) + (1 − alpha)*(Delta L/L)',
              variables: 'A = Total Factor Productivity (TFP), K = capital, L = labour, alpha = capital income share',
              interpretation:
                'TFP ("Solow Residual") captures efficiency gains from innovation, institutions, infrastructure, and human skills beyond raw K and L.',
            },
            {
              name: 'Rule of 70 (Doubling Time)',
              expression: 'Years to Double = 70 / Annual Growth Rate (%)',
              variables: 'Approximation derived from ln(2) approx = 0.693',
              interpretation:
                'At 7% annual real GDP growth, an economy doubles in size roughly every 10 years; at 3.5%, it takes 20 years.',
            },
            {
              name: 'Gini Coefficient',
              expression: 'G = Area(A) / (Area(A) + Area(B))',
              variables: 'A = area between Line of Perfect Equality (45 deg) and Lorenz Curve; B = area under Lorenz Curve',
              interpretation:
                'Ranges from 0 (perfect equality) to 1 (complete inequality where one person holds all income).',
            },
          ],
        },
      ],
    },
    {
      id: 'prg-indices',
      heading: '2. Measuring Development: Composite Indices & Distributional Metrics',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'prg-p3',
          text: 'Because per capita GDP hides disparities in health, schooling, gender equity, and ecological resilience, multilateral agencies and NITI Aayog track composite development indices:',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'dev-indices-table',
            caption: 'Major Global & Indian Development Measurement Indices',
            headers: ['Index', 'Publisher', 'Dimensions & Indicators', 'Methodological Highlight'],
            rows: [
              [
                'Human Development Index (HDI)',
                'UNDP (Human Development Report, since 1990; Mahbub ul Haq & Amartya Sen)',
                '3 Dimensions, 4 Indicators: Health (Life expectancy at birth), Education (Mean years & Expected years of schooling), Living Standard (GNI per capita in PPP USD)',
                'Uses Geometric Mean of normalized dimension indices (since 2010) so high income cannot fully mask poor health/schooling.',
              ],
              [
                'Inequality-Adjusted HDI (IHDI)',
                'UNDP',
                'Discounts each HDI dimension for inequality across the population',
                'Under perfect equality IHDI = HDI; the percentage gap quantifies human development loss due to inequality.',
              ],
              [
                'Gender Inequality Index (GII)',
                'UNDP',
                '3 Dimensions: Reproductive Health (MMR, adolescent birth rate), Empowerment (parliament seats, secondary education), Labour Market (female LFPR)',
                'Ranges from 0 (perfect gender equality) to 1 (extreme inequality).',
              ],
              [
                'Global Multidimensional Poverty Index (MPI)',
                'UNDP & OPHI (Oxford)',
                '3 Dimensions, 10 Indicators across Health (nutrition, child mortality), Education (years of schooling, attendance), Living Standards (6 asset/utility indicators)',
                'India’s National MPI (NITI Aayog) adds 2 indicators—Maternal Health & Bank Account—making 12 indicators total.',
              ],
              [
                'SDG India Index',
                'NITI Aayog',
                'Tracks States/UTs progress across Sustainable Development Goals (excluding SDG 14 for landlocked states)',
                'Scores 0–100: Aspirant (0–49), Performer (50–64), Front Runner (65–99), Achiever (100).',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'prg-planning-history',
      heading: '3. History of Economic Planning in India (1950–2017)',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'prg-p4',
          text: 'Inspired by Soviet planning and pre-independence blueprints—including M. Visvesvaraya’s "Planned Economy for India" (1934), the National Planning Committee (1938, chaired by Jawaharlal Nehru), the Bombay Plan (1944, by industrialists), the Gandhian Plan (S.N. Agarwal), the People’s Plan (M.N. Roy), and the Sarvodaya Plan (Jayaprakash Narayan, 1950)—independent India established the Planning Commission in March 1950 as a non-constitutional, non-statutory body chaired by the Prime Minister, with the National Development Council (NDC, 1952) approving plans.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'indian-planning-timeline',
          title: 'Evolution of Indian Five-Year Plans & Institutional Architecture',
          items: [
            {
              yearOrPeriod: '1951–1956 (1st FYP)',
              event: 'Harrod-Domar Model — Agriculture & Irrigation',
              significance:
                'Focused on food self-sufficiency, refugee rehabilitation, and multipurpose river valley projects (Bhakra-Nangal, Hirakud); achieved target growth.',
            },
            {
              yearOrPeriod: '1956–1961 (2nd FYP)',
              event: 'Nehru-Mahalanobis Model & IPR 1956',
              significance:
                'Prioritized heavy/capital-goods industries (Bhilai, Durgapur, Rourkela steel plants) and public-sector "commanding heights"; triggered initial BoP/forex strain.',
            },
            {
              yearOrPeriod: '1966–1969 (Plan Holidays)',
              event: 'Three Annual Plans & Green Revolution',
              significance:
                'Deferred 4th FYP due to Indo-Pak war (1965), droughts, and 1966 rupee devaluation; launched HYV seed-fertilizer Green Revolution package.',
            },
            {
              yearOrPeriod: '1974–1979 & 1978–1980',
              event: '5th FYP ("Garibi Hatao") & Rolling Plan Interlude',
              significance:
                '5th FYP introduced Minimum Needs Programme and 20-Point Programme (terminated early in 1978); Janata Govt ran Rolling Plan (1978–80) before 6th FYP resumed.',
            },
            {
              yearOrPeriod: '1992–1997 (8th FYP)',
              event: 'Indicative Planning Post-1991 LPG Reforms',
              significance:
                'Pivoted from command-and-control physical targets toward indicative planning, private investment facilitation, and human development (Rao-Manmohan era).',
            },
            {
              yearOrPeriod: '2012–2017 (12th FYP)',
              event: 'Final Five-Year Plan ("Faster, More Inclusive & Sustainable Growth")',
              significance:
                'Marked the transition out of Five-Year Plans after NITI Aayog replaced the Planning Commission on 1 January 2015.',
            },
          ],
        },
      ],
    },
    {
      id: 'prg-niti-aayog',
      heading: '4. NITI Aayog vs Planning Commission & Cooperative Federalism',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'prg-p5',
          text: 'Constituted on 1 January 2015, NITI Aayog dismantled the centralized, top-down fund-allocation model of the Planning Commission (whose discretionary Plan Grants often overlapped with the constitutional Finance Commission under Article 280). NITI Aayog acts as the Government of India’s premier policy think-tank built on Cooperative Federalism (States as equal partners via the Governing Council) and Competitive Federalism (ranking States transparently on governance, innovation, health, water, and SDG indices).',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Structure: Chairperson (Prime Minister); Governing Council (Chief Ministers of all States/UTs with legislatures and Lt. Governors of other UTs); Regional Councils (for specific multi-state issues); Vice-Chairperson (appointed by PM); Full-Time Members, Ex-Officio Members (up to 4 Union Ministers), Special Invitees, and CEO (Secretary rank).',
        'Key Initiatives: Aspirational Districts & Aspirational Blocks Programmes, Atal Innovation Mission (AIM), SDG India Index, Composite Water Management Index, State Energy & Climate Index, National Multidimensional Poverty Index.',
        'Long-Term Vision Shift: Replaced Five-Year Plans with a 15-Year Vision, 7-Year Strategy, and 3-Year Action Agenda framework.',
      ],
    },
    {
      id: 'prg-1991-reforms',
      heading: '5. The 1991 BoP Crisis & LPG Structural Reforms',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'prg-p6',
          text: 'By mid-1991, decades of inward-looking import substitution, License-Permit-Quota Raj, inefficient loss-making PSUs, and unsustainable fiscal deficits (combined Centre-State deficit ~9–10% of GDP) collided with external shocks: the 1990–91 Gulf War oil-price spike, collapse of Soviet export markets, and dwindling NRI remittances/commercial credit. Foreign exchange reserves fell below $1.2 billion—barely enough for 2–3 weeks of essential imports—forcing India to pledge gold reserves abroad and seek IMF structural adjustment assistance.',
          keyPoint: true,
        },
        {
          id: 'prg-p7',
          text: 'The P.V. Narasimha Rao–Manmohan Singh reform package combined immediate Macroeconomic Stabilization (devaluing the rupee by ~18–20% in two tranches in July 1991, compressing fiscal deficit, tightening monetary policy) with long-term Structural Reforms across three pillars—Liberalization, Privatization, and Globalization (LPG):',
        },
      ],
      bulletPoints: [
        'Liberalization (Industrial & Financial): New Industrial Policy (July 1991) abolished industrial licensing for almost all industries (retaining only strategic/hazardous list), scrapped MRTP asset limits (later replaced by Competition Act, 2002), and implemented Narasimham Committee I (1991) banking reforms—lowering statutory pre-emptions (CRR/SLR), deregulating interest rates, permitting new private banks, and strengthening SEBI (statutory Act 1992).',
        'Privatization & Public Sector Reform: Ended public-sector monopoly reservation (shrinking reserved industries from 17 down to strategic sectors), initiated minority disinvestment and later strategic sale, introduced MoUs and operational autonomy (Navratna, Miniratna, later Maharatna status).',
        'Globalization & External Opening: Slashed peak customs tariffs dramatically, eliminated quantitative import licensing (QRs), transitioned from fixed peg via LERMS (1992) to market-determined managed float (1993), achieved Current Account Convertibility (August 1994), allowed FDI/FII inflows, and replaced the stringent FERA (1973) with FEMA (1999).',
      ],
    },
    {
      id: 'prg-challenges',
      heading: '6. Post-1991 Structural Challenges & Second/Third-Generation Reforms',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'prg-p8',
          text: 'While post-1991 reforms lifted India’s trend GDP growth from the pre-1980 ~3.5% rate to 6–8% and slashed extreme poverty, structural imbalances persist—often termed the unfinished reform agenda:',
        },
      ],
      bulletPoints: [
        'Services-Led Growth & Manufacturing Lag: Unlike East Asian tigers that shifted surplus farm labour into labour-intensive manufacturing, India leaped from agriculture toward skill-intensive services (IT, finance), leaving manufacturing stagnant around ~15–17% of GDP ("premature deindustrialization" risk).',
        'Jobless / Informal Growth & "Missing Middle": Rigid legacy factor laws incentivized firms to stay small or adopt capital-intensive automation, motivating recent reforms like Production-Linked Incentive (PLI) schemes, 4 Labour Codes, and MSME composite definition.',
        'Factor Market & Institutional Bottlenecks: Land acquisition delays, judicial contract-enforcement backlogs, power DISCOM deficits, and R&D spending (~0.6–0.7% of GDP) constrain productivity.',
        'Middle-Income Trap Risk & Inequality: Sustaining high growth toward developed status requires lifting female labour participation, foundational learning outcomes, and green energy transition.',
      ],
    },
    {
      id: 'prg-summary',
      heading: '7. Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'prg-p9',
          text: 'Connect analytical growth theory with Indian institutional history for high-scoring Prelims and Mains/ESI answers:',
        },
      ],
      bulletPoints: [
        'Growth = quantitative GDP rise; Development = structural shift + equity + Sen’s Capabilities.',
        'Harrod-Domar (g = s/ICOR) -> 1st FYP; Mahalanobis heavy industry -> 2nd FYP; Indicative planning -> 8th FYP.',
        'NITI Aayog (1 Jan 2015) = advisory think-tank, NO fund allocation power (Finance Ministry + Finance Commission handle transfers).',
        '1991 Reforms = Stabilization (devaluation, fiscal tightening, IMF bridge) + Structural LPG (delicensing, FEMA 1999, SEBI 1992, Narasimham banking reforms, tariff cuts).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-prg-ncert',
      title: 'Indian Economic Development (Class XI)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 2–3: Indian Economy 1950–1990; Liberalisation, Privatisation and Globalisation',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-prg-niti',
      title: 'NITI Aayog Constitution, Objectives & SDG India Index Methodology',
      institution: 'NITI Aayog, Government of India',
      chapterOrDocument: 'Cabinet Resolution (1 January 2015) & Strategy for New India',
      url: 'https://www.niti.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-prg-undp',
      title: 'Human Development Report — Technical Notes (HDI, IHDI, GII, MPI)',
      institution: 'United Nations Development Programme (UNDP)',
      chapterOrDocument: 'Composite Indices Calculation Methodology',
      url: 'https://hdr.undp.org/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-econ-prg-1',
      topicId: 'econ-planning-reforms-growth',
      subjectId: 'economics',
      question:
        'If an economy has a gross investment rate of 32% of GDP and an Incremental Capital-Output Ratio (ICOR) of 4, what real GDP growth rate does the Harrod-Domar framework predict?',
      options: ['4%', '8%', '12.8%', '28%'],
      correctIndex: 1,
      explanation:
        'Under the Harrod-Domar growth identity, g = s / ICOR = 32% / 4 = 8% annual GDP growth.',
      incorrectOptionExplanations: {
        0: '4 is the ICOR (capital-output ratio), not the resulting GDP growth rate.',
        2: '12.8% comes from incorrectly multiplying 32% by 0.4 instead of dividing by 4.',
        3: '28% is obtained by subtracting 4 from 32, which is mathematically invalid.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-prg-2',
      topicId: 'econ-planning-reforms-growth',
      subjectId: 'economics',
      question:
        'Which of the following accurately distinguishes NITI Aayog from the erstwhile Planning Commission?',
      options: [
        'NITI Aayog is a constitutional body established under Article 280, whereas the Planning Commission was statutory.',
        'NITI Aayog does NOT have powers to allocate financial grants to Ministries and State Governments, functioning instead as an advisory think-tank.',
        'State Chief Ministers were excluded from NITI Aayog’s Governing Council.',
        'NITI Aayog continues to formulate binding Five-Year Plans for public sector outlays.',
      ],
      correctIndex: 1,
      explanation:
        'Unlike the Planning Commission—which allocated discretionary Plan grants to States and Ministries—NITI Aayog has no financial allocation mandate and serves as a cooperative federalism policy think-tank.',
      incorrectOptionExplanations: {
        0: 'Both NITI Aayog and the Planning Commission were created via Union Cabinet Resolutions (extra-constitutional, non-statutory); Article 280 governs the Finance Commission.',
        2: 'All State Chief Ministers and UT Chief Ministers/Lt. Governors sit on NITI Aayog’s Governing Council.',
        3: 'Five-Year Plans ended with the 12th FYP (2012–17), replaced by Vision/Strategy/Action Agenda documents.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-prg-3',
      topicId: 'econ-planning-reforms-growth',
      subjectId: 'economics',
      question:
        'Since 2010, why does the UNDP compute the Human Development Index (HDI) using the Geometric Mean rather than the Arithmetic Mean across its three dimensions?',
      options: [
        'To ensure that high income can completely compensate for poor health or education outcomes',
        'To reduce substitutability across dimensions so that poor performance in any one dimension lowers the overall score more noticeably',
        'To eliminate Purchasing Power Parity adjustments from GNI per capita',
        'To exclude expected years of schooling from the education index',
      ],
      correctIndex: 1,
      explanation:
        'An arithmetic mean assumes perfect substitutability between income, health, and education. Switching to the geometric mean penalizes unbalanced development so high GNI cannot fully mask deficits in longevity or schooling.',
      incorrectOptionExplanations: {
        0: 'Perfect compensation is a flaw of the arithmetic mean, which the geometric mean corrects.',
        2: 'HDI continues to express GNI per capita in PPP USD.',
        3: 'HDI still includes both mean years of schooling and expected years of schooling.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-prg-4',
      topicId: 'econ-planning-reforms-growth',
      subjectId: 'economics',
      question:
        'Which of the following pairs of Five-Year Plans and their underlying growth strategies is CORRECTLY matched?',
      options: [
        'First Five-Year Plan — P.C. Mahalanobis Heavy Industry Strategy',
        'Second Five-Year Plan — P.C. Mahalanobis Capital-Goods & Heavy Industry Model',
        'Eighth Five-Year Plan — Rigid Soviet Command Planning and License Expansion',
        'Fifth Five-Year Plan — Complete Privatization of Public Sector Enterprises',
      ],
      correctIndex: 1,
      explanation:
        'The Second Five-Year Plan (1956–61) was anchored by the P.C. Mahalanobis two-sector/four-sector model prioritizing heavy and basic industries alongside the Industrial Policy Resolution of 1956.',
      incorrectOptionExplanations: {
        0: 'The First FYP (1951–56) followed the Harrod-Domar framework emphasizing agriculture and irrigation.',
        2: 'The Eighth FYP (1992–97) introduced indicative planning post-1991 liberalization, moving away from command planning.',
        3: 'The Fifth FYP (1974–79) emphasized poverty alleviation ("Garibi Hatao") and self-reliance, not privatization.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-prg-5',
      topicId: 'econ-planning-reforms-growth',
      subjectId: 'economics',
      question:
        'In the Solow-Swan Neoclassical Growth Model, sustained long-run growth in per capita output at the steady state is driven primarily by:',
      options: [
        'Continuous increases in the physical capital-to-labour ratio without technological change',
        'Exogenous technological progress / Total Factor Productivity (TFP)',
        'Rapid population growth raising the labour force growth rate',
        'Restricting international trade and financial intermediation',
      ],
      correctIndex: 1,
      explanation:
        'Because physical capital exhibits diminishing marginal returns, capital deepening alone eventually stops raising per-capita output at the steady state. Long-run per-capita growth requires sustained Total Factor Productivity (TFP) / technological progress.',
      incorrectOptionExplanations: {
        0: 'Diminishing returns to capital mean pure capital accumulation hits a steady state where depreciation offsets new investment.',
        2: 'Faster population growth spreads capital thinner across workers, lowering steady-state capital per worker and per-capita output.',
        3: 'Trade restrictions and financial repression typically reduce efficiency and TFP.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B ESI', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
