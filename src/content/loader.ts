import type { SubjectContentBundle, SubjectId, StudyTopic } from '../types/content';
import { markSubjectVerifiedCached } from '../lib/offlineCache';

const loadedBundles = new Map<SubjectId, SubjectContentBundle>();

const SUBJECT_IMPORTERS: Record<SubjectId, () => Promise<{ default: SubjectContentBundle }>> = {
  history: () => import('./history/index'),
  polity: () => import('./polity/index'),
  economics: () => import('./economics/index'),
  geography: () => import('./geography/index'),
  environment: () => import('./environment/index'),
  'science-technology': () => import('./science-technology/index'),
  'indian-society': () => import('./indian-society/index'),
  governance: () => import('./governance/index'),
  'international-relations': () => import('./international-relations/index'),
  'internal-security': () => import('./internal-security/index'),
  'disaster-management': () => import('./disaster-management/index'),
  'banking-awareness': () => import('./banking-awareness/index'),
  finance: () => import('./finance/index'),
  management: () => import('./management/index'),
};

export async function loadSubjectBundle(subjectId: SubjectId): Promise<SubjectContentBundle> {
  const cached = loadedBundles.get(subjectId);
  if (cached) {
    return cached;
  }

  const importer = SUBJECT_IMPORTERS[subjectId];
  if (!importer) {
    throw new Error(`Unknown subject id: ${subjectId}`);
  }

  const mod = await importer();
  const bundle = mod.default;
  loadedBundles.set(subjectId, bundle);
  markSubjectVerifiedCached(subjectId);
  return bundle;
}

export async function loadTopicById(
  subjectId: SubjectId,
  topicId: string
): Promise<StudyTopic | undefined> {
  const bundle = await loadSubjectBundle(subjectId);
  return bundle.topics[topicId];
}

export function getLoadedBundlesSnapshot(): SubjectContentBundle[] {
  return [...loadedBundles.values()];
}
