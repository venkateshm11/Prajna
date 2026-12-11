import type { StudyTopic } from '../../types/content';

export const mgmtOrgStructureChange: StudyTopic = {
  id: 'mgmt-org-structure-change',
  subjectId: 'management',
  unitId: 'mgmt-u1',
  unitTitle: 'Principles, Structure & Organizational Behaviour',
  chapterId: 'mgmt-c2',
  chapterTitle: 'Organizational Structure, Delegation & Change Management',
  title: 'Organizational Structure, Authority, Culture & Change Management',
  description:
    'Comprehensive guide to organizational design elements (span of control, centralization, formalization), Mechanistic vs Organic models, Functional/Divisional/Matrix/Virtual structures, Line & Staff authority, Delegation vs Decentralization, Schein’s Culture model, and Lewin & Kotter’s Change Management frameworks.',
  syllabusMapping: ['rbi-mgmt-principles-hrm'],
  examTags: ['RBI Grade B Management'],
  difficulty: 'intermediate',
  estimatedMinutes: 38,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  importantFacts: [
    'Robbins & Judge identify six core elements of organizational structure: Work Specialization, Departmentalization, Chain of Command, Span of Control, Centralization/Decentralization, and Formalization.',
    'Tom Burns and G.M. Stalker distinguished Mechanistic structures (rigid hierarchy, high formalization, suited to stable environments) from Organic structures (flat, cross-functional, decentralized, suited to dynamic innovation).',
    'A Matrix Structure combines functional and product/project departmentalization simultaneously, violating Fayol’s Unity of Command to gain cross-functional agility at the cost of potential role conflict.',
    'Delegation transfers task authority between an individual superior and subordinate (retaining ultimate accountability with the superior), whereas Decentralization is a systematic organization-wide philosophy dispersing decision-making downward.',
    'Edgar Schein models Organizational Culture across three deepening layers: observable Artifacts, conscious Espoused Values, and unconscious Basic Underlying Assumptions.',
    'Kurt Lewin’s Change Model proceeds through Unfreezing → Movement (Changing) → Refreezing, driven by Force-Field Analysis (strengthening driving forces or weakening restraining forces).',
    'John Kotter’s 8-Step Change Model begins by establishing a Sense of Urgency, forming a Powerful Guiding Coalition, and creating a Vision before embedding changes into culture.',
  ],
  sections: [
    {
      id: 'osc-elements',
      heading: '1. Six Structural Design Elements & Departmentalization Bases',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'osc-p1',
          text: 'Organizational structure defines how job tasks are formally divided, grouped, and coordinated. Following Robbins & Judge, managers answer six foundational design questions: (1) Work Specialization (division of labour); (2) Departmentalization (grouping jobs by Function, Product/Service, Geography, Process, or Customer segment); (3) Chain of Command (unbroken line of authority and Unity of Command); (4) Span of Control (number of subordinates a manager efficiently directs—narrow spans yield tall hierarchies with high overhead, whereas wide spans yield flat, agile hierarchies); (5) Centralization vs Decentralization (concentration of decision rights); and (6) Formalization (degree of SOP standardization).',
          keyPoint: true,
        },
        {
          id: 'osc-p2',
          text: 'Alfred Chandler’s classic dictum—"Structure follows Strategy"—established that corporate shifts toward product diversification or geographic expansion force corresponding structural redesigns (from centralized functional firms to multi-divisional M-form corporations) to prevent administrative overload.',
        },
      ],
    },
    {
      id: 'osc-mech-org',
      heading: '2. Mechanistic vs Organic Models & Mintzberg’s Configurations',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'osc-p3',
          text: 'Contingency theorists Tom Burns and G.M. Stalker demonstrated that no single structure fits all industries. Mechanistic organizations thrive in predictable cost-efficiency markets (e.g., mass manufacturing, core compliance), whereas Organic organizations excel in turbulent R&D, FinTech, and knowledge-intensive environments.',
        },
        {
          id: 'osc-p4',
          text: 'Henry Mintzberg further identified five structural configurations built from five organizational parts (Strategic Apex, Middle Line, Operating Core, Technostructure, Support Staff): Simple Structure (startup), Machine Bureaucracy (standardized mass operations), Professional Bureaucracy (hospitals/universities empowering trained specialists), Divisionalized Form (autonomous business units), and Adhocracy (project teams innovating rapidly).',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'osc-structures-table',
            caption: 'Comparative Matrix of Major Organizational Structures',
            headers: ['Structure Type', 'Core Design Logic', 'Strengths', 'Key Limitations'],
            rows: [
              [
                'Functional Structure',
                'Groups specialists by shared skill (Finance, HR, IT, Ops)',
                'Deep functional expertise, economies of scale, clear career paths',
                'Departmental silos ("tunnel vision"), slow inter-unit coordination, weak P&L accountability',
              ],
              [
                'Divisional Structure',
                'Self-contained units by Product, Geography, or Customer (M-Form)',
                'Clear profit/loss accountability, rapid market adaptation, holistic product focus',
                'Duplication of staff functions (HR/IT in every division), internal competition',
              ],
              [
                'Matrix Structure',
                'Dual chain of command combining Functional + Project/Product lines',
                'Optimal sharing of scarce experts across projects, high cross-functional communication',
                'Violates Unity of Command; power struggles between dual bosses, role ambiguity & stress',
              ],
              [
                'Virtual / Network Structure',
                'Small core hub outsourcing manufacturing, logistics & IT to external partners',
                'Extreme capital flexibility, global best-in-class partners, minimal fixed overhead',
                'Loss of direct control over outsourced quality, IP leakage, partner dependency',
              ],
              [
                'Boundaryless / Team Structure',
                'Eliminates vertical hierarchy & external walls via self-managed cross-functional teams',
                'Empowers frontline speed, breaks bureaucratic silos, fosters learning',
                'Requires high employee maturity, trust & shared culture to avoid coordination chaos',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'osc-authority',
      heading: '3. Authority, Line vs Staff, Delegation & Decentralization',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'osc-p5',
          text: 'Authority is the legitimate, positional right to direct action and commit resources (Max Weber’s Rational-Legal authority), whereas Power is the broader capacity to influence behaviour (French & Raven’s 5 bases: Coercive, Reward, Legitimate [formal], Expert, and Referent [personal charisma]). Line Authority grants direct command over core mission-critical units (e.g., Retail Credit Operations in a bank), whereas Staff Authority is advisory and supportive (e.g., Legal Counsel, HR Advisory, Economic Research), though Functional Authority grants specialized units limited command over specific procedures (e.g., Audit/Compliance directives).',
        },
        {
          id: 'osc-p6',
          text: 'Delegation consists of three inseparable steps: (1) Assignment of duties, (2) Granting of commensurate authority (Parity Principle), and (3) Creation of accountability/obligation. Crucially, the "Absoluteness of Accountability" principle holds that a manager can delegate authority, NEVER ultimate accountability—if the subordinate fails, the delegating manager remains accountable to higher tiers.',
        },
      ],
      visuals: [
        {
          type: 'formula-sheet',
          id: 'osc-span-formulas',
          title: 'Structural Span, Hierarchy & Empowerment Relationships',
          formulas: [
            {
              name: 'Managerial Span vs Hierarchy Levels (for N Operational Staff)',
              expression: 'Operational Capacity ≈ Span^Levels  (e.g., Span 4 × 6 levels ≈ 4,096 staff; Span 8 × 4 levels ≈ 4,096 staff)',
              variables: 'Doubling Span of Control from 4 to 8 cuts managerial layers and supervisory headcount sharply',
              interpretation: 'Explains why widening span flattens tall bureaucracies and accelerates upward communication.',
            },
            {
              name: 'Delegation Parity Equation',
              expression: 'Delegated Authority ≡ Assigned Responsibility  (while Ultimate Accountability remains invariant)',
              variables: 'Authority > Responsibility invites abuse; Responsibility > Authority causes powerlessness',
              interpretation: 'Effective delegation balances empowerment with accountability.',
            },
            {
              name: 'Lewin’s Force-Field Equilibrium',
              expression: 'Status Quo Equilibrium: Σ(Driving Forces) = Σ(Restraining Forces)',
              variables: 'Change occurs when Driving Forces > Restraining Forces or Restraining Forces are reduced',
              interpretation: 'Weakening restraining fears (training, participation) avoids the backlash of brute-force pushing.',
            },
          ],
        },
      ],
    },
    {
      id: 'osc-culture',
      heading: '4. Organizational Culture: Schein’s Three Levels & Socialization',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'osc-p7',
          text: 'Organizational Culture is a system of shared meaning held by members that distinguishes the organization from others. Edgar Schein conceptualized culture at three levels of visibility: (1) Artifacts (visible dress codes, office layouts, rituals, jargon); (2) Espoused Values and Beliefs (official mission statements, ethics charters, strategic priorities); and (3) Basic Underlying Assumptions (deeply internalized, taken-for-granted unconscious norms that actually drive daily risk-taking or deference when pressure hits).',
        },
        {
          id: 'osc-p8',
          text: 'A Strong Culture (intense, widely shared core values) reinforces behavioural consistency and reduces need for dense formal rules, yet can become a liability during mergers, digital disruption, or regulatory reform by breeding conformity and resistance ("the way we’ve always done it"). Culture is transmitted through stories, rituals, material symbols, language, and three-stage Socialization (Pre-arrival → Encounter → Metamorphosis).',
        },
      ],
    },
    {
      id: 'osc-change-models',
      heading: '5. Planned Change Frameworks: Lewin’s 3-Step & Kotter’s 8-Step Models',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'osc-p9',
          text: 'Kurt Lewin (1947) modeled planned change in three phases: Unfreezing (disrupting the status quo by elevating dissatisfaction with current performance and lowering psychological anxiety), Movement/Changing (implementing new structures, processes, and behaviours), and Refreezing (institutionalizing new habits via reward systems, policies, and norms so organizations do not snap back).',
          keyPoint: true,
        },
        {
          id: 'osc-p10',
          text: 'Observing why large corporate transformations fail, John Kotter expanded Lewin’s framework into an actionable 8-step sequence—warning that skipping early coalition-building or declaring premature victory causes transformation collapse.',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'osc-kotter-flow',
          title: 'John Kotter’s 8-Step Model Mapped onto Kurt Lewin’s 3 Stages',
          steps: [
            {
              step: 1,
              title: 'UNFREEZE (Steps 1–4): Urgency, Coalition, Vision, Communicate',
              detail: 'Create a compelling Sense of Urgency; assemble a Guiding Coalition; craft a clear Vision; communicate it relentlessly.',
            },
            {
              step: 2,
              title: 'MOVE / CHANGE (Steps 5–6): Empower Action & Short-Term Wins',
              detail: 'Remove structural obstacles to empower broad action; engineer visible Short-Term Wins to build credibility and momentum.',
            },
            {
              step: 3,
              title: 'REFREEZE (Steps 7–8): Consolidate Gains & Anchor in Culture',
              detail: 'Leverage early wins to drive deeper system changes (avoid premature victory); anchor new norms into hiring, promotion & culture.',
            },
          ],
        },
      ],
    },
    {
      id: 'osc-resistance',
      heading: '6. Managing Resistance to Change (Kotter & Schlesinger)',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'osc-p11',
          text: 'Resistance to change is not irrational stubbornness; it often alerts leaders to flawed assumptions. Individual sources include habit, security fears, economic loss anxiety, fear of the unknown, and selective information processing. Organizational sources include structural inertia, limited focus of change, group inertia, threat to expertise, and threat to established power/resource allocations.',
        },
      ],
      bulletPoints: [
        'Education & Communication: Overcoming misinformation when resistance stems from inaccurate data (time-consuming if many stakeholders).',
        'Participation & Involvement: Co-designing change with resisters builds psychological ownership and superior quality, though slower.',
        'Facilitation & Support: Retraining, counseling, and transition leave when fear/anxiety drives pushback.',
        'Negotiation & Agreement: Offering tangible trade-offs (e.g., union severance/upskilling packages) when powerful coalitions stand to lose.',
        'Manipulation & Co-optation: Symbolic inclusion or selective framing—fast and cheap, but backfires severely if perceived as deceptive.',
        'Explicit & Implicit Coercion: Top-down directives/transfers as last resort when speed is existential (crisis turnaround).',
      ],
    },
    {
      id: 'osc-od',
      heading: '7. Organizational Development (OD) Interventions & Learning Organizations',
      kind: 'types',
      paragraphs: [
        {
          id: 'osc-p12',
          text: 'Organizational Development (OD) applies humanistic behavioural science interventions—Sensitivity Training (T-Groups), Survey Feedback, Process Consultation, Team Building, Intergroup Development, and Appreciative Inquiry (focusing on positive core strengths rather than deficits)—to boost organizational effectiveness and employee well-being simultaneously. Peter Senge’s Learning Organization extends continuous adaptability via Systems Thinking, Personal Mastery, Mental Models, Shared Vision, and Team Learning.',
        },
      ],
    },
    {
      id: 'osc-limitations',
      heading: '8. Structural Pathologies & Change Failure Modes',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'osc-p13',
          text: 'Structural redesigns often fail when leaders redraw reporting charts ("re-boxing") without changing underlying incentive metrics, decision rights, or cultural assumptions. Matrix organizations commonly suffer "matrix paralysis" when dual supervisors stall on compromises; excessive decentralization without risk controls breeds compliance breaches (seen in rogue bank branch lending); and incessant top-down reorganizations induce "change fatigue" and cynicism.',
        },
      ],
    },
    {
      id: 'osc-summary',
      heading: '9. Exam Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'osc-p14',
          text: 'Key exam distinctions: 6 structural elements; Mechanistic vs Organic (Burns & Stalker); Matrix dual-command trade-offs; Absoluteness of Accountability in Delegation vs system-wide Decentralization; French & Raven’s 5 Power Bases (Expert/Referent drive higher commitment than Coercive); Schein’s 3 cultural layers; Lewin’s Unfreeze–Change–Refreeze + Force-Field Analysis; and Kotter’s 8-Step sequence.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-osc-robbins',
      title: 'Organizational Behavior',
      institution: 'Stephen P. Robbins & Timothy A. Judge / Pearson',
      chapterOrDocument: 'Chapters on Foundations of Organization Structure, Organizational Culture & Organizational Change',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-osc-kotter',
      title: 'Leading Change',
      institution: 'John P. Kotter / Harvard Business Review Press',
      chapterOrDocument: 'The Eight-Stage Process of Creating Major Change',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-osc-koontz',
      title: 'Essentials of Management',
      institution: 'Harold Koontz & Heinz Weihrich / McGraw Hill',
      chapterOrDocument: 'Part III: Organizing (Line/Staff, Delegation, Decentralization & Org Culture)',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-mgmt-osc-1',
      topicId: 'mgmt-org-structure-change',
      subjectId: 'management',
      question:
        'Under the "Absoluteness of Accountability" principle in organizational delegation, what happens when a branch manager delegates credit-appraisal authority to a deputy manager who subsequently makes a negligent error?',
      options: [
        'Accountability transfers completely to the deputy manager, absolving the branch manager.',
        'Authority is delegated downward, but ultimate accountability remains with the branch manager.',
        'Both authority and responsibility cease to exist until HR intervenes.',
        'The error automatically converts the organization into a Matrix structure.',
      ],
      correctIndex: 1,
      explanation:
        'A manager can delegate tasks and grant commensurate authority, but ultimate accountability to higher management can never be abdicated or delegated away.',
      incorrectOptionExplanations: {
        0: 'Accountability flows upward and cannot be passed off completely by delegating.',
        2: 'Delegation requires parity of authority and responsibility, not suspension of roles.',
        3: 'Single-boss delegation remains within a line hierarchy, not a dual-boss Matrix.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-osc-2',
      topicId: 'mgmt-org-structure-change',
      subjectId: 'management',
      question:
        'Which structural design identified by Burns and Stalker is characterized by cross-functional teams, wide spans of control, low formalization, decentralized authority, and high adaptability to turbulent innovation environments?',
      options: [
        'Mechanistic Organization',
        'Organic Organization',
        'Machine Bureaucracy',
        'Tall Functional Hierarchy',
      ],
      correctIndex: 1,
      explanation:
        'Organic structures emphasize flat, flexible networks, lateral communication, and decentralization—ideal for dynamic, uncertain environments, in contrast to rigid Mechanistic hierarchies.',
      incorrectOptionExplanations: {
        0: 'Mechanistic models rely on rigid hierarchy, narrow spans, high formalization, and centralized control.',
        2: 'Machine Bureaucracy is Mintzberg’s archetype of standardized, mechanistic routine operations.',
        3: 'Tall functional hierarchies maximize vertical layering and narrow spans.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-osc-3',
      topicId: 'mgmt-org-structure-change',
      subjectId: 'management',
      question:
        'In Edgar Schein’s three-level model of Organizational Culture, which layer represents deeply ingrained, unconscious, taken-for-granted beliefs that actually govern employee behaviour during crises?',
      options: [
        'Observable Artifacts',
        'Espoused Values',
        'Basic Underlying Assumptions',
        'Formal SOP Manuals',
      ],
      correctIndex: 2,
      explanation:
        'Schein’s deepest level—Basic Underlying Assumptions—consists of unconscious, taken-for-granted perceptions and values that dictate true behaviour even when they contradict publicly stated Espoused Values.',
      incorrectOptionExplanations: {
        0: 'Artifacts are surface-level visible symbols, architecture, and dress codes.',
        1: 'Espoused Values are stated corporate slogans and philosophies, which may diverge from actual practice.',
        3: 'SOP manuals are formalization instruments, not Schein’s deepest cultural assumptions.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-osc-4',
      topicId: 'mgmt-org-structure-change',
      subjectId: 'management',
      question:
        'According to Kurt Lewin’s Force-Field Analysis of organizational change, why is reducing Restraining Forces often superior to merely increasing Driving Forces?',
      options: [
        'Because increasing driving forces automatically violates SEBI LODR norms.',
        'Because pushing harder with driving forces triggers proportional defensive pushback and tension, whereas lowering restraining forces moves equilibrium smoothly with less resistance.',
        'Because restraining forces do not exist in public sector banks.',
        'Because Lewin eliminated the "Refreezing" stage from change management.',
      ],
      correctIndex: 1,
      explanation:
        'In Lewin’s field theory, escalating pressure (driving forces) often heightens anxiety and counter-resistance, whereas addressing fears and barriers (restraining forces) via training and participation lowers tension and stabilizes change.',
      incorrectOptionExplanations: {
        0: 'Force-field dynamics are psychological/organizational, unrelated to SEBI LODR.',
        2: 'Public and private bureaucracies alike exhibit strong structural and individual restraining forces.',
        3: 'Refreezing is the essential third stage of Lewin’s 3-step model.',
      },
      difficulty: 'intermediate',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-mgmt-osc-5',
      topicId: 'mgmt-org-structure-change',
      subjectId: 'management',
      question:
        'In John Kotter’s 8-Step Model for Leading Change, what is the FIRST step an organization must take before crafting a vision or empowering broad-based action?',
      options: [
        'Consolidate gains and anchor changes in corporate culture',
        'Establish a Sense of Urgency',
        'Generate short-term wins',
        'Replace all middle managers with external consultants',
      ],
      correctIndex: 1,
      explanation:
        'Kotter’s Step 1 is Establishing a Sense of Urgency to overcome organizational complacency, followed by Step 2 (Creating a Guiding Coalition) and Step 3 (Developing a Vision and Strategy).',
      incorrectOptionExplanations: {
        0: 'Anchoring changes in culture is Step 8 (the final stage).',
        2: 'Generating short-term wins is Step 6.',
        3: 'Wholesale replacement of middle managers is not a step in Kotter’s framework.',
      },
      difficulty: 'foundation',
      examRelevance: ['RBI Grade B Management'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
