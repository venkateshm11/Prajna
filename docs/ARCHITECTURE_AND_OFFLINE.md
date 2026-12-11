# Technical & Offline Architecture

## Code Splitting & Lazy Loading

- `vite.config.ts` splits each `src/content/<subject>/` directory into an isolated bundle (`content-<subject>.js`).
- Initial page load only includes the app shell and lightweight `TOPIC_SUMMARIES` metadata (`src/content/summaries.ts`).
- Full topic prose, tables, references, and MCQs are dynamically imported on demand via `loadSubjectBundle(subjectId)` in `src/content/loader.ts`.

## Service Worker & Cache Strategy (`vite-plugin-pwa`)

- **Registration Mode**: `registerType: 'prompt'` with `PwaUpdateBanner.tsx` notifying users when a new build is ready to reload.
- **App Shell Precache**: HTML, CSS, icons, and manifest are precached (`cleanupOutdatedCaches: true` handles safe cache invalidation on new deployments).
- **Study Content Runtime Caching**: `content-*.js` chunks are excluded from upfront precache and runtime-cached with `CacheFirst` in `prajna-study-content-v1` (180-day expiration, max 120 entries).
- **Honest Offline Reporting**: `src/lib/offlineCache.ts` inspects the browser Cache API (`caches.keys()` / `cache.keys()`) and reports **only** subjects whose chunks are actually verified in local storage. If a user navigates offline to an uncached subject, `TopicReaderPage.tsx` catches the dynamic import rejection and renders an informative offline state.

## Local Persistence (`src/lib/db.ts`)

- Database: `prajna-learning-db` (IndexedDB v1)
- Object Stores: `progress`, `bookmarks`, `notes`, `highlights`, `quizAttempts`, `preferences`
- User data is isolated from static content bundles and supports schema-validated JSON export/import (`merge` or `replace`).
