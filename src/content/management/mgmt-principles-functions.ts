import type { StudyTopic } from '../../types/content';

export const mgmtPrinciplesFunctions: StudyTopic = {
  id: 'mgmt-principles-functions',
  subjectId: 'management',
  unitId: 'mgmt-u1',
  unitTitle: 'Principles, Structure & Organizational Behaviour',
  chapterId: 'mgmt-c1',
  chapterTitle: 'Management Thought, Functions & MBO',
  title: 'Management Thought, Functions, Decision-Making, MBO & Controlling',
  description:
    'Textbook-grade synthesis of management foundations (Efficiency vs Effectiveness, Mintzberg’s 10 roles, Katz’s skills), evolution of management thought (Taylor, Fayol’s 14 principles, Weber, Hawthorne Studies, Systems & Contingency), POSDCORB, Bounded Rationality, MBO, and modern control techniques.',
  syllabusMapping: ['rbi-mgmt-principles-hrm'],
  examTags: ['RBI Grade B Management'],
  difficulty: 'foundation',
  estimatedMinutes: 40,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'Management integrates Efficiency ("doing things right" — minimizing resource waste) and Effectiveness ("doing the right things" — attaining organizational goals).',
    'Robert Katz categorized managerial competencies into Technical, Human, and Conceptual skills: Technical skills matter most at supervisory levels, Conceptual skills at top executive levels, and Human skills equally across all levels.',
    'Henri Fayol formulated 14 Principles of Management and 5 functions (Planning, Organizing, Commanding, Coordinating, Controlling); Luther Gulick coined POSDCORB (Planning, Organizing, Staffing, Directing, Coordinating, Reporting, Budgeting).',
    'Unity of Command dictates that an employee receives orders from ONE superior only, whereas Unity of Direction means one head and one plan for a group of activities sharing the same objective.',
    'Elton Mayo’s Hawthorne Studies (1924–1932) founded the Human Relations movement by demonstrating that informal social norms, group recognition, and supervisory attention ("Hawthorne Effect") shape productivity beyond physical illumination or pay.',
    'Herbert Simon introduced Bounded Rationality and "Satisficing" (choosing the first acceptable alternative rather than exhaustive optimal maximization) to explain real-world managerial decisions.',
    'Management by Objectives (MBO), introduced by Peter Drucker (1954), replaces top-down control-by-command with participative goal-setting, joint progress review, and performance-linked appraisal.',
  ],
  sections: [
    {
      id: 'mpf-intro',
      heading: '1. Essence of Management, Mintzberg’s Roles & Katz’s Skill Matrix',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'mpf-p1',
          text: 'Koontz and Weihrich define Management as the process of designing and maintaining an environment in which individuals, working together in groups, efficiently accomplish selected aims. Peter Drucker distilled the dual performance mandate into Efficiency (input–output optimization, doing things right) and Effectiveness (strategic goal attainment, doing the right things). An organization can be efficient yet ineffective (producing unwanted goods cheaply) or effective yet inefficient (hitting targets at ruinous cost); enduring management optimizes both simultaneously.',
          keyPoint: true,
        },
        {
          id: 'mpf-p2',
          text: 'Moving beyond idealized textbook functions, Henry Mintzberg’s empirical observation of executives identified 10 interrelated Managerial Roles grouped into three clusters: Interpersonal Roles (Figurehead, Leader, Liaison), Informational Roles (Monitor, Disseminator, Spokesperson), and Decisional Roles (Entrepreneur, Disturbance Handler, Resource Allocator, Negotiator). Complementarily, Robert L. Katz mapped three core skills across organizational hierarchy: Technical Skills (job-specific methods, vital for first-line supervisors), Human/Interpersonal Skills (working with and motivating people, indispensable at every level), and Conceptual Skills (abstract systems thinking and strategic integration, paramount for top management).',
        },
      ],
      visuals: [
        {
          type: 'hierarchy',
          id: 'mpf-mintzberg-hierarchy',
          title: 'Henry Mintzberg’s 10 Managerial Roles Taxonomy',
          root: {
            label: 'Mintzberg’s 10 Managerial Roles',
            note: 'Grounded in formal authority and organizational status',
            children: [
              {
                label: 'Interpersonal Roles',
                children: [
                  { label: 'Figurehead', note: 'Ceremonial & symbolic duties' },
                  { label: 'Leader', note: 'Motivating, staffing & guiding subordinates' },
                  { label: 'Liaison', note: 'Building external & lateral networks' },
                ],
              },
              {
                label: 'Informational Roles',
                children: [
                  { label: 'Monitor', note: 'Scanning internal/external intelligence' },
                  { label: 'Disseminator', note: 'Transmitting information inward' },
                  { label: 'Spokesperson', note: 'Communicating externally to stakeholders' },
                ],
              },
              {
                label: 'Decisional Roles',
                children: [
                  { label: 'Entrepreneur', note: 'Initiating innovation & change' },
                  { label: 'Disturbance Handler', note: 'Resolving crises & unexpected conflicts' },
                  { label: 'Resource Allocator', note: 'Budgeting time, funds & talent' },
                  { label: 'Negotiator', note: 'Bargaining contracts & union/vendor terms' },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'mpf-evolution',
      heading: '2. Evolution of Management Thought: Classical to Contingency',
      kind: 'historical-development',
      paragraphs: [
        {
          id: 'mpf-p3',
          text: 'Modern management emerged from four successive theoretical traditions. First, the Classical School (late 19th–early 20th century) treated organizations as rational efficiency machines across three streams: F.W. Taylor’s Scientific Management ("one best way" via time-and-motion study, functional foremanship, standardization, and differential piece-rate wages), Henri Fayol’s Administrative Theory (top-down universal principles), and Max Weber’s Ideal Bureaucracy (rational-legal authority, merit selection, impersonality, and written rules).',
        },
        {
          id: 'mpf-p4',
          text: 'Second, the Neo-Classical / Behavioural School—sparked by Elton Mayo and Fritz Roethlisberger’s Hawthorne Experiments (1924–32 at Western Electric)—uncovered that informal social groups, psychological safety, and participatory supervision drive productivity more powerfully than rigid engineering incentives alone. Third, the Quantitative / Management Science School applied World War II Operations Research (linear programming, queuing, statistical quality control) to resource optimization. Fourth, Systems Theory (Chester Barnard, Katz & Kahn: organizations as open systems importing inputs, transforming them, and exporting outputs via feedback) and Contingency Theory (Joan Woodward, Lawrence & Lorsch, Fiedler: "no single best way"—structure and style depend on environment, technology, and task uncertainty) unified modern management.',
        },
      ],
      visuals: [
        {
          type: 'timeline',
          id: 'mpf-thought-timeline',
          title: 'Historical Milestones in Management Thought',
          items: [
            {
              yearOrPeriod: '1911',
              event: 'F.W. Taylor — The Principles of Scientific Management',
              significance: 'Introduced scientific job design, time/motion optimization, mental revolution, and incentive pay.',
            },
            {
              yearOrPeriod: '1916 / 1922',
              event: 'Henri Fayol (14 Principles) & Max Weber (Theory of Bureaucracy)',
              significance: 'Codified universal administrative functions and rational-legal hierarchical governance.',
            },
            {
              yearOrPeriod: '1924–1932',
              event: 'Elton Mayo — Hawthorne Studies',
              significance: 'Demonstrated power of informal workgroups and social recognition, birthing Organizational Behaviour.',
            },
            {
              yearOrPeriod: '1954',
              event: 'Peter F. Drucker — The Practice of Management (MBO)',
              significance: 'Shifted focus from activity-based supervision to participative Management by Objectives.',
            },
            {
              yearOrPeriod: '1960s–1970s',
              event: 'Open Systems & Contingency Schools (Katz & Kahn, Lawrence & Lorsch)',
              significance: 'Replaced universal prescriptions with situational alignment across environment, tech, and structure.',
            },
          ],
        },
      ],
    },
    {
      id: 'mpf-fayol-14',
      heading: '3. Henri Fayol’s 14 Principles & Taylor vs Fayol Contrast',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'mpf-p5',
          text: 'Henri Fayol emphasized that his 14 principles are flexible guidelines rather than rigid dogma. Several pairs frequently appear in RBI Grade B analytical questions: Division of Work (specialization raises efficiency); Authority and Responsibility (parity between decision power and accountability); Discipline; Unity of Command (one subordinate reports to one boss only—contrast with Taylor’s Functional Foremanship, which used 8 specialist bosses!); Unity of Direction (one head, one plan for shared objectives); Subordination of Individual Interest to General Interest; Remuneration; Centralization vs Decentralization; Scalar Chain & Gang Plank (direct lateral bridge between equal-tier managers during urgency with superior’s knowledge); Order (right place for everything and everyone); Equity; Stability of Tenure; Initiative; and Esprit de Corps (team harmony).',
          keyPoint: true,
        },
      ],
      callout: {
        title: 'Classic Exam Contrast: Taylor vs Fayol',
        body: 'F.W. Taylor worked bottom-up from the factory shop-floor (workers’ efficiency, Functional Foremanship violating Unity of Command), whereas Henri Fayol worked top-down from the CEO/boardroom perspective (general administrative theory strictly upholding Unity of Command).',
        variant: 'exam-tip',
      },
    },
    {
      id: 'mpf-functions',
      heading: '4. Core Functions of Management (Koontz & Weihrich / POSDCORB)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'mpf-p6',
          text: 'Koontz and Weihrich organize managerial work into five continuous, overlapping functions: Planning (selecting missions, objectives, and courses of action), Organizing (designing intentional role structures, departmentalization, and delegation), Staffing (human resource planning, recruitment, appraisal, and training), Leading/Directing (motivating, communicating, and guiding people), and Controlling (measuring performance against standards and correcting deviations). Coordination is widely regarded not as a separate function, but as the "essence of management" harmonizing all five functions.',
        },
      ],
      bulletPoints: [
        'Planning: Bridges where we are to where we want to go; reduces uncertainty, establishes control standards, and prevents ad-hoc fire-fighting (Standing plans: policies, procedures, rules vs Single-use plans: budgets, projects).',
        'Organizing: Establishes authority–responsibility parity, span of control, and structural alignment.',
        'Staffing: Ensures right-person-right-job fit and succession pipelines.',
        'Directing: Activates action through supervision, motivation, leadership, and communication.',
        'Controlling: Closes the management loop by verifying whether execution matches planned targets ("Management by Exception" focuses executive attention only on significant deviations).',
      ],
    },
    {
      id: 'mpf-decision-making',
      heading: '5. Decision-Making Models: Rationality, Bounded Rationality & Biases',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'mpf-p7',
          text: 'Decision-making permeates every management function. The Classical Rational Model assumes perfect information, clear stable preferences, exhaustive alternative generation, and utility maximization ("Optimizing"). Recognizing cognitive limits, time constraints, and incomplete data, Nobel laureate Herbert Simon proposed Bounded Rationality: managers construct simplified models and engage in "Satisficing"—selecting the first alternative that crosses an acceptability threshold.',
        },
        {
          id: 'mpf-p8',
          text: 'Decisions are classified as Programmed (routine, repetitive, governed by SOPs and rules at lower levels) versus Non-Programmed (novel, unstructured, high-stakes strategic choices handled by top executives). Group decision-making enriches creativity (Brainstorming, Nominal Group Technique, Delphi Technique) but risks Groupthink (Irving Janis: conformity overriding critical evaluation) and Risky Shift / Group Polarization.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'mpf-control-decision-flow',
          title: 'Closed-Loop Planning, Decision & Control Cycle',
          steps: [
            {
              step: 1,
              title: 'Define Objectives & Standards',
              detail: 'Translate strategic mission into measurable Key Performance Indicators (KPIs) and tolerance bands.',
            },
            {
              step: 2,
              title: 'Evaluate Alternatives (Satisficing / Optimizing)',
              detail: 'Assess decision options under certainty, risk (expected monetary value), or uncertainty.',
            },
            {
              step: 3,
              title: 'Execute & Measure Actual Performance',
              detail: 'Deploy resources through organizing/leading and track outputs via concurrent/feedback metrics.',
            },
            {
              step: 4,
              title: 'Compare Deviations & Take Corrective Action',
              detail: 'Apply Management by Exception to fix execution bottlenecks or recalibrate unrealistic standards.',
            },
          ],
        },
      ],
    },
    {
      id: 'mpf-mbo',
      heading: '6. Management by Objectives (MBO) & Balanced Scorecard',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'mpf-p9',
          text: 'Popularized by Peter Drucker in 1954 (and expanded by George Odiorne), MBO converts broad corporate strategy into cascading, mutually agreed objectives across divisions, departments, and individuals. Rather than managers dictating tasks ("Management by Drives"), superior and subordinate jointly formulate SMART (Specific, Measurable, Achievable, Relevant, Time-bound) goals, establish autonomy in execution, conduct periodic progress check-ins, and evaluate rewards strictly against goal achievement.',
        },
        {
          id: 'mpf-p10',
          text: 'Complementing MBO at the enterprise level, Robert Kaplan and David Norton’s Balanced Scorecard (1992) prevents myopic short-term financial gaming by balancing performance across four perspectives: Financial, Customer, Internal Business Processes, and Learning & Growth.',
        },
      ],
    },
    {
      id: 'mpf-control-quant',
      heading: '7. Control Typologies & Quantitative Control Techniques',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'mpf-p11',
          text: 'Managerial controls operate at three temporal points: Feedforward Control (anticipating inputs before execution, e.g., credit underwriting checks and preventive maintenance), Concurrent Control (monitoring ongoing work in real time, e.g., assembly-line supervision and automated fraud alerts), and Feedback Control (evaluating final outputs after completion, e.g., quarterly financial audits and customer satisfaction surveys).',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'mpf-control-formulas',
          title: 'Quantitative Planning & Control Formulas',
          formulas: [
            {
              name: 'Break-Even Point (Units)',
              expression: 'BEP_Units = Fixed Costs / (Selling Price per Unit − Variable Cost per Unit)',
              variables: 'Denominator = Contribution Margin per Unit',
              interpretation: 'Volume where Total Revenue equals Total Cost (Zero Profit/Loss).',
            },
            {
              name: 'Margin of Safety (MoS)',
              expression: 'MoS (%) = (Actual Sales − Break-Even Sales) / Actual Sales × 100',
              variables: 'Measures revenue buffer above break-even threshold',
              interpretation: 'Higher MoS lowers operating leverage risk during demand downturns.',
            },
            {
              name: 'PERT Expected Activity Time (t_e)',
              expression: 't_e = (t_o + 4·t_m + t_p) / 6',
              variables: 't_o = Optimistic, t_m = Most Likely, t_p = Pessimistic time estimates',
              interpretation: 'Weighted Beta-distribution mean for non-repetitive project scheduling along Critical Path.',
            },
            {
              name: 'Graicunas’s Span of Control Relationships (C)',
              expression: 'C = n × [ 2^(n−1) + n − 1 ]',
              variables: 'n = number of direct subordinates reporting to one manager',
              interpretation: 'Demonstrates exponential explosion of direct, cross, and group interactions as n grows.',
            },
          ],
        },
      ],
    },
    {
      id: 'mpf-limitations',
      heading: '8. Limitations: Goal Displacement, Over-Control & MBO Pitfalls',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'mpf-p12',
          text: 'Classical principles assume stable, predictable environments and risk bureaucratic rigidity ("goal displacement", where following rules overrides serving citizens or customers, as critiqued by Robert Merton). Similarly, poorly implemented MBO degenerates into excessive paperwork, short-termism ("hitting quarterly numbers while sacrificing long-term R&D or ethics"), and reluctance to adapt goals mid-year during external shocks.',
        },
        {
          id: 'mpf-p13',
          text: 'Decision-making also suffers from cognitive biases identified by Kahneman and Tversky: Anchoring Bias (over-relying on initial figures), Confirmation Bias (seeking evidence supporting pre-existing beliefs), Escalation of Commitment (sunk-cost trap pouring resources into failing projects), and Overconfidence Bias.',
        },
      ],
    },
    {
      id: 'mpf-summary',
      heading: '9. Exam Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'mpf-p14',
          text: 'Anchor your preparation on the evolution arc (Taylor shop-floor vs Fayol top-management vs Weber bureaucracy vs Mayo Hawthorne human relations vs Systems/Contingency), Katz’s 3 skills across hierarchy, Mintzberg’s 10 roles, Fayol’s 14 principles (especially Unity of Command vs Unity of Direction and Gang Plank), Herbert Simon’s Bounded Rationality & Satisficing, Drucker’s MBO cycle, and Feedforward/Concurrent/Feedback controls.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-mpf-koontz',
      title: 'Essentials of Management: An International, Innovation, and Leadership Perspective',
      institution: 'Harold Koontz & Heinz Weihrich / McGraw Hill',
      chapterOrDocument: 'Parts I–VI: Management Theory, Planning, Organizing, Staffing, Leading & Controlling',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mpf-robbins',
      title: 'Management',
      institution: 'Stephen P. Robbins & Mary Coulter / Pearson',
      chapterOrDocument: 'Chapters on History of Management, Decision Making, Planning, MBO & Control',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-mpf-ncert',
      title: 'Business Studies Part I (Class XII)',
      institution: 'NCERT',
      chapterOrDocument: 'Chapters 1–4 & 8: Nature of Management, Principles of Management, Planning & Controlling',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-mgmt-pf-1',
      topicId: 'mgmt-principles-functions',
      subjectId: 'management',
      question:
        'Which of the following statements accurately distinguishes Henri Fayol’s principle of "Unity of Command" from "Unity of Direction"?',
      options: [
        'Unity of Command means one head and one plan for a group of activities, whereas Unity of Direction means each employee reports to multiple functional bosses.',
        'Unity of Command ensures an employee receives orders from only ONE superior, whereas Unity of Direction requires one head and one plan for activities sharing the same objective.',
        'Both principles were rejected by Fayol in favour of F.W. Taylor’s Functional Foremanship.',
        'Unity of Direction applies only to non-profit organizations, while Unity of Command applies only to factories.',
      ],
      correctIndex: 1,
      explanation:
        'Unity of Command prevents dual subordination at the individual level (one employee, one boss), while Unity of Direction ensures organizational coordination (one manager and one unified plan per set of activities having the same goal).',
      incorrectOptionExplanations: {
        0: 'This reverses the definitions and misstates Unity of Direction as multi-boss reporting.',
        2: 'Fayol strongly championed Unity of Command; it was Taylor’s Functional Foremanship that departed from it.',
        3: 'Fayol considered all 14 principles universally applicable across commercial and public organizations.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-pf-2',
      topicId: 'mgmt-principles-functions',
      subjectId: 'management',
      question:
        'According to Robert L. Katz’s managerial skills framework, how does the relative importance of Technical, Human, and Conceptual skills shift as a manager moves from first-line supervision to top executive leadership?',
      options: [
        'Technical skills become more critical at the CEO level, while Conceptual skills matter only on the shop floor.',
        'Conceptual skills grow dramatically in importance at top management, Technical skills decline in relative weight, and Human skills remain critical across all levels.',
        'Human skills become irrelevant once a manager reaches top executive rank.',
        'All three skills remain completely identical in proportion at every hierarchy tier.',
      ],
      correctIndex: 1,
      explanation:
        'Katz’s three-skill model shows Technical skills are paramount for first-line supervisors, Conceptual (abstract strategic) skills are paramount for top executives, and Human skills are vital at every managerial tier.',
      incorrectOptionExplanations: {
        0: 'This inverts Katz’s model between Technical and Conceptual skills.',
        2: 'Human/interpersonal competence remains indispensable even at the boardroom and C-suite level.',
        3: 'Skill mix shifts markedly across supervisory, middle, and top tiers.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-pf-3',
      topicId: 'mgmt-principles-functions',
      subjectId: 'management',
      question:
        'When a bank manager rejects exhaustive search across every conceivable borrower profile and instead selects the first vendor platform that meets all minimum security and cost thresholds, which decision-making concept described by Herbert Simon is demonstrated?',
      options: [
        'Pure Classical Optimization',
        'Satisficing under Bounded Rationality',
        'Groupthink',
        'Management by Exception',
      ],
      correctIndex: 1,
      explanation:
        'Herbert Simon’s Bounded Rationality recognizes cognitive and time constraints, explaining why managers "satisfice" (pick the first good-enough option exceeding aspiration thresholds) rather than exhaustively optimizing.',
      incorrectOptionExplanations: {
        0: 'Classical optimization assumes complete information and evaluation of every possible alternative.',
        2: 'Groupthink is conformity pressure inside cohesive decision groups, not individual threshold-based selection.',
        3: 'Management by Exception is a control principle focusing on significant variances.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-pf-4',
      topicId: 'mgmt-principles-functions',
      subjectId: 'management',
      question:
        'Under Henry Mintzberg’s 10 Managerial Roles, when a Central Bank Governor or corporate CEO mediates an unexpected liquidity crunch or labour strike threatening operations, which specific role is being performed?',
      options: [
        'Figurehead (Interpersonal)',
        'Monitor (Informational)',
        'Disturbance Handler (Decisional)',
        'Disseminator (Informational)',
      ],
      correctIndex: 2,
      explanation:
        'Mintzberg classified crisis resolution and corrective action under unexpected pressures as the Disturbance Handler role within the Decisional category.',
      incorrectOptionExplanations: {
        0: 'Figurehead covers routine ceremonial and symbolic duties.',
        1: 'Monitor involves scanning the environment for information.',
        3: 'Disseminator transmits collected intelligence internally to subordinates.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-pf-5',
      topicId: 'mgmt-principles-functions',
      subjectId: 'management',
      question:
        'A pharmaceutical plant institutes automated sensors that halt a tablet-filling line the instant weight variance exceeds 1% during production. This represents which type of managerial control?',
      options: [
        'Feedforward Control',
        'Concurrent Control',
        'Feedback Control',
        'Bureaucratic Clan Control',
      ],
      correctIndex: 1,
      explanation:
        'Concurrent Control monitors ongoing transformation processes in real time so defects are corrected immediately before completion—distinct from Feedforward (pre-input) and Feedback (post-output).',
      incorrectOptionExplanations: {
        0: 'Feedforward control screens inputs (e.g., raw material quality) before production begins.',
        2: 'Feedback control detects errors only after the batch is finished and tested post-hoc.',
        3: 'Clan control relies on shared organizational culture and norms rather than automated real-time line sensors.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
