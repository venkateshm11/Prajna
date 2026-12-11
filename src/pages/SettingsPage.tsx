import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDrive,
  Moon,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import { SUBJECT_METADATA } from '../content/metadata';
import { useLearning } from '../context/LearningContext';
import {
  clearAllUserData,
  exportUserData,
  importUserData,
  validateUserDataPayload,
} from '../lib/db';
import { clearContentCaches } from '../lib/offlineCache';
import type { ThemePreference } from '../types/learning';

export const SettingsPage: React.FC = () => {
  const {
    preferences,
    updatePreferences,
    cacheStatus,
    refreshCacheStatus,
    downloadSubjectOffline,
    refreshFromDb,
  } = useLearning();

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [busyAll, setBusyAll] = useState(false);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleExport = async () => {
    setErrorMessage(null);
    const payload = await exportUserData();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prajna-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Exported your progress, bookmarks, notes, highlights, and quiz history.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setStatusMessage(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const raw = JSON.parse(text);
      const validated = validateUserDataPayload(raw);
      await importUserData(validated, importMode);
      await refreshFromDb();
      setStatusMessage(
        `Successfully imported backup (${importMode} mode): ${validated.progress.length} progress records, ${validated.bookmarks.length} bookmarks, ${validated.notes.length} notes.`
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to import backup file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleCacheAllSubjects = async () => {
    setBusyAll(true);
    setErrorMessage(null);
    for (const s of SUBJECT_METADATA) {
      await downloadSubjectOffline(s.id);
    }
    await refreshCacheStatus();
    setBusyAll(false);
    setStatusMessage(
      'Fetched all 14 subject modules. Offline availability reflects chunks verified in browser storage.'
    );
  };

  const handleClearCaches = async () => {
    await clearContentCaches();
    await refreshCacheStatus();
    setStatusMessage('Cleared cached study subject modules.');
  };

  const handleClearUserData = async () => {
    if (
      !window.confirm(
        'Reset all local reading progress, bookmarks, notes, highlights, and quiz attempts? Export a backup first if needed.'
      )
    ) {
      return;
    }
    await clearAllUserData();
    await refreshFromDb();
    setStatusMessage('All local user learning data has been cleared.');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Settings, Offline Storage &amp; Data Backup
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Customize reading appearance, verify and manage offline subject caching, and export or restore your local IndexedDB study data.
        </p>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm text-emerald-900 dark:text-emerald-200"
        >
          {statusMessage}
        </div>
      )}
      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-900 dark:text-rose-200"
        >
          {errorMessage}
        </div>
      )}

      {/* Theme & Reading Typography */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Appearance &amp; Reading Typography
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
              Theme Mode
            </label>
            <div className="flex gap-2">
              {(['light', 'dark', 'system'] as ThemePreference[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => void updatePreferences({ theme: mode })}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold capitalize border ${
                    preferences.theme === mode
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {mode === 'light' && <Sun className="h-3.5 w-3.5" />}
                  {mode === 'dark' && <Moon className="h-3.5 w-3.5" />}
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
              Reading Font Size
            </label>
            <div className="flex gap-2">
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => void updatePreferences({ fontSize: sz })}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold uppercase border ${
                    preferences.fontSize === sz
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {sz === 'sm' ? 'Compact' : sz === 'md' ? 'Standard' : 'Large'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Honest Offline Storage Manager */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-brand-600" />
              Offline Availability &amp; Cache Status
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Prajna only reports subjects as offline-ready when their chunks have been fetched and verified in browser cache storage.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={busyAll}
              onClick={() => void handleCacheAllSubjects()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              {busyAll ? 'Caching Subjects…' : 'Cache All 14 Subjects'}
            </button>
            <button
              type="button"
              onClick={() => void handleClearCaches()}
              className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Clear Content Cache
            </button>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-3 text-xs">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3">
            <span className="text-slate-500 dark:text-slate-400">Service Worker:</span>{' '}
            <strong className="text-slate-900 dark:text-white">
              {cacheStatus.serviceWorkerActive ? 'Active' : 'Inactive (Dev or First Load)'}
            </strong>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3">
            <span className="text-slate-500 dark:text-slate-400">App Shell Cached:</span>{' '}
            <strong className="text-slate-900 dark:text-white">
              {cacheStatus.appShellCached ? 'Yes' : 'Not Verified Yet'}
            </strong>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3">
            <span className="text-slate-500 dark:text-slate-400">Subjects Cached:</span>{' '}
            <strong className="text-slate-900 dark:text-white">
              {cacheStatus.cachedSubjectIds.length} / {cacheStatus.totalSubjects}
            </strong>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {SUBJECT_METADATA.map((s) => {
            const cached = cacheStatus.cachedSubjectIds.includes(s.id);
            return (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700/80 px-3 py-2 text-xs"
              >
                <span className="font-medium text-slate-800 dark:text-slate-100">{s.title}</span>
                {cached ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Cached
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => void downloadSubjectOffline(s.id)}
                    className="text-brand-600 dark:text-brand-400 font-semibold hover:underline"
                  >
                    Cache Now
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Export / Import IndexedDB */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard p-5 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Local Data Export &amp; Restore (IndexedDB Backup)
        </h2>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Your progress, bookmarks, personal notes, highlights, and quiz attempts are stored independently of static content in your browser’s IndexedDB. Export a JSON backup regularly or transfer between devices.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void handleExport()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" />
            Export Backup JSON
          </button>

          <select
            value={importMode}
            onChange={(e) => setImportMode(e.target.value as 'merge' | 'replace')}
            aria-label="Backup import mode"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
          >
            <option value="merge">Merge with existing data</option>
            <option value="replace">Replace existing data</option>
          </select>

          <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800">
            <Upload className="h-3.5 w-3.5" />
            Import Backup JSON
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => void handleImportFile(e)}
              className="sr-only"
            />
          </label>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => void handleClearUserData()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-800 px-3.5 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Reset All Local Study Data
          </button>
        </div>
      </section>
    </div>
  );
};
