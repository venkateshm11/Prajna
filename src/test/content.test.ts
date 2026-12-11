import { describe, expect, it } from 'vitest';
import { SUBJECT_METADATA } from '../content/metadata';
import { TOPIC_SUMMARIES, getAdjacentTopics } from '../content/summaries';
import { SYLLABUS_REGISTRY } from '../content/syllabus-registry';
import { loadSubjectBundle } from '../content/loader';
import { buildCoverageGapReport } from '../lib/syllabusReport';

describe('Content Architecture & Syllabus Integrity', () => {
  it('loads all 14 subject bundles lazily without errors', async () => {
    expect(SUBJECT_METADATA).toHaveLength(14);
    for (const subject of SUBJECT_METADATA) {
      const bundle = await loadSubjectBundle(subject.id);
      expect(bundle.subjectId).toBe(subject.id);
      expect(Object.keys(bundle.topics).length).toBeGreaterThan(0);
    }
  }, 25000);

  it('validates every topic has references, MCQs, valid options, and honest source labels', async () => {
    for (const subject of SUBJECT_METADATA) {
      const bundle = await loadSubjectBundle(subject.id);
      for (const topic of Object.values(bundle.topics)) {
        expect(topic.sections.length).toBeGreaterThan(0);
        expect(topic.references.length).toBeGreaterThan(0);
        for (const ref of topic.references) {
          expect(ref.title.length).toBeGreaterThan(2);
          expect(ref.institution.length).toBeGreaterThan(1);
          expect(ref.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        }
        expect(topic.mcqs.length).toBeGreaterThanOrEqual(4);
        for (const mcq of topic.mcqs) {
          expect(mcq.options).toHaveLength(4);
          expect(mcq.correctIndex).toBeGreaterThanOrEqual(0);
          expect(mcq.correctIndex).toBeLessThanOrEqual(3);
          expect(mcq.sourceLabel).toBe('Original Practice Question');
          expect(mcq.explanation.length).toBeGreaterThan(10);
        }
      }
    }
  }, 25000);

  it('passes syllabus coverage gap audit with zero broken mappings or missing references', () => {
    const report = buildCoverageGapReport(SYLLABUS_REGISTRY, SUBJECT_METADATA, TOPIC_SUMMARIES);
    expect(report.totalSyllabusItems).toBeGreaterThan(30);
    expect(report.examMappingGaps).toEqual([]);
    expect(report.topicsMissingReferences).toEqual([]);
    expect(report.duplicateTopicTitles).toEqual([]);
    expect(report.unverifiedContentTopics).toEqual([]);
  });

  it('computes adjacent topics within a subject accurately', () => {
    const adj = getAdjacentTopics('polity', 'pol-fundamental-rights');
    expect(adj.prev?.id).toBe('pol-preamble-basic-structure');
    expect(adj.next?.id).toBe('pol-dpsp-duties-amendment');
  });

  it('excludes current affairs subjects or news feeds', () => {
    const ids = SUBJECT_METADATA.map((s) => s.id as string);
    expect(ids).not.toContain('current-affairs');
    expect(ids).not.toContain('news');
  });
});
