import React, { useEffect, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';

export const PwaUpdateBanner: React.FC = () => {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  const [updateSwFn, setUpdateSwFn] = useState<((reloadPage?: boolean) => Promise<void>) | null>(
    null
  );

  useEffect(() => {
    let active = true;
    import('virtual:pwa-register')
      .then(({ registerSW }) => {
        if (!active) return;
        const updateSW = registerSW({
          onNeedRefresh() {
            setNeedRefresh(true);
          },
          onOfflineReady() {
            setOfflineReady(true);
          },
        });
        setUpdateSwFn(() => updateSW);
      })
      .catch(() => {
        // SW registration skipped in unit tests or unsupported environments
      });
    return () => {
      active = false;
    };
  }, []);

  if (!needRefresh && !offlineReady) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-20 right-4 z-50 max-w-sm rounded-xl border border-brand-200 dark:border-brand-700 bg-white dark:bg-paper-darkCard p-4 shadow-lg"
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 text-sm">
          {needRefresh ? (
            <>
              <p className="font-semibold text-slate-900 dark:text-white">
                App update available
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                A new version of Prajna is ready. Reload to apply cached updates safely.
              </p>
              <button
                type="button"
                onClick={() => updateSwFn?.(true)}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reload & Update
              </button>
            </>
          ) : (
            <>
              <p className="font-semibold text-slate-900 dark:text-white">
                App shell cached offline
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Core navigation works offline. Open or download specific subjects to cache their study notes.
              </p>
            </>
          )}
        </div>
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={() => {
            setNeedRefresh(false);
            setOfflineReady(false);
          }}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
