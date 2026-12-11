# Prajna — Unified General Studies, RBI Grade B & Banking Examination Preparation PWA

Prajna is a static-content, offline-capable Progressive Web Application (PWA) built with React, TypeScript, Vite, Tailwind CSS, IndexedDB, and Workbox (`vite-plugin-pwa`). It consolidates overlapping syllabus requirements across **UPSC Civil Services**, **RBI Grade B**, **SBI (PO/Clerk)**, **IBPS (PO/Clerk)**, and **IBPS RRB (PO/Clerk)** into one unified subject-wise knowledge library with zero mandatory backend server costs or paid APIs.

## Key Capabilities

- **14-Subject Unified Architecture**: 11 Core General Studies subjects + Banking Awareness, Finance, and Management, with cross-linked Master Topics avoiding duplication.
- **Hierarchical Study Library**: `Subject → Unit → Chapter → Topic → Subtopic` with breadcrumbs, Table of Contents, structured tables, timelines, flowcharts, formula sheets, and authoritative citations.
- **Syllabus Completeness Registry**: Official examination syllabus mapping (`src/content/syllabus-registry.ts`) with automated gap reporting (`docs/CONTENT_COVERAGE_REPORT.md` and `/progress`).
- **Active Learning Tools (IndexedDB)**: Reading progress (`unstarted`, `in_progress`, `completed`), multi-level bookmarks (topic, section, paragraph), text/paragraph highlights, personal notes, and global/in-subject search.
- **Practice & Revision Engine**: Topic-wise Original Practice MCQs with detailed option explanations, automatic queueing of incorrectly answered questions in Revision Mode, and zero mislabeled PYQs.
- **Offline PWA & Honest Caching**: Service Worker caches the application shell and runtime-caches lazy-loaded subject chunks (`content-<subject>.js`) as opened or explicitly downloaded.
- **Strict Static Scope**: Current Affairs, daily/monthly news feeds, and news APIs are intentionally excluded.

## Prerequisites

- Node.js `>= 20.x`
- npm `>= 10.x`

## Installation & Development Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Validate content schemas, rebuild lightweight summary index, and refresh coverage report
npm run validate:content

# Run automated tests (Vitest + React Testing Library + fake-indexeddb)
npm test

# Type-check and create production PWA build
npm run build

# Preview production build locally
npm run preview
```

## Backup & Restore (User Data)

All learning data (progress, bookmarks, highlights, personal notes, quiz attempts, preferences) is stored locally in browser **IndexedDB** (`prajna-learning-db`), completely independent of static content updates.

1. Open **Settings** (`/settings`).
2. Click **Export Backup JSON** to download a versioned `prajna-backup-YYYY-MM-DD.json` file.
3. To restore on the same or another device, choose **Merge** or **Replace** mode and click **Import Backup JSON**.

## Documentation Index

- [Content Authoring & Schema Guide](docs/CONTENT_AUTHORING.md)
- [Offline Architecture & IndexedDB Design](docs/ARCHITECTURE_AND_OFFLINE.md)
- [Vercel Deployment Instructions](docs/DEPLOYMENT_VERCEL.md)
- [Automated Content Coverage Report](docs/CONTENT_COVERAGE_REPORT.md)
