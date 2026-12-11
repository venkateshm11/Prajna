import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bookmark,
  BookOpen,
  CheckSquare,
  Home,
  Moon,
  RotateCcw,
  Search,
  Settings,
  Sun,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { PwaUpdateBanner } from './PwaUpdateBanner';

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  end?: boolean;
  desktopOnlyInDock?: boolean;
}

const BOTTOM_NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/subjects', label: 'Subjects', icon: BookOpen },
  { to: '/practice', label: 'Practice', icon: CheckSquare },
  { to: '/revision', label: 'Revision', icon: RotateCcw },
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { to: '/progress', label: 'Progress', icon: BarChart3 },
  { to: '/search', label: 'Search', icon: Search, desktopOnlyInDock: true },
  { to: '/settings', label: 'Settings', icon: Settings, desktopOnlyInDock: true },
];

export const Layout: React.FC = () => {
  const { preferences, updatePreferences, isOnline } = useLearning();
  const [quickQuery, setQuickQuery] = useState('');
  const navigate = useNavigate();

  const toggleTheme = () => {
    const next =
      preferences.theme === 'dark'
        ? 'light'
        : preferences.theme === 'light'
          ? 'dark'
          : document.documentElement.classList.contains('dark')
            ? 'light'
            : 'dark';
    void updatePreferences({ theme: next });
  };

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper-light dark:bg-paper-dark pb-16">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      {/* Slim YouTube-style top bar */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-paper-darkCard/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white font-bold text-lg shadow-sm">
              P
            </span>
            <div>
              <div className="text-base font-bold tracking-tight text-slate-900 dark:text-white leading-none">
                Prajna
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                GS · RBI Grade B · Banking
              </div>
            </div>
          </NavLink>

          <form onSubmit={handleQuickSearch} className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Search subjects, topics, articles, notes..."
                aria-label="Global quick search"
                className="w-full rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 pl-9 pr-4 py-1.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none"
              />
            </div>
          </form>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <NavLink
              to="/search"
              aria-label="Open search page"
              className="md:hidden rounded-full p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Search className="h-4 w-4" />
            </NavLink>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                isOnline
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-200'
              }`}
              title={isOnline ? 'Online' : 'Offline Mode — reading from local cache'}
            >
              {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isOnline ? 'Online' : 'Offline'}</span>
            </span>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light or dark theme"
              className="rounded-full border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {preferences.theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <NavLink
              to="/settings"
              aria-label="Open settings"
              className={({ isActive }) =>
                `sm:hidden rounded-full p-2 transition-colors ${
                  isActive
                    ? 'bg-brand-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`
              }
            >
              <Settings className="h-4 w-4" />
            </NavLink>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>

      <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard py-4 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        Prajna — Static Syllabus Preparation Library for UPSC Civil Services, RBI Grade B &amp; Banking Examinations · Zero Paid Servers · Local IndexedDB Persistence
      </footer>

      {/* YouTube-style fixed bottom navigation dock */}
      <nav
        aria-label="Bottom navigation"
        className="no-print fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-paper-darkCard/95 backdrop-blur pb-[env(safe-area-inset-bottom)]"
      >
        <div className="mx-auto flex max-w-4xl items-center justify-around px-1 sm:px-4">
          {BOTTOM_NAV_ITEMS.map(({ to, label, icon: Icon, end, desktopOnlyInDock }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `${
                  desktopOnlyInDock ? 'hidden sm:flex' : 'flex'
                } flex-1 flex-col items-center justify-center gap-0.5 py-1.5 px-1 text-[10px] sm:text-[11px] transition-colors ${
                  isActive
                    ? 'text-brand-700 dark:text-brand-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex items-center justify-center rounded-full px-3 py-1 transition-colors ${
                      isActive
                        ? 'bg-brand-100 dark:bg-brand-900/60 text-brand-700 dark:text-brand-300'
                        : ''
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="truncate max-w-full leading-tight">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      <PwaUpdateBanner />
    </div>
  );
};
