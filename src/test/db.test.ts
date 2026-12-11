import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearAllUserData,
  computeSubjectProgress,
  exportUserData,
  getAllBookmarks,
  getAllHighlights,
  getAllNotes,
  getAllProgress,
  getIncorrectQuestionIds,
  importUserData,
  saveBookmark,
  saveHighlight,
  saveNote,
  saveQuizAttempt,
  upsertTopicProgress,
  validateUserDataPayload,
} from '../lib/db';

describe('IndexedDB Persistence, Backup & Restore', () => {
  beforeEach(async () => {
    await clearAllUserData();
  });

  it('persists progress, bookmarks, notes, highlights, and quiz attempts', async () => {
    await upsertTopicProgress({
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      status: 'completed',
      lastVisitedAt: '2026-12-11T10:00:00Z',
      completedAt: '2026-12-11T10:15:00Z',
    });

    await saveBookmark({
      id: 'bm-1',
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      topicTitle: 'Preamble',
      targetType: 'section',
      sectionId: 'pre-intro',
      sectionTitle: 'Origin',
      createdAt: '2026-12-11T10:05:00Z',
    });

    await saveNote({
      id: 'note-1',
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      topicTitle: 'Preamble',
      title: '42nd Amendment',
      content: 'Added Socialist, Secular, Integrity.',
      createdAt: '2026-12-11T10:06:00Z',
      updatedAt: '2026-12-11T10:06:00Z',
    });

    await saveHighlight({
      id: 'hl-1',
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      topicTitle: 'Preamble',
      sectionId: 'pre-intro',
      sectionTitle: 'Origin',
      paragraphId: 'pre-p1',
      text: 'identity card of the Constitution',
      color: 'amber',
      createdAt: '2026-12-11T10:07:00Z',
    });

    await saveQuizAttempt({
      id: 'qa-1',
      questionId: 'mcq-pol-pre-1',
      topicId: 'pol-preamble-basic-structure',
      subjectId: 'polity',
      selectedIndex: 0,
      isCorrect: false,
      attemptedAt: '2026-12-11T10:08:00Z',
    });

    const [prog, bms, notes, hls] = await Promise.all([
      getAllProgress(),
      getAllBookmarks(),
      getAllNotes(),
      getAllHighlights(),
    ]);

    expect(prog).toHaveLength(1);
    expect(prog[0].status).toBe('completed');
    expect(bms).toHaveLength(1);
    expect(notes).toHaveLength(1);
    expect(hls).toHaveLength(1);

    const subjectSummary = computeSubjectProgress(
      'polity',
      ['pol-preamble-basic-structure', 'pol-fundamental-rights'],
      prog
    );
    expect(subjectSummary).toEqual({ completed: 1, inProgress: 0, total: 2, percent: 50 });
  });

  it('tracks incorrect questions and removes them once answered correctly', () => {
    const incorrect = getIncorrectQuestionIds([
      {
        id: '1',
        questionId: 'q1',
        topicId: 't1',
        subjectId: 'polity',
        selectedIndex: 0,
        isCorrect: false,
        attemptedAt: '2026-12-11T10:00:00Z',
      },
      {
        id: '2',
        questionId: 'q2',
        topicId: 't1',
        subjectId: 'polity',
        selectedIndex: 2,
        isCorrect: false,
        attemptedAt: '2026-12-11T10:01:00Z',
      },
      {
        id: '3',
        questionId: 'q1',
        topicId: 't1',
        subjectId: 'polity',
        selectedIndex: 1,
        isCorrect: true,
        attemptedAt: '2026-12-11T10:05:00Z',
      },
    ]);
    expect(incorrect).toEqual(['q2']);
  });

  it('exports, validates, and restores backup payloads safely', async () => {
    await saveNote({
      id: 'note-exp',
      topicId: 'econ-national-income',
      subjectId: 'economics',
      topicTitle: 'National Income',
      title: 'GDP Deflator',
      content: '(Nominal / Real) * 100',
      createdAt: '2026-12-11T10:00:00Z',
      updatedAt: '2026-12-11T10:00:00Z',
    });

    const exported = await exportUserData();
    expect(exported.app).toBe('Prajna');
    expect(exported.notes).toHaveLength(1);

    await clearAllUserData();
    expect(await getAllNotes()).toHaveLength(0);

    await importUserData(exported, 'replace');
    const restored = await getAllNotes();
    expect(restored).toHaveLength(1);
    expect(restored[0].title).toBe('GDP Deflator');

    expect(() => validateUserDataPayload({ invalid: true })).toThrow();
  });
});
