import type {
  BookmarkRecord,
  HighlightRecord,
  PersonalNoteRecord,
  QuizAttemptRecord,
  TopicProgressRecord,
  UserDataExportPayload,
  UserPreferences,
} from '../types/learning';
import type { SubjectId } from '../types/content';

const DB_NAME = 'prajna-learning-db';
const DB_VERSION = 1;

const STORES = {
  progress: 'progress',
  bookmarks: 'bookmarks',
  notes: 'notes',
  highlights: 'highlights',
  quizAttempts: 'quizAttempts',
  preferences: 'preferences',
} as const;

export const DEFAULT_PREFERENCES: UserPreferences = {
  id: 'user-preferences',
  theme: 'system',
  fontSize: 'md',
  defaultExamFilter: 'ALL',
  updatedAt: new Date(0).toISOString(),
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not supported in this environment.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORES.progress)) {
        const store = db.createObjectStore(STORES.progress, { keyPath: 'topicId' });
        store.createIndex('bySubject', 'subjectId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.bookmarks)) {
        const store = db.createObjectStore(STORES.bookmarks, { keyPath: 'id' });
        store.createIndex('byTopic', 'topicId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.notes)) {
        const store = db.createObjectStore(STORES.notes, { keyPath: 'id' });
        store.createIndex('byTopic', 'topicId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.highlights)) {
        const store = db.createObjectStore(STORES.highlights, { keyPath: 'id' });
        store.createIndex('byTopic', 'topicId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.quizAttempts)) {
        const store = db.createObjectStore(STORES.quizAttempts, { keyPath: 'id' });
        store.createIndex('byTopic', 'topicId', { unique: false });
        store.createIndex('byQuestion', 'questionId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.preferences)) {
        db.createObjectStore(STORES.preferences, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB.'));
  });
}

async function withStore<T>(
  storeName: string,
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    const req = operation(store);

    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error(`IndexedDB request failed on ${storeName}`));
    tx.oncomplete = () => db.close();
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error(`IndexedDB transaction failed on ${storeName}`));
    };
  });
}

async function getAllFromStore<T>(storeName: string): Promise<T[]> {
  try {
    return await withStore<T[]>(storeName, 'readonly', (store) => store.getAll());
  } catch {
    return [];
  }
}

export async function getAllProgress(): Promise<TopicProgressRecord[]> {
  return getAllFromStore<TopicProgressRecord>(STORES.progress);
}

export async function upsertTopicProgress(record: TopicProgressRecord): Promise<void> {
  await withStore(STORES.progress, 'readwrite', (store) => store.put(record));
}

