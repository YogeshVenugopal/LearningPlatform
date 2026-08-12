# Admin Guide — Creating a Course from the Admin Side

This guide explains, step by step, how to create a complete, publishable course in the
**Pathway** learning platform as an administrator.

---

## 1. Course structure — what you are building

Every course follows this hierarchy:

```text
Course
├── Module 1
│   ├── Lesson 1        (optional: Quiz, Code Recall)
│   ├── Lesson 2        (optional: Quiz, Code Recall)
│   └── ...
├── Module 2
│   └── ...
└── ...
```

| Entity   | What it is | Attached to |
| --- | --- | --- |
| **Course** | The top-level product students choose (e.g. "Full Stack Python Developer") | — |
| **Module** | A topic area inside a course (e.g. "HTML", "React") | one course |
| **Lesson** | A single page of learning content (explanation, example, key points) | one module |
| **Quiz** | A "Knowledge check" with 1+ questions | one lesson (optional) |
| **Code Recall** | A lightweight "complete the code / check understanding" activity | one lesson (optional) |

Key rules:

- A lesson can have **at most one** quiz and **at most one** code recall.
- Students can only see content where **`isPublished` is `true`** (courses, modules, and lessons).
- There is **no prerequisite locking** — published content is open to every student.
- A draft course (`isPublished: false`) is invisible to students and only visible to admins.

---

## 2. Before you start

1. **You need an admin account.** If none exists, re-run the seed with admin credentials:

   ```bash
   # in server/.env
   SEED_ADMIN_EMAIL=admin@example.com
   SEED_ADMIN_PASSWORD=your-strong-password

   npm run seed -w server
   ```

2. **The app is running** (client at `http://localhost:5173`, API at `http://localhost:5000/api`).

3. **Two ways to work:**

   - The **Admin panel** (browser UI) — used for creating course drafts, managing existing courses
     (list / edit / publish / delete), and creating code recalls.
   - The **Admin API** — used for everything the panel does not cover yet (modules, lessons, quizzes).
     All examples below use `curl`; you can use Postman the same way.

---

## 3. Step 1 — Sign in as admin

Open `http://localhost:5173/login` and sign in with the admin credentials. The top bar now
shows an **Admin** link (only visible to users with the `ADMIN` role).

To use the API examples you also need an **access token** (valid ~15 minutes). Get one with:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"your-strong-password"}'
```

The response looks like:

```json
{ "success": true, "data": { "user": { "...": "..." }, "accessToken": "eyJ..." } }
```

Save the token and use it in every admin request below:

```bash
TOKEN="eyJ..."   # paste your access token here
```

---

## 4. Step 2 — Create the course (Admin panel)

1. In the top bar click **Admin** → **Administration** page opens.
2. In the **"Create a course draft"** card fill in:

   | Field | Rules |
   | --- | --- |
   | **Title** | 3–120 characters, e.g. `Advanced JavaScript` |
   | **Slug** | lowercase letters, numbers and hyphens only (`^[a-z0-9-]+$`), globally unique, e.g. `advanced-javascript` |
   | **Description** | 20–600 characters |

3. Click **Create draft**.

What happens:

- The course is created with `level: "BEGINNER"`, `estimatedHours: 40` and **`isPublished: false`** (a draft).
- A confirmation message appears: *"Draft course created. Add modules and lessons through the curriculum API."*
- The course is **not visible to students yet** (see Step 7 to publish).

> The panel currently only creates the course *draft*; modules, lessons and quizzes are added
> through the API in the next steps.

**Example API equivalent** (if you prefer the API for this too):

```bash
curl -X POST http://localhost:5000/api/admin/courses \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{
    "title": "Advanced JavaScript",
    "slug": "advanced-javascript",
    "description": "Deep dive into closures, promises and modern JavaScript patterns for confident full-stack work.",
    "level": "INTERMEDIATE",
    "estimatedHours": 30,
    "isPublished": false
  }'
```

The response contains the new course id — **copy it** (you need it in Step 3):

```json
{ "success": true, "data": { "course": { "_id": "64c9...", "slug": "advanced-javascript", "..." : "..." } } }
```

```bash
COURSE_ID="64c9..."   # paste the course _id here
```

---

## 5. Step 3 — Create modules (Admin API)

A course needs at least one module. Create each module with:

**`POST /api/admin/modules`**

```bash
curl -X POST http://localhost:5000/api/admin/modules \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{
    "courseId": "'"$COURSE_ID"'",
    "title": "Closures",
    "slug": "closures",
    "description": "Understand how functions remember their scope and how to use closures in real code.",
    "order": 1,
    "isPublished": false
  }'
