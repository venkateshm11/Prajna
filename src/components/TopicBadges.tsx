import React from 'react';
import type { ExamTag, DifficultyLevel } from '../types/content';
import type { ReadingStatus } from '../types/learning';

export const ExamTagBadge: React.FC<{ tag: ExamTag }> = ({ tag }) => (
  <span className="inline-flex items-center rounded-md bg-brand-50 dark:bg-brand-950/60 px-2 py-0.5 text-xs font-medium text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-800/70">
    {tag}
  </span>
);

export const DifficultyBadge: React.FC<{ level: DifficultyLevel }> = ({ level }) => {
  const styles: Record<DifficultyLevel, string> = {
    foundation: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    intermediate: 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    advanced: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
  };
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium capitalize ${styles[level]}`}>
      {level}
    </span>
  );
};

export const ReadingStatusBadge: React.FC<{ status: ReadingStatus }> = ({ status }) => {
  const config: Record<ReadingStatus, { label: string; cls: string }> = {
    unstarted: {
      label: 'Unstarted',
      cls: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    },
    in_progress: {
      label: 'In Progress',
      cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200',
    },
    completed: {
      label: 'Completed',
      cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
    },
  };
  const { label, cls } = config[status];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>
      {label}
    </span>
  );
};
