# Authentication

Passwords are hashed with bcrypt (12 rounds). Registration and login issue a short-lived signed access token plus a refresh token. Only a SHA-256 hash of each refresh token is stored; old or expired sessions are removed and refresh rotates the session. At most five active refresh sessions are retained per account.

The refresh token is an HTTP-only, SameSite=Lax cookie scoped to `/api/auth`; it is marked `Secure` in production. JWT secrets and connection settings must come from environment variables. The API rate-limits registration and login, validates input with Zod, configures credentialed CORS for the configured client origin, and verifies both identity and role on the server.

Public (unauthenticated) surface: course listing, course/module/lesson reads, search, and the educational case-study endpoints. Everything that reads or writes a learner's own data (progress, bookmarks, notes, recalls, quizzes) requires a valid access token. Admin content management requires the `ADMIN` role.

The Hospital Management System case study teaches role-based access (Super Admin, Hospital Admin, Doctor, Receptionist, Nurse/Staff, Patient) as curriculum content. It is an educational demo with demo accounts — it is not part of Pathway's own authentication system.
