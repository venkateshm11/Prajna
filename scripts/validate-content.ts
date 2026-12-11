import fs from 'node:fs';
import path from 'node:path';
import type { StudyTopic, SubjectContentBundle, TopicSummary } from '../src/types/content';
import { SUBJECT_METADATA } from '../src/content/metadata';
import { SYLLABUS_REGISTRY } from '../src/content/syllabus-registry';
import { buildCoverageGapReport } from '../src/lib/syllabusReport';

import historyBundle from '../src/content/history/index';
import polityBundle from '../src/content/polity/index';
import economicsBundle from '../src/content/economics/index';
import geographyBundle from '../src/content/geography/index';
import environmentBundle from '../src/content/environment/index';
import scienceBundle from '../src/content/science-technology/index';
import societyBundle from '../src/content/indian-society/index';
import governanceBundle from '../src/content/governance/index';
import irBundle from '../src/content/international-relations/index';
import securityBundle from '../src/content/internal-security/index';
import dmBundle from '../src/content/disaster-management/index';
import bankingBundle from '../src/content/banking-awareness/index';
import financeBundle from '../src/content/finance/index';
import managementBundle from '../src/content/management/index';

const BUNDLES: SubjectContentBundle[] = [
  historyBundle,
  polityBundle,
  economicsBundle,
  geographyBundle,
  environmentBundle,
  scienceBundle,
  societyBundle,
  governanceBundle,
  irBundle,
  securityBundle,
  dmBundle,
  bankingBundle,
  financeBundle,
  managementBundle,
];

function extractKeywords(topic: StudyTopic): string[] {
  const words = new Set<string>();
  const raw = [
    topic.title,
    topic.chapterTitle,
    topic.unitTitle,
    ...topic.sections.map((s) => s.heading),
  ]
    .join(' ')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/);

  for (const w of raw) {
    if (w.length >= 4) words.add(w);
  }
  return [...words].slice(0, 35);
}