```

| Field | Rules |
| --- | --- |
| `courseId` | the course `_id` (24-char hex) |
| `title` | min 2 characters |
| `slug` | `^[a-z0-9-]+$`, unique **within the course** |
| `description` | min 10 characters |
| `order` | integer ≥ 1 — controls module ordering |
| `isPublished` | optional boolean; keep `false` until you publish everything (Step 7) |

Save the returned `module._id`:

```bash
MODULE_ID="64ca..."   # paste the module _id here
```

Create as many modules as you need (repeat with `order: 2`, `order: 3`, ...).

---

## 6. Step 4 — Create lessons (Admin API)

**`POST /api/admin/lessons`**

```bash
curl -X POST http://localhost:5000/api/admin/lessons \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{
    "courseId": "'"$COURSE_ID"'",
    "moduleId": "'"$MODULE_ID"'",
    "title": "What is a closure?",
    "slug": "what-is-a-closure",
    "type": "THEORY",
    "difficulty": "BEGINNER",
    "order": 1,
    "estimatedMinutes": 12,
    "isPublished": false,
    "content": {
      "introduction": "A closure is a function that remembers the scope where it was created.",
      "whyItMatters": "Closures power callbacks, event handlers, and many modern JavaScript patterns.",
      "sections": [
        { "heading": "How it works", "body": "When a function is defined inside another function, it keeps access to the outer variables even after the outer function finishes." },
        { "heading": "Where you will use it", "body": "Event listeners, debouncing, memoization, and factory functions all rely on closures." }
      ],
      "keyPoints": [
        "A closure captures its surrounding scope.",
        "The captured variables stay alive as long as the closure exists.",
        "Each call to the outer function creates a fresh closure."
      ],
      "realWorldUse": "Pathway uses closures in its API client to keep the access token available to every request."
    },
    "code": {
      "language": "javascript",
      "starter": "function createCounter() {\n  let count = 0;\n  return function () { count += 1; return count; };\n}"
    }
  }'
```

### Lesson fields

| Field | Required | Rules |
| --- | --- | --- |
| `courseId` | yes | course `_id` |
| `moduleId` | yes | module `_id` |
| `title` | yes | min 2 characters |
| `slug` | yes | `^[a-z0-9-]+$`, unique **within the module** |
| `type` | yes | `THEORY` \| `CODE_EXAMPLE` \| `PRACTICE` \| `QUIZ` \| `PROJECT` (use `THEORY`, `CODE_EXAMPLE` or `PROJECT` for new content; `PRACTICE` is kept only for legacy data) |
| `difficulty` | no | `BEGINNER` \| `INTERMEDIATE` \| `ADVANCED` (default `BEGINNER`) |
| `order` | yes | integer ≥ 1 — controls lesson ordering inside the module |
| `estimatedMinutes` | no | integer ≥ 1 (default 15) |
| `content` | yes | see below |
| `code` | no | `{ "language": "...", "starter": "..." }` — a read-only example shown to students (with a copy button) |
| `isPublished` | no | boolean; keep `false` until Step 7 |

### `content` structure

```json
{
  "introduction": "Shown as the lesson's opening paragraph.",
  "whyItMatters": "Shown under 'Why this matters'.",
  "sections": [ { "heading": "Section title", "body": "Paragraph text." } ],
  "keyPoints": [ "Bullet point 1", "Bullet point 2" ],
  "realWorldUse": "Shown in the 'In a real application' box."
}
```

Only `introduction` and `whyItMatters` are required; the rest are optional.

Save each returned `lesson._id` — you need them for quizzes and recalls:

```bash
LESSON_ID="64cb..."   # paste the lesson _id here
```

### Editing / deleting lessons

- **Edit any lesson fields:** `PUT /api/admin/lessons/:id` — send only the fields to change.
- **Delete a lesson:** `DELETE /api/admin/lessons/:id` — also deletes its quiz, code recall, and all student progress for that lesson.

---

## 7. Step 5 — Add a quick quiz (Admin API)

**`POST /api/admin/quizzes`** — attaches a "Knowledge check" to one lesson.

```bash
curl -X POST http://localhost:5000/api/admin/quizzes \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{
    "lessonId": "'"$LESSON_ID"'",
    "title": "Closures check",
    "passingScore": 70,
    "questions": [
      {
        "prompt": "What does a closure remember?",
        "type": "MCQ",
        "options": [
          "The scope where the function was created",
          "Only the global variables",
          "The call stack"
        ],
        "correctAnswers": [0],
        "explanation": "A closure keeps access to its creation scope, which is why captured variables survive."
      }
    ]
  }'
