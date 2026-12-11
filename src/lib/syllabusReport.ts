import type { ExamTag, SubjectMetadata, TopicSummary } from '../types/content';
import type { CoverageGapReport, SyllabusItem, SyllabusStatus } from '../types/syllabus';

export function buildCoverageGapReport(
  syllabusItems: SyllabusItem[],
  subjects: SubjectMetadata[],
  topicSummaries: TopicSummary[]
): CoverageGapReport {
  const statusBreakdown: Record<SyllabusStatus, number> = {
    not_planned: 0,
    planned: 0,
    content_drafted: 0,
    content_reviewed: 0,
    verified: 0,
    published: 0,
  };

  const topicMap = new Map(topicSummaries.map((t) => [t.id, t]));
  const missingTopicMappings: SyllabusItem[] = [];
  const examMappingGaps: string[] = [];

  for (const item of syllabusItems) {
    statusBreakdown[item.status] += 1;

    if (item.mappedTopicIds.length === 0 || item.status === 'not_planned') {
      missingTopicMappings.push(item);
    }

    for (const topicId of item.mappedTopicIds) {
      const topic = topicMap.get(topicId);
      if (!topic) {
        examMappingGaps.push(
          `Syllabus item "${item.id}" (${item.examStage}: ${item.syllabusTopic}) references missing topic "${topicId}".`
        );
      } else if (!topic.examTags.includes(item.examStage)) {
        examMappingGaps.push(
          `Topic "${topic.id}" is mapped to "${item.id}" (${item.examStage}) but lacks examTag "${item.examStage}".`
        );
      }
    }
  }

  const unverifiedContentTopics: string[] = [];
  const topicsMissingReferences: string[] = [];
  const seenTitles = new Map<string, string[]>();

  for (const topic of topicSummaries) {
    if (topic.referenceCount === 0) {
      topicsMissingReferences.push(topic.id);
    }
    const normalizedTitle = topic.title.trim().toLowerCase();
    const existing = seenTitles.get(normalizedTitle) ?? [];
    existing.push(topic.id);
    seenTitles.set(normalizedTitle, existing);

    const linkedItems = syllabusItems.filter((s) => s.mappedTopicIds.includes(topic.id));
    if (
      linkedItems.length === 0 ||
      linkedItems.some((s) => s.status !== 'verified' && s.status !== 'published')
    ) {
      unverifiedContentTopics.push(topic.id);
    }
  }

  const duplicateTopicTitles: string[] = [];
  for (const [title, ids] of seenTitles.entries()) {
    if (ids.length > 1) {
      duplicateTopicTitles.push(`"${title}" (${ids.join(', ')})`);
    }
  }

  const incompleteChapters: CoverageGapReport['incompleteChapters'] = [];
  for (const subject of subjects) {
    for (const unit of subject.units) {
      for (const chapter of unit.chapters) {
        const publishedTopics = chapter.topicIds.filter((tid) => {
          const linked = syllabusItems.filter((s) => s.mappedTopicIds.includes(tid));
          return linked.some((s) => s.status === 'published' || s.status === 'verified');
        }).length;
        const plannedItems = syllabusItems.filter(
          (s) =>
            s.subjectId === subject.id &&
            s.mappedTopicIds.some((tid) => chapter.topicIds.includes(tid)) &&
            s.status !== 'published' &&
            s.status !== 'verified'
        ).length;

        if (publishedTopics === 0 || plannedItems > 0) {
          incompleteChapters.push({
            subjectId: subject.id,
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            publishedTopics,
            plannedSyllabusItems: plannedItems,
          });
        }
      }
    }
  }

  const stageMap = new Map<
    ExamTag,
    { total: number; publishedOrVerified: number; planned: number; notPlanned: number }
  >();
  for (const item of syllabusItems) {
    const entry = stageMap.get(item.examStage) ?? {
      total: 0,
      publishedOrVerified: 0,
      planned: 0,
      notPlanned: 0,
    };
    entry.total += 1;
    if (item.status === 'published' || item.status === 'verified') {
      entry.publishedOrVerified += 1;
    } else if (item.status === 'not_planned') {
      entry.notPlanned += 1;
    } else {
      entry.planned += 1;
    }
    stageMap.set(item.examStage, entry);
  }

  const byExamStage = [...stageMap.entries()].map(([examStage, counts]) => ({
    examStage,
    ...counts,
  }));

  return {
    totalSyllabusItems: syllabusItems.length,
    statusBreakdown,
    missingTopicMappings,
    incompleteChapters,
    unverifiedContentTopics,
    topicsMissingReferences,
    duplicateTopicTitles,
    examMappingGaps,
    byExamStage,
  };
}
