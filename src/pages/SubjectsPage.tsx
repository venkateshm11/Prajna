import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  HardDrive,
  Search,
} from 'lucide-react';
import { SUBJECT_METADATA, getSubjectMetadata } from '../content/metadata';
import { getSubjectTopics } from '../content/summaries';
import { SYLLABUS_REGISTRY } from '../content/syllabus-registry';
import { useLearning } from '../context/LearningContext';
import { computeSubjectProgress } from '../lib/db';
import type { ExamTag, SubjectId } from '../types/content';
import { DifficultyBadge, ExamTagBadge, ReadingStatusBadge } from '../components/TopicBadges';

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

export const SubjectsPage: React.FC = () => {
  const { subjectId } = useParams<{ subjectId?: string }>();
  const { progressMap, cacheStatus, downloadSubjectOffline } = useLearning();
  const [examFilter, setExamFilter] = useState<ExamTag | 'ALL'>('ALL');
  const [inSubjectQuery, setInSubjectQuery] = useState('');
  const [cachingId, setCachingId] = useState<string | null>(null);

  const selectedSubject = subjectId ? getSubjectMetadata(subjectId as SubjectId) : undefined;

  const subjectTopics = useMemo(() => {
    if (!selectedSubject) return [];
    const raw = getSubjectTopics(selectedSubject.id);
    const q = inSubjectQuery.trim().toLowerCase();
    return raw.filter((t) => {
      const matchesExam = examFilter === 'ALL' || t.examTags.includes(examFilter);
      const matchesQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.chapterTitle.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.includes(q));
      return matchesExam && matchesQuery;
    });
  }, [selectedSubject, examFilter, inSubjectQuery]);

  if (subjectId && !selectedSubject) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-8 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Subject not found</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          The requested subject does not exist in the unified syllabus architecture.
        </p>
        <Link
          to="/subjects"
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Subjects
        </Link>
      </div>
    );
  }

  if (selectedSubject) {
    const allTopicIds = selectedSubject.units.flatMap((u) => u.chapters.flatMap((c) => c.topicIds));
    const prog = computeSubjectProgress(
      selectedSubject.id,
      allTopicIds,
      Object.values(progressMap)
    );
    const isCached = cacheStatus.cachedSubjectIds.includes(selectedSubject.id);
    const plannedItems = SYLLABUS_REGISTRY.filter(
      (s) => s.subjectId === selectedSubject.id && s.status === 'planned'
    );

    const handleDownload = async () => {
      setCachingId(selectedSubject.id);
      await downloadSubjectOffline(selectedSubject.id);
      setCachingId(null);
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/subjects" className="hover:text-brand-600 dark:hover:text-brand-400 font-medium">
            Subjects
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            {selectedSubject.title}
          </span>
        </div>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {selectedSubject.title}
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                {selectedSubject.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {selectedSubject.examTags.map((tag) => (
                  <ExamTagBadge key={tag} tag={tag} />
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                Completion: {prog.completed}/{prog.total} topics ({prog.percent}%)
              </div>
              <button
                type="button"
                onClick={handleDownload}
                disabled={cachingId === selectedSubject.id}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors ${
                  isCached
                    ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {isCached ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" /> Cached for Offline
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" />
                    {cachingId === selectedSubject.id ? 'Caching…' : 'Download Subject Offline'}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Search & Exam Filter inside subject */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={inSubjectQuery}
                onChange={(e) => setInSubjectQuery(e.target.value)}
                placeholder={`Search within ${selectedSubject.shortTitle}...`}
                aria-label={`Search within ${selectedSubject.title}`}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 pl-9 pr-3 py-2 text-sm"
              />
            </div>
            <select
              value={examFilter}
              onChange={(e) => setExamFilter(e.target.value as ExamTag | 'ALL')}
              aria-label="Filter topics by examination"
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2 text-sm"
            >
              <option value="ALL">All Relevant Examinations</option>
              {selectedSubject.examTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Unit -> Chapter -> Topic hierarchy */}
        <div className="space-y-5">
          {selectedSubject.units.map((unit) => (
            <section
              key={unit.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm"
            >
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{unit.title}</h2>
              <div className="mt-4 space-y-4">
                {unit.chapters.map((chapter) => {
                  const matchingTopics = subjectTopics.filter((t) =>
                    chapter.topicIds.includes(t.id)
                  );
                  return (
                    <div
                      key={chapter.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/60 dark:bg-slate-800/30 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                          {chapter.title}
                        </h3>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {chapter.topicIds.length} published{' '}
                          {chapter.topicIds.length === 1 ? 'topic' : 'topics'}
                        </span>
                      </div>

                      {matchingTopics.length === 0 ? (
                        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 italic">
                          {chapter.topicIds.length === 0
                            ? 'Planned in syllabus registry — detailed master notes scheduled for authoring.'
                            : 'No topics match the current search or examination filter.'}
                        </p>
                      ) : (
                        <div className="mt-3 space-y-2.5">
                          {matchingTopics.map((topic) => {
                            const status = progressMap[topic.id]?.status ?? 'unstarted';
                            return (
                              <Link
                                key={topic.id}
                                to={`/subjects/${selectedSubject.id}/topics/${topic.id}`}
                                className="block rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard p-4 hover:border-brand-400 dark:hover:border-brand-600 transition-colors"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div className="font-semibold text-base text-slate-900 dark:text-white">
                                    {topic.title}
                                  </div>
                                  <ReadingStatusBadge status={status} />
                                </div>
                                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                  {topic.description}
                                </p>
                                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                  <DifficultyBadge level={topic.difficulty} />
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="h-3.5 w-3.5" /> {topic.estimatedMinutes} min
                                  </span>
                                  <span>· {topic.mcqCount} MCQs</span>
                                  <span>· {topic.referenceCount} References</span>
                                  {topic.isMasterTopic && (
                                    <span className="rounded bg-indigo-50 dark:bg-indigo-950/60 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                                      Cross-Subject Master Topic
                                    </span>
                                  )}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {plannedItems.length > 0 && (
          <section className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 p-5">
            <h2 className="text-sm font-bold text-amber-900 dark:text-amber-200">
              Syllabus Registry Transparency: Planned Chapters Pending Full Authoring
            </h2>
            <ul className="mt-2 list-disc pl-5 text-xs text-amber-800 dark:text-amber-300 space-y-1">
              {plannedItems.map((item) => (
                <li key={item.id}>
                  <span className="font-semibold">{item.examStage}:</span> {item.syllabusTopic} (
                  {item.subtopics.join(', ')})
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  // All Subjects Overview
  const filteredSubjects = SUBJECT_METADATA.filter(
    (s) => examFilter === 'ALL' || s.examTags.includes(examFilter)
  );

  const groups: { title: string; category: string[] }[] = [
    { title: 'Core General Studies (11 Subjects)', category: ['core-gs'] },
    { title: 'Banking, Finance & Management (3 Dedicated Subjects)', category: ['banking', 'finance', 'management'] },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Unified Subject Library
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Organized by subject with overlapping Master Topics mapped across UPSC, RBI Grade B, and Banking syllabi.
          </p>
        </div>

        <select
          value={examFilter}
          onChange={(e) => setExamFilter(e.target.value as ExamTag | 'ALL')}
          aria-label="Filter subjects by examination"
          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard px-3 py-2 text-sm"
        >
          <option value="ALL">All Target Examinations</option>
          {ALL_EXAMS.map((exam) => (
            <option key={exam} value={exam}>
              {exam}
            </option>
          ))}
        </select>
      </div>

      {groups.map((grp) => {
        const list = filteredSubjects.filter((s) => grp.category.includes(s.category));
        if (list.length === 0) return null;
        return (
          <section key={grp.title} className="space-y-3">
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">{grp.title}</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {list.map((subject) => {
                const topicIds = subject.units.flatMap((u) =>
                  u.chapters.flatMap((c) => c.topicIds)
                );
                const prog = computeSubjectProgress(
                  subject.id,
                  topicIds,
                  Object.values(progressMap)
                );
                const isCached = cacheStatus.cachedSubjectIds.includes(subject.id);

                return (
                  <Link
                    key={subject.id}
                    to={`/subjects/${subject.id}`}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm hover:border-brand-400 dark:hover:border-brand-600 transition-colors"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-brand-600 shrink-0" />
                          {subject.title}
                        </h3>
                        {isCached && (
                          <span
                            title="Cached for offline reading"
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 shrink-0"
                          >
                            <HardDrive className="h-3 w-3" /> Offline
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 line-clamp-3">
                        {subject.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {subject.examTags.slice(0, 4).map((tag) => (
                          <ExamTagBadge key={tag} tag={tag} />
                        ))}
                        {subject.examTags.length > 4 && (
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 self-center">
                            +{subject.examTags.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 mb-1.5">
                        <span>
                          {prog.completed}/{prog.total} topics completed
                        </span>
                        <span className="font-semibold">{prog.percent}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-brand-600"
                          style={{ width: `${prog.percent}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
