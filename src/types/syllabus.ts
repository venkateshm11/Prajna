import type { ExamTag, SubjectId } from './content';

export type SyllabusStatus =
  | 'not_planned'
  | 'planned'
  | 'content_drafted'
  | 'content_reviewed'
  | 'verified'
  | 'published';

export type ExamFamily =
  | 'UPSC Civil Services'
  | 'RBI Grade B'
  | 'SBI Banking'
  | 'IBPS Banking'
  | 'IBPS RRB';

export interface SyllabusItem {
  id: string;
  examFamily: ExamFamily;
  examStage: ExamTag;
  examYear: string;
  officialDocument: string;
  subjectId: SubjectId;
  paperOrSection: string;
  syllabusTopic: string;
  subtopics: string[];
  mappedTopicIds: string[];
  status: SyllabusStatus;
  reviewNote?: string;
}

export interface CoverageGapReport {
  totalSyllabusItems: number;
  statusBreakdown: Record<SyllabusStatus, number>;
  missingTopicMappings: SyllabusItem[];
  incompleteChapters: {
    subjectId: SubjectId;
    chapterId: string;
    chapterTitle: string;
    publishedTopics: number;
    plannedSyllabusItems: number;
  }[];
  unverifiedContentTopics: string[];
  topicsMissingReferences: string[];
  duplicateTopicTitles: string[];
  examMappingGaps: string[];
  byExamStage: {
    examStage: ExamTag;
    total: number;
    publishedOrVerified: number;
    planned: number;
    notPlanned: number;
  }[];
}
