# Project Flow — Pathway Learning Platform

Date: 2026-08-12T10:51:51.985+05:30

This document summarizes the current files, architecture, and the typical developer workflow for the repository at /home/luffy/Github/codex. Use this as a guide for contribution, local development, testing, and deployment.

---

## Project overview

Pathway is a learning platform that presents small, focused lessons (read-only code examples, quick recall activities, and quizzes). It teaches nine courses (HTML, CSS, JavaScript, React, Python, Django, REST API, SQL, Git & Deployment — 108 lessons in 28 modules) whose every topic is connected to the Hospital Management System educational case study. It uses a React + Vite client and an Express API with MongoDB (Mongoose). Authentication uses short-lived JWT access tokens and rotating HTTP-only refresh-token sessions.

Stack summary:
- Client: React 18 + Vite
- Server: Node.js (ES modules) + Express
- Database: MongoDB with Mongoose
- Auth: JWT (access tokens) + refresh-token sessions in HTTP-only cookies
- Validation: Zod

---

## Top-level files and directories

- README.md — High-level project overview and commands.
- flow.md — (this file) current project flow and developer process.
- COURSE_CONCEPT_MAPPING.md — maps all 108 curriculum topics to lessons, hospital examples, activities, and quizzes.
- docs/course-structure.md — the nine courses, module grouping, and lesson structure.
- docs/hospital-management-system.md — the educational case study: modules, roles, database, API, milestones.
- package.json — workspace root (Yarn/ npm workspace). Contains scripts to run both client and server concurrently.
- client/ — React front-end (Vite). Key files: index.html, src/, vite.config.js, client/package.json, client/.env.example
- server/ — Express API. Key files: src/, server/package.json, server/.env.example, .gitignore, tests/
- docs/ — architecture, API, database, authentication, and development notes.

---

## Folder structure

Repository root (selected files/folders):

```
codex/
├─ client/
│  ├─ index.html
│  ├─ package.json
│  ├─ vite.config.js
│  ├─ .env.example
│  └─ src/
│     ├─ main.jsx
│     ├─ App.jsx
│     ├─ components/
│     ├─ features/
│     ├─ layouts/
│     ├─ pages/
│     ├─ routes/
│     ├─ services/
│     └─ styles.css
├─ server/
│  ├─ package.json
│  ├─ .env.example
│  ├─ verify-db.mjs
│  └─ src/
│     ├─ server.js
│     ├─ app.js
│     ├─ seed.js
│     ├─ seed-data/     (html.js, css.js, javascript.js, react.js, python.js,
│     │                  django.js, rest-api.js, database-sql.js,
│     │                  git-deployment.js, casestudy.js)
│     ├─ config/
│     ├─ controllers/
│     ├─ middlewares/
│     ├─ models/
│     ├─ routes/
│     ├─ services/
│     ├─ utils/
│     └─ validators/
├─ docs/
│  ├─ architecture.md
│  ├─ api.md
│  ├─ authentication.md
│  ├─ database.md
│  └─ development.md
├─ COURSE_CONCEPT_MAPPING.md
├─ README.md
├─ package.json
├─ package-lock.json
└─ flow.md
```

This tree shows the primary code locations and where to find client and server source files, configs, and documentation.

---


---

## Server structure and runtime flow (server/src)

Key entry points and flow:
1. server/src/server.js
   - Validates environment variables (./config/env.js)
   - Connects to MongoDB (./config/database.js)
   - Starts the Express app on env.port

2. server/src/app.js
   - Creates Express app
   - Configures middleware: CORS (with env.clientOrigin), JSON body parsing, cookieParser
   - Mounts routes:
     - /api/health — health check
     - /api/auth — authentication routes (login, refresh, logout, register)
     - /api — courseRoutes, learningRoutes, caseStudyRoutes
     - /api/admin — adminRoutes
   - Adds notFound and error handling middlewares

