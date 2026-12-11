import type { StudyTopic } from '../../types/content';

export const econBasicMicroeconomics: StudyTopic = {
  id: 'econ-basic-microeconomics',
  subjectId: 'economics',
  unitId: 'econ-u1',
  unitTitle: 'Foundations, National Income & Inflation',
  chapterId: 'econ-c1',
  chapterTitle: 'Basic Economic Concepts & Microeconomics',
  title: 'Basic Economic Concepts, Microeconomics, Market Structures & Market Failure',
  description:
    'Comprehensive foundation in scarcity, opportunity cost, PPF, cardinal and ordinal consumer theory, demand-supply elasticity, price controls, production and cost curves, market structures, and market failure (public goods, externalities, asymmetric information).',
  syllabusMapping: ['upsc-gs3-econ-national-income'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
  difficulty: 'foundation',
  estimatedMinutes: 35,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  crossSubjectConnections: [
    {
      subjectId: 'finance',
      rationale:
        'Asymmetric information (adverse selection and moral hazard) underpins banking regulation, credit rationing, and insurance markets.',
    },
    {
      subjectId: 'governance',
      rationale:
        'Public goods, externalities, and merit goods provide the economic rationale for state intervention, taxation, and subsidy design.',
    },
  ],
  importantFacts: [
    'Scarcity arises because human wants are unlimited while productive resources (land, labour, capital, entrepreneurship) have alternative uses and finite availability.',
    'The Production Possibility Frontier (PPF) is concave to the origin because of increasing Marginal Opportunity Cost (MOC) as resources are shifted between goods.',
    'Consumer equilibrium under ordinal utility occurs where the Marginal Rate of Substitution (MRS) equals the price ratio (Px / Py) and the indifference curve is convex to the origin.',
    'Giffen goods are a rare subset of inferior goods with a positive price-demand relationship because a strong negative income effect outweighs the substitution effect.',
    'In the short run, the Marginal Cost (MC) curve intersects both the Average Variable Cost (AVC) and Average Total Cost (AC) curves from below at their respective minimum points.',
    'Public goods are defined by two joint properties—non-rivalry in consumption and non-excludability—which trigger the free-rider problem and private under-provision.',
  ],
  sections: [
    {
      id: 'micro-foundations',
      heading: '1. Central Economic Problems, Opportunity Cost & the PPF',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'micro-p1',
          text: 'Economics studies how societies allocate scarce resources with alternative uses across competing ends. Microeconomics examines decision-making by individual economic agents—households, firms, and specific product or factor markets—while Macroeconomics analyzes economy-wide aggregates such as national output, inflation, employment, and the balance of payments.',
          keyPoint: true,
        },
        {
          id: 'micro-p2',
          text: 'Every economy confronts three central problems arising from scarcity: (1) What to produce and in what quantities (allocation between consumption goods and capital goods, or private vs public goods); (2) How to produce (choice between labour-intensive and capital-intensive techniques); and (3) For whom to produce (functional and personal distribution of income among factors of production).',
        },
        {
          id: 'micro-p3',
          text: 'Positive economics describes verifiable cause-and-effect relationships ("what is"), whereas normative economics involves value judgments ("what ought to be"). Economic systems resolve resource allocation differently: a Market (Capitalist) economy relies on the price mechanism; a Centrally Planned (Socialist) economy relies on state planning; and a Mixed economy—such as India—combines market price signals with public regulation and welfare provisioning.',
        },
      ],
      bulletPoints: [
        'Opportunity Cost: The value of the next best alternative forgone when choosing one option over another; it includes both explicit monetary outlays and implicit (imputed) factor costs.',
        'Production Possibility Frontier (PPF): The locus of maximum output combinations of two goods an economy can produce with given resources and technology under full efficiency.',
        'Points inside the PPF denote underutilization or unemployment of resources; points on the frontier denote productive efficiency; points outside are unattainable without technological progress or factor expansion.',
        'Concavity of the PPF reflects increasing Marginal Opportunity Cost (Marginal Rate of Transformation), because factors are not equally suited to producing both goods.',
      ],
      callout: {
        title: 'Exam Distinction: Sunk Cost vs Opportunity Cost',
        body: 'Sunk costs are past expenditures already incurred and irrecoverable (e.g., non-refundable R&D outlay); rational marginal decision-making ignores sunk costs and compares only marginal benefit against marginal opportunity cost.',
        variant: 'concept',
      },
    },
    {
      id: 'micro-consumer-theory',
      heading: '2. Consumer Behaviour: Cardinal Utility vs Ordinal Indifference Curves',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'micro-p4',
          text: 'Consumer theory explains how rational households maximize satisfaction subject to a budget constraint. Under the Marshallian Cardinal Utility approach, utility is assumed measurable in "utils". The Law of Diminishing Marginal Utility states that as successive units of a good are consumed ceteris paribus, the Marginal Utility (MU) derived from each additional unit falls—resolving Adam Smith’s Diamond-Water Paradox (water has high Total Utility but low MU due to abundance, whereas diamonds have high MU due to scarcity).',
        },
        {
          id: 'micro-p5',
          text: 'Under the Hicks-Allen Ordinal Utility approach, consumers only rank bundles without assigning numerical utils. An Indifference Curve (IC) plots combinations of two goods yielding equal satisfaction. Consumer equilibrium occurs at the tangency between the downward-sloping Budget Line and the highest attainable Indifference Curve, where the Marginal Rate of Substitution equals the relative price ratio.',
          keyPoint: true,
        },
      ],
      subtopics: [
        {
          id: 'micro-ic-properties',
          heading: 'Core Properties of Standard Indifference Curves',
          paragraphs: [
            {
              id: 'micro-p5a',
              text: 'Standard convex preferences exhibit four geometric properties that are frequently tested in conceptual MCQs:',
            },
          ],
          bulletPoints: [
            'Downward sloping (negative slope): Consuming more of Good X requires giving up some Good Y to keep total utility constant (monotonic preferences).',
            'Convex to the origin: Reflects Diminishing Marginal Rate of Substitution (MRSxy)—the consumer is willing to give up progressively fewer units of Y for each additional unit of X.',
            'Higher IC represents higher utility: Bundles on an upper-right IC strictly dominate bundles on a lower IC.',
            'Two ICs can never intersect: Intersection would violate transitivity and monotonicity of preferences.',
          ],
        },
      ],
    },
    {
      id: 'micro-demand-supply',
      heading: '3. Demand, Supply, Elasticity & Government Price Controls',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'micro-p6',
          text: 'The Law of Demand states an inverse relationship between a good’s own price and quantity demanded, ceteris paribus, driven by the Substitution Effect (cheaper good replaces relatively costlier substitutes) and the Income Effect (lower price raises real purchasing power). A change in own price causes movement along the demand curve (expansion/contraction), whereas changes in income, tastes, prices of related goods, or expectations shift the entire demand curve.',
        },
        {
          id: 'micro-p7',
          text: 'Exceptions to the Law of Demand include Giffen goods (strongly inferior staple goods where higher price shrinks real income so severely that households cut costlier foods and buy more of the staple) and Veblen goods (status/conspicuous consumption goods where higher price signals prestige). Note that every Giffen good is an inferior good, but not every inferior good is a Giffen good.',
        },
        {
          id: 'micro-p8',
          text: 'Government intervention in competitive markets alters equilibrium quantities. A binding Price Ceiling set below equilibrium (e.g., rent control or essential medicine caps) creates excess demand (shortage) and risks black marketing unless paired with rationing. A binding Price Floor set above equilibrium (e.g., Minimum Support Price or statutory minimum wage) creates excess supply (surplus) that requires state procurement or absorption.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'micro-elasticity-formulas',
          title: 'Key Microeconomic Formulas: Consumer Equilibrium, Elasticity & Cost',
          formulas: [
            {
              name: 'Price Elasticity of Demand (ep)',
              expression: 'ep = (% change in Qd) / (% change in P) = (dQ / dP) * (P / Q)',
              variables: 'Qd = quantity demanded, P = price of the good',
              interpretation:
                '|ep| > 1: Elastic; |ep| = 1: Unitary elastic; |ep| < 1: Inelastic; |ep| = 0: Perfectly inelastic (vertical); |ep| = infinity: Perfectly elastic (horizontal).',
            },
            {
              name: 'Cross-Price Elasticity (ec)',
              expression: 'ec = (% change in Qx) / (% change in Py)',
              variables: 'Qx = demand for good X, Py = price of related good Y',
              interpretation:
                'ec > 0 indicates Substitutes (tea and coffee); ec < 0 indicates Complements (cars and fuel); ec = 0 indicates unrelated goods.',
            },
            {
              name: 'Income Elasticity of Demand (ey)',
              expression: 'ey = (% change in Q) / (% change in Income Y)',
              variables: 'Q = quantity demanded, Y = consumer income',
              interpretation:
                'ey < 0: Inferior good; 0 < ey < 1: Necessity; ey > 1: Luxury good (Engel curve slope).',
            },
            {
              name: 'Ordinal Consumer Optimum',
              expression: 'MRSxy = MUx / MUy = Px / Py',
              variables: 'MRSxy = slope of Indifference Curve, Px/Py = slope of Budget Line',
              interpretation:
                'Marginal willingness to trade Y for X equals market rate of trade-off; also satisfies equi-marginal utility per rupee.',
            },
          ],
        },
      ],
      callout: {
        title: 'Tax Incidence Rule (UPSC & RBI Favourite)',
        body: 'The economic burden (incidence) of an indirect tax does NOT depend on whether it is levied legally on buyers or sellers—it falls more heavily on whichever side of the market is relatively more price-inelastic.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'micro-production-cost',
      heading: '4. Theory of Production, Returns & Cost Curves',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'micro-p9',
          text: 'The Production Function Q = f(L, K) maps maximum physical output from given inputs. In the Short Run, at least one factor (typically capital K) is fixed while labour (L) varies, giving rise to the Law of Variable Proportions (Diminishing Marginal Returns): Marginal Product (MP) initially rises due to specialization, peaks, falls, and eventually turns negative due to overcrowding on the fixed factor. In the Long Run, all inputs are variable, governed by Returns to Scale (Increasing, Constant, or Decreasing).',
        },
        {
          id: 'micro-p10',
          text: 'Short-run Total Cost (TC) splits into Total Fixed Cost (TFC, independent of output—rectangular hyperbola when averaged as AFC) and Total Variable Cost (TVC). Because of diminishing marginal returns, Marginal Cost (MC = dTC/dQ) is U-shaped and cuts both Average Variable Cost (AVC) and Average Total Cost (AC = AFC + AVC) at their minimum points. Long-run Average Cost (LRAC) is an envelope curve shaped by internal Economies and Diseconomies of Scale.',
        },
      ],
      bulletPoints: [
        'Marginal-Average Relationship: When MC < AC, AC falls; when MC = AC, AC is at its minimum; when MC > AC, AC rises.',
        'Shutdown Point (Short Run): A competitive firm continues operating in the short run as long as Price >= minimum AVC (covering variable cost and contributing toward sunk fixed costs); below minimum AVC, it shuts down.',
        'Break-Even Point: Price = minimum AC (normal profit, i.e., zero economic profit, where accounting profit covers implicit opportunity cost of owner capital).',
      ],
    },
    {
      id: 'micro-market-structures',
      heading: '5. Market Structures & Competitive Equilibrium',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'micro-p11',
          text: 'Firms maximize profit where Marginal Revenue equals Marginal Cost (MR = MC), provided MC is rising at the point of intersection. The degree of market power—measured by the Lerner Index (P − MC)/P—depends on the number of competitors, product differentiation, and entry barriers.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'micro-markets-table',
            caption: 'Comparative Analysis of Market Structures',
            headers: [
              'Market Structure',
              'Sellers & Entry',
              'Product & Demand Curve',
              'Long-Run Economic Profit & Examples',
            ],
            rows: [
              [
                'Perfect Competition',
                'Very large number of small firms; free entry and exit',
                'Homogeneous product; firm is price taker; horizontal AR = MR = P',
                'Zero economic profit (P = MC = min AC); closest to agricultural commodities and standardized forex spot segments',
              ],
              [
                'Monopoly',
                'Single seller; blocked entry (legal patents, resource control, natural monopoly)',
                'No close substitutes; downward-sloping AR, MR lies below AR; price maker',
                'Sustained supernormal profit; deadweight loss; e.g., municipal piped water or state-protected rail tracks',
              ],
              [
                'Monopolistic Competition',
                'Many sellers; free entry and exit',
                'Differentiated products (branding, location); downward-sloping elastic AR; high selling costs',
                'Zero economic profit in long run (excess capacity: P > min AC); e.g., restaurants, FMCG soaps, apparel brands',
              ],
              [
                'Oligopoly',
                'Few dominant firms; high entry barriers; mutual interdependence',
                'Homogeneous (steel, cement) or differentiated (telecom, aviation); kinked demand / strategic pricing',
                'Positive profits if collusion/cartel holds (prohibited under Competition Act 2002); prone to price wars or non-price rivalry',
              ],
              [
                'Monopsony',
                'Single dominant buyer facing many sellers',
                'Upward-sloping factor/input supply curve; Marginal Factor Cost > Average Factor Cost',
                'Buyer suppresses input price and quantity below competitive optimum; e.g., sole dominant local employer or state procurement agency',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'micro-market-failure',
      heading: '6. Market Failure: Externalities, Public Goods & Asymmetric Information',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'micro-p12',
          text: 'The First Fundamental Theorem of Welfare Economics states that competitive equilibria are Pareto efficient only when markets are complete, agents are price takers, information is symmetric, and externalities are absent. When these assumptions fail, unregulated markets generate Market Failure—requiring calibrated fiscal, regulatory, or institutional correction.',
          keyPoint: true,
        },
        {
          id: 'micro-p13',
          text: 'Externalities occur when production or consumption imposes uncompensated costs (negative externality, e.g., industrial air pollution where Marginal Social Cost > Marginal Private Cost) or confers unpriced benefits (positive externality, e.g., vaccination or basic R&D where MSB > MPB) on third parties. Policy remedies include Pigouvian taxes (carbon tax equal to marginal external damage), Pigouvian subsidies, tradable permits (cap-and-trade), or defining clear property rights (Coase Theorem, valid when transaction costs are low).',
        },
        {
          id: 'micro-p14',
          text: 'Asymmetric Information arises when one party holds superior information. Hidden characteristics before a contract cause Adverse Selection (Akerlof’s "Market for Lemons"—low-quality borrowers or high-risk insurance applicants crowd out good risks). Hidden actions after a contract cause Moral Hazard (insured agents or bailed-out banks take excessive risk because losses are borne by others). Screening, signalling, deductibles, and prudential regulation mitigate these failures.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'micro-goods-matrix',
            caption: 'Economic Classification of Goods by Excludability and Rivalry',
            headers: ['Property', 'Excludable', 'Non-Excludable'],
            rows: [
              [
                'Rivalrous in Consumption',
                'Private Goods (food, clothing, laptops) — efficiently supplied by competitive markets',
                'Common-Pool Resources (groundwater aquifers, ocean fisheries, grazing pastures) — prone to Tragedy of the Commons',
              ],
              [
                'Non-Rivalrous in Consumption',
                'Club / Artificially Scarce Goods (toll highways, cable TV, OTT subscriptions) — zero marginal user cost',
                'Pure Public Goods (national defence, street lighting, clean air, basic research) — suffer from Free-Rider Problem',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'micro-summary',
      heading: '7. Revision Summary for UPSC & RBI Exams',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'micro-p15',
          text: 'Master microeconomic foundations as the analytical bedrock for macro policy: price floors explain MSP surpluses; tax incidence depends on relative elasticities; natural monopolies explain telecom/power tariff regulation; externalities justify carbon pricing and green subsidies; and asymmetric information explains why RBI regulates banks and SEBI mandates corporate disclosures.',
        },
      ],
      bulletPoints: [
        'PPF outward shift = economic growth; movement along PPF = opportunity cost trade-off.',
        'Indifference Curve tangency (MRS = Px/Py) requires convexity (diminishing MRS); straight-line ICs imply perfect substitutes, L-shaped ICs imply perfect complements.',
        'MC cuts AC and AVC at their minimums; competitive firm shuts down below min AVC in short run.',
        'Monopoly creates deadweight loss (P > MC); Perfect Competition achieves allocative (P = MC) and productive (P = min AC) efficiency.',
        'Public goods = non-rival + non-excludable; Merit goods = socially desirable goods under-consumed if left purely to market pricing (e.g., preventive healthcare, primary schooling).',
      ],
    },
  ],
  references: [
    {
      id: 'ref-micro-ncert',
      title: 'Introductory Microeconomics (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 1–6: Introduction, Theory of Consumer Behaviour, Production and Costs, Theory of the Firm, Market Equilibrium',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-micro-cci',
      title: 'The Competition Act, 2002 (as amended)',
      institution: 'Competition Commission of India (CCI), Ministry of Corporate Affairs',
      chapterOrDocument: 'Sections 3 & 4: Anti-Competitive Agreements & Abuse of Dominant Position',
      url: 'https://www.cci.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-micro-es',
      title: 'Economic Survey — Public Goods, Externalities & Welfare Economics Chapters',
      institution: 'Department of Economic Affairs, Ministry of Finance, Government of India',
      chapterOrDocument: 'Conceptual Policy Chapters on Market Design & State Capacity',
      url: 'https://www.indiabudget.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-econ-micro-1',
      topicId: 'econ-basic-microeconomics',
      subjectId: 'economics',
      question:
        'Why is a standard Production Possibility Frontier (PPF) concave to the origin?',
      options: [
        'Because productive resources are completely homogeneous and equally efficient across all industries.',
        'Because shifting resources from one good to another entails increasing Marginal Opportunity Cost.',
        'Because technological progress automatically reduces total output over time.',
        'Because consumer demand increases linearly as income rises.',
      ],
      correctIndex: 1,
      explanation:
        'Resources are specialized rather than equally suited to every activity. Expanding output of Good X requires transferring resources that are increasingly better suited to Good Y, causing the Marginal Opportunity Cost (slope of the PPF) to rise and making the frontier concave.',
      incorrectOptionExplanations: {
        0: 'Homogeneous, equally efficient resources produce constant opportunity cost and a straight-line PPF, not a concave one.',
        2: 'Technological progress shifts the PPF outward rather than causing concavity.',
        3: 'The PPF is a supply-side production boundary determined by resources and technology, independent of consumer demand.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-micro-2',
      topicId: 'econ-basic-microeconomics',
      subjectId: 'economics',
      question:
        'With reference to Giffen goods and Inferior goods, which of the following statements is correct?',
      options: [
        'All inferior goods exhibit an upward-sloping demand curve.',
        'For a Giffen good, the positive substitution effect of a price fall outweighs the negative income effect.',
        'All Giffen goods are inferior goods, where a strong negative income effect outweighs the substitution effect.',
        'Giffen goods have positive income elasticity of demand greater than unity.',
      ],
      correctIndex: 2,
      explanation:
        'A Giffen good is an extreme inferior good: when its price rises, the consumer’s real income falls sharply (negative income effect), forcing the consumer to cut out costlier foods and consume more of the staple. Because this income effect exceeds the substitution effect, quantity demanded moves in the same direction as price.',
      incorrectOptionExplanations: {
        0: 'Most inferior goods still obey the Law of Demand because the substitution effect exceeds the negative income effect.',
        1: 'For a Giffen good, when price falls, the income effect reduces quantity demanded by more than the substitution effect increases it.',
        3: 'Inferior goods (including Giffen goods) have negative income elasticity (ey < 0), whereas ey > 1 characterizes luxury goods.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-micro-3',
      topicId: 'econ-basic-microeconomics',
      subjectId: 'economics',
      question:
        'If the Government imposes a per-unit excise tax on a good whose demand is relatively price-inelastic while its supply is highly price-elastic, who bears the larger share of the economic tax burden?',
      options: [
        'Producers/sellers bear almost the entire burden because they remit the tax.',
        'Consumers/buyers bear the larger share of the tax burden through a higher post-tax price.',
        'The burden is always split 50:50 regardless of elasticity.',
        'Neither buyers nor sellers bear any burden because tax is a transfer.',
      ],
      correctIndex: 1,
      explanation:
        'Tax incidence depends on relative elasticities of demand and supply, not statutory collection point. When demand is inelastic and supply is elastic, sellers can pass most of the tax forward onto consumers via higher prices without losing much sales volume.',
      incorrectOptionExplanations: {
        0: 'Statutory incidence (who writes the cheque to government) differs from economic incidence; elastic sellers shift the burden onto inelastic buyers.',
        2: 'A 50:50 split occurs only when price elasticities of demand and supply are equal in magnitude.',
        3: 'Excise taxes create a tax wedge between buyer price and seller price, reducing surplus and imposing real economic incidence.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I', 'RBI Grade B ESI'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-micro-4',
      topicId: 'econ-basic-microeconomics',
      subjectId: 'economics',
      question:
        'Which pair of economic properties defines a Common-Pool Resource (such as an unregulated marine fishery or shared groundwater aquifer)?',
      options: [
        'Excludable and Rivalrous',
        'Non-Excludable and Non-Rivalrous',
        'Non-Excludable and Rivalrous',
        'Excludable and Non-Rivalrous',
      ],
      correctIndex: 2,
      explanation:
        'Common-pool resources are non-excludable (difficult to bar users) and rivalrous (one user’s extraction reduces availability for others), leading to over-extraction known as the Tragedy of the Commons.',
      incorrectOptionExplanations: {
        0: 'Excludable and rivalrous describes Private Goods.',
        1: 'Non-excludable and non-rivalrous describes Pure Public Goods.',
        3: 'Excludable and non-rivalrous describes Club Goods.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-econ-micro-5',
      topicId: 'econ-basic-microeconomics',
      subjectId: 'economics',
      question:
        'In banking and insurance markets, when high-risk applicants are disproportionately more likely to purchase a policy or seek credit because the lender cannot observe borrower quality beforehand, the market failure is termed:',
      options: [
        'Moral Hazard',
        'Adverse Selection',
        'Pigouvian Externality',
        'Natural Monopoly',
      ],
      correctIndex: 1,
      explanation:
        'Adverse Selection is a pre-contractual asymmetric information problem (hidden characteristics): uninformed insurers/lenders attract riskier participants when pricing at average risk.',
      incorrectOptionExplanations: {
        0: 'Moral Hazard occurs post-contractually when a protected party takes greater risks because losses are shifted onto another party.',
        2: 'A Pigouvian externality refers to uncompensated third-party spillovers, not asymmetric information between contracting parties.',
        3: 'Natural monopoly arises from declining long-run average costs over the entire market demand, not information asymmetry.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B ESI', 'UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