export async function getAllBookmarks(): Promise<BookmarkRecord[]> {
  const list = await getAllFromStore<BookmarkRecord>(STORES.bookmarks);
  return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveBookmark(bookmark: BookmarkRecord): Promise<void> {
  await withStore(STORES.bookmarks, 'readwrite', (store) => store.put(bookmark));
}

export async function deleteBookmark(id: string): Promise<void> {
  await withStore(STORES.bookmarks, 'readwrite', (store) => store.delete(id));
}

export async function getAllNotes(): Promise<PersonalNoteRecord[]> {
  const list = await getAllFromStore<PersonalNoteRecord>(STORES.notes);
  return list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function saveNote(note: PersonalNoteRecord): Promise<void> {
  await withStore(STORES.notes, 'readwrite', (store) => store.put(note));
}

export async function deleteNote(id: string): Promise<void> {
  await withStore(STORES.notes, 'readwrite', (store) => store.delete(id));
}

export async function getAllHighlights(): Promise<HighlightRecord[]> {
  const list = await getAllFromStore<HighlightRecord>(STORES.highlights);
  return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveHighlight(highlight: HighlightRecord): Promise<void> {
  await withStore(STORES.highlights, 'readwrite', (store) => store.put(highlight));
}

export async function deleteHighlight(id: string): Promise<void> {
  await withStore(STORES.highlights, 'readwrite', (store) => store.delete(id));
}

export async function getAllQuizAttempts(): Promise<QuizAttemptRecord[]> {
  const list = await getAllFromStore<QuizAttemptRecord>(STORES.quizAttempts);
  return list.sort((a, b) => b.attemptedAt.localeCompare(a.attemptedAt));
}

export async function saveQuizAttempt(attempt: QuizAttemptRecord): Promise<void> {
  await withStore(STORES.quizAttempts, 'readwrite', (store) => store.put(attempt));
}

export async function getPreferences(): Promise<UserPreferences> {
  try {
    const result = await withStore<UserPreferences | undefined>(
      STORES.preferences,
      'readonly',
      (store) => store.get('user-preferences')
    );
    return result ?? { ...DEFAULT_PREFERENCES, updatedAt: new Date().toISOString() };
  } catch {
    return { ...DEFAULT_PREFERENCES, updatedAt: new Date().toISOString() };
  }
}

export async function savePreferences(prefs: UserPreferences): Promise<void> {
  await withStore(STORES.preferences, 'readwrite', (store) => store.put(prefs));
}

export async function exportUserData(): Promise<UserDataExportPayload> {
  const [progress, bookmarks, notes, highlights, quizAttempts, preferences] = await Promise.all([
    getAllProgress(),
    getAllBookmarks(),
    getAllNotes(),
    getAllHighlights(),
    getAllQuizAttempts(),
    getPreferences(),
  ]);

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    app: 'Prajna',
    progress,
    bookmarks,
    notes,
    highlights,
    quizAttempts,
    preferences,
  };
}

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateUserDataPayload(raw: unknown): UserDataExportPayload {
  if (!isObjectRecord(raw)) {
    throw new Error('Invalid backup file: root must be a JSON object.');
  }
  if (raw.app !== 'Prajna' || raw.schemaVersion !== 1) {
    throw new Error('Unsupported backup format or schema version.');
  }

  const arrayKeys = ['progress', 'bookmarks', 'notes', 'highlights', 'quizAttempts'] as const;
  for (const key of arrayKeys) {
    if (!Array.isArray(raw[key])) {
      throw new Error(`Invalid backup file: "${key}" must be an array.`);
    }
  }

  const progress = (raw.progress as unknown[]).filter(
    (item): item is TopicProgressRecord =>
      isObjectRecord(item) && typeof item.topicId === 'string' && typeof item.subjectId === 'string'
  );
  const bookmarks = (raw.bookmarks as unknown[]).filter(
    (item): item is BookmarkRecord =>
      isObjectRecord(item) && typeof item.id === 'string' && typeof item.topicId === 'string'
  );
  const notes = (raw.notes as unknown[]).filter(
    (item): item is PersonalNoteRecord =>
      isObjectRecord(item) && typeof item.id === 'string' && typeof item.content === 'string'
  );
  const highlights = (raw.highlights as unknown[]).filter(
    (item): item is HighlightRecord =>
      isObjectRecord(item) && typeof item.id === 'string' && typeof item.text === 'string'
  );
  const quizAttempts = (raw.quizAttempts as unknown[]).filter(
    (item): item is QuizAttemptRecord =>
      isObjectRecord(item) && typeof item.id === 'string' && typeof item.questionId === 'string'
  );

  const rawPrefs = isObjectRecord(raw.preferences) ? raw.preferences : {};
  const preferences: UserPreferences = {
    id: 'user-preferences',
    theme:
      rawPrefs.theme === 'light' || rawPrefs.theme === 'dark' || rawPrefs.theme === 'system'
        ? rawPrefs.theme
        : 'system',
    fontSize:
      rawPrefs.fontSize === 'sm' || rawPrefs.fontSize === 'md' || rawPrefs.fontSize === 'lg'
        ? rawPrefs.fontSize
        : 'md',
    defaultExamFilter:
      typeof rawPrefs.defaultExamFilter === 'string'
        ? (rawPrefs.defaultExamFilter as UserPreferences['defaultExamFilter'])
        : 'ALL',
    updatedAt: new Date().toISOString(),
  };

  return {
    schemaVersion: 1,
    exportedAt: typeof raw.exportedAt === 'string' ? raw.exportedAt : new Date().toISOString(),
    app: 'Prajna',
    progress,
    bookmarks,
    notes,
    highlights,
    quizAttempts,
    preferences,
  };
}

export async function importUserData(
  payload: UserDataExportPayload,
  mode: 'merge' | 'replace' = 'merge'
): Promise<void> {
  const validated = validateUserDataPayload(payload);
  const db = await openDatabase();

  const storeNames = [
    STORES.progress,
    STORES.bookmarks,
    STORES.notes,
    STORES.highlights,
    STORES.quizAttempts,
    STORES.preferences,
  ];

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeNames, 'readwrite');
    if (mode === 'replace') {
      for (const name of storeNames) {
        tx.objectStore(name).clear();
      }
    }

    for (const item of validated.progress) {
      tx.objectStore(STORES.progress).put(item);
    }
    for (const item of validated.bookmarks) {
      tx.objectStore(STORES.bookmarks).put(item);
    }
    for (const item of validated.notes) {
      tx.objectStore(STORES.notes).put(item);
    }
    for (const item of validated.highlights) {
      tx.objectStore(STORES.highlights).put(item);
    }
    for (const item of validated.quizAttempts) {
      tx.objectStore(STORES.quizAttempts).put(item);
    }
    tx.objectStore(STORES.preferences).put(validated.preferences);

    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Failed to import backup data.'));
    };
  });
}

export async function clearAllUserData(): Promise<void> {
  const db = await openDatabase();
  const storeNames = [
    STORES.progress,
    STORES.bookmarks,
    STORES.notes,
    STORES.highlights,
    STORES.quizAttempts,
    STORES.preferences,
  ];
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeNames, 'readwrite');
    for (const name of storeNames) {
      tx.objectStore(name).clear();
    }
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Failed to clear user data.'));
    };
  });
}

export function getIncorrectQuestionIds(attempts: QuizAttemptRecord[]): string[] {
  const latestByQuestion = new Map<string, QuizAttemptRecord>();
  const chronological = [...attempts].sort((a, b) => a.attemptedAt.localeCompare(b.attemptedAt));
  for (const attempt of chronological) {
    latestByQuestion.set(attempt.questionId, attempt);
  }
  const incorrect: string[] = [];
  for (const [questionId, attempt] of latestByQuestion.entries()) {
    if (!attempt.isCorrect) {
      incorrect.push(questionId);
    }
  }
  return incorrect;
}

export function computeSubjectProgress(
  subjectId: SubjectId,
  topicIds: string[],
  progressList: TopicProgressRecord[]
): { completed: number; inProgress: number; total: number; percent: number } {
  const map = new Map(progressList.map((p) => [p.topicId, p]));
  let completed = 0;
  let inProgress = 0;
  for (const id of topicIds) {
    const rec = map.get(id);
    if (rec?.subjectId === subjectId || rec?.topicId === id) {
      if (rec.status === 'completed') completed += 1;
      else if (rec.status === 'in_progress') inProgress += 1;
    }
  }
  const total = topicIds.length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, inProgress, total, percent };
}
