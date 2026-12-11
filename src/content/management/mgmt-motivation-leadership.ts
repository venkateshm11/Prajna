import type { StudyTopic } from '../../types/content';

export const mgmtMotivationLeadership: StudyTopic = {
  id: 'mgmt-motivation-leadership',
  subjectId: 'management',
  unitId: 'mgmt-u1',
  unitTitle: 'Principles, Structure & Organizational Behaviour',
  chapterId: 'mgmt-c3',
  chapterTitle: 'Motivation Theories & Leadership Frameworks',
  title: 'Motivation Theories, Job Design & Leadership Frameworks',
  description:
    'Exhaustive textbook coverage of Content theories (Maslow, Alderfer ERG, Herzberg Two-Factor, McClelland, McGregor X/Y, Ouchi Z), Process theories (Vroom Expectancy, Adams Equity, Locke Goal-Setting, Self-Determination, Reinforcement), Job Characteristics Model, and Leadership evolution (Trait, Behavioural, Managerial Grid, Fiedler, Hersey–Blanchard, Path–Goal, LMX, Transformational & Servant Leadership).',
  syllabusMapping: ['rbi-mgmt-ob-motivation'],
  examTags: ['RBI Grade B Management', 'UPSC Mains GS IV'],
  difficulty: 'intermediate',
  estimatedMinutes: 45,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'governance',
      rationale: 'Intrinsic public-service motivation, procedural justice, and transformational/servant leadership directly enhance ethical administrative delivery.',
    },
  ],
  importantFacts: [
    'Motivation is defined by Robbins & Judge as the processes that account for an individual’s intensity, direction, and persistence of effort toward attaining a goal.',
    'Content (Need) theories ask WHAT motivates people (Maslow, Alderfer ERG, Herzberg, McClelland); Process theories ask HOW cognitive expectations and fairness drive effort (Vroom, Adams, Locke).',
    'In Herzberg’s Two-Factor Theory, "Hygiene Factors" (salary, policies, supervision, working conditions) prevent job dissatisfaction (No Dissatisfaction ≠ Satisfaction), while only intrinsic "Motivators" (achievement, recognition, responsibility, advancement) create positive motivation.',
    'Victor Vroom’s Expectancy Theory states Motivation = Expectancy (E→P) × Instrumentality (P→O) × Valence (V); because it is multiplicative, if any single component is zero, motivational force collapses to zero.',
    'Hackman & Oldham’s Job Characteristics Model computes Motivating Potential Score (MPS) = [(Skill Variety + Task Identity + Task Significance)/3] × Autonomy × Feedback.',
    'Blake & Mouton’s Managerial Grid identifies (9,9) Team Management (high concern for both production and people) as optimal, whereas (1,1) is Impoverished, (9,1) Authority-Compliance, (1,9) Country Club, and (5,5) Middle-of-the-Road.',
    'Bernard Bass’s Transformational Leadership rests on the "4 Is": Idealized Influence, Inspirational Motivation, Intellectual Stimulation, and Individualized Consideration—contrasted with Transactional Contingent Reward and Management-by-Exception.',
  ],
  sections: [
    {
      id: 'ml-intro',
      heading: '1. Conceptual Foundations of Motivation in Organizations',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'ml-p1',
          text: 'Motivation is the psychological process that energizes, directs, and sustains goal-oriented human behaviour. Robbins and Judge highlight three irreducible dimensions: Intensity (how hard a person tries), Direction (whether effort aligns with organizational objectives), and Persistence (how long effort endures despite obstacles). High intensity without strategic direction yields wasted energy; effective management aligns all three.',
          keyPoint: true,
        },
        {
          id: 'ml-p2',
          text: 'Classical management (Taylor) assumed "Economic Man" motivated solely by monetary piece-rates, whereas Mayo’s Hawthorne Studies revealed "Social Man" driven by belongingness and recognition. Contemporary Organizational Behaviour divides motivation scholarship into Content Theories (identifying internal needs), Process Theories (explaining cognitive choice, fairness, and goal mechanisms), and Reinforcement/Behavioural models.',
        },
      ],
    },
    {
      id: 'ml-content-theories',
      heading: '2. Content (Need) Theories: Maslow, Alderfer, Herzberg, McClelland & McGregor',
      kind: 'classification',
      paragraphs: [
        {
          id: 'ml-p3',
          text: 'Content theories map the internal physiological and psychological deficits that trigger action. Abraham Maslow (1943) arranged five ascending needs—Physiological, Safety, Social/Belongingness, Esteem, and Self-Actualization—positing a "satisfaction–progression" rule where a substantially satisfied need ceases to motivate. Clayton Alderfer’s ERG Theory condensed Maslow into Existence, Relatedness, and Growth, critically adding simultaneous activation of multiple needs and a "frustration–regression" mechanism (when higher Growth is blocked, employees regress to demanding higher Existence pay/benefits).',
        },
        {
          id: 'ml-p4',
          text: 'Frederick Herzberg’s Two-Factor (Motivation–Hygiene) Theory shattered the assumption that satisfaction and dissatisfaction are opposite ends of a single continuum. Instead, Hygiene factors (extrinsic job context: pay, job security, company policy, physical environment) run from Dissatisfaction to Neutral ("No Dissatisfaction"), while Motivators (intrinsic job content: achievement, responsibility, growth, recognition) run from Neutral to High Satisfaction. David McClelland’s Acquired Needs Theory added that adults learn three social motives—Need for Achievement (nAch: preference for moderate risk and personal feedback), Need for Affiliation (nAff: harmony), and Need for Power (nPow: institutional vs personalized power)—noting that top executives often exhibit high institutional nPow and moderate-to-low nAff.',
        },
      ],
      subtopics: [
        {
          id: 'ml-sub-xy',
          heading: 'McGregor’s Theory X & Theory Y and William Ouchi’s Theory Z',
          paragraphs: [
            {
              id: 'ml-p5',
              text: 'Douglas McGregor contrasted managerial assumptions: Theory X views employees as inherently lazy, security-seeking, and needing coercion/close control, whereas Theory Y views employees as self-directed, creative, and willing to embrace responsibility when engaged. Later, William Ouchi’s Theory Z (1981) synthesized American individual accountability with Japanese corporate practices—long-term employment, consensual decision-making, slow evaluation/promotion, and holistic concern for employee welfare.',
            },
          ],
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'ml-theories-table',
            caption: 'Comparative Synthesis of Content & Process Motivation Theories',
            headers: ['Theory & Scholar', 'Type', 'Core Mechanism', 'Key Managerial Takeaway'],
            rows: [
              [
                'Hierarchy of Needs (Maslow)',
                'Content',
                '5 ascending tiers (Physiological → Self-Actualization); prepotency rule',
                'Identify employee’s currently active unmet tier rather than offering generic perks.',
              ],
              [
                'ERG Theory (Alderfer)',
                'Content',
                'Existence, Relatedness, Growth; allows simultaneous needs & frustration–regression',
                'Blocked growth/career mobility triggers escalated pay/fringe-benefit demands.',
              ],
              [
                'Two-Factor Theory (Herzberg)',
                'Content',
                'Hygiene (context) prevents dissatisfaction; Motivators (content) drive satisfaction',
                'Competitive pay alone won’t inspire peak effort; enrich jobs with autonomy & ownership.',
              ],
              [
                'Acquired Needs (McClelland)',
                'Content',
                'Learned nAch, nAff, nPow measured via Thematic Apperception Test (TAT)',
                'Give high-nAch staff challenging moderate-risk projects with rapid feedback.',
              ],
              [
                'Expectancy Theory (Vroom)',
                'Process',
                'Motivational Force = Expectancy (E→P) × Instrumentality (P→O) × Valence',
                'Train skills (raise E), honour transparent reward promises (raise I), personalize rewards (raise V).',
              ],
              [
                'Equity Theory (J.S. Adams)',
                'Process',
                'Compare (Outcome / Input)_Self vs (Outcome / Input)_Referent',
                'Perceived under-reward triggers reduced effort, absenteeism, or turnover; ensure distributive & procedural justice.',
              ],
              [
                'Goal-Setting Theory (Locke & Latham)',
                'Process',
                'Specific, difficult, accepted goals with feedback outperform vague "do your best" prompts',
                'Use SMART stretch goals paired with self-efficacy coaching and clear feedback loops.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ml-process-theories',
      heading: '3. Process Theories, Organizational Justice & Job Design (JCM)',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'ml-p6',
          text: 'Process theories examine cognitive calculus behind effort choice. Victor Vroom’s Expectancy Theory links three beliefs multiplicatively: Effort→Performance (Expectancy: "Can I hit the target?"), Performance→Outcome (Instrumentality: "Will hitting the target actually yield the bonus/promotion?"), and Valence ("Do I value that bonus/promotion?"). J. Stacy Adams’s Equity Theory adds social comparison: employees evaluate Distributive Justice (fairness of outcomes), Procedural Justice (fairness of decision rules and voice), and Interactional Justice (respectful treatment). Under-reward inequity causes anger and reduced effort; over-reward causes guilt or temporary rationalization.',
        },
        {
          id: 'ml-p7',
          text: 'Self-Determination Theory (Deci & Ryan) cautions through Cognitive Evaluation Theory that tying rigid extrinsic cash bonuses to already intrinsically enjoyable creative tasks can undermine intrinsic motivation by shifting perceived locus of control outward—unless rewards convey competence recognition rather than surveillance. Applied to work design, Hackman and Oldham’s Job Characteristics Model (JCM) translates Herzberg’s motivators into five actionable job dimensions (Job Enrichment—expanding vertical autonomy and depth, unlike Job Enlargement—merely adding horizontal tasks of equal monotony, or Job Rotation).',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'ml-motivation-formulas',
          title: 'Quantitative Motivation & Job Design Models',
          formulas: [
            {
              name: 'Vroom’s Expectancy Force Equation',
              expression: 'M = E × I × V',
              variables: 'E = Expectancy [0..1], I = Instrumentality [0..1], V = Valence [−1..+1]',
              interpretation: 'Multiplicative link: zero trust in management delivering rewards (I = 0) destroys motivation.',
            },
            {
              name: 'Adams’s Equity Comparison Ratio',
              expression: '(O_p / I_p)  vs  (O_r / I_r)',
              variables: 'O = Outcomes (pay, recognition, status); I = Inputs (effort, skill, tenure); p = person, r = referent',
              interpretation: 'Inequality creates tension motivating behavioural input reduction or cognitive distortion.',
            },
            {
              name: 'Hackman–Oldham Motivating Potential Score (MPS)',
              expression: 'MPS = [ (Skill Variety + Task Identity + Task Significance) / 3 ] × Autonomy × Feedback',
              variables: 'Core job dimensions yield three psychological states: Meaningfulness, Responsibility, Knowledge of Results',
              interpretation: 'Autonomy and Feedback act as multiplicative gatekeepers—zero autonomy collapses MPS.',
            },
          ],
        },
      ],
    },
    {
      id: 'ml-leadership-early',
      heading: '4. Leadership Evolution: Trait & Behavioural Theories',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'ml-p8',
          text: 'Leadership is the ability to influence a group toward achieving a vision or set of goals. Early Trait Theories sought innate physical or personality traits separating leaders from non-leaders; modern Big Five studies confirm Extraversion, Conscientiousness, Openness to Experience, and Emotional Intelligence (Goleman: Self-Awareness, Self-Regulation, Motivation, Empathy, Social Skill) predict leader emergence better than raw IQ alone, though traits alone do not guarantee effectiveness.',
        },
        {
          id: 'ml-p9',
          text: 'Behavioural Theories shifted focus to teachable actions: Kurt Lewin’s Iowa Studies (Autocratic, Democratic, Laissez-Faire styles); Ohio State Studies (two independent dimensions: Initiating Structure [task definition] and Consideration [mutual trust/respect]); University of Michigan Studies (Employee-Oriented vs Production-Oriented leaders); and Robert Blake and Jane Mouton’s Managerial Grid (a 9×9 matrix crossing Concern for People on the vertical axis against Concern for Production on the horizontal axis, concluding that (9,9) Team Management is universally superior to (9,1) Authority-Compliance, (1,9) Country Club, (1,1) Impoverished, and (5,5) Middle-of-the-Road).',
        },
      ],
    },
    {
      id: 'ml-contingency-leadership',
      heading: '5. Contingency & Situational Leadership Frameworks',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'ml-p10',
          text: 'Recognizing that a single "best" style fails across diverse contexts, Contingency Theories match leadership behaviour to situational variables. Fred Fiedler’s Contingency Model measures whether a leader is task-oriented (low Least Preferred Co-worker — LPC score) or relationship-oriented (high LPC), assuming style is FIXED—so organizations must either change the leader or alter three situational favourableness dimensions: Leader–Member Relations, Task Structure, and Position Power. Task-oriented leaders excel in very favourable AND very unfavourable extremes, while relationship-oriented leaders excel in moderately favourable situations.',
        },
        {
          id: 'ml-p11',
          text: 'In contrast, Hersey and Blanchard’s Situational Leadership Theory (SLT) assumes leaders can flex across four styles based on Follower Readiness (Ability + Willingness): Telling/Directing (R1: unable & unwilling — high task, low relationship), Selling/Coaching (R2: unable & willing — high task, high relationship), Participating/Supporting (R3: able & unwilling — low task, high relationship), and Delegating (R4: able & willing — low task, low relationship). Similarly, Robert House’s Path–Goal Theory argues leaders clear obstacles and supply Directive, Supportive, Participative, or Achievement-Oriented behaviours depending on follower locus of control and task ambiguity. Meanwhile, Leader–Member Exchange (LMX) Theory observes that time pressures cause leaders to form high-trust "In-Groups" (greater autonomy and mentoring) versus formal-contract "Out-Groups".',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'ml-leadership-table',
            caption: 'Contingency & Contemporary Leadership Models Compared',
            headers: ['Model & Theorist', 'Style Flexibility', 'Key Situational Variables & Core Prescription'],
            rows: [
              [
                'Fiedler’s Contingency Model',
                'Style is FIXED (measured via LPC scale)',
                'Leader–Member Relations, Task Structure, Position Power; match leader to situation (Low-LPC for extremes; High-LPC for moderate).',
              ],
              [
                'Hersey–Blanchard SLT',
                'Leader adapts dynamically',
                'Follower Readiness (competence + commitment): Telling (R1) → Selling (R2) → Participating (R3) → Delegating (R4).',
              ],
              [
                'House’s Path–Goal Theory',
                'Leader adapts across 4 styles',
                'Environmental task structure & subordinate traits (experience, locus of control); clarify path and remove roadblocks.',
              ],
              [
                'LMX Theory (Graen)',
                'Dyadic relationship differentiation',
                'High-trust In-Group receives rich exchange & growth; Out-Group receives purely transactional compliance.',
              ],
              [
                'Transformational (Burns / Bass)',
                'Elevates moral purpose & vision',
                '4 Is: Idealized Influence, Inspirational Motivation, Intellectual Stimulation, Individualized Consideration.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ml-contemporary-leadership',
      heading: '6. Contemporary, Ethical & Servant Leadership Paradigms',
      kind: 'types',
      paragraphs: [
        {
          id: 'ml-p12',
          text: 'James MacGregor Burns and Bernard Bass contrasted Transactional Leadership (guiding followers through clarified roles, Contingent Reward, and Management-by-Exception) with Transformational Leadership, which inspires followers to transcend self-interest for collective mission through the 4 Is: Idealized Influence (role-modeling integrity), Inspirational Motivation (compelling vision), Intellectual Stimulation (encouraging innovation and questioning assumptions), and Individualized Consideration (mentoring each person’s growth).',
        },
        {
          id: 'ml-p13',
          text: 'Extending ethics into leadership (directly relevant to UPSC GS IV and corporate governance), Robert Greenleaf’s Servant Leadership prioritizes serving followers’ growth, community stewardship, empathy, and persuasion over positional power. Authentic Leadership emphasizes self-awareness, relational transparency, balanced processing, and an internalized moral perspective—complemented by Jim Collins’s Level 5 Leadership pairing deep personal humility with fierce professional will.',
        },
      ],
      callout: {
        title: 'UPSC GS IV & RBI Grade B Bridge: Ethical Leadership',
        body: 'In public administration and banking alike, Transformational and Servant Leadership counter "pseudo-transformational" charisma (narcissistic leaders using rhetoric for personal gain) by grounding influence in transparency, moral courage, and institutional stewardship.',
        variant: 'concept',
      },
    },
    {
      id: 'ml-critiques',
      heading: '7. Empirical Critiques, Cross-Cultural Limits & Leadership Substitutes',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'ml-p14',
          text: 'Cross-cultural OB research (Geert Hofstede) demonstrates that Maslow’s individualism-centric Self-Actualization apex and McClelland’s personal achievement drive reflect Western values, whereas collectivist or high-uncertainty-avoidance cultures place stronger weight on social harmony, security, and institutional duty. Likewise, Herzberg’s methodology suffers from self-serving attribution bias (respondents credit themselves for Motivators and blame external Hygiene policies for dissatisfaction).',
        },
        {
          id: 'ml-p15',
          text: 'In leadership, Attribution Theory warns that observers romanticize leaders for macroeconomic tailwinds ("leader attribution error") and blame them for uncontrollable shocks. Moreover, Kerr and Jermier’s "Substitutes and Neutralizers for Leadership" theory proves that highly professionalized expertise, cohesive teams, clear intrinsic tasks, and rigid bureaucratic rules can substitute for—or neutralize—direct hierarchical supervision.',
        },
      ],
    },
    {
      id: 'ml-applied-incentives',
      heading: '8. Translating Theory into Reward & Governance Systems',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'ml-p16',
          text: 'Modern banks and public institutions blend these models carefully: variable performance pay (Expectancy/Instrumentality) must be paired with Malus/Clawback risk-adjustment so high-nAch traders do not take reckless tail risks; transparent promotion rubrics protect Procedural Justice (Adams); and job rotation/enrichment (Hackman–Oldham) prevents vigilance fatigue in compliance and audit roles.',
        },
      ],
    },
    {
      id: 'ml-summary',
      heading: '9. Exam Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'ml-p17',
          text: 'Keep Content vs Process motivation crisp (Maslow/ERG/Herzberg/McClelland vs Vroom/Adams/Locke/SDT), memorize exact MPS and Expectancy equations, distinguish Job Enrichment (vertical depth) from Job Enlargement (horizontal breadth), and contrast Leadership models across Fixed-style (Fiedler LPC) vs Adaptive-style (Hersey–Blanchard R1–R4, House Path–Goal) and Transactional vs Transformational (4 Is) / Servant Leadership.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-ml-robbins',
      title: 'Organizational Behavior',
      institution: 'Stephen P. Robbins & Timothy A. Judge / Pearson',
      chapterOrDocument: 'Chapters on Motivation Concepts, Motivation: From Concepts to Applications & Leadership',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ml-koontz',
      title: 'Essentials of Management',
      institution: 'Harold Koontz & Heinz Weihrich / McGraw Hill',
      chapterOrDocument: 'Part V: Leading (Human Factors, Motivation & Leadership)',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-ml-ncert',
      title: 'Business Studies Part I (Class XII)',
      institution: 'NCERT',
      chapterOrDocument: 'Chapter 7: Directing (Motivation, Leadership & Communication)',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-mgmt-ml-1',
      topicId: 'mgmt-motivation-leadership',
      subjectId: 'management',
      question:
        'According to Frederick Herzberg’s Two-Factor Theory, improving which of the following elements will eliminate job dissatisfaction ("Hygiene") WITHOUT by itself generating sustained intrinsic motivation?',
      options: [
        'Greater task autonomy and decision ownership',
        'Formal recognition for creative achievement',
        'Base salary hikes, physical office ergonomics, and administrative policies',
        'Vertical job enrichment with challenging growth opportunities',
      ],
      correctIndex: 2,
      explanation:
        'Herzberg classified extrinsic job context factors (salary, company policy, working conditions, supervision, job security) as Hygiene Factors—necessary to prevent dissatisfaction but incapable of creating long-term intrinsic motivation.',
      incorrectOptionExplanations: {
        0: 'Autonomy and ownership are intrinsic Motivators.',
        1: 'Recognition for achievement is a classic Herzberg Motivator.',
        3: 'Vertical job enrichment directly embeds Motivators into the work content.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-ml-2',
      topicId: 'mgmt-motivation-leadership',
      subjectId: 'management',
      question:
        'In Victor Vroom’s Expectancy Theory (M = E × I × V), a highly skilled analyst believes she can easily meet her sales target (Expectancy = 0.9) and deeply desires the advertised foreign training trip (Valence = +0.9), but distrusts management and believes promotions/trips are actually awarded by seniority regardless of results (Instrumentality = 0). What happens to her motivational force?',
      options: [
        'Motivation stays high at 0.9 because Expectancy and Valence are strong.',
        'Motivation drops to zero because the relationship is multiplicative.',
        'Motivation becomes negative due to Expectancy.',
        'Adams’s Equity Theory replaces Vroom’s Expectancy automatically.',
      ],
      correctIndex: 1,
      explanation:
        'Because Expectancy Theory is multiplicative (M = 0.9 × 0 × 0.9 = 0), failure of Instrumentality (Performance → Reward credibility) collapses motivational force completely.',
      incorrectOptionExplanations: {
        0: 'Expectancy Theory is multiplicative, not additive.',
        2: 'Negative motivation occurs only if Valence is negative (the outcome is disliked), not when Instrumentality is zero.',
        3: 'While distrust also raises fairness issues, the question tests Vroom’s multiplicative calculus directly.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-ml-3',
      topicId: 'mgmt-motivation-leadership',
      subjectId: 'management',
      question:
        'Which specific dimension is added by Clayton Alderfer’s ERG Theory that does NOT exist in Abraham Maslow’s rigid Hierarchy of Needs?',
      options: [
        'Physiological survival needs',
        'Frustration–regression mechanism and simultaneous activation of multiple need levels',
        'Self-actualization as the sole human motive',
        'Elimination of interpersonal relatedness needs',
      ],
      correctIndex: 1,
      explanation:
        'Unlike Maslow’s strict upward satisfaction–progression ladder, Alderfer’s ERG allows multiple needs (Existence, Relatedness, Growth) to operate concurrently and predicts Frustration–Regression when higher Growth needs are blocked.',
      incorrectOptionExplanations: {
        0: 'Physiological needs are already represented in Maslow’s bottom tier and Alderfer’s Existence category.',
        2: 'Alderfer does not reduce human motivation to Self-Actualization alone.',
        3: 'Relatedness is explicitly one of ERG’s three core categories.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-ml-4',
      topicId: 'mgmt-motivation-leadership',
      subjectId: 'management',
      question:
        'In Hersey and Blanchard’s Situational Leadership Theory (SLT), when a team member is competent and technically able to perform a task but lacks confidence or willingness (R3 readiness), which leadership style is prescribed?',
      options: [
        'Telling / Directing (high task, low relationship)',
        'Selling / Coaching (high task, high relationship)',
        'Participating / Supporting (low task, high relationship)',
        'Delegating (low task, low relationship)',
      ],
      correctIndex: 2,
      explanation:
        'At R3 (able but unwilling/insecure), the follower needs emotional support and shared decision-making rather than technical instruction—hence Participating (low task, high relationship).',
      incorrectOptionExplanations: {
        0: 'Telling (R1) is for followers who are both unable and unwilling/insecure.',
        1: 'Selling (R2) is for followers who are willing/motivated but still lack technical ability.',
        3: 'Delegating (R4) is for followers who are both fully able and willing/confident.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-ml-5',
      topicId: 'mgmt-motivation-leadership',
      subjectId: 'management',
      question:
        'Which of the following is NOT one of the "4 Is" characterizing Transformational Leadership in Bernard Bass’s framework?',
      options: [
        'Idealized Influence',
        'Inspirational Motivation',
        'Intellectual Stimulation',
        'Instrumental Coercion',
      ],
      correctIndex: 3,
      explanation:
        'Bass’s four components of Transformational Leadership are Idealized Influence, Inspirational Motivation, Intellectual Stimulation, and Individualized Consideration—never coercion.',
      incorrectOptionExplanations: {
        0: 'Idealized Influence (charismatic ethical role-modeling) is one of the 4 Is.',
        1: 'Inspirational Motivation (articulating an inspiring vision) is one of the 4 Is.',
        2: 'Intellectual Stimulation (challenging assumptions and fostering creativity) is one of the 4 Is.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
