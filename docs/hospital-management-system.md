# Hospital Management System — Educational Case Study

The **Hospital Management System (HMS)** is the central practical case study of the Pathway curriculum. It is **not** a medical diagnosis application and it is **not** a real product — it is a safe, clearly labelled educational project used to teach web development.

Every one of the nine courses builds a layer of the same hospital system, so students repeatedly see "here is how this concept is used in a real application":

```text
Learn concept → Understand → Small example → Hospital use case
→ Interact → Complete activity → See how it connects to the final system
```

The case study is stored as `CaseStudy` documents (collection `casestudies`) served by `GET /api/case-studies` and rendered on the **Case Study** page (`/case-study`). The LMS itself (Pathway) stays conceptually separate from the case study — the hospital data is demo/reference data only.

## Scope

The system is administrative and operational. It manages:

Patients · Doctors · Departments · Appointments · Doctor availability · Services · Staff · Prescription/medical-record references (as data only) · Billing · Payments · Rooms/beds · Admissions · Discharge · Notifications · Reports · Users · Roles

## Roles and permissions

Six roles, enforced in the (educational) application layer and demonstrated with demo accounts:

| Role | Can do |
| --- | --- |
| Super Admin | Manage hospitals, administrators, users, global reports, system settings |
| Hospital Admin | Manage doctors, departments, staff, services, rooms, appointments, patients, billing; view reports |
| Doctor | View profile, manage availability, view appointments and assigned patients, update appointment status, add consultation notes / prescription references where appropriate |
| Receptionist | Register patients, search patients, book/manage appointments, manage admissions and discharge workflow, generate bills, manage payments |
| Nurse / Staff | View assigned patients and appointments, update operational status, manage room/bed assignment where authorized |
| Patient | Register, login, manage profile, search doctors, view departments/services/availability, book and cancel appointments, view history, bills, notifications |

## Modules

- **Dashboard** — role-based: Hospital Admin (patients, doctors, today's appointments, pending appointments, admissions, available rooms, revenue, activity), Doctor (today/upcoming appointments, patients, availability), Receptionist (appointments, new patients, pending admissions, pending payments), Patient (upcoming appointment, history, bills, notifications).
- **Patient Management** — registration, profile, search/filter, history, contact + emergency contact, appointment/admission/billing history.
- **Doctor Management** — CRUD, specialization, department, experience, contact, availability, appointment history.
- **Departments** — Cardiology, Neurology, Pediatrics, Orthopedics, General Medicine, Dermatology (administrative categories only).
- **Appointments** — workflow Department → Doctor → Availability → Date → Time → Book, with availability validation, double-booking prevention, notifications, and statuses: Pending, Confirmed, Checked In, In Progress, Completed, Cancelled, Rejected, No Show.
- **Doctor Availability** — working days, start/end times, breaks, leave dates; drives the booking system.
- **Services** — consultation, laboratory, radiology, physiotherapy, health checkup, with admin-managed pricing.
- **Billing** — invoices with items, subtotal, discounts, taxes, final amount; statuses Pending, Partially Paid, Paid, Cancelled.
- **Payments** — simulated workflow (Cash, Card, UPI, Bank Transfer) with transaction reference; no real payment gateway.
- **Rooms / Beds** — room types, beds, availability, occupancy; statuses Available, Occupied, Maintenance.
- **Admission / Discharge** — admit with room/bed + responsible doctor; discharge with final bill status and room release.
- **Notifications** — booking, confirmation, cancellation, reminders, admission, billing.
- **Reports** — daily appointments, doctor/department counts, registrations, revenue, pending payments, room occupancy, admission/discharge statistics.

## Database design

Core entities: `User`, `Role`, `Hospital`, `Department`, `Patient`, `Doctor`, `Staff`, `DoctorAvailability`, `Appointment`, `Service`, `Invoice`, `InvoiceItem`, `Payment`, `Room`, `Bed`, `Admission`, `Discharge`, `Notification`.

Key relationships: Patient 1:N Appointments/Admissions/Invoices · Doctor 1:N Appointments/Availability · Department 1:N Doctors · Invoice 1:N Items and Payments · Room 1:N Beds · Admission N:1 Room/Bed.

Important indexes: `patients(email)` unique · `appointments(doctorId, date, time)` (double-booking) · `appointments(patientId, date)` · `appointments(status, date)` · `invoices(status)` · `rooms(status)` · `admissions(status)`.

See `docs/database.md` and the "Database Design" section on the case-study page for the full entity/relationship/query tables.

## API surface (educational)

The REST milestone designs these endpoints (implemented in the educational Django REST Framework project):

`GET/POST /patients`, `GET/PUT /patients/:id`, `GET/POST /doctors`, `GET/PUT /doctors/:id/availability`, `GET/POST /appointments`, `PUT/DELETE /appointments/:id`, `GET /departments`, `GET /services`, `POST /invoices`, `POST /invoices/:id/payments`, `GET /rooms`, `POST /admissions`, `POST /discharges`.

## How courses connect to the case study

| Course | Milestone | What the student builds |
| --- | --- | --- |
| HTML | 1 | Static hospital pages: home, doctors, registration form, appointment form, services, patient table |
| CSS | 2 | Styles the hospital UI: nav, cards, tables, forms, dashboard, responsive layout, animations |
| JavaScript | 3 | Interactions: validation, search, filters, slot selection, dynamic tables, fetch |
| React | 4 | Component-based hospital frontend with state, hooks, router, API services |
| Python | 5 | Hospital logic: records, lists, billing math, availability, reports |
| Django | 6 | Educational Django implementation: models, ORM, views, templates, admin, auth |
| REST API | 7 | Hospital services as a REST API with serializers, viewsets, CRUD, token/JWT auth |
| Database & SQL | 8 | Relational schema and queries: SELECT, JOIN, GROUP BY, subqueries, reports |
| Git & Deployment | 9 | Version control, branches, PRs, env vars, build, deployment of the hospital project |

## Demo data

A consistent demo dataset is referenced across all milestones: 6 departments, 6 services with pricing, 5 rooms/beds, 6 demo accounts (one per role), plus sample patients, doctors, appointments, invoices, and admissions. It is stored as reference data in the "Reference Data" case-study document and mirrored in `server/src/seed-data/casestudy.js`.
