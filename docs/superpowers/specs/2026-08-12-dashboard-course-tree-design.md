# Dashboard Course Tree Design

## Goal

Replace the flat dashboard module progress bars with an expandable tree that shows Course -> Module -> Lessons, while keeping the existing progress header and reusing the existing `GET /api/progress` response instead of adding extra dashboard round trips.

## Existing Context

- `server/src/services/progress.service.js` already computes progress from published modules, published lessons, and `UserProgress`.
- `client/src/pages/DashboardPage.jsx` currently groups `data.progress.modules` by course and renders each module with `ProgressBar`.
- `server/src/routes/course.routes.js` already exposes `GET /api/courses/:courseId/modules` and `GET /api/modules/:moduleId/lessons`, but the dashboard does not need to call them if `GET /api/progress` returns nested lesson metadata.
- Seed data in `server/src/seed-data/*.js` is the source of truth for all course, module, and lesson titles and ordering.

## Requirements

### Backend

- Keep the top-level `getProgressSummary()` response shape unchanged:
  - `overall`
  - `modules`
  - `nextLesson`
  - `lessonProgress`
- Extend each item inside `modules` with:
  - `lessons: [{ lessonId, title, order, status }]`
- Build `lessons` from the same `Lesson.find(...)` query already used in `getProgressSummary()`.
- Derive lesson `status` from `progressByLesson`:
  - `COMPLETED` when lesson progress exists with that status
  - `IN_PROGRESS` when lesson progress exists with that status
  - `NOT_STARTED` when no progress exists
- Preserve seed ordering:
  - modules sorted by module `order`
  - lessons sorted by lesson `order` within each module

### Frontend

- Create `client/src/components/CourseTree.jsx`.
- Render one collapsed course row per course by default.
- Each course row shows:
  - course title
  - `milestoneTitle` as subtitle when present
  - total lesson count
  - chevron
- Each expanded course shows collapsed module rows by default.
- Each module row shows:
  - module title
  - lesson count
  - chevron
- Each expanded module shows lesson rows with:
  - lesson title
  - status indicator for `done`, `in-progress`, or `not-started`
- Expandable rows must be `<button>` elements with `aria-expanded`.
- Chevron rotation must be CSS-driven.
- Dashboard must stop using `ProgressBar` for the progress-card module list, but `ProgressBar` stays untouched for other pages.

### Styling

- Reuse the dashboard’s existing color, border, and typography tokens from `client/src/styles.css`.
- Indent modules under courses and lessons under modules.
- Keep child rows visually subordinate to their parent rows.
- Keep the layout responsive for mobile.

## Proposed Design

### API Shape

The backend keeps `modules` as a flat array so existing consumers remain compatible. Each module object gains a nested `lessons` array. This lets the dashboard assemble the tree without extra fetches and without changing the top-level response contract.

Example module shape:

```js
{
  moduleId,
  courseId,
  title,
  order,
  totalLessons,
  completedLessons,
  percent,
  available,
  state,
  lessons: [
    { lessonId, title, order, status }
  ]
}
```

### Dashboard Rendering

`DashboardPage.jsx` keeps its existing `/courses` + `/progress` loading pattern and existing progress header. It replaces the flat module list inside `.progress-card` with `<CourseTree data={data.progress.modules} courses={data.courses} />`.

`CourseTree` groups the flat module array by course, preserving the `/courses` ordering already used elsewhere on the dashboard. It owns two local state maps:

- expanded course ids
- expanded module ids

This keeps expand/collapse state local, avoids DOM mutation, and keeps the component deterministic.

### Status Presentation

Lesson rows map backend statuses to the existing dashboard language:

- `COMPLETED` -> done
- `IN_PROGRESS` -> in progress
- `NOT_STARTED` -> not started

The indicator will be a compact dot/check treatment rather than a progress bar so lessons stay lightweight in the tree.

## Verification

- `GET /api/progress` must still return the existing top-level keys.
- Dashboard must render 9 collapsed course rows after seeding.
- Expanded tree must total 108 lessons.
- Module and lesson ordering must match the seed data and the user-provided reference tree.
- No changes to `server/src/seed-data/*.js`, `UserProgress`, or unrelated routes.

## Scope Boundaries

- No new API endpoints.
- No seed-data changes.
- No `UserProgress` schema changes.
- No replacement of `ProgressBar` on `CoursePage.jsx` or elsewhere.
