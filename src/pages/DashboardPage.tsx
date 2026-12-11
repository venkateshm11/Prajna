import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Clock,
  FileText,
  Highlighter,
  RotateCcw,
} from 'lucide-react';
import { SUBJECT_METADATA } from '../content/metadata';
import { TOPIC_SUMMARIES, getTopicSummary } from '../content/summaries';
import { SYLLABUS_REGISTRY } from '../content/syllabus-registry';
import { useLearning } from '../context/LearningContext';
import { computeSubjectProgress, getIncorrectQuestionIds } from '../lib/db';
import { ReadingStatusBadge } from '../components/TopicBadges';

export const DashboardPage: React.FC = () => {
  const { progressMap, bookmarks, notes, highlights, quizAttempts } = useLearning();

  const totalTopics = TOPIC_SUMMARIES.length;
  const completedCount = TOPIC_SUMMARIES.filter(
    (t) => progressMap[t.id]?.status === 'completed'
  ).length;
  const inProgressCount = TOPIC_SUMMARIES.filter(
    (t) => progressMap[t.id]?.status === 'in_progress'
  ).length;
  const overallPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  const recentRecords = Object.values(progressMap)
    .sort((a, b) => b.lastVisitedAt.localeCompare(a.lastVisitedAt))
    .slice(0, 4);

  const continueTopic =
    recentRecords.find((r) => r.status === 'in_progress') ??
    recentRecords[0] ??
    (TOPIC_SUMMARIES[0]
      ? { topicId: TOPIC_SUMMARIES[0].id, subjectId: TOPIC_SUMMARIES[0].subjectId }
      : undefined);
  const continueSummary = continueTopic ? getTopicSummary(continueTopic.topicId) : undefined;

  const totalAttempts = quizAttempts.length;
  const correctAttempts = quizAttempts.filter((a) => a.isCorrect).length;
  const accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;
  const incorrectCount = getIncorrectQuestionIds(quizAttempts).length;

  const publishedSyllabusCount = SYLLABUS_REGISTRY.filter(
    (s) => s.status === 'published' || s.status === 'verified'
  ).length;

  return (
    <div className="space-y-6">
      {/* Header Hero */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Unified Study Library Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              Static syllabus-based preparation for UPSC Civil Services, RBI Grade B, and SBI / IBPS / RRB Banking examinations. All progress, notes, highlights, and quiz records persist locally in IndexedDB.
            </p>
          </div>
          {continueSummary && (
            <Link
              to={`/subjects/${continueSummary.subjectId}/topics/${continueSummary.id}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 shrink-0 shadow-sm"
            >
              <BookOpen className="h-4 w-4" />
              {recentRecords.length > 0 ? 'Continue Studying' : 'Start Studying'}: {continueSummary.title.slice(0, 32)}
              {continueSummary.title.length > 32 ? '…' : ''}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Summary KPIs */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/50 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Library Completion</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              {overallPercent}%
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {completedCount} of {totalTopics} published topics ({inProgressCount} active)
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/50 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Practice Accuracy</span>
              <CheckSquare className="h-4 w-4 text-brand-600 dark:text-brand-400" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              {totalAttempts > 0 ? `${accuracy}%` : '—'}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {totalAttempts} attempts · {incorrectCount} to review
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/50 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Study Artifacts</span>
              <Bookmark className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              {bookmarks.length + notes.length + highlights.length}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {bookmarks.length} bookmarks · {highlights.length} highlights · {notes.length} notes
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/50 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Syllabus Registry</span>
              <FileText className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              {publishedSyllabusCount}/{SYLLABUS_REGISTRY.length}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              <Link to="/progress" className="text-brand-600 dark:text-brand-400 hover:underline">
                View coverage report →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Recent & Revision Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-600" />
              Recently Studied Topics
            </h2>
            <Link to="/subjects" className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline">
              Browse all 14 subjects
            </Link>
          </div>
          {recentRecords.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-700 p-6 text-center text-sm text-slate-600 dark:text-slate-300">
              You have not opened a topic yet. Select any subject below to begin studying and tracking your progress.
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentRecords.map((rec) => {
                const summary = getTopicSummary(rec.topicId);
                if (!summary) return null;
                return (
                  <Link
                    key={rec.topicId}
                    to={`/subjects/${summary.subjectId}/topics/${summary.id}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700/80 p-3.5 hover:border-brand-400 dark:hover:border-brand-600 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {summary.unitTitle} › {summary.chapterTitle}
                      </div>
                      <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                        {summary.title}
                      </div>
                    </div>
                    <ReadingStatusBadge status={rec.status} />
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Revision & Bookmarks Shortcuts */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <RotateCcw className="h-4 w-4 text-brand-600" />
              Revision Shortcuts
            </h2>
            <div className="space-y-2.5">
              <Link
                to="/bookmarks"
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700/80 p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-100">
                  <Bookmark className="h-4 w-4 text-amber-500" /> Bookmarks
                </span>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {bookmarks.length}
                </span>
              </Link>
              <Link
                to="/revision?tab=highlights"
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700/80 p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-100">
                  <Highlighter className="h-4 w-4 text-emerald-500" /> Highlights
                </span>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {highlights.length}
                </span>
              </Link>
              <Link
                to="/revision?tab=incorrect"
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700/80 p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-100">
                  <CheckSquare className="h-4 w-4 text-rose-500" /> Incorrect MCQs
                </span>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {incorrectCount}
                </span>
              </Link>
            </div>
          </div>

          <Link
            to="/practice"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-brand-200 dark:border-brand-700 bg-brand-50 dark:bg-brand-950/40 px-4 py-2 text-sm font-semibold text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-900/50"
          >
            Open Practice MCQ Engine
          </Link>
        </section>
      </div>

      {/* Subject Progress Grid */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Subject-Wise Syllabus Progress
          </h2>
          <Link to="/subjects" className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline">
            Explore Subjects →
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECT_METADATA.map((subject) => {
            const topicIds = subject.units.flatMap((u) => u.chapters.flatMap((c) => c.topicIds));
            const prog = computeSubjectProgress(subject.id, topicIds, Object.values(progressMap));
            return (
              <Link
                key={subject.id}
                to={`/subjects/${subject.id}`}
                className="rounded-xl border border-slate-200 dark:border-slate-700/80 p-4 hover:border-brand-400 dark:hover:border-brand-600 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold text-sm text-slate-900 dark:text-white">
                    {subject.title}
                  </div>
                  <span className="text-xs font-bold text-brand-700 dark:text-brand-300">
                    {prog.percent}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand-600 transition-all"
                    style={{ width: `${prog.percent}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {prog.completed}/{prog.total} topics done
                  </span>
                  <span className="uppercase tracking-wider text-[10px] font-semibold">
                    {subject.category === 'core-gs' ? 'Core GS' : subject.category}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
