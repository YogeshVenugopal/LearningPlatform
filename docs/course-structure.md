# Course structure

Pathway's curriculum is nine standalone courses that follow the official topic list. They are ordered as a learning path, and each one maps to a milestone of the Hospital Management System case study.

| # | Course | Slug | Milestone | Lessons | Modules |
| --- | --- | --- | --- | --- | --- |
| 1 | HTML | `html` | 1 — HTML Hospital Website | 10 | 3 |
| 2 | CSS | `css` | 2 — CSS Hospital UI | 19 | 4 |
| 3 | JavaScript | `javascript` | 3 — JavaScript Hospital Interactions | 12 | 3 |
| 4 | React Basics | `react-basics` | 4 — React Hospital Frontend | 7 | 2 |
| 5 | Python Programming Fundamentals | `python-programming-fundamentals` | 5 — Python Hospital Logic | 16 | 4 |
| 6 | Django Framework | `django-framework` | 6 — Django Hospital Backend (Educational) | 10 | 3 |
| 7 | REST API | `rest-api` | 7 — REST API Hospital Services | 7 | 2 |
| 8 | Database & SQL | `database-and-sql` | 8 — SQL Hospital Database | 7 | 2 |
| 9 | Version Control & Deployment | `version-control-deployment` | 9 — GitHub & Deployment | 20 | 5 |
| | **Total** | | | **108** | **28** |

## Course → Module → Lesson hierarchy

Every course follows the same shape, stored in MongoDB:

```text
Course
  └── Module (order, title, description)
        └── Lesson (order, type, difficulty, estimatedMinutes, code)
              ├── content (introduction, whyItMatters, objectives, sections,
              │           keyPoints, realWorldUse, hospitalExample,
              │           commonMistakes, bestPractices, challenge, summary)
              ├── recall  (CodeRecall activity)
              └── quiz    (Quiz with questions)
```

Modules group topics sensibly — no module for a single tiny topic, and no unrelated topics forced together. For example, HTML has three modules:

- **HTML Basics** — Introduction, Document Structure, Basic Tags
- **HTML Content** — Links & Navigation, Images & Multimedia, Lists, Tables
- **HTML Forms & Semantics** — Forms, Semantic HTML5, Layout & Embedded Content

## Lesson structure

Every lesson uses the same consistent structure (rendered by `LessonContent.jsx`):

1. Title
2. Short introduction
3. Why this topic matters
4. Learning objectives ("What you will learn")
5. Concept explanation sections
6. Simple beginner example (read-only code block)
7. **Hospital case-study example** (clearly labelled)
8. Key points
9. Real-world use note
10. Common mistakes (with fixes)
11. Best practices
12. Practical challenge
13. Quick recall activity
14. Quiz
15. Summary

Content depth follows the topic: a 15-minute concept lesson is shorter than a milestone capstone. Every programming lesson has **two levels of examples**: a beginner example first, then the same concept applied to the hospital system.

## Two levels of examples

- **Level 1 — beginner example:** the concept in isolation (e.g., an HTML paragraph, a flexbox row, a Python dictionary).
- **Level 2 — hospital case-study example:** the same concept building part of the Hospital Management System (e.g., a patient registration form, the dashboard card row, a patient record dictionary).

## Lesson types

| Type | Purpose |
| --- | --- |
| `THEORY` | Concept introduction (12 lessons) |
| `CODE_EXAMPLE` | Concept with a worked code example (94 lessons) |
| `PROJECT` | Milestone/capstone build lessons (2 lessons) |

## Milestones

The nine milestones make the hospital system evolve as students progress. Each milestone is linked from the course and from the case-study page:

1. HTML Hospital Website
2. CSS Hospital UI
3. JavaScript Hospital Interactions
4. React Hospital Frontend
5. Python Hospital Logic
6. Django Hospital Backend — Educational Project
7. REST API Hospital Services
8. SQL Hospital Database
9. GitHub & Deployment

## Learner navigation

Learners can start a course, continue from the last lesson, move previous/next, jump to any lesson in the course, see course/module progress, bookmark lessons, save notes, and mark lessons complete. Progress is never a gate: every published lesson is directly accessible; progress records what has been completed.

## Content management

All educational content lives in the database, seeded from `server/src/seed-data/*.js` and managed by admins through the existing content system. Nothing is hard-coded into React components. To change content, re-run `npm run seed -w server` (idempotent upserts) or use the admin APIs.
