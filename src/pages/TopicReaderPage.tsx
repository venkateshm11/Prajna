import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  CheckSquare,
  ExternalLink,
  Highlighter,
  Plus,
  StickyNote,
  Trash2,
  WifiOff,
} from 'lucide-react';
import { getSubjectMetadata } from '../content/metadata';
import { loadTopicById } from '../content/loader';
import { getAdjacentTopics } from '../content/summaries';
import { useLearning } from '../context/LearningContext';
import type { StudyTopic, SubjectId } from '../types/content';
import type { HighlightColor, HighlightRecord, PersonalNoteRecord, ReadingStatus } from '../types/learning';
import { VisualAidRenderer } from '../components/VisualAidRenderer';
import { DifficultyBadge, ExamTagBadge, ReadingStatusBadge } from '../components/TopicBadges';

const HIGHLIGHT_CLASSES: Record<HighlightColor, string> = {
  amber: 'bg-amber-200/80 dark:bg-amber-700/40',
  emerald: 'bg-emerald-200/80 dark:bg-emerald-700/40',
  sky: 'bg-sky-200/80 dark:bg-sky-700/40',
  rose: 'bg-rose-200/80 dark:bg-rose-700/40',
};

function renderHighlightedText(text: string, paraHighlights: HighlightRecord[]): React.ReactNode {
  if (paraHighlights.length === 0) return text;
  // Find first matching highlight snippet in paragraph text for visual emphasis
  let current: React.ReactNode[] = [text];
  for (const hl of paraHighlights) {
    const nextNodes: React.ReactNode[] = [];
    for (const chunk of current) {
      if (typeof chunk !== 'string') {
        nextNodes.push(chunk);
        continue;
      }
      const idx = chunk.indexOf(hl.text);
      if (idx === -1) {
        nextNodes.push(chunk);
      } else {
        if (idx > 0) nextNodes.push(chunk.slice(0, idx));
        nextNodes.push(
          <mark
            key={hl.id}
            className={`rounded px-0.5 text-inherit ${HIGHLIGHT_CLASSES[hl.color]}`}
          >
            {hl.text}
          </mark>
        );
        if (idx + hl.text.length < chunk.length) {
          nextNodes.push(chunk.slice(idx + hl.text.length));
        }
      }
    }
    current = nextNodes;
  }
  return current;
}

