import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { SubjectId } from '../types/content';
import type {
  BookmarkRecord,
  BookmarkTargetType,
  HighlightColor,
  HighlightRecord,
  PersonalNoteRecord,
  QuizAttemptRecord,
  ReadingStatus,
  TopicProgressRecord,
  UserPreferences,
} from '../types/learning';
import {
  DEFAULT_PREFERENCES,
  deleteBookmark,
  deleteHighlight,
  deleteNote,
  getAllBookmarks,
  getAllHighlights,
  getAllNotes,
  getAllProgress,
  getAllQuizAttempts,
  getPreferences,
  saveBookmark,
  saveHighlight,
  saveNote,
  savePreferences,
  saveQuizAttempt,
  upsertTopicProgress,
} from '../lib/db';
import {
  cacheSubjectForOffline,
  inspectOfflineCacheStatus,
  type OfflineCacheStatus,
} from '../lib/offlineCache';

interface LearningContextValue {
  loaded: boolean;
  progressMap: Record<string, TopicProgressRecord>;
  bookmarks: BookmarkRecord[];
  notes: PersonalNoteRecord[];
  highlights: HighlightRecord[];
  quizAttempts: QuizAttemptRecord[];
  preferences: UserPreferences;
  isOnline: boolean;
  cacheStatus: OfflineCacheStatus;
  setTopicStatus: (topicId: string, subjectId: SubjectId, status: ReadingStatus) => Promise<void>;
  markTopicVisited: (topicId: string, subjectId: SubjectId) => Promise<void>;
  toggleBookmark: (input: {
    topicId: string;
    subjectId: SubjectId;
    topicTitle: string;
    targetType: BookmarkTargetType;
    sectionId?: string;
    sectionTitle?: string;
    paragraphId?: string;
    excerpt?: string;
  }) => Promise<boolean>;
  removeBookmark: (id: string) => Promise<void>;
  savePersonalNote: (input: {
    id?: string;
    topicId: string;
    subjectId: SubjectId;
    topicTitle: string;
    title: string;
    content: string;
  }) => Promise<void>;
  removePersonalNote: (id: string) => Promise<void>;
  addHighlight: (input: {
    topicId: string;
    subjectId: SubjectId;
    topicTitle: string;
    sectionId: string;
    sectionTitle: string;
    paragraphId: string;
    text: string;
    color?: HighlightColor;
  }) => Promise<void>;
  removeHighlight: (id: string) => Promise<void>;
  recordQuizAttempt: (input: {
    questionId: string;
    topicId: string;
    subjectId: SubjectId;
    selectedIndex: 0 | 1 | 2 | 3;
    isCorrect: boolean;
  }) => Promise<void>;
  updatePreferences: (patch: Partial<UserPreferences>) => Promise<void>;
  refreshFromDb: () => Promise<void>;
  refreshCacheStatus: () => Promise<void>;
  downloadSubjectOffline: (subjectId: SubjectId) => Promise<boolean>;
}

const LearningContext = createContext<LearningContextValue | undefined>(undefined);

