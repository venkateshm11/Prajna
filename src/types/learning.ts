import type { ExamTag, SubjectId } from './content';

export type ReadingStatus = 'unstarted' | 'in_progress' | 'completed';

export interface TopicProgressRecord {
  topicId: string;
  subjectId: SubjectId;
  status: ReadingStatus;
  lastVisitedAt: string;
  completedAt?: string;
}

export type BookmarkTargetType = 'topic' | 'section' | 'paragraph';

export interface BookmarkRecord {
  id: string;
  topicId: string;
  subjectId: SubjectId;
  topicTitle: string;
  targetType: BookmarkTargetType;
  sectionId?: string;
  sectionTitle?: string;
  paragraphId?: string;
  excerpt?: string;
  createdAt: string;
}

export interface PersonalNoteRecord {
  id: string;
  topicId: string;
  subjectId: SubjectId;
  topicTitle: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export type HighlightColor = 'amber' | 'emerald' | 'sky' | 'rose';

export interface HighlightRecord {
  id: string;
  topicId: string;
  subjectId: SubjectId;
  topicTitle: string;
  sectionId: string;
  sectionTitle: string;
  paragraphId: string;
  text: string;
  startOffset?: number;
  endOffset?: number;
  color: HighlightColor;
  createdAt: string;
}

export interface QuizAttemptRecord {
  id: string;
  questionId: string;
  topicId: string;
  subjectId: SubjectId;
  selectedIndex: 0 | 1 | 2 | 3;
  isCorrect: boolean;
  attemptedAt: string;
}

export type ThemePreference = 'light' | 'dark' | 'system';

export interface UserPreferences {
  id: 'user-preferences';
  theme: ThemePreference;
  fontSize: 'sm' | 'md' | 'lg';
  defaultExamFilter: ExamTag | 'ALL';
  updatedAt: string;
}

export interface UserDataExportPayload {
  schemaVersion: 1;
  exportedAt: string;
  app: 'Prajna';
  progress: TopicProgressRecord[];
  bookmarks: BookmarkRecord[];
  notes: PersonalNoteRecord[];
  highlights: HighlightRecord[];
  quizAttempts: QuizAttemptRecord[];
  preferences: UserPreferences;
}
