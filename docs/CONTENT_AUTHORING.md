# Content Authoring & Syllabus Mapping Guide

## Directory Structure

All study content lives in modular TypeScript bundles under `src/content/`:

- `src/content/metadata.ts` — Defines the 14 subjects and their `Unit → Chapter → TopicId` hierarchy.
- `src/content/syllabus-registry.ts` — Official examination syllabus baseline (`UPSC`, `RBI Grade B`, `SBI`, `IBPS`, `IBPS RRB`) with status tracking (`not_planned`, `planned`, `content_drafted`, `content_reviewed`, `verified`, `published`).
- `src/content/<subject-id>/index.ts` — Full topic content, visual aids, authoritative references, and MCQs for each subject (split into lazy chunks by Vite).
- `src/content/summaries.ts` — **Auto-generated** lightweight metadata index used by search, dashboard, and navigation without loading heavy subject prose upfront. Never edit manually; run `npm run validate:content`.

## Content Schema (`src/types/content.ts`)

Every `StudyTopic` requires:
- Unique `id`, matching `subjectId`, `unitId`, `unitTitle`, `chapterId`, `chapterTitle`.
- `syllabusMapping`: Array of matching IDs from `SYLLABUS_REGISTRY`.
- `examTags`: Accurate `ExamTag[]` matching mapped syllabus stages.
- `sections`: Structured `TopicSection[]` using relevant pedagogical sections (definitions, comparison tables, timelines, flowcharts, formula sheets, hierarchies, disputes, limitations, revision summaries).
- `references`: Non-empty `SourceReference[]` citing authoritative sources (NCERT, Constitution of India, RBI Master Directions, SEBI, MoEFCC, IPCC, BIS, etc.) with `lastVerified` (`YYYY-MM-DD`). Never fabricate citations or page numbers.
- `mcqs`: Original practice questions (`sourceLabel: 'Original Practice Question'`), 4 options, valid `correctIndex` (`0..3`), detailed explanation, and optional per-option breakdown.

## Authoring Workflow

1. Add or update the topic inside `src/content/<subject-id>/index.ts`.
2. Register its `id` under the appropriate chapter in `src/content/metadata.ts`.
3. Link the official syllabus entries in `src/content/syllabus-registry.ts` and update `status` only after factual review.
4. Run `npm run validate:content` to verify schema rules, update `src/content/summaries.ts`, and regenerate `docs/CONTENT_COVERAGE_REPORT.md`.
5. Run `npm test` to confirm all automated content and UI checks pass.
