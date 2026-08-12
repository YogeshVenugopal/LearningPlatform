# API

Every response uses one envelope:

```json
{ "success": true, "data": {} }
```

Errors use `{ "success": false, "error": { "code": "…", "message": "…" } }`.

| Area | Endpoints |
| --- | --- |
| Auth | `POST /auth/register`, `/login`, `/refresh`, `/logout`; `GET /auth/me` |
| Curriculum | `GET /courses`, `/courses/:slug`, `/courses/:courseId/modules`, `/modules/:id`, `/modules/:id/lessons`, `/lessons/:id`, `/search?q=` |
| Learning | `GET /progress`, `/progress/:courseId`; `POST /progress/lessons/:id`; `GET /lessons/:id/recall`; `POST /recalls/:id/submit`; quiz fetch/submit routes |
| Case study | `GET /case-studies` (list: slug, title, badge, subtitle, intro, milestones) · `GET /case-studies/:slug` (full sections with bullets and tables) |
| Library | `GET/POST /bookmarks`, `DELETE /bookmarks/:id`; `GET/POST /notes`, `PUT/DELETE /notes/:id` |
| Admin | Course/module/lesson create, lesson update/delete, quiz and recall creation, student and progress views under `/admin` |

Authenticated calls require `Authorization: Bearer <access-token>`. Refresh uses the HTTP-only cookie; it is never supplied in JSON. Admin routes require the `ADMIN` role at the API boundary.

`POST /recalls/:id/submit` accepts a selected answer (or ordered list) and checks it against the server-stored answer. It returns `correct` and an explanation; it does not execute supplied code.

The curriculum area serves all nine published courses (HTML, CSS, JavaScript, React, Python, Django, REST API, Database & SQL, Version Control & Deployment). `GET /courses/:slug` returns the course with its ordered modules; `GET /modules/:id/lessons` returns that module's ordered lessons.

Case-study endpoints are public (educational content) and require no authentication.
