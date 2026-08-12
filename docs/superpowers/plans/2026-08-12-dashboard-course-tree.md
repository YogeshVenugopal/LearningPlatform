# Dashboard Course Tree Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the dashboard’s flat module progress bars with a collapsible Course -> Module -> Lessons tree backed by the existing `GET /api/progress` response.

**Architecture:** Extend the existing progress summary service so each module includes ordered lesson metadata and per-lesson status. Add a focused `CourseTree` React component that groups modules by course, owns local expand/collapse state, and renders accessible nested buttons styled with the existing dashboard design tokens.

**Tech Stack:** Express, Mongoose, React, React Router, existing app CSS in `client/src/styles.css`

## Global Constraints

- Do not add a new endpoint if this can be folded into the existing `GET /api/progress` response.
- Reuse titles from the API/DB only; never hardcode course, module, or lesson titles in the frontend.
- Do not change `server/src/seed-data/*.js`.
- Do not change the `UserProgress` schema.
- Keep the top-level `getProgressSummary()` shape unchanged: `overall`, `modules`, `nextLesson`, `lessonProgress`.
- Keep `ProgressBar.jsx` intact for other pages; only stop using it on the dashboard progress list.
- Verify the seeded dashboard shows 9 courses and 108 lessons in the tree with the existing ordering.

---

## File Structure

- Modify `server/src/services/progress.service.js`
  - Extend module summaries with ordered nested lesson metadata and statuses.
- Create `client/src/components/CourseTree.jsx`
  - Render grouped, collapsible course/module/lesson tree from dashboard data.
- Modify `client/src/pages/DashboardPage.jsx`
  - Swap the flat `ProgressBar` mapping for `CourseTree`.
- Modify `client/src/styles.css`
  - Add tree-specific dashboard styles and responsive rules.
- Create `server/src/services/progress.service.test.js` if the server test setup supports isolated service tests.
  - Cover nested lesson summary behavior.
- Create `client/src/components/CourseTree.test.jsx` if the client test setup supports React component tests.
  - Cover collapsed defaults and accessible expand/collapse behavior.

### Task 1: Confirm Test Surfaces

**Files:**
- Modify: `package.json` files only if existing scripts already support tests and need path-specific invocation notes
- Inspect: `server/package.json`, `client/package.json`, existing test files

**Interfaces:**
- Consumes: existing npm test scripts and current test framework configuration
- Produces: exact commands for backend and frontend red-green cycles in later tasks

- [ ] **Step 1: Inspect the server and client test scripts**

```powershell
Get-Content -Raw 'server/package.json'
Get-Content -Raw 'client/package.json'
rg --files server client | rg "\.(test|spec)\."
```

- [ ] **Step 2: Record runnable targeted test commands**

```text
Server target: use the existing server test runner with a path filter for progress service tests.
Client target: use the existing client test runner with a path filter for CourseTree tests.
Fallback: if no automated tests exist, document that gap and use build/lint plus manual verification.
```

### Task 2: Add Backend Progress Summary Coverage

**Files:**
- Create: `server/src/services/progress.service.test.js` if the repo already supports server unit tests
- Modify: `server/src/services/progress.service.js`

**Interfaces:**
- Consumes: `getProgressSummary(userId, courseId)`
- Produces: `modules[].lessons: Array<{ lessonId, title, order, status }>`

- [ ] **Step 1: Write the failing backend test for nested lessons**

```js
it('adds ordered lesson summaries with status to each module in getProgressSummary', async () => {
  const summary = await getProgressSummary(userId);
  const targetModule = summary.modules.find((module) => module.title === 'HTML Basics');

  expect(summary).toEqual(expect.objectContaining({
    overall: expect.any(Object),
    modules: expect.any(Array),
    nextLesson: expect.anything(),
    lessonProgress: expect.any(Array),
  }));
  expect(targetModule.lessons).toEqual([
    expect.objectContaining({ title: 'Introduction to HTML', order: 1, status: 'COMPLETED' }),
    expect.objectContaining({ title: 'HTML Document Structure', order: 2, status: 'IN_PROGRESS' }),
    expect.objectContaining({ title: 'Basic HTML Tags', order: 3, status: 'NOT_STARTED' }),
  ]);
});
```

- [ ] **Step 2: Run the backend test to verify it fails**

```powershell
npm test -- progress.service.test.js
```

Expected: FAIL because `modules[].lessons` is missing or undefined.

- [ ] **Step 3: Write the minimal backend implementation**

```js
const lessonsByModule = new Map();

lessons
  .sort((a, b) => (moduleOrder.get(a.moduleId.toString()) ?? 0) - (moduleOrder.get(b.moduleId.toString()) ?? 0) || a.order - b.order)
  .forEach((lesson) => {
    const key = lesson.moduleId.toString();
    const status = progressByLesson.get(lesson._id.toString())?.status || 'NOT_STARTED';
    const bucket = lessonsByModule.get(key) || [];
    bucket.push({ lessonId: lesson._id, title: lesson.title, order: lesson.order, status });
    lessonsByModule.set(key, bucket);
  });

// inside each module summary
lessons: lessonsByModule.get(module._id.toString()) || []
```

- [ ] **Step 4: Run the backend test to verify it passes**

```powershell
npm test -- progress.service.test.js
```

Expected: PASS with the existing top-level summary shape unchanged.

- [ ] **Step 5: Commit**

```bash
git add server/src/services/progress.service.js server/src/services/progress.service.test.js
git commit -m "feat: add nested lesson summaries to progress"
```

