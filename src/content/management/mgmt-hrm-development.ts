import type { StudyTopic } from '../../types/content';

export const mgmtHrmDevelopment: StudyTopic = {
  id: 'mgmt-hrm-development',
  subjectId: 'management',
  unitId: 'mgmt-u2',
  unitTitle: 'HRM, Corporate Governance & Ethics',
  chapterId: 'mgmt-c5',
  chapterTitle: 'Human Resource Management, Training & Appraisal',
  title: 'Strategic HRM, Training & Development, Performance Appraisal & HRD',
  description:
    'Comprehensive textbook treatment of Strategic HRM (Ulrich model), Job Analysis & Selection, Training & Kirkpatrick’s 4-Level Evaluation, Performance Appraisal methods (BARS, 360-degree, Forced Distribution, Assessment Centres) & Rater Biases, Compensation & Compa-Ratio, HR Analytics formulas, HRD OCTAPACE culture, and Industrial Relations.',
  syllabusMapping: ['rbi-mgmt-principles-hrm'],
  examTags: ['RBI Grade B Management'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'Job Analysis yields two distinct outputs: Job Description (duties, reporting lines, working conditions—WHAT the job entails) and Job Specification (minimum qualifications, skills, traits—WHO can perform it).',
    'In employee selection, Reliability refers to consistency of measurement across time/raters, whereas Validity refers to whether a test genuinely predicts future on-the-job performance (Predictive, Concurrent, Content validity).',
    'Donald Kirkpatrick’s 4-Level Training Evaluation Model measures (1) Reaction, (2) Learning, (3) Behaviour transfer on the job, and (4) Organizational Results (supplemented by Jack Phillips’s Level 5 ROI).',
    'Behaviourally Anchored Rating Scales (BARS) combine critical incidents with quantified rating anchors to minimize subjective trait bias in performance appraisals.',
    'Forced Distribution (Bell Curve) ranks employees into predetermined quotas (e.g., top 20%, middle 70%, bottom 10%), countering leniency and central tendency biases at the risk of demotivating collaborative teams.',
    'Rater biases include Halo/Horn Effect (one trait colours all dimensions), Central Tendency (clustering all staff at midpoint), Recency Error (overweighting latest weeks), and Leniency/Severity.',
    'Udai Pareek and T.V. Rao’s HRD Climate framework highlights the OCTAPACE culture: Openness, Confrontation, Trust, Authenticity, Pro-action, Autonomy, Collaboration, and Experimentation.',
  ],
  sections: [
    {
      id: 'hrm-intro',
      heading: '1. Strategic HRM vs Personnel Management & Ulrich’s Model',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'hrm-p1',
          text: 'Traditional Personnel Management treated employees largely as an administrative cost regulated through compliance, payroll, and union negotiation. Strategic Human Resource Management (SHRM) reframes human capital as a core source of sustained competitive advantage (VRIO framework: Valuable, Rare, Inimitable, Organized), vertically aligning HR policies with business strategy and horizontally integrating staffing, training, appraisal, and rewards.',
          keyPoint: true,
        },
        {
          id: 'hrm-p2',
          text: 'Dave Ulrich’s influential HR Business Partner model defines four complementary HR roles across strategic–operational and people–process axes: Strategic Partner (aligning HR with corporate strategy), Administrative Expert (re-engineering efficient HR processes), Employee Champion (listening, advocating, and building capability), and Change Agent (leading cultural and structural transformation).',
        },
      ],
    },
    {
      id: 'hrm-hrp-selection',
      heading: '2. HR Planning, Job Analysis, Recruitment & Selection',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'hrm-p3',
          text: 'Human Resource Planning (HRP) forecasts labour demand (via Trend Analysis, Ratio Analysis, Markov Transition Matrices) and internal/external labour supply to eliminate surpluses or talent bottlenecks. Job Analysis systematically collects work data to produce a Job Description (task statement) and Job Specification (human competency requirements), feeding into Job Design and Job Evaluation.',
        },
        {
          id: 'hrm-p4',
          text: 'Recruitment generates a qualified applicant pool (Internal: job postings, promotions, transfers boosting morale; External: campus hiring, referrals, headhunting bringing fresh skills). Selection narrows that pool via standardized screening—requiring high Reliability (test–retest consistency) and Criterion/Content Validity (proven correlation with actual job success), particularly through Structured Situational Interviews, Cognitive/Psychometric Tests, Work Samples, and Realistic Job Previews (RJPs) that reduce early attrition.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'hrm-lifecycle-flow',
          title: 'Strategic Talent Management & HRD Lifecycle',
          steps: [
            {
              step: 1,
              title: 'HRP & Job Analysis',
              detail: 'Forecast headcount gaps and craft Job Descriptions & Specifications.',
            },
            {
              step: 2,
              title: 'Recruitment & Validated Selection',
              detail: 'Source diverse candidates and screen via structured interviews, work samples & RJPs.',
            },
            {
              step: 3,
              title: 'Onboarding & Kirkpatrick-Evaluated L&D',
              detail: 'Socialize hires, diagnose skill gaps, and deliver on/off-the-job training.',
            },
            {
              step: 4,
              title: 'Performance Management & 360° Feedback',
              detail: 'Set SMART/MBO goals, run BARS/360 reviews, and coach developmental needs.',
            },
            {
              step: 5,
              title: 'Equitable Rewards & Succession Pipeline',
              detail: 'Link variable pay/ESOPs to performance and map 9-Box high-potential talent.',
            },
          ],
        },
      ],
    },
    {
      id: 'hrm-training-eval',
      heading: '3. Training, Management Development & Kirkpatrick’s 4-Level Model',
      kind: 'types',
      paragraphs: [
        {
          id: 'hrm-p5',
          text: 'Training imparts specific technical/operational skills for current jobs, whereas Development builds long-term conceptual and leadership capability for future roles. Effective Learning & Development begins with Training Needs Analysis (TNA) across three levels: Organizational Analysis (strategic gaps), Task Analysis (skill standards for the role), and Person Analysis (who needs training).',
        },
        {
          id: 'hrm-p6',
          text: 'Delivery spans On-the-Job methods (Job Instruction Training, Coaching, Mentoring, Job Rotation, Apprenticeship) and Off-the-Job methods (Vestibule Training using simulated equipment away from production pressure, Case Studies, Role Playing, In-Basket Exercises testing executive prioritization, Management Games, and Sensitivity/T-Group training). Post-training rigor relies on Donald Kirkpatrick’s Four-Level Evaluation Model: Level 1 Reaction (trainee satisfaction), Level 2 Learning (knowledge/skill test gain), Level 3 Behaviour (actual on-the-job application after 3–6 months), and Level 4 Results (measurable productivity, defect reduction, or revenue impact), extended by Jack Phillips’s Level 5 Return on Investment (ROI).',
        },
      ],
    },
    {
      id: 'hrm-appraisal-methods',
      heading: '4. Performance Management & Appraisal Methods',
      kind: 'classification',
      paragraphs: [
        {
          id: 'hrm-p7',
          text: 'Performance Management is a continuous cycle of goal-setting, ongoing coaching, performance appraisal, and reward/development linking—distinct from once-a-year retrospective Performance Appraisal alone. Modern organizations blend objective results (MBO/OKRs) with behavioural competencies.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'hrm-appraisal-table',
            caption: 'Comparative Evaluation of Performance Appraisal Techniques',
            headers: ['Method', 'Category', 'Mechanism & Strengths', 'Key Drawbacks'],
            rows: [
              [
                'Graphic Rating Scale',
                'Traditional',
                'Scores traits (punctuality, quality) on 1–5 scales; simple & standardized',
                'High subjectivity; vulnerable to Halo, Central Tendency & Leniency.',
              ],
              [
                'Forced Distribution (Bell Curve)',
                'Traditional (Comparative)',
                'Forces fixed quotas (e.g., 20% top, 70% mid, 10% bottom); eliminates leniency',
                'Breeds cutthroat competition, destroys teamwork, unfair to uniformly high-performing teams.',
              ],
              [
                'Critical Incident Method',
                'Traditional',
                'Supervisor logs specific exceptional positive/negative behaviours over time',
                'Reduces Recency Bias, but time-consuming and lacks quantitative comparability.',
              ],
              [
                'BARS (Behaviourally Anchored Rating Scales)',
                'Modern',
                'Anchors numeric scales to concrete observable job behaviours rather than vague adjectives',
                'High accuracy, legal defensibility & feedback clarity; costly/slow to design per role.',
              ],
              [
                '360-Degree Appraisal',
                'Modern',
                'Multi-rater feedback from supervisor, peers, subordinates, self & customers',
                'Reduces single-boss blind spots; risks "mutual back-scratching" or collusion if unmoderated.',
              ],
              [
                'Assessment Centres',
                'Modern (Potential)',
                'Multiple trained assessors observe candidates in simulations, leaderless groups & in-baskets',
                'Gold standard for promotion/succession potential; expensive to administer.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'hrm-rater-biases',
      heading: '5. Cognitive & Rater Biases in Performance Appraisal',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'hrm-p8',
          text: 'Even sophisticated appraisal instruments fail when human raters introduce systematic cognitive distortions. Organizations mitigate these biases via rater frame-of-reference training, ongoing diary logging, and calibration committees across departments.',
        },
      ],
      bulletPoints: [
        'Halo Effect / Horn Effect: Allowing one standout positive (or negative) attribute—such as eloquence or a single mistake—to inflate (or depress) ratings across all unrelated dimensions.',
        'Central Tendency Bias: Playing safe by clustering nearly all employees around the midpoint ("Average / Meets Expectations"), masking genuine top and bottom performers.',
        'Leniency vs Strictness (Severity) Bias: Consistently rating everyone generously ("dove") or harshly ("hawk"), distorting cross-departmental promotion fairness.',
        'Recency Bias: Overweighting the final few weeks before appraisal while forgetting performance across the preceding 10 months.',
        'Contrast Error & Similar-to-Me Bias: Judging an employee relative to the immediately preceding appraisee rather than objective standards, or favouring raters sharing one’s own alma mater/background.',
      ],
    },
    {
      id: 'hrm-compensation-career',
      heading: '6. Job Evaluation, Compensation Architecture & Career Planning',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'hrm-p9',
          text: 'Strategic compensation balances Internal Equity (pay proportional to relative job worth inside the firm, established via Job Evaluation methods: Ranking, Job Classification, Factor Comparison, and the widely used Point-Factor / Hay Guide Chart method scoring Know-How, Problem Solving, and Accountability), External Equity (benchmarking market pay surveys to attract talent), and Individual Equity (paying higher performers more via merit pay, bonuses, or Employee Stock Ownership Plans — ESOPs).',
        },
        {
          id: 'hrm-p10',
          text: 'Career Management integrates individual Career Planning with institutional Succession Planning. High-potential leaders are mapped on the 9-Box Talent Grid (crossing Performance against Leadership Potential) to target Stretch Assignments, Executive Coaching, and Dual Career Ladders (allowing deep technical specialists in banking IT/quant risk to advance in pay and prestige without forcing them into people-management).',
        },
      ],
    },
    {
      id: 'hrm-analytics-formulas',
      heading: '7. Quantitative HR Metrics & Training ROI',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'hrm-p11',
          text: 'Evidence-based HRM tracks workforce stability, pay positioning, and learning investments through standardized financial and operational metrics.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'hrm-analytics-sheet',
          title: 'Key HR Analytics, Compensation & Training Evaluation Formulas',
          formulas: [
            {
              name: 'Employee Turnover (Attrition) Rate',
              expression: 'Attrition (%) = [ Number of Separations during Period / Average Headcount ] × 100',
              variables: 'Average Headcount = (Opening + Closing Employees) / 2; track Regrettable vs Non-Regrettable separately',
              interpretation: 'High regrettable turnover signals compensation inequity, toxic supervision, or blocked growth.',
            },
            {
              name: 'Training Return on Investment (Phillips Level 5)',
              expression: 'Training ROI (%) = [ (Net Monetary Program Benefits − Program Costs) / Program Costs ] × 100',
              variables: 'Net Benefits = isolated productivity/error-savings gains minus total direct & opportunity costs',
              interpretation: 'Links L&D expenditure directly to bottom-line business value.',
            },
            {
              name: 'Compa-Ratio (Comparative Pay Ratio)',
              expression: 'Compa-Ratio = Employee Actual Base Salary / Salary Grade Midpoint',
              variables: 'Midpoint represents 1.00 (100%) market-competitive pay for fully proficient performance',
              interpretation: 'Below 0.85 flags underpayment/flight risk; above 1.15 signals pay compression or green-circling.',
            },
            {
              name: 'Absenteeism Rate',
              expression: 'Absenteeism (%) = [ Total Workdays Lost to Unscheduled Absence / (Avg Employees × Scheduled Workdays) ] × 100',
              variables: 'Excludes approved annual leave',
              interpretation: 'Early behavioural indicator of burnout, low morale, or supervisory friction.',
            },
          ],
        },
      ],
    },
    {
      id: 'hrm-hrd-ir',
      heading: '8. HRD Climate (OCTAPACE), Industrial Relations & Labour Safeguards',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'hrm-p12',
          text: 'In Indian management literature, Udai Pareek and T.V. Rao pioneered Human Resource Development (HRD) beyond mechanistic HRM, emphasizing an enabling OCTAPACE organizational climate: Openness (free expression), Confrontation (facing problems squarely rather than hiding them), Trust, Authenticity (congruence between words and deeds), Pro-action (initiative), Autonomy, Collaboration, and Experimentation.',
        },
        {
          id: 'hrm-p13',
          text: 'In Industrial Relations, collective bargaining between management and trade unions (governed alongside Works Committees, Conciliation, Arbitration, and Adjudication) maintains workplace harmony. Modern Indian HRM compliance integrates the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal — POSH) Act, 2013 (mandating Internal Complaints Committees for ≥10 employees) and India’s consolidation of 29 central labour laws into four Labour Codes (Wages; Industrial Relations; Social Security; Occupational Safety, Health & Working Conditions).',
        },
      ],
    },
    {
      id: 'hrm-summary',
      heading: '9. Exam Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'hrm-p14',
          text: 'Master core HR distinctions for RBI Grade B Management: Ulrich’s 4 roles; Job Description vs Job Specification; Selection Reliability vs Validity; Kirkpatrick’s 4 Levels + Phillips ROI; BARS, 360-degree, Assessment Centres, and Forced Distribution; all 6 major Rater Biases; Point-Factor Job Evaluation & Compa-Ratio; and Pareek–Rao’s OCTAPACE HRD culture.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-hrm-dessler',
      title: 'Human Resource Management',
      institution: 'Gary Dessler & Biju Varkkey / Pearson',
      chapterOrDocument: 'Job Analysis, Recruitment, Training & Development, Performance Appraisal & Compensation',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-hrm-robbins',
      title: 'Organizational Behavior',
      institution: 'Stephen P. Robbins & Timothy A. Judge / Pearson',
      chapterOrDocument: 'Human Resource Policies and Practices (Selection, Training, Performance Evaluation)',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-hrm-rao',
      title: 'Designing and Managing Human Resource Systems',
      institution: 'Udai Pareek & T.V. Rao / Oxford & IBH',
      chapterOrDocument: 'HRD Climate, OCTAPACE Framework & Appraisal Systems',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-mgmt-hrm-1',
      topicId: 'mgmt-hrm-development',
      subjectId: 'management',
      question:
        'Which performance appraisal tool anchors numerical rating points directly to concrete, observable examples of effective and ineffective job behaviour rather than abstract personality adjectives?',
      options: [
        'Simple Alternation Ranking',
        'Behaviourally Anchored Rating Scales (BARS)',
        'Paired Comparison Method',
        'Confidential Essay Appraisal',
      ],
      correctIndex: 1,
      explanation:
        'BARS integrates Critical Incidents with graphic rating scales, providing behavioural anchors along the scale to sharply reduce rater subjectivity and improve developmental feedback.',
      incorrectOptionExplanations: {
        0: 'Alternation ranking simply orders employees from best to worst without behavioural descriptors.',
        2: 'Paired comparison compares employees two-by-two globally rather than anchoring behaviours.',
        3: 'Confidential essays rely on unstructured prose prone to rater writing bias.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-hrm-2',
      topicId: 'mgmt-hrm-development',
      subjectId: 'management',
      question:
        'In Donald Kirkpatrick’s Four-Level Training Evaluation Model, testing trainees three months after a credit-risk workshop to verify whether they actually apply new underwriting models in daily loan files corresponds to:',
      options: [
        'Level 1: Reaction',
        'Level 2: Learning',
        'Level 3: Behaviour (Transfer of Training)',
        'Level 4: Organizational Results',
      ],
      correctIndex: 2,
      explanation:
        'Level 1 measures immediate trainee satisfaction; Level 2 tests classroom knowledge/skill acquisition; Level 3 assesses actual on-the-job behavioural transfer; Level 4 tracks bottom-line organizational outcomes (e.g., lower NPAs).',
      incorrectOptionExplanations: {
        0: 'Reaction is measured via immediate post-session feedback forms.',
        1: 'Learning is measured via pre/post classroom tests or simulations.',
        3: 'Results measure macro KPIs like NPA reduction or revenue growth, not individual behavioural transfer.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-hrm-3',
      topicId: 'mgmt-hrm-development',
      subjectId: 'management',
      question:
        'A branch head rates an employee poorly across all ten appraisal criteria—including quantitative output, analytical rigour, and teamwork—solely because the employee missed one dress-code norm in Q1. Which appraisal bias is illustrated?',
      options: [
        'Central Tendency Bias',
        'Horn Effect',
        'Recency Error',
        'Leniency Bias',
      ],
      correctIndex: 1,
      explanation:
        'The Horn Effect (the negative counterpart to the Halo Effect) occurs when one unfavourable trait or isolated incident depresses ratings across all unrelated performance dimensions.',
      incorrectOptionExplanations: {
        0: 'Central Tendency clusters all staff around average midpoint scores.',
        2: 'Recency Error overweights events from the very end of the appraisal period.',
        3: 'Leniency Bias gives uniformly inflated high ratings to everyone.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-hrm-4',
      topicId: 'mgmt-hrm-development',
      subjectId: 'management',
      question:
        'If a salary grade has a market midpoint of ₹16,00,000 per annum and an employee in that grade earns ₹13,60,000, what is the employee’s Compa-Ratio and what does it indicate?',
      options: [
        '1.18; the employee is paid above grade midpoint',
        '0.85; the employee is positioned below grade midpoint in the lower salary quartile',
        '0.50; the employee is eligible for immediate termination',
        '1.00; exact midpoint parity',
      ],
      correctIndex: 1,
      explanation:
        'Compa-Ratio = Actual Pay / Grade Midpoint = ₹13,60,000 / ₹16,00,000 = 0.85 (85%), typical for newer entrants in a grade or a signal of potential underpayment if the employee is already a veteran top performer.',
      incorrectOptionExplanations: {
        0: '1.18 is ₹16L / ₹13.6L (inverted ratio).',
        2: '0.50 would correspond to ₹8,00,000.',
        3: '1.00 applies only when Actual Pay equals the ₹16,00,000 midpoint.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-hrm-5',
      topicId: 'mgmt-hrm-development',
      subjectId: 'management',
      question:
        'Which of the following combinations accurately represents the two distinct documents produced by a systematic Job Analysis?',
      options: [
        'Balance Sheet and Income Statement',
        'Job Description (tasks, duties, working conditions) and Job Specification (human qualifications, skills, traits)',
        'MBO Scorecard and Forced Distribution Curve',
        'Code of Ethics and Whistleblower Policy',
      ],
      correctIndex: 1,
      explanation:
        'Job Analysis produces a Job Description (focusing on the job itself) and a Job Specification (focusing on the minimum human attributes required to perform that job).',
      incorrectOptionExplanations: {
        0: 'Balance Sheet and Income Statement are financial accounting statements.',
        2: 'MBO and Forced Distribution are performance appraisal techniques.',
        3: 'Codes of Ethics and Whistleblower policies are corporate governance instruments.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
