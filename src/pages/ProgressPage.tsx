import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ClipboardList } from 'lucide-react';
import { SUBJECT_METADATA } from '../content/metadata';
import { TOPIC_SUMMARIES } from '../content/summaries';
import { SYLLABUS_REGISTRY } from '../content/syllabus-registry';
import { useLearning } from '../context/LearningContext';
import { computeSubjectProgress } from '../lib/db';
import { buildCoverageGapReport } from '../lib/syllabusReport';
import type { ExamFamily, SyllabusStatus } from '../types/syllabus';

const STATUS_LABELS: Record<SyllabusStatus, { label: string; cls: string }> = {
  not_planned: { label: 'Not Planned', cls: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
  planned: { label: 'Planned', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200' },
  content_drafted: { label: 'Content Drafted', cls: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200' },
  content_reviewed: { label: 'Reviewed', cls: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200' },
  verified: { label: 'Verified', cls: 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-200' },
  published: { label: 'Published', cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' },
};

export const ProgressPage: React.FC = () => {
  const { progressMap, quizAttempts } = useLearning();
  const [tab, setTab] = useState<'learning' | 'syllabus'>('learning');
  const [examFamilyFilter, setExamFamilyFilter] = useState<ExamFamily | 'ALL'>('ALL');

  const gapReport = useMemo(
    () => buildCoverageGapReport(SYLLABUS_REGISTRY, SUBJECT_METADATA, TOPIC_SUMMARIES),
    []
  );

  const filteredRegistry = useMemo(
    () =>
      SYLLABUS_REGISTRY.filter(
        (item) => examFamilyFilter === 'ALL' || item.examFamily === examFamilyFilter
      ),
    [examFamilyFilter]
  );

  const totalTopics = TOPIC_SUMMARIES.length;
  const completedTopics = TOPIC_SUMMARIES.filter(
    (t) => progressMap[t.id]?.status === 'completed'
  ).length;
  const overallPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Progress &amp; Syllabus Coverage Registry
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Track personal study completion alongside the official examination syllabus coverage audit.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('learning')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold ${
              tab === 'learning'
                ? 'bg-brand-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard'
            }`}
          >
            Personal Study Progress
          </button>
          <button
            type="button"
            onClick={() => setTab('syllabus')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold ${
              tab === 'syllabus'
                ? 'bg-brand-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard'
            }`}
          >
            Syllabus Registry &amp; Coverage Report
          </button>
        </div>
      </div>

      {tab === 'learning' ? (
        <div className="space-y-5">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-slate-900 dark:text-white">
                Overall Published Library Completion
              </span>
              <span className="font-bold text-brand-600 dark:text-brand-400">
                {completedTopics}/{totalTopics} ({overallPercent}%)
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-brand-600 transition-all"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            {SUBJECT_METADATA.map((subject) => {
              const topicIds = subject.units.flatMap((u) => u.chapters.flatMap((c) => c.topicIds));
              const prog = computeSubjectProgress(
                subject.id,
                topicIds,
                Object.values(progressMap)
              );
              const subjAttempts = quizAttempts.filter((a) => a.subjectId === subject.id);
              const subjCorrect = subjAttempts.filter((a) => a.isCorrect).length;

              return (
                <div
                  key={subject.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      to={`/subjects/${subject.id}`}
                      className="font-bold text-base text-slate-900 dark:text-white hover:text-brand-600"
                    >
                      {subject.title}
                    </Link>
                    <span className="text-sm font-bold text-brand-600 dark:text-brand-400">
                      {prog.percent}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-600"
                      style={{ width: `${prog.percent}%` }}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Completed: {prog.completed} · In Progress: {prog.inProgress} · Total: {prog.total}
                    </span>
                    <span>
                      MCQs: {subjAttempts.length > 0 ? `${subjCorrect}/${subjAttempts.length} correct` : 'No attempts'}
                    </span>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Gap Audit Summary */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <ClipboardList className="h-5 w-5 text-brand-600" />
              Automated Syllabus Completeness &amp; Integrity Report
            </h2>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-5">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <div className="text-xs text-slate-500 dark:text-slate-400">Registry Items</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white">
                  {gapReport.totalSyllabusItems}
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3">
                <div className="text-xs text-emerald-700 dark:text-emerald-300">Published / Verified</div>
                <div className="text-xl font-bold text-emerald-800 dark:text-emerald-200">
                  {gapReport.statusBreakdown.published + gapReport.statusBreakdown.verified}
                </div>
              </div>
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 p-3">
                <div className="text-xs text-amber-700 dark:text-amber-300">Planned (Pending)</div>
                <div className="text-xl font-bold text-amber-800 dark:text-amber-200">
                  {gapReport.statusBreakdown.planned}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <div className="text-xs text-slate-500 dark:text-slate-400">Missing References</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white">
                  {gapReport.topicsMissingReferences.length}
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 text-xs">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3.5">
                <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 mb-2">
                  {gapReport.examMappingGaps.length === 0 ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-rose-600" />
                  )}
                  Mapping &amp; Citation Integrity
                </div>
                <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                  <li>Exam mapping gaps: {gapReport.examMappingGaps.length}</li>
                  <li>Duplicate topic titles: {gapReport.duplicateTopicTitles.length}</li>
                  <li>Unverified published topics: {gapReport.unverifiedContentTopics.length}</li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3.5">
                <div className="font-bold text-slate-800 dark:text-slate-100 mb-2">
                  Missing / Planned Syllabus Mappings ({gapReport.missingTopicMappings.length})
                </div>
                {gapReport.missingTopicMappings.length === 0 ? (
                  <p className="text-emerald-700 dark:text-emerald-300">All syllabus items mapped.</p>
                ) : (
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                    {gapReport.missingTopicMappings.map((m) => (
                      <li key={m.id}>
                        <span className="font-semibold">{m.examStage}:</span> {m.syllabusTopic}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>

          {/* Registry Table */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Official Examination Syllabus Registry (2025–2026 Baseline)
              </h2>
              <select
                value={examFamilyFilter}
                onChange={(e) => setExamFamilyFilter(e.target.value as ExamFamily | 'ALL')}
                aria-label="Filter syllabus registry by examination family"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-medium"
              >
                <option value="ALL">All Examination Families</option>
                <option value="UPSC Civil Services">UPSC Civil Services</option>
                <option value="RBI Grade B">RBI Grade B</option>
                <option value="SBI Banking">SBI Banking</option>
                <option value="IBPS Banking">IBPS Banking</option>
                <option value="IBPS RRB">IBPS RRB</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    <th className="py-2.5 pr-3 font-semibold">Exam Stage</th>
                    <th className="py-2.5 pr-3 font-semibold">Official Syllabus Topic</th>
                    <th className="py-2.5 pr-3 font-semibold">Subject</th>
                    <th className="py-2.5 pr-3 font-semibold">Mapped Topics</th>
                    <th className="py-2.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredRegistry.map((item) => {
                    const st = STATUS_LABELS[item.status];
                    return (
                      <tr key={item.id}>
                        <td className="py-3 pr-3 font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                          {item.examStage}
                          <div className="text-[10px] font-normal text-slate-500">
                            {item.examYear}
                          </div>
                        </td>
                        <td className="py-3 pr-3">
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {item.syllabusTopic}
                          </div>
                          <div className="text-slate-500 dark:text-slate-400">
                            {item.subtopics.join(' · ')}
                          </div>
                        </td>
                        <td className="py-3 pr-3 whitespace-nowrap">
                          {SUBJECT_METADATA.find((s) => s.id === item.subjectId)?.shortTitle ??
                            item.subjectId}
                        </td>
                        <td className="py-3 pr-3">
                          {item.mappedTopicIds.length === 0 ? (
                            <span className="text-slate-400 italic">None yet</span>
                          ) : (
                            <div className="flex flex-col gap-1">
                              {item.mappedTopicIds.map((tid) => (
                                <Link
                                  key={tid}
                                  to={`/subjects/${item.subjectId}/topics/${tid}`}
                                  className="text-brand-600 dark:text-brand-400 hover:underline font-medium"
                                >
                                  {tid}
                                </Link>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="py-3 whitespace-nowrap">
                          <span className={`rounded-full px-2.5 py-0.5 font-semibold ${st.cls}`}>
                            {st.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
