import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Highlighter,
  Lightbulb,
  StickyNote,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { TOPIC_SUMMARIES, getTopicSummary } from '../content/summaries';
import { SUBJECT_METADATA } from '../content/metadata';
import { getIncorrectQuestionIds } from '../lib/db';
import { loadSubjectBundle } from '../content/loader';
import type { MCQQuestion, SubjectId } from '../types/content';

type RevisionTab = 'bookmarks' | 'highlights' | 'notes' | 'facts' | 'incorrect';

export const RevisionPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as RevisionTab) || 'bookmarks';
  const [activeTab, setActiveTab] = useState<RevisionTab>(initialTab);
  const [factSubjectFilter, setFactSubjectFilter] = useState<SubjectId | 'ALL'>('ALL');
  const [incorrectQuestions, setIncorrectQuestions] = useState<MCQQuestion[]>([]);
  const [loadingIncorrect, setLoadingIncorrect] = useState(false);
  const [retrySelection, setRetrySelection] = useState<Record<string, 0 | 1 | 2 | 3>>({});

  const {
    bookmarks,
    highlights,
    notes,
    quizAttempts,
    removeBookmark,
    removeHighlight,
    removePersonalNote,
    recordQuizAttempt,
  } = useLearning();

  useEffect(() => {
    const tabParam = searchParams.get('tab') as RevisionTab | null;
    if (tabParam && ['bookmarks', 'highlights', 'notes', 'facts', 'incorrect'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const incorrectIds = useMemo(
    () => getIncorrectQuestionIds(quizAttempts),
    [quizAttempts]
  );

  useEffect(() => {
    if (activeTab !== 'incorrect' || incorrectIds.length === 0) {
      setIncorrectQuestions([]);
      return;
    }
    let active = true;
    setLoadingIncorrect(true);

    const subjectIds = [
      ...new Set(
        quizAttempts
          .filter((a) => incorrectIds.includes(a.questionId))
          .map((a) => a.subjectId)
      ),
    ];

    Promise.all(subjectIds.map((sid) => loadSubjectBundle(sid)))
      .then((bundles) => {
        if (!active) return;
        const found: MCQQuestion[] = [];
        for (const bundle of bundles) {
          for (const topic of Object.values(bundle.topics)) {
            for (const q of topic.mcqs) {
              if (incorrectIds.includes(q.id)) {
                found.push(q);
              }
            }
          }
        }
        setIncorrectQuestions(found);
      })
      .finally(() => {
        if (active) setLoadingIncorrect(false);
      });

    return () => {
      active = false;
    };
  }, [activeTab, incorrectIds, quizAttempts]);

  const switchTab = (tab: RevisionTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const tabs: { id: RevisionTab; label: string; count: number; icon: React.ReactNode }[] = [
    { id: 'bookmarks', label: 'Bookmarks', count: bookmarks.length, icon: <Bookmark className="h-4 w-4" /> },
    { id: 'highlights', label: 'Highlights', count: highlights.length, icon: <Highlighter className="h-4 w-4" /> },
    { id: 'notes', label: 'Personal Notes', count: notes.length, icon: <StickyNote className="h-4 w-4" /> },
    { id: 'facts', label: 'Important Facts', count: TOPIC_SUMMARIES.reduce((s, t) => s + t.importantFacts.length, 0), icon: <Lightbulb className="h-4 w-4" /> },
    { id: 'incorrect', label: 'Incorrect MCQs', count: incorrectIds.length, icon: <XCircle className="h-4 w-4" /> },
  ];

  const handleRetryOption = async (q: MCQQuestion, optionIdx: 0 | 1 | 2 | 3) => {
    setRetrySelection((prev) => ({ ...prev, [q.id]: optionIdx }));
    await recordQuizAttempt({
      questionId: q.id,
      topicId: q.topicId,
      subjectId: q.subjectId,
      selectedIndex: optionIdx,
      isCorrect: optionIdx === q.correctIndex,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Revision Workspace</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Consolidated active-recall hub for bookmarked topics, highlighted excerpts, personal notes, key facts, and previously missed MCQs.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => switchTab(t.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === t.id
                ? 'bg-brand-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {t.icon}
            {t.label}
            <span className="rounded-full bg-black/10 dark:bg-white/10 px-1.5 py-0.5 text-[10px]">
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'bookmarks' && (
        <section className="space-y-3">
          {bookmarks.length === 0 ? (
            <EmptyBox message="No bookmarks saved yet. Bookmark topics, sections, or paragraphs while reading." />
          ) : (
            bookmarks.map((bm) => (
              <div
                key={bm.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-4 flex items-start justify-between gap-4"
              >
                <div>
                  <span className="inline-block rounded bg-amber-100 dark:bg-amber-900/50 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800 dark:text-amber-200">
                    {bm.targetType}
                  </span>
                  <Link
                    to={`/subjects/${bm.subjectId}/topics/${bm.topicId}${
                      bm.sectionId ? `#${bm.sectionId}` : ''
                    }`}
                    className="mt-1 block font-bold text-slate-900 dark:text-white hover:text-brand-600"
                  >
                    {bm.topicTitle}
                    {bm.sectionTitle ? ` — ${bm.sectionTitle}` : ''}
                  </Link>
                  {bm.excerpt && (
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      “{bm.excerpt}…”
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Remove bookmark"
                  onClick={() => void removeBookmark(bm.id)}
                  className="text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </section>
      )}

      {activeTab === 'highlights' && (
        <section className="space-y-3">
          {highlights.length === 0 ? (
            <EmptyBox message="No highlights saved yet. Select text or click Highlight Paragraph in any topic." />
          ) : (
            highlights.map((hl) => (
              <div
                key={hl.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-4 flex items-start justify-between gap-4"
              >
                <div>
                  <Link
                    to={`/subjects/${hl.subjectId}/topics/${hl.topicId}#${hl.sectionId}`}
                    className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    {hl.topicTitle} › {hl.sectionTitle}
                  </Link>
                  <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-100 bg-amber-100/70 dark:bg-amber-900/30 rounded-lg p-2.5">
                    “{hl.text}”
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Remove highlight"
                  onClick={() => void removeHighlight(hl.id)}
                  className="text-slate-400 hover:text-rose-600 shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </section>
      )}

      {activeTab === 'notes' && (
        <section className="space-y-3">
          {notes.length === 0 ? (
            <EmptyBox message="No personal notes recorded yet. Add notes from the sidebar on any topic reading page." />
          ) : (
            notes.map((n) => (
              <div
                key={n.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-4 flex items-start justify-between gap-4"
              >
                <div>
                  <Link
                    to={`/subjects/${n.subjectId}/topics/${n.topicId}`}
                    className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    {n.topicTitle}
                  </Link>
                  <h2 className="mt-1 font-bold text-sm text-slate-900 dark:text-white">
                    {n.title}
                  </h2>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-200">
                    {n.content}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Delete personal note"
                  onClick={() => void removePersonalNote(n.id)}
                  className="text-slate-400 hover:text-rose-600 shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </section>
      )}

      {activeTab === 'facts' && (
        <section className="space-y-4">
          <div className="flex justify-end">
            <select
              value={factSubjectFilter}
              onChange={(e) => setFactSubjectFilter(e.target.value as SubjectId | 'ALL')}
              aria-label="Filter important facts by subject"
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard px-3 py-2 text-sm"
            >
              <option value="ALL">All Subjects</option>
              {SUBJECT_METADATA.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
          {TOPIC_SUMMARIES.filter(
            (t) => factSubjectFilter === 'ALL' || t.subjectId === factSubjectFilter
          ).map((topic) => (
            <div
              key={topic.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5"
            >
              <Link
                to={`/subjects/${topic.subjectId}/topics/${topic.id}`}
                className="font-bold text-sm text-brand-600 dark:text-brand-400 hover:underline"
              >
                {topic.title}
              </Link>
              <ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-200">
                {topic.importantFacts.map((fact, idx) => (
                  <li key={idx}>{fact}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {activeTab === 'incorrect' && (
        <section className="space-y-4">
          {loadingIncorrect ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-6 text-center text-sm">
              Loading incorrectly answered questions…
            </div>
          ) : incorrectQuestions.length === 0 ? (
            <EmptyBox message="No incorrectly answered questions currently pending review." />
          ) : (
            incorrectQuestions.map((q) => {
              const picked = retrySelection[q.id];
              const topicSummary = getTopicSummary(q.topicId);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 space-y-3"
                >
                  {topicSummary && (
                    <Link
                      to={`/subjects/${topicSummary.subjectId}/topics/${topicSummary.id}`}
                      className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                    >
                      Source Topic: {topicSummary.title}
                    </Link>
                  )}
                  <p className="font-medium text-sm text-slate-900 dark:text-white whitespace-pre-line">
                    {q.question}
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const optIdx = idx as 0 | 1 | 2 | 3;
                      const isPicked = picked === optIdx;
                      const isRight = optIdx === q.correctIndex;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => void handleRetryOption(q, optIdx)}
                          className={`rounded-xl border px-3 py-2 text-left text-xs flex items-center gap-2 ${
                            picked !== undefined && isRight
                              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                              : picked !== undefined && isPicked
                                ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50'
                                : 'border-slate-200 dark:border-slate-700 hover:border-brand-400'
                          }`}
                        >
                          <span className="font-bold">{String.fromCharCode(65 + optIdx)}.</span>
                          <span className="flex-1">{opt}</span>
                          {picked !== undefined && isRight && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs text-slate-700 dark:text-slate-200">
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </section>
      )}
    </div>
  );
};

const EmptyBox: React.FC<{ message: string }> = ({ message }) => (
  <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard p-8 text-center text-sm text-slate-600 dark:text-slate-300">
    {message}
  </div>
);
