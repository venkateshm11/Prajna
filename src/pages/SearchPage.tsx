import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, StickyNote } from 'lucide-react';
import { SUBJECT_METADATA } from '../content/metadata';
import { TOPIC_SUMMARIES } from '../content/summaries';
import { useLearning } from '../context/LearningContext';
import { searchStudyLibrary } from '../lib/search';
import type { ExamTag, SubjectId } from '../types/content';
import { ExamTagBadge } from '../components/TopicBadges';

const ALL_EXAMS: ExamTag[] = [
  'UPSC Prelims',
  'UPSC Mains GS I',
  'UPSC Mains GS II',
  'UPSC Mains GS III',
  'UPSC Mains GS IV',
  'RBI Grade B Phase I',
  'RBI Grade B ESI',
  'RBI Grade B Finance',
  'RBI Grade B Management',
  'SBI PO',
  'SBI Clerk',
  'IBPS PO',
  'IBPS Clerk',
  'IBPS RRB PO',
  'IBPS RRB Clerk',
];

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'ALL'>('ALL');
  const [examFilter, setExamFilter] = useState<ExamTag | 'ALL'>('ALL');
  const { notes } = useLearning();

  const results = useMemo(
    () =>
      searchStudyLibrary(query, TOPIC_SUMMARIES, notes, {
        subjectFilter,
        examFilter,
      }),
    [query, notes, subjectFilter, examFilter]
  );

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Global Study Library Search
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Search across all 14 subjects, chapters, topic concepts, key facts, and your personal notes.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Try: Basel III, Article 21, Monetary Policy, CRISPR, Sendai, Drain of Wealth..."
            aria-label="Search study library"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 pl-10 pr-4 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as SubjectId | 'ALL')}
            aria-label="Filter search by subject"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2 text-xs font-medium"
          >
            <option value="ALL">All Subjects</option>
            {SUBJECT_METADATA.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>

          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value as ExamTag | 'ALL')}
            aria-label="Filter search by examination"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2 text-xs font-medium"
          >
            <option value="ALL">All Examinations</option>
            {ALL_EXAMS.map((exam) => (
              <option key={exam} value={exam}>
                {exam}
              </option>
            ))}
          </select>
        </div>
      </section>

      {!query.trim() ? (
        <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard p-8 text-center text-sm text-slate-600 dark:text-slate-300">
          Enter keywords above to search across {TOPIC_SUMMARIES.length} published topics and {notes.length} personal notes.
        </div>
      ) : results.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-8 text-center text-sm text-slate-600 dark:text-slate-300">
          No results found for “{query}”. Try broader terms or clear filters.
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {results.length} result(s) found
          </div>
          {results.map((hit) => {
            const subj = SUBJECT_METADATA.find((s) => s.id === hit.subjectId);
            return (
              <Link
                key={hit.id}
                to={`/subjects/${hit.subjectId}/topics/${hit.topicId}`}
                className="block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-4 hover:border-brand-400 dark:hover:border-brand-600 transition-colors shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-brand-600 dark:text-brand-400">
                    {subj?.shortTitle ?? hit.subjectId}
                  </span>
                  <span>·</span>
                  <span>{hit.subtitle}</span>
                  {hit.type === 'note' && (
                    <span className="inline-flex items-center gap-1 rounded bg-amber-100 dark:bg-amber-900/50 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-200">
                      <StickyNote className="h-3 w-3" /> Personal Note
                    </span>
                  )}
                </div>
                <h2 className="mt-1 font-bold text-base text-slate-900 dark:text-white">
                  {hit.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                  {hit.snippet}
                </p>
                {hit.examTags.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {hit.examTags.map((tag) => (
                      <ExamTagBadge key={tag} tag={tag} />
                    ))}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
