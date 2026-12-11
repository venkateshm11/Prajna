import type { StudyTopic } from '../../types/content';

export const mgmtObCommunication: StudyTopic = {
  id: 'mgmt-ob-communication',
  subjectId: 'management',
  unitId: 'mgmt-u1',
  unitTitle: 'Principles, Structure & Organizational Behaviour',
  chapterId: 'mgmt-c4',
  chapterTitle: 'Organizational Behaviour, Conflict & Communication',
  title: 'Organizational Behaviour, Emotional Intelligence, Conflict & Communication',
  description:
    'Comprehensive textbook coverage of OB foundations (Personality Big Five, Attribution & Perception biases, Cognitive Dissonance, OCB), Emotional Intelligence (Salovey–Mayer & Goleman for RBI & UPSC GS IV), Group Dynamics (Tuckman, Social Loafing, Groupthink), Conflict & Negotiation (Thomas–Kilmann), and Communication (Shannon–Weaver, Networks, Grapevine, Johari Window, Barriers).',
  syllabusMapping: ['rbi-mgmt-ob-motivation', 'upsc-gs4-ethics-mgmt'],
  examTags: ['RBI Grade B Management', 'UPSC Mains GS IV'],
  difficulty: 'intermediate',
  estimatedMinutes: 42,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'governance',
      rationale: 'Emotional intelligence, empathy, persuasion, and grievance communication directly strengthen citizen-centric public administration (UPSC GS IV).',
    },
  ],
  importantFacts: [
    'The Big Five Personality Model (OCEAN) comprises Openness to Experience, Conscientiousness (strongest consistent predictor of job performance across occupations), Extraversion, Agreeableness, and Neuroticism (Emotional Stability).',
    'Leon Festinger’s Cognitive Dissonance Theory states that incompatibility between attitudes and behaviour produces psychological discomfort that individuals resolve by altering attitudes, changing behaviour, or rationalizing.',
    'Kelley’s Attribution Theory assesses Distinctiveness, Consensus, and Consistency to judge whether behaviour is internally or externally caused; the Fundamental Attribution Error over-attributes others’ failures to internal traits while underestimating situational factors.',
    'Daniel Goleman’s Emotional Intelligence (EI) framework spans five pillars: Self-Awareness, Self-Regulation, Internal Motivation, Empathy, and Social Skills (Relationship Management).',
    'Bruce Tuckman’s Five-Stage Group Development Model progresses through Forming, Storming, Norming, Performing, and Adjourning.',
    'The Thomas–Kilmann Conflict Model maps five styles along Assertiveness vs Cooperativeness: Competing, Collaborating (win–win), Compromising, Avoiding, and Accommodating.',
    'The Johari Window (Joseph Luft & Harrington Ingham) categorizes interpersonal awareness into four panes: Open Arena, Blind Spot, Hidden Facade, and Unknown—expanded through self-disclosure and feedback.',
  ],
  sections: [
    {
      id: 'obc-intro',
      heading: '1. Foundations of Organizational Behaviour, Attitudes & OCB',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'obc-p1',
          text: 'Organizational Behaviour (OB) is the systematic study of how individuals, groups, and structural systems shape behaviour within organizations to improve effectiveness and human well-being. Robbins and Judge analyze OB across three escalating levels: Individual (personality, perception, attitudes, values, learning, EI), Group (norms, roles, cohesion, communication, conflict, power), and Organization System (structure, culture, HR policies, change).',
          keyPoint: true,
        },
        {
          id: 'obc-p2',
          text: 'Job Attitudes consist of three components (ABC Model): Affective (emotional feeling), Behavioural (intention to act), and Cognitive (belief/evaluation). Key job attitudes include Job Satisfaction, Job Involvement, Organizational Commitment (Allen & Meyer’s three forms: Affective [emotional attachment], Continuance [cost of leaving], and Normative [moral obligation]), and Psychological Empowerment. High job satisfaction reliably stimulates Organizational Citizenship Behaviour (OCB)—discretionary "above-and-beyond" helping behaviour not mandated by formal contracts—and reduces counterproductive turnover and absenteeism.',
        },
      ],
    },
    {
      id: 'obc-personality-perception',
      heading: '2. Personality Frameworks, Perception Shortcuts & Attribution Biases',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'obc-p3',
          text: 'While the Myers–Briggs Type Indicator (MBTI) remains popular in corporate workshops despite weak predictive validity, empirical OB relies on the Big Five (OCEAN) Model—where Conscientiousness consistently predicts higher job performance and integrity, and Emotional Stability predicts stress resilience. Other work-relevant traits include Core Self-Evaluations (self-esteem + internal Locus of Control), Proactive Personality, Self-Monitoring, and the "Dark Triad" (Machiavellianism, Narcissism, Psychopathy).',
        },
        {
          id: 'obc-p4',
          text: 'Perception governs reality in organizations because managers react to interpreted impressions rather than objective data. Common perceptual distortions skewing appraisals and hiring include Selective Perception (filtering facts matching biases), Halo/Horn Effect (letting one trait dominate overall judgment), Contrast Effect (comparing against the immediately preceding candidate), Projection (attributing one’s own motives to others), and Stereotyping. Under Harold Kelley’s Attribution Theory, observers suffer from the Fundamental Attribution Error (blaming others’ mistakes on personal incompetence rather than external constraints) and Self-Serving Bias (crediting personal skill for wins while blaming bad luck for failures).',
        },
      ],
    },
    {
      id: 'obc-ei-dissonance',
      heading: '3. Emotional Intelligence (EI) & Cognitive Dissonance (RBI & UPSC GS IV)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'obc-p5',
          text: 'Defined by Peter Salovey and John Mayer as the ability to perceive, understand, use, and manage emotions, Emotional Intelligence (EI) was popularized in leadership by Daniel Goleman across five domains: (1) Self-Awareness (recognizing one’s emotional triggers and limits), (2) Self-Regulation (controlling disruptive impulses and thinking before acting), (3) Motivation (intrinsic passion beyond status/money), (4) Empathy (understanding others’ emotional perspectives without judgment), and (5) Social Skills (building rapport, conflict resolution, and persuasive change leadership). In UPSC GS IV and RBI supervisory roles, high EI prevents anger-driven escalation, builds citizen/team trust, and sustains integrity under political or commercial stress.',
          keyPoint: true,
        },
        {
          id: 'obc-p6',
          text: 'Leon Festinger’s Cognitive Dissonance Theory explains internal tension when an individual’s public actions clash with private ethical beliefs (e.g., an auditor forced to sign off questionable accounts). The urge to reduce dissonance depends on the importance of the discrepancy, perceived personal control, and external rewards—explaining why small unchecked compromises gradually erode moral standards via post-hoc rationalization unless institutional ethics safeguards intervene.',
        },
      ],
      callout: {
        title: 'UPSC GS IV Exam Link: Emotional Intelligence in Administration',
        body: 'In public governance, EI enables an administrator to balance Rule-of-Law objectivity (Self-Regulation) with Compassionate Sensitivity toward marginalized citizens (Empathy) and Collaborative Stakeholder Persuasion (Social Skills), transforming adversarial public grievances into constructive problem-solving.',
        variant: 'exam-tip',
      },
    },
    {
      id: 'obc-groups-teams',
      heading: '4. Group Dynamics, Tuckman’s Stages & Team Pathologies',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'obc-p7',
          text: 'While a Work Group shares information to help individual members perform, a Work Team generates positive synergy through coordinated collective effort. Bruce Tuckman’s Five-Stage Model traces group maturation from initial uncertainty (Forming), intragroup power struggles over leadership and roles (Storming), cohesive shared norms and trust (Norming), peak task execution (Performing), to wrap-up (Adjourning)—supplemented by Connie Gersick’s Punctuated Equilibrium Model showing temporary project groups experience mid-point urgency shifts.',
        },
        {
          id: 'obc-p8',
          text: 'Managers must guard against two classic group dysfunctions: Social Loafing (Ringelmann Effect: individuals exert less effort collectively than alone when individual contributions are unidentifiable) and Groupthink (Irving Janis: high-cohesion teams suppress dissent and ignore warning signs to preserve unanimity, e.g., Challenger disaster or unchallenged corporate risk-taking). Groupthink is countered by appointing a Devil’s Advocate, leader neutrality during early brainstorming, and inviting outside experts.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'obc-tuckman-flow',
          title: 'Tuckman’s Five-Stage Group Development Lifecycle',
          steps: [
            {
              step: 1,
              title: '1. Forming',
              detail: 'Testing boundaries, unclear purpose/leadership, polite guarded interaction.',
            },
            {
              step: 2,
              title: '2. Storming',
              detail: 'Intragroup conflict over hierarchy, task ownership & working styles; many groups stall here.',
            },
            {
              step: 3,
              title: '3. Norming',
              detail: 'Emergence of shared group norms, psychological safety, mutual expectations & cohesion.',
            },
            {
              step: 4,
              title: '4. Performing',
              detail: 'High synergy, autonomous role execution, constructive problem-solving toward goals.',
            },
            {
              step: 5,
              title: '5. Adjourning',
              detail: 'Disbanding temporary committees/task forces after deliverable closure & recognition.',
            },
          ],
        },
      ],
    },
    {
      id: 'obc-conflict-negotiation',
      heading: '5. Organizational Conflict & Negotiation Strategies',
      kind: 'classification',
      paragraphs: [
        {
          id: 'obc-p9',
          text: 'OB distinguishes three views of conflict: Traditional View (all conflict is harmful and signals management failure), Human Relations View (conflict is natural and inevitable), and Interactionist View (moderate Task/Process conflict stimulates innovation and prevents complacency, whereas Relationship/personal conflict is almost always dysfunctional).',
        },
        {
          id: 'obc-p10',
          text: 'Negotiation splits into Distributive Bargaining (zero-sum "fixed pie" win–lose haggling over price/wages, anchored around BATNA—Best Alternative to a Negotiated Agreement) and Integrative Bargaining (win–win "expanding the pie" problem-solving built on trust and transparent interest-sharing).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'obc-thomas-kilmann-table',
            caption: 'Thomas–Kilmann Five Conflict-Handling Modes',
            headers: ['Conflict Mode', 'Assertiveness / Cooperativeness', 'Optimal Situational Application'],
            rows: [
              [
                'Competing',
                'High Assertiveness, Low Cooperativeness (Win–Lose)',
                'Emergencies, unpopular regulatory compliance enforcement, vital safety rules.',
              ],
              [
                'Collaborating',
                'High Assertiveness, High Cooperativeness (Win–Win)',
                'Complex strategic issues where both parties’ concerns are too vital to compromise; fosters commitment.',
              ],
              [
                'Compromising',
                'Moderate Assertiveness, Moderate Cooperativeness',
                'Temporary settlements under time pressure between equal-power factions (splitting differences).',
              ],
              [
                'Avoiding',
                'Low Assertiveness, Low Cooperativeness',
                'Trivial issues, cooling-off periods when emotions run high, or when others can resolve better.',
              ],
              [
                'Accommodating',
                'Low Assertiveness, High Cooperativeness (Lose–Win)',
                'When you realize you are wrong, preserving crucial long-term harmony, or issue matters far more to other party.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'obc-communication',
      heading: '6. Communication Process, Networks, Grapevine & Johari Window',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'obc-p11',
          text: 'Communication serves four organizational functions: Control, Motivation, Emotional Expression, and Information sharing. In the Shannon–Weaver / Berlo model, a Sender encodes a message into symbols, transmits it across a Channel (face-to-face, video, memo, email—varying in Media Richness), the Receiver decodes it, and Feedback verifies shared meaning—while physical, semantic, or psychological Noise distorts transmission at every link.',
        },
        {
          id: 'obc-p12',
          text: 'Formal small-group networks show predictable trade-offs: the Wheel (centralized hub) delivers fastest accuracy and clear leader emergence for simple tasks, whereas the All-Channel network yields highest member satisfaction and adaptability for complex problems. Alongside formal downward, upward, and lateral channels runs the informal "Grapevine" (Keith Davis’s cluster chain)—fast, pervasive, and roughly 75–80% accurate, though spreading anxiety if official transparency lags. Interpersonally, the Johari Window models self-awareness across four quadrants: Open (known to self & others), Blind (unknown to self, known to others—reduced via Feedback), Hidden (known to self, concealed—reduced via Self-Disclosure), and Unknown.',
        },
      ],
    },
    {
      id: 'obc-barriers-math',
      heading: '7. Communication Barriers & Quantitative Interaction Dynamics',
      kind: 'types',
      paragraphs: [
        {
          id: 'obc-p13',
          text: 'Effective downward and upward communication fails due to Filtering (subordinates softening bad news upward), Selective Perception, Information Overload, Emotions, Language/Semantic Jargon, Communication Apprehension, and Lying/Spin. Active Listening, 360-degree feedback, and matching Channel Richness (high-richness face-to-face for non-routine ambiguous conflicts; low-richness memos for routine numeric circulars) dramatically improve fidelity.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'obc-comm-formulas',
          title: 'Communication Complexity & Interpersonal Frameworks',
          formulas: [
            {
              name: 'Dyadic Communication Channels (Metcalfe / Team Links)',
              expression: 'L = n × (n − 1) / 2',
              variables: 'n = number of members in an all-channel communicating team',
              interpretation: 'Links surge from 10 (5 members) to 45 (10 members), explaining coordination drag and social loafing in oversized teams.',
            },
            {
              name: 'Johari Window Expansion Identity',
              expression: 'Open Area ↑ = Feedback Received (shrinks Blind Spot) + Self-Disclosure (shrinks Hidden Pane)',
              variables: 'Four quadrants: Open, Blind, Hidden, Unknown',
              interpretation: 'High-trust teams maximize the Open Arena to prevent misunderstandings and defensive politics.',
            },
            {
              name: 'Negotiation Bargaining Zone (ZOPA)',
              expression: 'ZOPA = [Buyer Target..Buyer Resistance] ∩ [Seller Resistance..Seller Target]',
              variables: 'Overlap between Buyer’s max willingness to pay and Seller’s min reservation price (BATNA floor)',
              interpretation: 'Positive ZOPA exists whenever Buyer Resistance Point ≥ Seller Resistance Point.',
            },
          ],
        },
      ],
    },
    {
      id: 'obc-challenges',
      heading: '8. Cross-Cultural Communication, Digital Overload & Workplace Stress',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'obc-p14',
          text: 'Edward T. Hall distinguished High-Context cultures (India, Japan, Arab nations—relying heavily on non-verbal cues, status, and shared relationship context) from Low-Context cultures (USA, Germany—relying on explicit, literal written contracts), creating frequent misunderstandings in global teams. Simultaneously, remote/hybrid digital messaging blurs work–life boundaries, fueling Techno-stress and Challenge vs Hindrance Stressors (heavy deadlines can motivate if supported, whereas bureaucratic red-tape and role ambiguity deplete engagement).',
        },
      ],
    },
    {
      id: 'obc-summary',
      heading: '9. Exam Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'obc-p15',
          text: 'Integrate individual, group, and interpersonal OB concepts: Big Five Conscientiousness; Attribution errors; Festinger’s Cognitive Dissonance; Goleman’s 5 EI competencies (core to UPSC GS IV); Tuckman’s 5 stages + Social Loafing + Groupthink; Thomas–Kilmann’s 5 conflict modes (Collaborating = win–win) + BATNA/ZOPA; and Shannon–Weaver noise, Wheel vs All-Channel networks, Grapevine, and Johari Window.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-obc-robbins',
      title: 'Organizational Behavior',
      institution: 'Stephen P. Robbins & Timothy A. Judge / Pearson',
      chapterOrDocument: 'Chapters on Attitudes, Emotions/EI, Personality, Perception, Group Behaviour, Communication & Conflict',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-obc-goleman',
      title: 'Emotional Intelligence & Primal Leadership',
      institution: 'Daniel Goleman / Harvard Business Review Press',
      chapterOrDocument: 'Five Domains of Emotional Intelligence in Leadership',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-obc-2arc',
      title: 'Second Administrative Reforms Commission — 4th Report: Ethics in Governance & 10th Report: Refurbishing of Personnel Administration',
      institution: 'DARPG, Government of India',
      chapterOrDocument: 'Behavioural Competence, Empathy & Citizen-Centric Communication',
      url: 'https://darpg.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-mgmt-obc-1',
      topicId: 'mgmt-ob-communication',
      subjectId: 'management',
      question:
        'Across empirical meta-analyses of the Big Five (OCEAN) personality framework, which trait is the most consistent predictor of high job performance across almost all occupational groups?',
      options: ['Extraversion', 'Conscientiousness', 'Agreeableness', 'Openness to Experience'],
      correctIndex: 1,
      explanation:
        'Conscientiousness (dependability, perseverance, organization, achievement orientation) correlates consistently with superior performance across virtually all job families.',
      incorrectOptionExplanations: {
        0: 'Extraversion predicts performance primarily in managerial and sales roles requiring social interaction.',
        2: 'Agreeableness predicts teamwork and customer service harmony, not universally high task performance.',
        3: 'Openness predicts training proficiency and creative adaptability rather than uniform performance across routine jobs.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-obc-2',
      topicId: 'mgmt-ob-communication',
      subjectId: 'management',
      question:
        'When a supervisor attributes a subordinate’s missed deadline entirely to "laziness" while ignoring an unexpected core-banking server outage, which perceptual distortion is occurring?',
      options: [
        'Fundamental Attribution Error',
        'Self-Serving Bias',
        'Johari Blind Spot',
        'Integrative Bargaining',
      ],
      correctIndex: 0,
      explanation:
        'The Fundamental Attribution Error describes observers’ tendency to overestimate internal dispositional causes and underestimate external situational constraints when judging others’ behaviour.',
      incorrectOptionExplanations: {
        1: 'Self-Serving Bias refers to attributing one’s OWN successes internally and one’s own failures externally.',
        2: 'Johari Blind Spot refers to traits others see in a person that the person does not recognize in themselves.',
        3: 'Integrative Bargaining is a collaborative win–win negotiation strategy.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-obc-3',
      topicId: 'mgmt-ob-communication',
      subjectId: 'management',
      question:
        'In the Thomas–Kilmann Conflict Model, which conflict-handling strategy combines HIGH Assertiveness with HIGH Cooperativeness to produce an enduring win–win resolution?',
      options: ['Competing', 'Compromising', 'Collaborating', 'Accommodating'],
      correctIndex: 2,
      explanation:
        'Collaborating seeks full integration of both parties’ underlying interests (high assertiveness + high cooperativeness), whereas Compromising settles halfway and Competing pursues one-sided victory.',
      incorrectOptionExplanations: {
        0: 'Competing is high assertiveness paired with low cooperativeness (win–lose).',
        1: 'Compromising sits in the middle of both axes (partial give-and-take).',
        3: 'Accommodating is low assertiveness and high cooperativeness (yielding to the other party).',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-obc-4',
      topicId: 'mgmt-ob-communication',
      subjectId: 'management',
      question:
        'In the Johari Window interpersonal communication model, how can an executive systematically shrink their "Blind Spot" quadrant and expand the "Open Arena"?',
      options: [
        'By withholding personal opinions in meetings',
        'By actively soliciting constructive, non-defensive feedback from peers and subordinates',
        'By replacing all lateral communication with strict downward memos',
        'By enforcing Groupthink in project reviews',
      ],
      correctIndex: 1,
      explanation:
        'The Blind Spot holds behaviours/impact known to others but unknown to oneself; seeking honest feedback transfers information into the Open Arena (while self-disclosure shrinks the Hidden pane).',
      incorrectOptionExplanations: {
        0: 'Withholding information expands the Hidden pane rather than reducing the Blind Spot.',
        2: 'Downward-only memos eliminate upward feedback and widen the Blind Spot.',
        3: 'Groupthink suppresses candid feedback and worsens self-awareness distortions.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-obc-5',
      topicId: 'mgmt-ob-communication',
      subjectId: 'management',
      question:
        'Which of the following is NOT one of Daniel Goleman’s five core competencies of Emotional Intelligence (EI)?',
      options: [
        'Self-Awareness',
        'Self-Regulation',
        'Empathy',
        'Authoritarian Coercion',
      ],
      correctIndex: 3,
      explanation:
        'Goleman’s five EI dimensions are Self-Awareness, Self-Regulation, Internal Motivation, Empathy, and Social Skills; coercive authoritarianism contradicts EI-based relational leadership.',
      incorrectOptionExplanations: {
        0: 'Self-Awareness is the foundational pillar of Goleman’s EI model.',
        1: 'Self-Regulation governs emotional impulse control and trustworthiness.',
        2: 'Empathy enables reading and respecting others’ emotional perspectives.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management', 'UPSC Mains GS IV'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
