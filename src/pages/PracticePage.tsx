import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { SUBJECT_METADATA } from '../content/metadata';
import { TOPIC_SUMMARIES, getTopicSummary } from '../content/summaries';
import { loadTopicById } from '../content/loader';
import { useLearning } from '../context/LearningContext';
import type { MCQQuestion, StudyTopic } from '../types/content';
import { DifficultyBadge, ExamTagBadge } from '../components/TopicBadges';
import { getIncorrectQuestionIds } from '../lib/db';

export const PracticePage: React.FC = () => {
  const { topicId } = useParams<{ topicId?: string }>();
  const { quizAttempts, recordQuizAttempt } = useLearning();

  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [topic, setTopic] = useState<StudyTopic | null>(null);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<Record<string, 0 | 1 | 2 | 3>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  const summary = topicId ? getTopicSummary(topicId) : undefined;

  useEffect(() => {
    let active = true;
    if (!topicId || !summary) {
      setTopic(null);
      return;
    }
    setLoading(true);
    setAnswers({});
    setSubmitted({});
    loadTopicById(summary.subjectId, summary.id)
      .then((t) => {
        if (active) setTopic(t ?? null);
      })
      .catch(() => {
        if (active) setTopic(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [topicId, summary]);

  const incorrectIds = useMemo(() => new Set(getIncorrectQuestionIds(quizAttempts)), [quizAttempts]);

  const handleSelectOption = async (q: MCQQuestion, optionIdx: 0 | 1 | 2 | 3) => {
    if (submitted[q.id]) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optionIdx }));
    setSubmitted((prev) => ({ ...prev, [q.id]: true }));
    await recordQuizAttempt({
      questionId: q.id,
      topicId: q.topicId,
      subjectId: q.subjectId,
      selectedIndex: optionIdx,
      isCorrect: optionIdx === q.correctIndex,
    });
  };

  const resetSession = () => {
    setAnswers({});
    setSubmitted({});
  };

  if (topicId) {
    if (loading) {
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-8 text-center text-sm">
          Loading practice questions…
        </div>
      );
    }

    if (!topic) {
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-8 text-center">
          <h1 className="text-lg font-bold">Practice Topic Unavailable</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            This topic could not be loaded (it may not be cached offline yet).
          </p>
          <Link
            to="/practice"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" /> All Practice Topics
          </Link>
        </div>
      );
    }

    const answeredCount = Object.keys(submitted).length;
    const correctCount = topic.mcqs.filter(
      (q) => submitted[q.id] && answers[q.id] === q.correctIndex
    ).length;

    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/practice"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-600"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Practice Hub
          </Link>
          <Link
            to={`/subjects/${topic.subjectId}/topics/${topic.id}`}
            className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
          >
            Open Study Notes →
          </Link>
        </div>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                {topic.chapterTitle}
              </div>
              <h1 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                Practice MCQs: {topic.title}
              </h1>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                All items are clearly labeled Original Practice Questions (never mislabeled as PYQs).
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 dark:bg-slate-800 px-3.5 py-2 text-sm font-semibold">
                Score: {correctCount}/{topic.mcqs.length} ({answeredCount} answered)
              </div>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={resetSession}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Retry
                </button>
              )}
            </div>
          </div>
        </section>

        <div className="space-y-5">
          {topic.mcqs.map((q, qIdx) => {
            const isAnswered = Boolean(submitted[q.id]);
            const selected = answers[q.id];
            const isCorrect = isAnswered && selected === q.correctIndex;

            return (
              <section
                key={q.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 sm:p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Q{qIdx + 1}.
                  </span>
                  <DifficultyBadge level={q.difficulty} />
                  <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    {q.sourceLabel}
                  </span>
                  {q.examRelevance.map((tag) => (
                    <ExamTagBadge key={tag} tag={tag} />
                  ))}
                </div>

                <p className="whitespace-pre-line text-base font-medium text-slate-900 dark:text-white leading-relaxed">
                  {q.question}
                </p>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, idx) => {
                    const optionIdx = idx as 0 | 1 | 2 | 3;
                    const isPicked = selected === optionIdx;
                    const isRightOption = optionIdx === q.correctIndex;

                    let btnStyle =
                      'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 hover:border-brand-400';
                    if (isAnswered) {
                      if (isRightOption) {
                        btnStyle =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100';
                      } else if (isPicked) {
                        btnStyle =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-100';
                      } else {
                        btnStyle = 'border-slate-200 dark:border-slate-800 opacity-65';
                      }
                    }

                    return (
                      <button
                        key={optionIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => void handleSelectOption(q, optionIdx)}
                        className={`w-full text-left rounded-xl border px-4 py-3 text-sm flex items-start gap-3 transition-colors ${btnStyle}`}
                      >
                        <span className="font-bold shrink-0">
                          {String.fromCharCode(65 + optionIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isAnswered && isRightOption && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        {isAnswered && isPicked && !isRightOption && (
                          <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`mt-4 rounded-xl border p-4 text-sm ${
                      isCorrect
                        ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/30'
                        : 'border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/30'
                    }`}
                  >
                    <div className="font-bold text-slate-900 dark:text-white mb-1">
                      {isCorrect ? 'Correct!' : `Incorrect — Correct Option: ${String.fromCharCode(65 + q.correctIndex)}`}
                    </div>
                    <p className="text-slate-700 dark:text-slate-200">{q.explanation}</p>
                    {q.incorrectOptionExplanations && (
                      <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200/70 dark:border-slate-700 pt-2">
                        {Object.entries(q.incorrectOptionExplanations).map(([optKey, note]) => (
                          <li key={optKey}>
                            <span className="font-semibold">
                              Option {String.fromCharCode(65 + Number(optKey))}:
                            </span>{' '}
                            {note}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  // Practice Hub (select topic)
  const filteredTopics = TOPIC_SUMMARIES.filter(
    (t) => selectedSubject === 'ALL' || t.subjectId === selectedSubject
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Topic-Wise MCQ Practice Engine
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Practice original conceptual MCQs with detailed option explanations. Incorrect answers are queued automatically in Revision Mode.
          </p>
        </div>

        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          aria-label="Filter practice topics by subject"
          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard px-3 py-2 text-sm"
        >
          <option value="ALL">All 14 Subjects</option>
          {SUBJECT_METADATA.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      {incorrectIds.size > 0 && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/20 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-rose-900 dark:text-rose-200 flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-rose-600 shrink-0" />
            <span>
              You have <strong>{incorrectIds.size}</strong> previously incorrect question(s) queued for revision.
            </span>
          </div>
          <Link
            to="/revision?tab=incorrect"
            className="rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
          >
            Review Incorrect Answers →
          </Link>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTopics.map((t) => {
          const attemptsForTopic = quizAttempts.filter((a) => a.topicId === t.id);
          const correctForTopic = attemptsForTopic.filter((a) => a.isCorrect).length;
          return (
            <Link
              key={t.id}
              to={`/practice/${t.id}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm hover:border-brand-400 dark:hover:border-brand-600 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                  {SUBJECT_METADATA.find((s) => s.id === t.subjectId)?.shortTitle} · {t.chapterTitle}
                </div>
                <h2 className="mt-1 font-bold text-base text-slate-900 dark:text-white">
                  {t.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-1">
                  <DifficultyBadge level={t.difficulty} />
                  <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t.mcqCount} MCQs
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {attemptsForTopic.length > 0
                    ? `${correctForTopic}/${attemptsForTopic.length} attempts correct`
                    : 'Not attempted yet'}
                </span>
                <span className="font-semibold text-brand-600 dark:text-brand-400">Start →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
