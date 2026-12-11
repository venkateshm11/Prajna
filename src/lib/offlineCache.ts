import type { SubjectId } from '../types/content';
import { SUBJECT_METADATA } from '../content/metadata';
import { loadSubjectBundle } from '../content/loader';

const CACHED_SUBJECTS_STORAGE_KEY = 'prajna-verified-cached-subjects-v1';

export interface OfflineCacheStatus {
  cacheApiSupported: boolean;
  serviceWorkerActive: boolean;
  appShellCached: boolean;
  cachedSubjectIds: SubjectId[];
  totalSubjects: number;
}

function readPersistedCachedSubjects(): Set<SubjectId> {
  try {
    const raw = localStorage.getItem(CACHED_SUBJECTS_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed as SubjectId[]);
  } catch {
    return new Set();
  }
}

function persistCachedSubjects(set: Set<SubjectId>): void {
  try {
    localStorage.setItem(CACHED_SUBJECTS_STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    // Ignore storage quota errors
  }
}

export function markSubjectVerifiedCached(subjectId: SubjectId): void {
  const current = readPersistedCachedSubjects();
  current.add(subjectId);
  persistCachedSubjects(current);
}

export async function inspectOfflineCacheStatus(): Promise<OfflineCacheStatus> {
  const cacheApiSupported = typeof caches !== 'undefined';
  const serviceWorkerActive =
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    Boolean(navigator.serviceWorker.controller);

  let appShellCached = false;
  const verifiedInCacheApi = new Set<SubjectId>();

  if (cacheApiSupported) {
    try {
      const cacheNames = await caches.keys();
      for (const name of cacheNames) {
        const cache = await caches.open(name);
        const requests = await cache.keys();
        for (const req of requests) {
          const url = req.url;
          if (url.endsWith('/index.html') || url.endsWith('/')) {
            appShellCached = true;
          }
          for (const subj of SUBJECT_METADATA) {
            if (url.includes(`content-${subj.id}`)) {
              verifiedInCacheApi.add(subj.id);
            }
          }
        }
      }
    } catch {
      // Cache inspection failed; fall back to conservative state
    }
  }

  // Only combine persisted cached markers if SW + Cache API exist, or in dev mode where chunks aren't split
  const persisted = readPersistedCachedSubjects();
  const cachedIds = new Set<SubjectId>([...verifiedInCacheApi]);
  if (serviceWorkerActive) {
    for (const id of persisted) {
      cachedIds.add(id);
    }
  }

  return {
    cacheApiSupported,
    serviceWorkerActive,
    appShellCached,
    cachedSubjectIds: [...cachedIds],
    totalSubjects: SUBJECT_METADATA.length,
  };
}

export async function cacheSubjectForOffline(subjectId: SubjectId): Promise<boolean> {
  try {
    await loadSubjectBundle(subjectId);
    markSubjectVerifiedCached(subjectId);
    return true;
  } catch {
    return false;
  }
}

export async function clearContentCaches(): Promise<void> {
  if (typeof caches !== 'undefined') {
    const names = await caches.keys();
    await Promise.all(
      names
        .filter((name) => name.includes('prajna-study-content'))
        .map((name) => caches.delete(name))
    );
  }
  try {
    localStorage.removeItem(CACHED_SUBJECTS_STORAGE_KEY);
  } catch {
    // Ignore
  }
}