function applyThemeToDocument(theme: UserPreferences['theme']): void {
  if (typeof document === 'undefined') return;
  try {
    localStorage.setItem('prajna-theme', theme);
  } catch {
    // Ignore
  }
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const shouldDark = theme === 'dark' || (theme === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', shouldDark);
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loaded, setLoaded] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, TopicProgressRecord>>({});
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [notes, setNotes] = useState<PersonalNoteRecord[]>([]);
  const [highlights, setHighlights] = useState<HighlightRecord[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptRecord[]>([]);
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [cacheStatus, setCacheStatus] = useState<OfflineCacheStatus>({
    cacheApiSupported: false,
    serviceWorkerActive: false,
    appShellCached: false,
    cachedSubjectIds: [],
    totalSubjects: 14,
  });

  const refreshCacheStatus = useCallback(async () => {
    const status = await inspectOfflineCacheStatus();
    setCacheStatus(status);
  }, []);

  const refreshFromDb = useCallback(async () => {
    const [progList, bms, nts, hls, attempts, prefs] = await Promise.all([
      getAllProgress(),
      getAllBookmarks(),
      getAllNotes(),
      getAllHighlights(),
      getAllQuizAttempts(),
      getPreferences(),
    ]);

    const map: Record<string, TopicProgressRecord> = {};
    for (const item of progList) {
      map[item.topicId] = item;
    }
    setProgressMap(map);
    setBookmarks(bms);
    setNotes(nts);
    setHighlights(hls);
    setQuizAttempts(attempts);
    setPreferences(prefs);
    applyThemeToDocument(prefs.theme);
    setLoaded(true);
  }, []);

  useEffect(() => {
    void refreshFromDb();
    void refreshCacheStatus();
  }, [refreshFromDb, refreshCacheStatus]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    const onMediaChange = () => {
      if (preferences.theme === 'system') {
        applyThemeToDocument('system');
      }
    };
    media?.addEventListener?.('change', onMediaChange);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      media?.removeEventListener?.('change', onMediaChange);
    };
  }, [preferences.theme]);

  const setTopicStatus = useCallback(
    async (topicId: string, subjectId: SubjectId, status: ReadingStatus) => {
      const now = new Date().toISOString();
      const record: TopicProgressRecord = {
        topicId,
        subjectId,
        status,
        lastVisitedAt: now,
        completedAt: status === 'completed' ? now : undefined,
      };
      setProgressMap((prev) => ({ ...prev, [topicId]: record }));
      await upsertTopicProgress(record);
    },
    []
  );

  const markTopicVisited = useCallback(async (topicId: string, subjectId: SubjectId) => {
    const now = new Date().toISOString();
    let recordToPersist: TopicProgressRecord | null = null;
    setProgressMap((prev) => {
      const existing = prev[topicId];
      const nextStatus: ReadingStatus =
        existing?.status === 'completed' ? 'completed' : 'in_progress';
      const record: TopicProgressRecord = {
        topicId,
        subjectId,
        status: nextStatus,
        lastVisitedAt: now,
        completedAt: existing?.completedAt,
      };
      recordToPersist = record;
      return { ...prev, [topicId]: record };
    });
    if (recordToPersist) {
      await upsertTopicProgress(recordToPersist);
    }
  }, []);

  const toggleBookmark = useCallback(
    async (input: {
      topicId: string;
      subjectId: SubjectId;
      topicTitle: string;
      targetType: BookmarkTargetType;
      sectionId?: string;
      sectionTitle?: string;
      paragraphId?: string;
      excerpt?: string;
    }) => {
      const existing = bookmarks.find(
        (b) =>
          b.topicId === input.topicId &&
          b.targetType === input.targetType &&
          b.sectionId === input.sectionId &&
          b.paragraphId === input.paragraphId
      );
      if (existing) {
        setBookmarks((prev) => prev.filter((b) => b.id !== existing.id));
        await deleteBookmark(existing.id);
        return false;
      }
      const record: BookmarkRecord = {
        id: createId('bm'),
        ...input,
        createdAt: new Date().toISOString(),
      };
      setBookmarks((prev) => [record, ...prev]);
      await saveBookmark(record);
      return true;
    },
    [bookmarks]
  );

  const removeBookmark = useCallback(async (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
    await deleteBookmark(id);
  }, []);

  const savePersonalNote = useCallback(
    async (input: {
      id?: string;
      topicId: string;
      subjectId: SubjectId;
      topicTitle: string;
      title: string;
      content: string;
    }) => {
      const now = new Date().toISOString();
      const existing = input.id ? notes.find((n) => n.id === input.id) : undefined;
      const record: PersonalNoteRecord = {
        id: existing?.id ?? createId('note'),
        topicId: input.topicId,
        subjectId: input.subjectId,
        topicTitle: input.topicTitle,
        title: input.title,
        content: input.content,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      };
      setNotes((prev) => [record, ...prev.filter((n) => n.id !== record.id)]);
      await saveNote(record);
    },
    [notes]
  );

  const removePersonalNote = useCallback(async (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    await deleteNote(id);
  }, []);

  const addHighlight = useCallback(
    async (input: {
      topicId: string;
      subjectId: SubjectId;
      topicTitle: string;
      sectionId: string;
      sectionTitle: string;
      paragraphId: string;
      text: string;
      color?: HighlightColor;
    }) => {
      const record: HighlightRecord = {
        id: createId('hl'),
        topicId: input.topicId,
        subjectId: input.subjectId,
        topicTitle: input.topicTitle,
        sectionId: input.sectionId,
        sectionTitle: input.sectionTitle,
        paragraphId: input.paragraphId,
        text: input.text,
        color: input.color ?? 'amber',
        createdAt: new Date().toISOString(),
      };
      setHighlights((prev) => [record, ...prev]);
      await saveHighlight(record);
    },
    []
  );

  const removeHighlight = useCallback(async (id: string) => {
    setHighlights((prev) => prev.filter((h) => h.id !== id));
    await deleteHighlight(id);
  }, []);

  const recordQuizAttempt = useCallback(
    async (input: {
      questionId: string;
      topicId: string;
      subjectId: SubjectId;
      selectedIndex: 0 | 1 | 2 | 3;
      isCorrect: boolean;
    }) => {
      const record: QuizAttemptRecord = {
        id: createId('qa'),
        ...input,
        attemptedAt: new Date().toISOString(),
      };
      setQuizAttempts((prev) => [...prev, record]);
      await saveQuizAttempt(record);
    },
    []
  );

  const updatePreferences = useCallback(
    async (patch: Partial<UserPreferences>) => {
      const next: UserPreferences = {
        ...preferences,
        ...patch,
        id: 'user-preferences',
        updatedAt: new Date().toISOString(),
      };
      setPreferences(next);
      applyThemeToDocument(next.theme);
      await savePreferences(next);
    },
    [preferences]
  );

  const downloadSubjectOffline = useCallback(
    async (subjectId: SubjectId) => {
      const ok = await cacheSubjectForOffline(subjectId);
      await refreshCacheStatus();
      return ok;
    },
    [refreshCacheStatus]
  );

  const value = useMemo<LearningContextValue>(
    () => ({
      loaded,
      progressMap,
      bookmarks,
      notes,
      highlights,
      quizAttempts,
      preferences,
      isOnline,
      cacheStatus,
      setTopicStatus,
      markTopicVisited,
      toggleBookmark,
      removeBookmark,
      savePersonalNote,
      removePersonalNote,
      addHighlight,
      removeHighlight,
      recordQuizAttempt,
      updatePreferences,
      refreshFromDb,
      refreshCacheStatus,
      downloadSubjectOffline,
    }),
    [
      loaded,
      progressMap,
      bookmarks,
      notes,
      highlights,
      quizAttempts,
      preferences,
      isOnline,
      cacheStatus,
      setTopicStatus,
      markTopicVisited,
      toggleBookmark,
      removeBookmark,
      savePersonalNote,
      removePersonalNote,
      addHighlight,
      removeHighlight,
      recordQuizAttempt,
      updatePreferences,
      refreshFromDb,
      refreshCacheStatus,
      downloadSubjectOffline,
    ]
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return ctx;
}
