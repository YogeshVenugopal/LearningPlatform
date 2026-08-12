# Database design

Core collections are `users`, `courses`, `coursemodules`, `lessons`, `quizzes`, `practiceproblems` (code recalls), `userprogresses`, `bookmarks`, `notes`, and `casestudies`.

## Curriculum hierarchy

`Course → Module → Lesson` provides the curriculum hierarchy.

- **Course** — title, slug (unique), description, level, published flag, estimated hours, and optional `milestone`/`milestoneTitle` linking it to a case-study milestone.
- **CourseModule** — course reference, title, slug, description, order, published flag.
- **Lesson** — course/module references, title, slug, type (`THEORY` | `CODE_EXAMPLE` | `PRACTICE` | `QUIZ` | `PROJECT`), difficulty, order, estimated minutes, read-only `code` metadata, and structured `content`:
  - `introduction`, `whyItMatters`, `objectives[]`, `sections[]` (heading + body), `keyPoints[]`, `realWorldUse`,
  - `hospitalExample` (title, description, code, explanation),
  - `commonMistakes[]` (mistake + fix), `bestPractices[]`,
  - `challenge` (title, description, starter code), `summary`.

Quizzes and code recalls reference a lesson (`lessonId` unique), allowing each to evolve independently. Unique indexes: `(moduleId, order)` and `(moduleId, slug)` on lessons; `(courseId, order)` and `(courseId, slug)` on modules.

Course access is controlled only by publication status: published courses, modules, and lessons are directly accessible to any student, and draft content is admin-only. There is no prerequisite-based access control; progress records what a student has completed and never restricts what they may open.

## Educational case study

`casestudies` stores the Hospital Management System case-study documents: `slug` (unique), title, badge ("Educational Case Study"), subtitle, intro, `sections[]` (key, title, body, bullets[], tables[] with headers/rows), and `milestones[]` (number, title, description, courseSlug).

## Recalls and quizzes

`CodeRecall` keeps the original `practiceproblems` collection name for safe compatibility with earlier databases, but uses only recall fields: type, question, code, options, correct answer, explanation, and order. Older execution-oriented documents are not deleted; they are ignored until replaced by the seed or admin-created recall data.

`Quiz` stores questions with prompt, type (`MCQ` | `MULTI_SELECT` | `CODE_OUTPUT` | `TRUE_FALSE`), options, correct answers, and explanation; answers/explanations are hidden from read responses.

## Progress

`UserProgress` has a unique `(userId, lessonId)` index and records status, score, attempts, recall/quiz completion flags, completion time, and last access. A manual completion request succeeds only after required recall and quiz flags are satisfied.

## Indexes and queries

The primary query paths have indexes on email, course IDs, module IDs, lesson IDs, and user IDs; read-heavy curriculum queries use `lean()`. Lessons have a text index on title/introduction/key points for `/search`.
