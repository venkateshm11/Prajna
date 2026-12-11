export type ExamTag =
  | 'UPSC Prelims'
  | 'UPSC Mains GS I'
  | 'UPSC Mains GS II'
  | 'UPSC Mains GS III'
  | 'UPSC Mains GS IV'
  | 'RBI Grade B Phase I'
  | 'RBI Grade B ESI'
  | 'RBI Grade B Finance'
  | 'RBI Grade B Management'
  | 'SBI PO'
  | 'SBI Clerk'
  | 'IBPS PO'
  | 'IBPS Clerk'
  | 'IBPS RRB PO'
  | 'IBPS RRB Clerk';

export type SubjectId =
  | 'history'
  | 'polity'
  | 'economics'
  | 'geography'
  | 'environment'
  | 'science-technology'
  | 'indian-society'
  | 'governance'
  | 'international-relations'
  | 'internal-security'
  | 'disaster-management'
  | 'banking-awareness'
  | 'finance'
  | 'management';

export type DifficultyLevel = 'foundation' | 'intermediate' | 'advanced';

export interface SourceReference {
  id: string;
  title: string;
  institution: string;
  chapterOrDocument: string;
  sectionOrPage?: string;
  url?: string;
  lastVerified: string;
  notes?: string;
}

export interface ContentTable {
  id: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface TimelineItem {
  yearOrPeriod: string;
  event: string;
  significance: string;
}

export interface FlowStep {
  step: number;
  title: string;
  detail: string;
}

export interface FormulaItem {
  name: string;
  expression: string;
  variables: string;
  interpretation: string;
}

export interface HierarchyNode {
  label: string;
  note?: string;
  children?: HierarchyNode[];
}

export type VisualAid =
  | { type: 'table'; table: ContentTable }
  | { type: 'timeline'; id: string; title: string; items: TimelineItem[] }
  | { type: 'flowchart'; id: string; title: string; steps: FlowStep[] }
  | { type: 'formula-sheet'; id: string; title: string; formulas: FormulaItem[] }
  | { type: 'hierarchy'; id: string; title: string; root: HierarchyNode };

export type TopicSectionKind =
  | 'introduction'
  | 'definitions'
  | 'core-concepts'
  | 'detailed-explanation'
  | 'classification'
  | 'characteristics'
  | 'types'
  | 'historical-development'
  | 'provisions-institutions'
  | 'articles-legislation'
  | 'committees-reports'
  | 'examples-applications'
  | 'comparison'
  | 'process-mechanism'
  | 'pros-cons'
  | 'limitations-challenges'
  | 'facts-figures'
  | 'cross-subject-links'
  | 'exam-relevance'
  | 'revision-summary';

export interface TopicParagraph {
  id: string;
  text: string;
  keyPoint?: boolean;
}

export interface SubtopicBlock {
  id: string;
  heading: string;
  paragraphs: TopicParagraph[];
  bulletPoints?: string[];
}

export interface TopicSection {
  id: string;
  heading: string;
  kind: TopicSectionKind;
  paragraphs: TopicParagraph[];
  bulletPoints?: string[];
  callout?: {
    title: string;
    body: string;
    variant: 'concept' | 'exam-tip' | 'dispute' | 'caution';
  };
  visuals?: VisualAid[];
  subtopics?: SubtopicBlock[];
}

export interface MCQQuestion {
  id: string;
  topicId: string;
  subjectId: SubjectId;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  incorrectOptionExplanations?: Partial<Record<0 | 1 | 2 | 3, string>>;
  difficulty: DifficultyLevel;
  examRelevance: ExamTag[];
  sourceLabel: 'Original Practice Question';
}

export interface CrossSubjectConnection {
  subjectId: SubjectId;
  rationale: string;
}

export interface StudyTopic {
  id: string;
  subjectId: SubjectId;
  unitId: string;
  unitTitle: string;
  chapterId: string;
  chapterTitle: string;
  title: string;
  description: string;
  syllabusMapping: string[];
  examTags: ExamTag[];
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  contentVersion: string;
  lastReviewed: string;
  isMasterTopic?: boolean;
  crossSubjectConnections?: CrossSubjectConnection[];
  importantFacts: string[];
  sections: TopicSection[];
  references: SourceReference[];
  mcqs: MCQQuestion[];
}

export interface TopicSummary {
  id: string;
  subjectId: SubjectId;
  unitId: string;
  unitTitle: string;
  chapterId: string;
  chapterTitle: string;
  title: string;
  description: string;
  syllabusMapping: string[];
  examTags: ExamTag[];
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  contentVersion: string;
  lastReviewed: string;
  isMasterTopic?: boolean;
  crossSubjectConnections?: CrossSubjectConnection[];
  importantFacts: string[];
  keywords: string[];
  mcqCount: number;
  referenceCount: number;
}

export interface ChapterDefinition {
  id: string;
  title: string;
  topicIds: string[];
}

export interface UnitDefinition {
  id: string;
  title: string;
  chapters: ChapterDefinition[];
}

export interface SubjectMetadata {
  id: SubjectId;
  title: string;
  shortTitle: string;
  category: 'core-gs' | 'banking' | 'finance' | 'management';
  description: string;
  examTags: ExamTag[];
  units: UnitDefinition[];
}

export interface SubjectContentBundle {
  subjectId: SubjectId;
  topics: Record<string, StudyTopic>;
}
