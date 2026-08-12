# Architecture

The repository is a workspace with separate client and server packages. The browser consumes only REST endpoints under `/api`.

```text
React pages and feature components
        ↓
API service + access token
        ↓
Express routes → controllers → services → Mongoose models → MongoDB
```

Routes are intentionally thin. Controllers manage HTTP concerns; services hold learning rules, answer validation, token lifecycle, and progress summaries; models own persistence constraints and indexes.

## Curriculum content

Content is structured data, not React markup. Each lesson owns:

- `content` — introduction, why it matters, objectives, explanation sections, key points, real-world use, a **hospital case-study example**, common mistakes, best practices, a practical challenge, and a summary.
- `code` — a read-only starter example with a language tag.
- A `CodeRecall` activity and a `Quiz` per lesson.

Seed content lives in `server/src/seed-data/` — one module per course (`html.js`, `css.js`, …, `git-deployment.js`) plus `casestudy.js` for the educational case study. `server/src/seed.js` upserts the nine courses (28 modules, 108 lessons) and the case-study documents, and removes obsolete content, so it is safe to re-run.

## Educational case study

The Hospital Management System case study is stored as `CaseStudy` documents (overview, requirements, architecture, database, UI, backend/API, auth/roles, reports, reference data — plus the nine milestones). It is served by `GET /api/case-studies` and `GET /api/case-studies/:slug`, and rendered on the public **Case Study** page. Courses carry an optional `milestone`/`milestoneTitle` linking them to the case-study milestones.

## Client

The client uses an app shell, protected routes, an auth context, reusable feedback/progress/example/recall/assessment components, and focused page modules. The lesson page renders the full lesson structure (`LessonContent.jsx`) beside a module sidebar with previous/next navigation, bookmarks, notes, and completion. The dashboard lists all nine courses, shows progress per module, and links to the case study.

## Rendering and safety

The shared renderer supports theory, examples, recall, quizzes, and projects. Examples are read-only code blocks with copy support. `CodeRecall` is a lightweight, stored-answer interaction (fill-in-the-blank, multiple choice, missing-code selection, code ordering, concept identification). The platform intentionally has no execution adapter or code runner; Django/SQL content is educational and presented as case-study material, never as Pathway's own backend.