export const TopicReaderPage: React.FC = () => {
  const { subjectId, topicId } = useParams<{ subjectId: string; topicId: string }>();
  const {
    progressMap,
    bookmarks,
    notes,
    highlights,
    preferences,
    setTopicStatus,
    markTopicVisited,
    toggleBookmark,
    savePersonalNote,
    removePersonalNote,
    addHighlight,
    removeHighlight,
  } = useLearning();

  const [topic, setTopic] = useState<StudyTopic | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [highlightColor, setHighlightColor] = useState<HighlightColor>('amber');
  const [selectionToast, setSelectionToast] = useState<{
    text: string;
    sectionId: string;
    sectionTitle: string;
    paragraphId: string;
  } | null>(null);

  const subjectMeta = subjectId ? getSubjectMetadata(subjectId as SubjectId) : undefined;

  useEffect(() => {
    let active = true;
    if (!subjectId || !topicId) return;
    setLoading(true);
    setLoadError(null);
    loadTopicById(subjectId as SubjectId, topicId)
      .then((loadedTopic) => {
        if (!active) return;
        if (!loadedTopic) {
          setLoadError('Topic not found in this subject bundle.');
          setTopic(null);
        } else {
          setTopic(loadedTopic);
          void markTopicVisited(loadedTopic.id, loadedTopic.subjectId);
        }
      })
      .catch(() => {
        if (!active) return;
        setLoadError(
          'Unable to load this study module. If you are offline, this subject has not been cached on this device yet.'
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [subjectId, topicId, markTopicVisited]);

  const topicNotes = useMemo(
    () => notes.filter((n) => n.topicId === topicId),
    [notes, topicId]
  );
  const topicHighlights = useMemo(
    () => highlights.filter((h) => h.topicId === topicId),
    [highlights, topicId]
  );

  const adjacent = useMemo(() => {
    if (!subjectId || !topicId) return {};
    return getAdjacentTopics(subjectId as SubjectId, topicId);
  }, [subjectId, topicId]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-8 text-center text-sm text-slate-600 dark:text-slate-300">
        Loading structured study material…
      </div>
    );
  }

  if (loadError || !topic) {
    return (
      <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-paper-darkCard p-8 text-center max-w-xl mx-auto">
        <WifiOff className="h-8 w-8 text-amber-500 mx-auto" />
        <h1 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
          Topic Unavailable
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{loadError}</p>
        <div className="mt-5 flex justify-center gap-3">
          <Link
            to="/subjects"
            className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Browse Subjects
          </Link>
          <Link
            to="/settings"
            className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Manage Offline Cache
          </Link>
        </div>
      </div>
    );
  }

  const currentStatus: ReadingStatus = progressMap[topic.id]?.status ?? 'unstarted';
  const isTopicBookmarked = bookmarks.some(
    (b) => b.topicId === topic.id && b.targetType === 'topic'
  );

  const proseSizeClass =
    preferences.fontSize === 'sm'
      ? 'reading-prose-sm'
      : preferences.fontSize === 'lg'
        ? 'reading-prose-lg'
        : 'reading-prose-md';

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    await savePersonalNote({
      id: editingNoteId ?? undefined,
      topicId: topic.id,
      subjectId: topic.subjectId,
      topicTitle: topic.title,
      title: noteTitle.trim() || 'Study Note',
      content: noteContent.trim(),
    });
    setNoteTitle('');
    setNoteContent('');
    setEditingNoteId(null);
  };

  const handleEditNote = (note: PersonalNoteRecord) => {
    setEditingNoteId(note.id);
    setNoteTitle(note.title);
    setNoteContent(note.content);
  };

  const handleParagraphMouseUp = (
    sectionId: string,
    sectionTitle: string,
    paragraphId: string
  ) => {
    const selected = window.getSelection()?.toString().trim();
    if (selected && selected.length >= 6) {
      setSelectionToast({
        text: selected,
        sectionId,
        sectionTitle,
        paragraphId,
      });
    }
  };

  const handleHighlightSelection = async () => {
    if (!selectionToast) return;
    await addHighlight({
      topicId: topic.id,
      subjectId: topic.subjectId,
      topicTitle: topic.title,
      sectionId: selectionToast.sectionId,
      sectionTitle: selectionToast.sectionTitle,
      paragraphId: selectionToast.paragraphId,
      text: selectionToast.text,
      color: highlightColor,
    });
    window.getSelection()?.removeAllRanges();
    setSelectionToast(null);
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
      >
        <Link to="/subjects" className="hover:text-brand-600 dark:hover:text-brand-400">
          Subjects
        </Link>
        <span>/</span>
        <Link
          to={`/subjects/${topic.subjectId}`}
          className="hover:text-brand-600 dark:hover:text-brand-400"
        >
          {subjectMeta?.shortTitle ?? topic.subjectId}
        </Link>
        <span>/</span>
        <span>{topic.unitTitle}</span>
        <span>/</span>
        <span>{topic.chapterTitle}</span>
        <span>/</span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">{topic.title}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px] items-start">
        {/* Main Reading Column */}
        <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 sm:p-8 shadow-sm">
          {/* Title & Controls */}
          <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <DifficultyBadge level={topic.difficulty} />
              <ReadingStatusBadge status={currentStatus} />
              <span className="text-xs text-slate-500 dark:text-slate-400">
                ~{topic.estimatedMinutes} min read · v{topic.contentVersion} · Verified {topic.lastReviewed}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
              {topic.title}
            </h1>
            <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {topic.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {topic.examTags.map((tag) => (
                <ExamTagBadge key={tag} tag={tag} />
              ))}
            </div>

            {topic.crossSubjectConnections && topic.crossSubjectConnections.length > 0 && (
              <div className="mt-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/70 p-3 text-xs text-indigo-900 dark:text-indigo-200">
                <span className="font-bold">Unified Master Topic Connections:</span>{' '}
                {topic.crossSubjectConnections.map((c, idx) => (
                  <span key={c.subjectId}>
                    {idx > 0 ? ' · ' : ''}
                    <Link
                      to={`/subjects/${c.subjectId}`}
                      className="underline font-semibold hover:text-indigo-600"
                    >
                      {getSubjectMetadata(c.subjectId)?.shortTitle ?? c.subjectId}
                    </Link>{' '}
                    ({c.rationale})
                  </span>
                ))}
              </div>
            )}

            {/* Action Toolbar */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  void setTopicStatus(
                    topic.id,
                    topic.subjectId,
                    currentStatus === 'completed' ? 'in_progress' : 'completed'
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  currentStatus === 'completed'
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-brand-600 text-white hover:bg-brand-700'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {currentStatus === 'completed' ? 'Completed (Toggle)' : 'Mark as Completed'}
              </button>

              <button
                type="button"
                onClick={() =>
                  void toggleBookmark({
                    topicId: topic.id,
                    subjectId: topic.subjectId,
                    topicTitle: topic.title,
                    targetType: 'topic',
                  })
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                  isTopicBookmarked
                    ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {isTopicBookmarked ? (
                  <BookmarkCheck className="h-4 w-4" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
                {isTopicBookmarked ? 'Bookmarked Topic' : 'Bookmark Topic'}
              </button>

              <Link
                to={`/practice/${topic.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 dark:border-brand-700 bg-brand-50 dark:bg-brand-950/40 px-3.5 py-2 text-xs font-semibold text-brand-700 dark:text-brand-300 hover:bg-brand-100"
              >
                <CheckSquare className="h-4 w-4" />
                Practice {topic.mcqs.length} MCQs
              </Link>
            </div>
          </header>

          {/* Selection Highlight Bar */}
          {selectionToast && (
            <div className="my-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-4 py-2.5 text-xs">
              <span className="truncate max-w-md text-slate-800 dark:text-slate-100">
                <Highlighter className="inline h-3.5 w-3.5 mr-1 text-amber-600" />
                Highlight selected text: “{selectionToast.text.slice(0, 80)}…”
              </span>
              <div className="flex items-center gap-2">
                {(['amber', 'emerald', 'sky', 'rose'] as HighlightColor[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Select ${c} highlight color`}
                    onClick={() => setHighlightColor(c)}
                    className={`h-5 w-5 rounded-full border-2 ${HIGHLIGHT_CLASSES[c]} ${
                      highlightColor === c ? 'border-slate-900 dark:border-white' : 'border-transparent'
                    }`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => void handleHighlightSelection()}
                  className="rounded-lg bg-slate-900 dark:bg-white px-3 py-1 font-semibold text-white dark:text-slate-900"
                >
                  Save Highlight
                </button>
                <button
                  type="button"
                  onClick={() => setSelectionToast(null)}
                  className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* High-Yield Facts Box */}
          {topic.importantFacts.length > 0 && (
            <section className="my-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 mb-2">
                Key Facts &amp; Examination Anchors
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                {topic.importantFacts.map((fact, idx) => (
                  <li key={idx}>{fact}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Topic Sections */}
          <div className={`reading-prose ${proseSizeClass} space-y-8`}>
            {topic.sections.map((section) => {
              const isSectionBookmarked = bookmarks.some(
                (b) =>
                  b.topicId === topic.id &&
                  b.targetType === 'section' &&
                  b.sectionId === section.id
              );

              return (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {section.heading}
                    </h2>
                    <button
                      type="button"
                      title={isSectionBookmarked ? 'Remove section bookmark' : 'Bookmark this section'}
                      aria-label={`Bookmark section ${section.heading}`}
                      onClick={() =>
                        void toggleBookmark({
                          topicId: topic.id,
                          subjectId: topic.subjectId,
                          topicTitle: topic.title,
                          targetType: 'section',
                          sectionId: section.id,
                          sectionTitle: section.heading,
                        })
                      }
                      className={`shrink-0 rounded-lg p-1.5 text-xs ${
                        isSectionBookmarked
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                      }`}
                    >
                      {isSectionBookmarked ? (
                        <BookmarkCheck className="h-4 w-4" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <div className="space-y-3.5 text-slate-800 dark:text-slate-200">
                    {section.paragraphs.map((para) => {
                      const paraHighlights = topicHighlights.filter(
                        (h) => h.paragraphId === para.id
                      );
                      const isParaBookmarked = bookmarks.some(
                        (b) =>
                          b.topicId === topic.id &&
                          b.targetType === 'paragraph' &&
                          b.paragraphId === para.id
                      );

                      return (
                        <div
                          key={para.id}
                          onMouseUp={() =>
                            handleParagraphMouseUp(section.id, section.heading, para.id)
                          }
                          className={`group relative rounded-lg p-2 -mx-2 transition-colors ${
                            para.keyPoint
                              ? 'border-l-4 border-brand-500 bg-brand-50/40 dark:bg-brand-950/20 pl-3.5'
                              : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                          }`}
                        >
                          <p>{renderHighlightedText(para.text, paraHighlights)}</p>
                          <div className="mt-1 flex items-center gap-3 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity text-[11px]">
                            <button
                              type="button"
                              onClick={() =>
                                void toggleBookmark({
                                  topicId: topic.id,
                                  subjectId: topic.subjectId,
                                  topicTitle: topic.title,
                                  targetType: 'paragraph',
                                  sectionId: section.id,
                                  sectionTitle: section.heading,
                                  paragraphId: para.id,
                                  excerpt: para.text.slice(0, 180),
                                })
                              }
                              className="inline-flex items-center gap-1 text-slate-500 hover:text-amber-600 dark:text-slate-400"
                            >
                              <Bookmark className="h-3 w-3" />
                              {isParaBookmarked ? 'Paragraph Bookmarked' : 'Bookmark Paragraph'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                void addHighlight({
                                  topicId: topic.id,
                                  subjectId: topic.subjectId,
                                  topicTitle: topic.title,
                                  sectionId: section.id,
                                  sectionTitle: section.heading,
                                  paragraphId: para.id,
                                  text: para.text,
                                  color: highlightColor,
                                })
                              }
                              className="inline-flex items-center gap-1 text-slate-500 hover:text-emerald-600 dark:text-slate-400"
                            >
                              <Highlighter className="h-3 w-3" /> Highlight Paragraph
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="mt-3 list-disc pl-5 space-y-1.5 text-slate-800 dark:text-slate-200">
                      {section.bulletPoints.map((bp, idx) => (
                        <li key={idx}>{bp}</li>
                      ))}
                    </ul>
                  )}

                  {section.callout && (
                    <div
                      className={`mt-4 rounded-xl border p-4 text-sm ${
                        section.callout.variant === 'dispute'
                          ? 'border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 text-amber-950 dark:text-amber-100'
                          : 'border-brand-200 dark:border-brand-800 bg-brand-50/60 dark:bg-brand-950/30 text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5 mb-1">
                        {section.callout.variant === 'dispute' && (
                          <AlertTriangle className="h-4 w-4 text-amber-600" />
                        )}
                        {section.callout.title}
                      </div>
                      <p className="text-slate-700 dark:text-slate-200">{section.callout.body}</p>
                    </div>
                  )}

                  {section.visuals?.map((visual, vIdx) => (
                    <VisualAidRenderer key={vIdx} visual={visual} />
                  ))}
                </section>
              );
            })}
          </div>

          {/* Authoritative References */}
          <section
            id="references"
            className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-6"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
              Authoritative Sources &amp; Verification
            </h2>
            <ol className="space-y-2.5 text-sm">
              {topic.references.map((ref, idx) => (
                <li
                  key={ref.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/40 p-3.5"
                >
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {idx + 1}. {ref.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    {ref.institution} · {ref.chapterOrDocument}
                    {ref.sectionOrPage ? ` (${ref.sectionOrPage})` : ''}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span>Last verified: {ref.lastVerified}</span>
                    {ref.url && (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 hover:underline"
                      >
                        Source Website <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Previous / Next Navigation */}
          <nav
            aria-label="Topic pagination"
            className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 pt-5"
          >
            {adjacent.prev ? (
              <Link
                to={`/subjects/${adjacent.prev.subjectId}/topics/${adjacent.prev.id}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>
                  <span className="block text-[10px] uppercase text-slate-400">Previous</span>
                  {adjacent.prev.title.slice(0, 34)}
                </span>
              </Link>
            ) : (
              <Link
                to={`/subjects/${topic.subjectId}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Subject
              </Link>
            )}

            {adjacent.next && (
              <Link
                to={`/subjects/${adjacent.next.subjectId}/topics/${adjacent.next.id}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <span className="text-right">
                  <span className="block text-[10px] uppercase text-slate-400">Next</span>
                  {adjacent.next.title.slice(0, 34)}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </nav>
        </article>

        {/* Right Sidebar: TOC, Highlights, Personal Notes */}
        <aside className="space-y-5 lg:sticky lg:top-28">
          {/* Table of Contents */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-4 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              Table of Contents
            </h2>
            <ul className="space-y-1.5 text-sm">
              {topic.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="block rounded-lg px-2 py-1 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {s.heading}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#references"
                  className="block rounded-lg px-2 py-1 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Authoritative References
                </a>
              </li>
            </ul>
          </div>

          {/* Highlights on this topic */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Highlighter className="h-3.5 w-3.5 text-amber-500" />
                Highlights ({topicHighlights.length})
              </h2>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">
              Select text in any paragraph or click “Highlight Paragraph” to save.
            </p>
            {topicHighlights.length > 0 && (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {topicHighlights.map((hl) => (
                  <div
                    key={hl.id}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-xs"
                  >
                    <div className={`rounded px-1.5 py-1 ${HIGHLIGHT_CLASSES[hl.color]}`}>
                      “{hl.text.slice(0, 110)}
                      {hl.text.length > 110 ? '…' : ''}”
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="truncate">{hl.sectionTitle}</span>
                      <button
                        type="button"
                        aria-label="Delete highlight"
                        onClick={() => void removeHighlight(hl.id)}
                        className="text-rose-500 hover:text-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Personal Notes */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-4 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-3">
              <StickyNote className="h-3.5 w-3.5 text-brand-600" />
              Personal Notes ({topicNotes.length})
            </h2>

            <form onSubmit={handleSaveNote} className="space-y-2.5">
              <input
                type="text"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="Note title (optional)"
                aria-label="Personal note title"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs"
              />
              <textarea
                rows={3}
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Write concise takeaways, mnemonics, or exam links..."
                aria-label="Personal note content"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {editingNoteId ? 'Update Note' : 'Add Note'}
                </button>
                {editingNoteId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNoteId(null);
                      setNoteTitle('');
                      setNoteContent('');
                    }}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {topicNotes.length > 0 && (
              <div className="mt-4 space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-3">
                {topicNotes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {note.title}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditNote(note)}
                          className="text-brand-600 dark:text-brand-400 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete note ${note.title}`}
                          onClick={() => void removePersonalNote(note.id)}
                          className="text-rose-500 hover:text-rose-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-1 whitespace-pre-wrap text-slate-700 dark:text-slate-200">
                      {note.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