```

Question structure:

| Field | Rules |
| --- | --- |
| `prompt` | the question text |
| `type` | `MCQ` \| `MULTI_SELECT` \| `CODE_OUTPUT` \| `TRUE_FALSE` (default `MCQ`) |
| `options` | array of answer strings |
| `correctAnswers` | **array of option indexes** (0-based). `[0]` = first option is correct; `[0, 2]` for a multi-select question |
| `explanation` | shown to the student after answering |

Notes:

- `passingScore` is the minimum percentage to pass (default `70`).
- A lesson can have only **one** quiz. Adding a second to the same lesson fails with a duplicate error.
- Students must pass the quiz (when present) before they can **mark the lesson complete** — but they can always *open* the lesson.

---

## 8. Step 6 — Add a code recall (Admin panel or API)

A code recall is a lightweight "complete the code / recall the concept" activity. There are **5 interaction types**:

| Type | What the student sees |
| --- | --- |
| `FILL_BLANK` | Fill in the missing word |
| `MULTIPLE_CHOICE` | Choose the right answer |
| `CODE_SELECTION` | Choose the missing piece of code |
| `CODE_ORDERING` | Arrange the code lines in the right order |
| `IDENTIFY_CONCEPT` | Identify which concept the snippet uses |

### Option A — Admin panel (recommended)

1. Open **Admin** → **"Create code recall"** card.
2. Fill in:

   | Field | Notes |
   | --- | --- |
   | **Lesson ID** | the lesson `_id` from Step 4 (24-char hex). Get it from `GET /api/modules/:moduleId/lessons` if you lost it. |
   | **Title** | e.g. `Recall: Closures` |
   | **Interaction type** | one of the 5 types above |
   | **Question** | e.g. `Which keyword captures the surrounding scope?` |
   | **Code snippet** | the code shown to the student (use `______` for the blank, e.g. `function outer() { ______ }`) |
   | **Options** | one option per line |
   | **Correct answer / Correct order** | for `CODE_ORDERING`: one code line per line, in the correct order. For all other types: the single correct answer |
   | **Explanation** | shown after answering — explain *why* the answer is correct |

3. Click **Create recall**. No runtime/sandbox setup is involved — answers are stored and validated by the API.

### Option B — API

**`POST /api/admin/recalls`**

```bash
curl -X POST http://localhost:5000/api/admin/recalls \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{
    "lessonId": "'"$LESSON_ID"'",
    "title": "Recall: Closures",
    "type": "FILL_BLANK",
    "question": "A function that remembers its creation scope is called a ______.",
    "code": "function createCounter() {\n  let count = 0;\n  return ______;\n}",
    "options": ["closure", "callback", "promise", "module"],
    "correctAnswer": "closure",
    "explanation": "The returned inner function keeps access to count — that captured relationship is a closure.",
    "order": 1
  }'
```

For `CODE_ORDERING`, `correctAnswer` must be an **array of lines in the correct order**:

```json
{
  "lessonId": "LESSON_ID",
  "title": "Recall: Express setup",
  "type": "CODE_ORDERING",
  "question": "Arrange the lines into a working Express setup.",
  "code": "Move the lines into the correct order.",
  "options": [
    "const app = express();",
    "import express from \"express\";",
    "app.listen(3000);"
  ],
  "correctAnswer": [
    "import express from \"express\";",
    "const app = express();",
    "app.listen(3000);"
  ],
  "explanation": "Import dependencies first, create the application next, then start listening.",
  "order": 1
}
```

---

## 9. Step 7 — Publish the course

Students only see content where `isPublished` is `true` **on the course, its modules, and its lessons**.

### Option A — Admin panel

1. Open **Admin** → **Courses**. Find your course (seeded and new courses are all listed).
2. Click **Edit**, tick **"Published (visible to students)"**, and click **Save changes**.
3. Repeat for each module and lesson: publish them the same way via the lesson/module admin
   flows, or use Option B below to publish everything at once.

### Option B — Admin API

Publish the course with:

```bash
curl -X PUT http://localhost:5000/api/admin/courses/COURSE_ID \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{ "isPublished": true }'
```

### Option C — Direct database update (fallback)

If you prefer, update the database directly (MongoDB Shell / Compass):

```bash
# 1) Publish the course
mongosh "mongodb://127.0.0.1:27017/pathway_learning" --quiet \
  --eval 'db.courses.updateOne({ slug: "advanced-javascript" }, { $set: { isPublished: true } })'

# 2) Publish all its modules
mongosh "mongodb://127.0.0.1:27017/pathway_learning" --quiet \
  --eval 'db.coursemodules.updateMany({ courseId: ObjectId("COURSE_ID") }, { $set: { isPublished: true } })'