### Task 3: Add CourseTree Component Coverage

**Files:**
- Create: `client/src/components/CourseTree.test.jsx` if the repo already supports client component tests
- Create: `client/src/components/CourseTree.jsx`

**Interfaces:**
- Consumes: `CourseTree({ data, courses })`
- Produces: accessible course and module expand/collapse buttons plus lesson rows

- [ ] **Step 1: Write the failing client test for collapsed defaults and expansion**

```jsx
it('renders courses collapsed by default and reveals nested modules and lessons when expanded', async () => {
  render(<CourseTree data={modules} courses={courses} />);

  expect(screen.getByRole('button', { name: /html/i })).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByText('HTML Basics')).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /html/i }));
  expect(screen.getByText('HTML Basics')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /html basics/i }));
  expect(screen.getByText('Introduction to HTML')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the client test to verify it fails**

```powershell
npm test -- CourseTree.test.jsx
```

Expected: FAIL because `CourseTree.jsx` does not exist yet.

- [ ] **Step 3: Write the minimal client implementation**

```jsx
export function CourseTree({ data, courses }) {
  const [expandedCourses, setExpandedCourses] = useState({});
  const [expandedModules, setExpandedModules] = useState({});
  const grouped = courses
    .map((course) => ({
      course,
      modules: data.filter((module) => String(module.courseId) === String(course._id)),
    }))
    .filter((group) => group.modules.length > 0);

  // render nested buttons and lessons here
}
```

- [ ] **Step 4: Run the client test to verify it passes**

```powershell
npm test -- CourseTree.test.jsx
```

Expected: PASS with default collapsed state and accessible expand/collapse behavior.

- [ ] **Step 5: Commit**

```bash
git add client/src/components/CourseTree.jsx client/src/components/CourseTree.test.jsx
git commit -m "feat: add dashboard course tree component"
```

### Task 4: Replace Dashboard Usage and Add Styles

**Files:**
- Modify: `client/src/pages/DashboardPage.jsx`
- Modify: `client/src/styles.css`

**Interfaces:**
- Consumes: `CourseTree({ data, courses })`, `data.progress.overall`, `data.progress.nextLesson`
- Produces: dashboard progress card rendering the tree instead of `ProgressBar`

- [ ] **Step 1: Write the failing integration-level assertion or identify the manual verification path**

```text
If an existing dashboard test exists, add an assertion that `.progress-card` renders `CourseTree` content and no longer renders flat progress bars.
If no dashboard test harness exists, record the manual verification contract:
- 9 collapsed course rows initially
- each course expands to ordered modules
- each module expands to ordered lessons
- total lessons across the tree is 108
```

- [ ] **Step 2: Run the relevant dashboard test or the app build to verify the pre-change failure**

```powershell
npm run build
```

Expected: either a test failure for missing tree rendering or no tree-specific output prior to implementation.

- [ ] **Step 3: Implement the dashboard swap and tree styles**

```jsx
<section className="progress-card">
  <div className="section-heading">
    <div>
      <span className="eyebrow">Progress</span>
      <h2>{data.progress.overall.percent}% through the path</h2>
    </div>
    <span className="lesson-count">
      {data.progress.overall.completedLessons}/{data.progress.overall.totalLessons} lessons
    </span>
  </div>
  <CourseTree data={data.progress.modules} courses={data.courses} />
</section>
```

```css
.course-tree { border-top: 1px solid #ecefed; }
.course-tree-row-button { width: 100%; border: 0; background: transparent; }
.course-tree-row-course { padding-left: 0; }
.course-tree-row-module { padding-left: 18px; }
.course-tree-row-lesson { padding-left: 36px; }
.course-tree-chevron { transition: transform .15s; }
.course-tree-row-button[aria-expanded="true"] .course-tree-chevron { transform: rotate(90deg); }
```

- [ ] **Step 4: Run the client build and relevant tests to verify the change**

```powershell
npm run build
npm test -- CourseTree.test.jsx
```

Expected: build succeeds and tree tests remain green.

- [ ] **Step 5: Commit**

```bash
git add client/src/pages/DashboardPage.jsx client/src/styles.css
git commit -m "feat: replace dashboard progress bars with course tree"
```

### Task 5: Seeded Data Verification

**Files:**
- No source changes required unless verification exposes a bug

**Interfaces:**
- Consumes: seeded database data, `/api/progress`, `/api/courses`
- Produces: verification evidence that the tree shows the correct 9-course, 108-lesson structure

- [ ] **Step 1: Fetch or inspect the seeded course and progress data**

```powershell
rg -n "title|milestoneTitle" server/src/seed-data
```

- [ ] **Step 2: Verify course and lesson counts against the API-backed data**

```text
Confirm:
- 9 course groups
- 108 total lessons
- modules and lessons appear in the same seed order
```

- [ ] **Step 3: Run final verification commands**

```powershell
npm run build
```

Expected: build succeeds without introducing unrelated route or schema changes.

- [ ] **Step 4: Capture the final diff for review**

```bash
git diff -- server/src/services/progress.service.js client/src/components/CourseTree.jsx client/src/pages/DashboardPage.jsx client/src/styles.css
```

- [ ] **Step 5: Commit**

```bash
git add docs/superpowers/specs/2026-08-12-dashboard-course-tree-design.md docs/superpowers/plans/2026-08-12-dashboard-course-tree.md
git commit -m "docs: add dashboard course tree spec and plan"
```
