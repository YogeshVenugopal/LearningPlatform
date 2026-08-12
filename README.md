# Pathway

Pathway is a MERN learning platform for people becoming full-stack developers. It teaches nine courses — HTML, CSS, JavaScript, React, Python, Django, REST APIs, SQL, and Git & Deployment — and connects every concept to one running project: the **Hospital Management System** educational case study.

The learning loop stays compact: understand a concept, inspect a read-only example, see the hospital use case, complete a small recall activity, check understanding with a quiz, persist progress, and continue.

## Curriculum

| # | Course | Lessons | Milestone |
| --- | --- | --- | --- |
| 1 | HTML | 10 | HTML Hospital Website |
| 2 | CSS | 19 | CSS Hospital UI |
| 3 | JavaScript | 12 | JavaScript Hospital Interactions |
| 4 | React Basics | 7 | React Hospital Frontend |
| 5 | Python Programming Fundamentals | 16 | Python Hospital Logic |
| 6 | Django Framework | 10 | Django Hospital Backend (Educational) |
| 7 | REST API | 7 | REST API Hospital Services |
| 8 | Database & SQL | 7 | SQL Hospital Database |
| 9 | Version Control & Deployment | 20 | GitHub & Deployment |

**108 lessons across 28 modules**, each with a structured lesson (introduction, objectives, explanation, beginner example, hospital example, common mistakes, best practices, challenge, summary), a code-recall activity, and a quiz.

The Hospital Management System is a **safe educational case study** — an administrative/operational demo covering patients, doctors, departments, appointments, availability, services, billing, payments, rooms, admissions, discharge, notifications, reports, users, and roles. It never provides medical diagnosis and is clearly labelled as educational.

## Stack

- React 18 + Vite client
- Express REST API with ES modules
- MongoDB + Mongoose
- JWT access tokens and rotating HTTP-only refresh-token sessions
- Zod validation, rate-limited authentication, role-based authorization

## Project layout

```text
client/             React learning experience (incl. case-study page)
server/             Express API, models, services, tests
server/src/seed-data/   Seed content: 9 courses + case study
docs/               Architecture, API, database, auth, development, course structure, HMS case study
```

## Run locally

1. Copy `server/.env.example` to `server/.env` and provide a MongoDB URI plus two distinct, long JWT secrets.
2. Optionally copy `client/.env.example` to `client/.env` if the API is not running at `http://localhost:5000/api`.
3. Install dependencies with `npm install`.
4. Seed the curriculum with `npm run seed -w server`.
5. Start the API and client together with `npm run dev`.

The client runs at `http://localhost:5173`; the API runs at `http://localhost:5000` by default.

To create an initial administrator while seeding, set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `server/.env`. Re-running the seed is safe: it upserts content, removes obsolete content, and preserves users and progress.

## Useful scripts

```bash
npm run dev
npm run build
npm run test
npm run seed -w server
```

The API integration test runs when `MONGODB_URI_TEST` points to a disposable MongoDB database. It deliberately skips that integration case without this setting; health and API-envelope checks still run.

## Learning model and security

Code examples are read-only and can be copied. Code recall asks learners to fill a blank, choose missing code, identify a concept, or arrange a few lines; the API validates against the stored answer and immediately returns an explanation. There is no code editor, runtime, test runner, sandbox, or arbitrary code execution in this application.

Access tokens are short-lived and returned to the client only for API authorization. Refresh tokens are held in HTTP-only cookies, stored as hashes in MongoDB, rotated on refresh, and cleared on logout. Roles are always checked server-side.

See [architecture](docs/architecture.md), [API](docs/api.md), [database](docs/database.md), [authentication](docs/authentication.md), [development](docs/development.md), [course structure](docs/course-structure.md), [hospital management system](docs/hospital-management-system.md), and [course concept mapping](../COURSE_CONCEPT_MAPPING.md) for details.
