import type { ExamTag, SubjectId, TopicSummary } from '../types/content';
import type { PersonalNoteRecord } from '../types/learning';

export interface SearchHit {
  type: 'topic' | 'note';
  id: string;
  topicId: string;
  subjectId: SubjectId;
  title: string;
  subtitle: string;
  snippet: string;
  examTags: ExamTag[];
  score: number;
}

export function searchStudyLibrary(
  query: string,
  topics: TopicSummary[],
  notes: PersonalNoteRecord[] = [],
  options?: {
    subjectFilter?: SubjectId | 'ALL';
    examFilter?: ExamTag | 'ALL';
  }
): SearchHit[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const hits: SearchHit[] = [];

  for (const topic of topics) {
    if (options?.subjectFilter && options.subjectFilter !== 'ALL' && topic.subjectId !== options.subjectFilter) {
      continue;
    }
    if (options?.examFilter && options.examFilter !== 'ALL' && !topic.examTags.includes(options.examFilter)) {
      continue;
    }

    const titleLower = topic.title.toLowerCase();
    const descLower = topic.description.toLowerCase();
    const chapterLower = `${topic.unitTitle} ${topic.chapterTitle}`.toLowerCase();
    const keywordsLower = topic.keywords.join(' ').toLowerCase();
    const factsLower = topic.importantFacts.join(' ').toLowerCase();
    const examsLower = topic.examTags.join(' ').toLowerCase();

    let score = 0;
    let matchedAll = true;
    for (const token of tokens) {
      let tokenScore = 0;
      if (titleLower.includes(token)) tokenScore += 10;
      if (keywordsLower.includes(token)) tokenScore += 6;
      if (chapterLower.includes(token)) tokenScore += 5;
      if (descLower.includes(token)) tokenScore += 4;
      if (factsLower.includes(token)) tokenScore += 3;
      if (examsLower.includes(token)) tokenScore += 2;
      if (tokenScore === 0) {
        matchedAll = false;
        break;
      }
      score += tokenScore;
    }

    if (matchedAll && score > 0) {
      if (titleLower === trimmed) score += 20;
      else if (titleLower.startsWith(trimmed)) score += 10;

      const matchingFact = topic.importantFacts.find((f) => f.toLowerCase().includes(tokens[0]));
      hits.push({
        type: 'topic',
        id: topic.id,
        topicId: topic.id,
        subjectId: topic.subjectId,
        title: topic.title,
        subtitle: `${topic.unitTitle} › ${topic.chapterTitle}`,
        snippet: matchingFact ?? topic.description,
        examTags: topic.examTags,
        score,
      });
    }
  }

  for (const note of notes) {
    if (options?.subjectFilter && options.subjectFilter !== 'ALL' && note.subjectId !== options.subjectFilter) {
      continue;
    }
    const text = `${note.title} ${note.content} ${note.topicTitle}`.toLowerCase();
    if (tokens.every((t) => text.includes(t))) {
      hits.push({
        type: 'note',
        id: `note-${note.id}`,
        topicId: note.topicId,
        subjectId: note.subjectId,
        title: `Personal Note: ${note.title || note.topicTitle}`,
        subtitle: `Attached to ${note.topicTitle}`,
        snippet: note.content.slice(0, 160),
        examTags: [],
        score: 7,
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score);
}
