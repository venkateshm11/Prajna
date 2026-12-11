import { describe, expect, it } from 'vitest';
import { TOPIC_SUMMARIES } from '../content/summaries';
import { searchStudyLibrary } from '../lib/search';

describe('Global Search Engine', () => {
  it('finds topics across subjects by concept, keyword, and exam filter', () => {
    const baselHits = searchStudyLibrary('Basel III', TOPIC_SUMMARIES);
    expect(baselHits.length).toBeGreaterThan(0);
    expect(baselHits[0].topicId).toBe('bank-npa-basel-norms');

    const polityOnly = searchStudyLibrary('Article', TOPIC_SUMMARIES, [], {
      subjectFilter: 'polity',
    });
    expect(polityOnly.every((h) => h.subjectId === 'polity')).toBe(true);
  });

  it('includes matching personal notes in global search results', () => {
    const hits = searchStudyLibrary('mnemonic', TOPIC_SUMMARIES, [
      {
        id: 'n-search',
        topicId: 'pol-fundamental-rights',
        subjectId: 'polity',
        topicTitle: 'Fundamental Rights',
        title: 'Citizen-only rights mnemonic',
        content: 'Articles 15, 16, 19, 29, 30',
        createdAt: '2026-12-11T00:00:00Z',
        updatedAt: '2026-12-11T00:00:00Z',
      },
    ]);
    expect(hits.some((h) => h.type === 'note' && h.topicId === 'pol-fundamental-rights')).toBe(true);
  });
});
