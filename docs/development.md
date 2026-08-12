# Development workflow

1. Run MongoDB locally or point `MONGODB_URI` at a development database.
2. Copy the two environment examples and set secrets.
3. Install dependencies: `npm install`.
4. Seed the curriculum: `npm run seed -w server` — creates the nine courses (28 modules, 108 lessons), per-lesson recalls and quizzes, and the Hospital Management System case-study documents. The seed is idempotent (upserts; safe to re-run) and removes obsolete legacy curriculum (the old mega-course and earlier standalone courses). Migrating from the previous curriculum is fully supported: stale modules are removed before new ones are inserted so the unique `(courseId, order)` index can never reject an insert, and users/progress are preserved for surviving lessons.
5. Start the workspace: `npm run dev`.
6. Use the student flow to verify a lesson's sections (including the hospital example), code recall, quick quiz, manual lesson completion, bookmark, note, and progress update. Visit `/case-study` to verify the case-study page and milestones.
7. Set `MONGODB_URI_TEST` to a disposable database before running the integration suite: `npm run test -w server`.
8. Build the client: `npm run build -w client`.

## Seeding notes

Content lives in `server/src/seed-data/` (one file per course + `casestudy.js`). Lessons are upserted by `(moduleId, order)` so slots are reclaimed in place when slugs change; lessons/modules no longer in the blueprints are removed, so stale content never accumulates. Existing users, authentication, and progress are preserved. Optionally set `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD` in `server/.env` to create an initial admin.

## Deployment

Host the client as static Vite output and deploy the API with `NODE_ENV=production`, a managed MongoDB URI, HTTPS, a production client origin, and strong distinct JWT secrets. Cookies require HTTPS in production. Configure backups and observability; no code execution service is required or included.