# 3) Publish all its lessons
mongosh "mongodb://127.0.0.1:27017/pathway_learning" --quiet \
  --eval 'db.lessons.updateMany({ courseId: ObjectId("COURSE_ID") }, { $set: { isPublished: true } })'
```

(Replace the connection string and `COURSE_ID` with your values.)

> The built-in seed data (`npm run seed -w server`) creates the main course fully published,
> so existing content is unaffected by the steps above.

---

## 10. Step 8 — Verify as a student

1. Sign out, or open the app in a private window.
2. Create/use a normal (non-admin) student account.
3. On the dashboard, the new course appears and is clickable.
4. Open the course → modules → lessons. Confirm:
   - Lesson content, code examples, and key points render.
   - The code recall accepts an answer and returns **✓ Correct / Not quite** with the explanation.
   - The quick quiz can be submitted and shows the score.
   - After passing the quiz and recall, **Mark complete** works and progress updates.
5. Confirm the course is **not** visible to students if you leave `isPublished: false`.

---

## 11. Admin API reference

All routes require `Authorization: Bearer <access-token>` and the `ADMIN` role.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/admin/courses` | List all courses (incl. drafts and seeded ones) with module/lesson counts |
| `POST` | `/api/admin/courses` | Create a course |
| `PUT` | `/api/admin/courses/:id` | Update a course (title, slug, description, level, hours, publish) |
| `DELETE` | `/api/admin/courses/:id` | Delete a course and everything under it (modules, lessons, quizzes, recalls, progress, bookmarks, notes) |
| `POST` | `/api/admin/modules` | Create a module |
| `POST` | `/api/admin/lessons` | Create a lesson |
| `PUT` | `/api/admin/lessons/:id` | Update lesson fields (partial) |
| `DELETE` | `/api/admin/lessons/:id` | Delete a lesson (+ its quiz, recall, progress) |
| `POST` | `/api/admin/quizzes` | Attach a quiz to a lesson |
| `POST` | `/api/admin/recalls` | Attach a code recall to a lesson |
| `GET` | `/api/admin/users` | List students |
| `GET` | `/api/admin/users/:userId/progress` | View a student's progress |

Public (student-facing) helpers you can use to double-check ids:

```bash
# List published courses
curl http://localhost:5000/api/courses

# Get a course + its modules
curl http://localhost:5000/api/courses/advanced-javascript

# List lessons of a module (returns lesson _id, type, order, ...)
curl http://localhost:5000/api/modules/MODULE_ID/lessons
```

---

## 12. Validation rules (quick reference)

If a request fails with `"code": "VALIDATION_ERROR"`, check the fields against these rules:

- **Course:** title 3–120 chars · slug `^[a-z0-9-]+$` (unique) · description 20–600 chars ·
  level `BEGINNER|INTERMEDIATE|ADVANCED` · estimatedHours 1–10000 · isPublished boolean.
- **Module:** courseId 24-char hex · title ≥ 2 chars · slug `^[a-z0-9-]+$` (unique per course) ·
  description ≥ 10 chars · order ≥ 1.
- **Lesson:** courseId & moduleId 24-char hex · title ≥ 2 chars · slug `^[a-z0-9-]+$` (unique per module) ·
  type from the enum · order ≥ 1 · content.introduction & content.whyItMatters required.
- **Quiz:** lessonId required and unique per lesson · questions must be non-empty ·
  `correctAnswers` are 0-based option indexes.
- **Recall:** lessonId required and unique per lesson · type from the enum · question 4–1000 chars ·
  code 1–10000 chars · options ≤ 20 · correctAnswer string **or** array (for `CODE_ORDERING`) ·
  explanation 4–3000 chars.

---

## 13. Troubleshooting

| Symptom | Cause / Fix |
| --- | --- |
| `401 AUTH_REQUIRED` / `INVALID_TOKEN` | Token missing/expired. Re-login and refresh `$TOKEN`. |
| `403 FORBIDDEN` | The account is not `ADMIN`. Check the user role in the Admin → Students list. |
| `400 VALIDATION_ERROR` | One of the fields violates the rules in section 12. |
| `409 DUPLICATE_RESOURCE` | Duplicate slug, or a second quiz/recall for the same lesson. |
| Course not visible to students | `isPublished` is still `false` on the course/module/lesson — run Step 7. |
| Lesson shows, but recall/quiz missing | The recall/quiz was created for a different lesson id, or was never created. |
| Can't find a lesson id | `GET /api/modules/:moduleId/lessons` returns all lesson ids for the module. |