function validate(): void {
  const errors: string[] = [];
  const allTopics: StudyTopic[] = [];
  const seenIds = new Set<string>();
  const syllabusIds = new Set(SYLLABUS_REGISTRY.map((s) => s.id));

  for (const bundle of BUNDLES) {
    const subjMeta = SUBJECT_METADATA.find((s) => s.id === bundle.subjectId);
    if (!subjMeta) {
      errors.push(`Bundle subject "${bundle.subjectId}" missing from SUBJECT_METADATA.`);
      continue;
    }

    const declaredTopicIds = new Set(
      subjMeta.units.flatMap((u) => u.chapters.flatMap((c) => c.topicIds))
    );

    for (const [key, topic] of Object.entries(bundle.topics)) {
      if (key !== topic.id) {
        errors.push(`Topic key "${key}" does not match topic.id "${topic.id}".`);
      }
      if (seenIds.has(topic.id)) {
        errors.push(`Duplicate topic ID "${topic.id}".`);
      }
      seenIds.add(topic.id);

      if (!declaredTopicIds.has(topic.id)) {
        errors.push(`Topic "${topic.id}" is not listed in SUBJECT_METADATA for "${bundle.subjectId}".`);
      }
      if (topic.sections.length === 0) {
        errors.push(`Topic "${topic.id}" has zero sections.`);
      }
      if (topic.references.length === 0) {
        errors.push(`Topic "${topic.id}" has zero references.`);
      }
      for (const ref of topic.references) {
        if (!ref.title || !ref.institution || !ref.lastVerified) {
          errors.push(`Topic "${topic.id}" has incomplete reference "${ref.id}".`);
        }
      }
      if (topic.mcqs.length === 0) {
        errors.push(`Topic "${topic.id}" has zero MCQs.`);
      }
      for (const mcq of topic.mcqs) {
        if (mcq.options.length !== 4) {
          errors.push(`MCQ "${mcq.id}" must have exactly 4 options.`);
        }
        if (mcq.correctIndex < 0 || mcq.correctIndex > 3) {
          errors.push(`MCQ "${mcq.id}" has invalid correctIndex ${mcq.correctIndex}.`);
        }
        if (mcq.sourceLabel !== 'Original Practice Question') {
          errors.push(`MCQ "${mcq.id}" has invalid sourceLabel.`);
        }
      }
      for (const sylId of topic.syllabusMapping) {
        if (!syllabusIds.has(sylId)) {
          errors.push(`Topic "${topic.id}" maps to unknown syllabus ID "${sylId}".`);
        }
      }

      allTopics.push(topic);
    }

    for (const declaredId of declaredTopicIds) {
      if (!bundle.topics[declaredId]) {
        errors.push(`SUBJECT_METADATA declares topic "${declaredId}" missing from bundle "${bundle.subjectId}".`);
      }
    }
  }

  const summaries: TopicSummary[] = allTopics.map((t) => ({
    id: t.id,
    subjectId: t.subjectId,
    unitId: t.unitId,
    unitTitle: t.unitTitle,
    chapterId: t.chapterId,
    chapterTitle: t.chapterTitle,
    title: t.title,
    description: t.description,
    syllabusMapping: t.syllabusMapping,
    examTags: t.examTags,
    difficulty: t.difficulty,
    estimatedMinutes: t.estimatedMinutes,
    contentVersion: t.contentVersion,
    lastReviewed: t.lastReviewed,
    isMasterTopic: t.isMasterTopic,
    crossSubjectConnections: t.crossSubjectConnections,
    importantFacts: t.importantFacts,
    keywords: extractKeywords(t),
    mcqCount: t.mcqs.length,
    referenceCount: t.references.length,
  }));

  const report = buildCoverageGapReport(SYLLABUS_REGISTRY, SUBJECT_METADATA, summaries);
  if (report.topicsMissingReferences.length > 0) {
    errors.push(`Topics missing references: ${report.topicsMissingReferences.join(', ')}`);
  }
  if (report.examMappingGaps.length > 0) {
    errors.push(...report.examMappingGaps);
  }
  if (report.duplicateTopicTitles.length > 0) {
    errors.push(`Duplicate topic titles: ${report.duplicateTopicTitles.join(', ')}`);
  }

  // Write src/content/summaries.ts
  const summariesContent = `// AUTO-GENERATED BY scripts/validate-content.ts — DO NOT EDIT MANUALLY
import type { SubjectId, TopicSummary } from '../types/content';
import { SUBJECT_METADATA } from './metadata';

export const TOPIC_SUMMARIES: TopicSummary[] = ${JSON.stringify(summaries, null, 2)};

export function getTopicSummary(topicId: string): TopicSummary | undefined {
  return TOPIC_SUMMARIES.find((t) => t.id === topicId);
}

export function getSubjectTopics(subjectId: SubjectId): TopicSummary[] {
  return TOPIC_SUMMARIES.filter((t) => t.subjectId === subjectId);
}

export function getAdjacentTopics(subjectId: SubjectId, topicId: string): {
  prev?: TopicSummary;
  next?: TopicSummary;
} {
  const subject = SUBJECT_METADATA.find((s) => s.id === subjectId);
  if (!subject) return {};
  const orderedIds = subject.units.flatMap((u) => u.chapters.flatMap((c) => c.topicIds));
  const idx = orderedIds.indexOf(topicId);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? getTopicSummary(orderedIds[idx - 1]) : undefined,
    next: idx < orderedIds.length - 1 ? getTopicSummary(orderedIds[idx + 1]) : undefined,
  };
}
`;
  fs.writeFileSync(path.resolve('src/content/summaries.ts'), summariesContent, 'utf8');

  // Write docs/CONTENT_COVERAGE_REPORT.md
  fs.mkdirSync(path.resolve('docs'), { recursive: true });
  const stageRows = report.byExamStage
    .map(
      (s) =>
        `| ${s.examStage} | ${s.total} | ${s.publishedOrVerified} | ${s.planned} | ${s.notPlanned} |`
    )
    .join('\n');
  const missingRows =
    report.missingTopicMappings.length === 0
      ? '_None_'
      : report.missingTopicMappings
          .map(
            (m) =>
              `- **${m.examStage}** (${m.subjectId}): \`${m.id}\` — ${m.syllabusTopic} (Status: \`${m.status}\`)`
          )
          .join('\n');

  const mdReport = `# Prajna Content & Syllabus Coverage Report

Generated: 2026-12-11 (via \`scripts/validate-content.ts\`)

## Summary Metrics

- **Total Subjects**: ${SUBJECT_METADATA.length}
- **Published Master Topics**: ${allTopics.length}
- **Total Original Practice MCQs**: ${allTopics.reduce((sum, t) => sum + t.mcqs.length, 0)}
- **Total Official Syllabus Registry Entries**: ${report.totalSyllabusItems}
- **Published / Verified Syllabus Entries**: ${report.statusBreakdown.published + report.statusBreakdown.verified}
- **Planned (Pending Content Authoring) Entries**: ${report.statusBreakdown.planned}
- **Topics Missing References**: ${report.topicsMissingReferences.length}
- **Exam Mapping Consistency Gaps**: ${report.examMappingGaps.length}

## Coverage by Examination Stage

| Exam Stage | Total Mapped Items | Published / Verified | Planned | Not Planned |
| --- | ---: | ---: | ---: | ---: |
${stageRows}

## Syllabus Items Pending Content Authoring

${missingRows}

## Incomplete Chapters

${report.incompleteChapters
  .map(
    (c) =>
      `- \`${c.subjectId}\` / **${c.chapterTitle}** — Published topics: ${c.publishedTopics}, Planned syllabus items: ${c.plannedSyllabusItems}`
  )
  .join('\n')}
`;
  fs.writeFileSync(path.resolve('docs/CONTENT_COVERAGE_REPORT.md'), mdReport, 'utf8');

  if (errors.length > 0) {
    console.error('Content validation FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
    process.exit(1);
  }

  console.log(
    `Content validation PASSED: ${allTopics.length} topics, ${allTopics.reduce(
      (s, t) => s + t.mcqs.length,
      0
    )} MCQs, ${report.totalSyllabusItems} syllabus registry entries.`
  );
}

validate();
