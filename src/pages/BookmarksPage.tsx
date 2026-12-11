import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Trash2 } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { SUBJECT_METADATA } from '../content/metadata';
import type { BookmarkTargetType } from '../types/learning';

export const BookmarksPage: React.FC = () => {
  const { bookmarks, removeBookmark } = useLearning();
  const [typeFilter, setTypeFilter] = useState<BookmarkTargetType | 'all'>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('ALL');

  const filtered = bookmarks.filter((bm) => {
    const matchesType = typeFilter === 'all' || bm.targetType === typeFilter;
    const matchesSubj = subjectFilter === 'ALL' || bm.subjectId === subjectFilter;
    return matchesType && matchesSubj;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bookmark className="h-6 w-6 text-amber-500" />
            Saved Bookmarks
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Topics, sections, and paragraphs bookmarked for quick access.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as BookmarkTargetType | 'all')}
            aria-label="Filter bookmarks by type"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard px-3 py-2 text-sm"
          >
            <option value="all">All Types</option>
            <option value="topic">Topics</option>
            <option value="section">Sections</option>
            <option value="paragraph">Paragraphs</option>
          </select>

          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Filter bookmarks by subject"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard px-3 py-2 text-sm"
          >
            <option value="ALL">All Subjects</option>
            {SUBJECT_METADATA.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard p-10 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            No bookmarks match your filter. Open any study topic to bookmark topics, sections, or key paragraphs.
          </p>
          <Link
            to="/subjects"
            className="mt-4 inline-flex rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Browse Subjects
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((bm) => {
            const subjectTitle =
              SUBJECT_METADATA.find((s) => s.id === bm.subjectId)?.shortTitle ?? bm.subjectId;
            return (
              <div
                key={bm.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-4 flex items-start justify-between gap-4 shadow-sm"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded bg-amber-100 dark:bg-amber-900/50 px-2 py-0.5 font-bold uppercase text-amber-800 dark:text-amber-200">
                      {bm.targetType}
                    </span>
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                      {subjectTitle}
                    </span>
                  </div>
                  <Link
                    to={`/subjects/${bm.subjectId}/topics/${bm.topicId}${
                      bm.sectionId ? `#${bm.sectionId}` : ''
                    }`}
                    className="mt-1.5 block font-bold text-base text-slate-900 dark:text-white hover:text-brand-600"
                  >
                    {bm.topicTitle}
                    {bm.sectionTitle ? ` › ${bm.sectionTitle}` : ''}
                  </Link>
                  {bm.excerpt && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      “{bm.excerpt}…”
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  aria-label="Delete bookmark"
                  onClick={() => void removeBookmark(bm.id)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