3. Routes, controllers, services
   - Routes live in src/routes/*.routes.js and delegate to controllers
   - Controllers call services which contain application/business logic
   - Models (Mongoose) live in src/models/* (Course, CourseModule, Lesson, Quiz, CodeRecall, User, etc.)

4. Seed process (server/src/seed.js + server/src/seed-data/*)
   - Builds the nine courses: 28 modules, 108 lessons, each with a recall and a quiz
   - Seeds the Hospital Management System case-study documents (overview, requirements, architecture, database, UI, API, roles, reports, reference data, milestones)
   - Upserts courses/modules/lessons by slug/order and removes obsolete content (legacy mega-course, stale modules/lessons), so it is fully idempotent
   - Optionally creates an admin user if SEED_ADMIN_* env vars are set
   - Run with: npm run seed -w server
5. Case study
   - GET /api/case-studies and GET /api/case-studies/:slug (public, educational content)
   - Rendered by client/src/pages/HospitalCaseStudyPage.jsx at /case-study, linked from the top bar and dashboard

5. Tests
   - Integration/API checks under server/tests/*.test.js
   - Use MONGODB_URI_TEST pointing to a disposable database to run full integration suite
   - Run with: npm run test -w server

6. Auth model
   - Short-lived access tokens returned to client (for Authorization header)
   - Refresh tokens stored hashed in DB and rotated in HTTP-only cookies
   - Role checks done server-side for admin routes and protected actions

---

## Client structure and runtime flow (client/src)

- Entry: client/src/main.jsx — mounts the React app
- App: client/src/App.jsx — application shell, route handling, top-level providers (auth, routing)
- Feature organization:
  - src/routes — route definitions
  - src/pages — top-level page components
  - src/features — grouped feature logic and UI
  - src/services — API wrappers (fetch / axios wrappers) that call server API endpoints and encapsulate token handling
  - src/components, src/layouts — UI components and page layouts

Typical client flow for a learner:
1. User opens client (Vite dev server at :5173)
2. Client calls GET /api/health to confirm backend
3. Auth flow: login -> server sets refresh-token cookie, client stores short-lived access token in memory
4. Client requests course/lesson data from API services and displays read-only examples, recall activities, and quick quizzes
5. User actions (bookmark, mark-as-complete, submit recall) call server endpoints; server validates, persists progress, and returns explanations

Dev commands:
- Start client dev server: npm run dev -w client
- Build client for production: npm run build -w client

---

## Workspace scripts and common commands

From repository root:
- Install dependencies: npm install
- Start both client and server in dev mode: npm run dev
  - This runs concurrently: server dev (node --watch src/server.js) and Vite dev server
- Seed initial data: npm run seed -w server
- Run server tests: npm run test -w server
- Build client: npm run build

Environment files:
- server/.env.example — copy to server/.env and provide MONGODB_URI, JWT secrets, etc.
- client/.env.example — copy to client/.env if the API is hosted elsewhere

---

## Development workflow (recommended)

1. Prepare environment
   - Ensure MongoDB is running locally or accessible remotely
   - Copy env examples: server/.env.example -> server/.env and set MONGODB_URI, MONGODB_URI_TEST, JWT_SECRET and REFRESH_SECRET, PORT, CLIENT_ORIGIN
2. Install dependencies: npm install
3. Seed content: npm run seed -w server (optionally set SEED_ADMIN_EMAIL/PASSWORD)
4. Run dev servers: npm run dev
5. Verify student flows from the client UI: open http://localhost:5173 and exercise lessons, recalls, and quizzes
6. Add feature or fix bug
   - Implement server changes under server/src (controllers/services/models)
   - Add client changes under client/src (services/pages/features)
   - Update docs in docs/ if relevant
7. Run tests: npm run test -w server
8. When ready, build client: npm run build -w client and deploy static output; run server with NODE_ENV=production

---

## Where to look for things (quick map)

- API docs: docs/api.md
- Architecture notes: docs/architecture.md
- Database schema and relationships: docs/database.md and server/src/models
- Authentication details and security notes: docs/authentication.md and server/src/middlewares
- Development notes and environment setup: docs/development.md

---

## Suggested next actions (if you want to improve/project tasks)
- Add a contribution guide and API examples if missing.
- Add or enable automated linting and pre-commit checks if desired.
- Add tests for client-side services (optional) and expand server integration tests with MONGODB_URI_TEST.
- Extend the case-study page with interactive hospital demo screens built from the seeded reference data.

---

If you want, next step is to:
- Update this flow.md with any team-specific steps you follow (CI, deployment targets, branch strategy, PR checklist), or
- Generate a condensed checklist for onboarding new contributors.

