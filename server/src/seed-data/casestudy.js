// -----------------------------------------------------------------------------
// HOSPITAL MANAGEMENT SYSTEM — EDUCATIONAL CASE STUDY
// -----------------------------------------------------------------------------
// This is a SAFE, EDUCATIONAL case study. It is NOT a medical diagnosis tool
// and does not provide clinical decision-making. It is an administrative /
// operational hospital management system used to teach web development:
// HTML, CSS, JavaScript, React, Python, Django, REST APIs, SQL and Git.
//
// Each CaseStudy document below matches the CaseStudy model:
// { slug, title, badge, subtitle, intro, sections[], milestones[] }

const milestones = [
  { number: 1, title: 'HTML Hospital Website', description: 'Static pages: home, doctors listing, patient registration form, appointment form, services, contact, patient table.', courseSlug: 'html' },
  { number: 2, title: 'CSS Hospital UI', description: 'Navigation, cards, tables, forms, dashboards, responsive layouts, animations, grid and flexbox styling.', courseSlug: 'css' },
  { number: 3, title: 'JavaScript Hospital Interactions', description: 'Form validation, doctor search, department filters, appointment slot selection, dynamic tables and fetch-based data.', courseSlug: 'javascript' },
  { number: 4, title: 'React Hospital Frontend', description: 'Reusable components (Navbar, Sidebar, DoctorCard, PatientCard, AppointmentCard, FormInput, Modal, Table, Pagination) with props, state, hooks, router and API services.', courseSlug: 'react' },
  { number: 5, title: 'Python Hospital Logic', description: 'Patient records, appointment lists, billing calculations, doctor availability and report generation in Python.', courseSlug: 'python' },
  { number: 6, title: 'Django Hospital Backend (Educational)', description: 'An educational Django project implementing the same hospital domain with models, views, templates, admin and authentication.', courseSlug: 'django' },
  { number: 7, title: 'REST API Hospital Services', description: 'API design for /patients, /doctors, /appointments, /departments, /billing, /rooms with serializers, viewsets, CRUD and token/JWT auth.', courseSlug: 'rest-api' },
  { number: 8, title: 'SQL Hospital Database', description: 'Relational schema with patients, doctors, appointments, departments, billing and rooms; SELECT, JOIN, GROUP BY, subqueries and reports.', courseSlug: 'database-sql' },
  { number: 9, title: 'GitHub & Deployment', description: 'Version control workflow, branches, pull requests, environment variables, production build and deployment of the hospital project.', courseSlug: 'git-deployment' },
];

export const caseStudyDocs = [
  {
    slug: 'overview',
    title: 'Hospital Management System',
    badge: 'Educational Case Study',
    subtitle: 'The central practical project of the Pathway curriculum',
    intro: 'The Hospital Management System (HMS) is the running case study used across all nine Pathway courses. As you learn each concept — an HTML tag, a CSS layout, a JavaScript function, a React hook, a Python data structure, a Django model, a REST endpoint, a SQL join, or a git workflow — you immediately see how that concept builds a part of the same realistic hospital system. The HMS manages patients, doctors, departments, appointments, availability, services, billing, payments, rooms, admissions, discharges, notifications, reports, users and roles. It is an administrative/operational system: it never pretends to provide medical diagnosis or clinical decision-making.',
    sections: [
      { key: 'educational-note', title: 'What this case study is — and is not', body: 'This project is a safe educational sandbox. The data it manages (patients, doctors, appointments, invoices) is demo data used to learn programming. It is intentionally kept conceptually separate from the Pathway LMS: the LMS teaches you the concepts, and the case study shows you where each concept is used in a real application. Nothing in this project gives medical advice.', bullets: ['Administrative and operational scope only', 'Demo/reference data, never real patient data', 'Each course milestone builds one layer of the same system', 'The final capstone assembles every layer into one full-stack application'] },
      { key: 'modules', title: 'Modules in scope', body: 'The HMS is built from these modules. You meet each one in a different course milestone.', bullets: ['Dashboard (role-based)', 'Patient Management', 'Doctor Management', 'Department Management', 'Appointment Management', 'Doctor Availability', 'Services & Pricing', 'Billing & Payments', 'Rooms / Beds', 'Admissions & Discharge', 'Notifications', 'Reports'] },
      { key: 'journey', title: 'How the learning journey works', body: 'Every lesson follows the same flow: learn the concept, understand it, see a small example, see the hospital use case, interact with a practical example, complete an activity, then see how it connects to the final system.', bullets: ['Learn concept', 'Understand concept', 'See small example', 'See hospital use case', 'Interact with practical example', 'Complete activity', 'See how it connects to the final system'] },
    ],
    milestones,
  },
  {
    slug: 'requirements',
    title: 'Requirements & Modules',
    badge: 'Educational Case Study',
    subtitle: 'What the hospital system must do',
    intro: 'The HMS requirements are described module by module. Every requirement below is mapped to the course concept that teaches it, so nothing feels abstract.',
    sections: [
      { key: 'patient-management', title: 'Patient Management', body: 'Register patients, view and edit their profile, search and filter the patient list, and see full history: appointments, admissions and billing.', bullets: ['Patient registration form (HTML forms, JS validation, React forms)', 'Patient profile with contact + emergency contact (HTML tables, CSS cards)', 'Search & filter (JS array methods, React state)', 'History views (SQL JOIN, Django ORM)'] },
      { key: 'doctor-management', title: 'Doctor Management', body: 'Add, update and deactivate doctors; record specialization, department, experience and contact information; link each doctor to their availability and appointment history.', bullets: ['Doctor records (CRUD)', 'Specialization + department links (foreign keys / references)', 'Appointment history per doctor (aggregations, reports)'] },
      { key: 'appointments', title: 'Appointment Management', body: 'The booking workflow: select a department, select a doctor, view availability, pick a date and time, then book. Availability is validated so double booking is prevented, and the relevant users are notified.', bullets: ['Workflow: Department → Doctor → Availability → Date → Time → Book', 'Statuses: Pending, Confirmed, Checked In, In Progress, Completed, Cancelled, Rejected, No Show', 'Double-booking prevention via availability validation', 'Notifications on booking, confirmation and cancellation'] },
      { key: 'billing', title: 'Billing & Payments', body: 'Create invoices, add services, calculate subtotal, apply discounts and taxes, and track payment status. Payments are simulated — no real payment gateway.', bullets: ['Invoice → invoice items (services)', 'Subtotal, discount, tax, final amount', 'Statuses: Pending, Partially Paid, Paid, Cancelled', 'Payment methods: Cash, Card, UPI, Bank Transfer with transaction reference'] },
      { key: 'rooms-admissions', title: 'Rooms, Admissions & Discharge', body: 'Manage rooms, room types, beds, availability and occupancy. Admit a patient to a room/bed with a responsible doctor, and discharge with final bill status and room release.', bullets: ['Room statuses: Available, Occupied, Maintenance', 'Admission: patient, room/bed, date, responsible doctor, reason', 'Discharge: date, final bill status, room release, status update'] },
      { key: 'notifications-reports', title: 'Notifications & Reports', body: 'Notify users about appointment events, admissions and billing. Produce useful reports for daily operations and management.', bullets: ['Notifications: booking, confirmation, cancellation, reminders, admission, billing', 'Reports: daily appointments, doctor counts, department counts, registrations, revenue, pending payments, room occupancy, admission/discharge statistics'] },
    ],
  },
  {
    slug: 'architecture',
    title: 'Architecture',
    badge: 'Educational Case Study',
    subtitle: 'How the layers fit together',
    intro: 'The HMS uses the same three-tier architecture you learn across the curriculum: a frontend (HTML/CSS/JS → React), a backend (Python/Django → REST API), and a database (SQL/NoSQL). The tech stack evolves as you progress through the milestones.',
    sections: [
      { key: 'tiers', title: 'Three tiers', body: 'The presentation tier is what the user sees, the application tier holds business logic, and the data tier stores records.', bullets: ['Presentation: HTML, CSS, JavaScript, React', 'Application: Python logic → Django → REST API', 'Data: MySQL/SQL (educational) and MongoDB (NoSQL concepts)'] },
      { key: 'html-stage', title: 'Milestones 1–3: Static + interactive frontend', body: 'The first milestones build the hospital website with plain HTML, style it with CSS, and add behavior with JavaScript. Everything is file-based and runs in the browser.', bullets: ['Static pages for every hospital module', 'CSS layout: nav, cards, tables, forms, dashboard', 'JS interactions: validation, search, filters, slot selection, fetch'] },
      { key: 'react-stage', title: 'Milestone 4: React application', body: 'The static pages are converted into a component-based React app. Data moves from hard-coded arrays to API services.', bullets: ['Reusable components for every UI piece', 'State via useState / useEffect', 'Routing between pages', 'API services replace inline data'] },
      { key: 'backend-stage', title: 'Milestones 5–7: Python, Django, REST API', body: 'Business logic is written in Python, then the hospital system is implemented as an educational Django project, and finally exposed through a REST API with serializers, viewsets, CRUD and authentication.', bullets: ['Python: records, lists, dictionaries, billing math, reports', 'Django: models, ORM, views, templates, admin, auth (educational project)', 'REST API: resources, serializers, viewsets, token + JWT auth'] },
      { key: 'database-stage', title: 'Milestone 8: SQL database', body: 'The hospital data model is expressed as relational tables and queried with SQL.', bullets: ['Tables: patients, doctors, departments, appointments, billing, rooms', 'Joins for combined reports', 'Aggregates for revenue and statistics', 'Subqueries for complex questions'] },
      { key: 'deploy-stage', title: 'Milestone 9: Git & deployment', body: 'The whole project lives in a git repository with branches and pull requests, and is built and deployed with environment variables.', bullets: ['Version control from the first milestone', 'Feature branches and pull requests', 'Production build and deployment concepts'] },
      { key: 'tech-consistency', title: 'Technology consistency', body: 'Pathway itself runs on Node.js + Express + MongoDB. The educational Django/SQL content is a separate teaching project — Pathway is never presented as a Django application.', bullets: ['Pathway LMS backend: Node.js + Express + MongoDB (unchanged)', 'Educational Django module: Django + Django REST Framework', 'Educational SQL module: MySQL', 'Educational NoSQL module: MongoDB concepts'] },
    ],
  },
  {
    slug: 'database',
    title: 'Database Design',
    badge: 'Educational Case Study',
    subtitle: 'Entities, relationships, indexes and queries',
    intro: 'The hospital database is designed around clear entities with meaningful relationships. The SQL milestone teaches exactly this schema; the NoSQL milestone shows how the same domain would be modelled in MongoDB.',
    sections: [
      { key: 'entities', title: 'Core entities', body: 'Each entity maps to a real table (SQL) or collection (NoSQL).', tables: [{ title: 'Entities', headers: ['Entity', 'Key fields', 'Relationships'], rows: [['User', 'name, email, passwordHash, role', '1 User → 1 Patient/Doctor/Staff profile'], ['Role', 'name, permissions', '1 Role → many Users'], ['Hospital', 'name, address, contact', '1 Hospital → many Departments'], ['Department', 'name, description', '1 Department → many Doctors'], ['Patient', 'name, dob, contact, emergencyContact', '1 Patient → many Appointments, Admissions, Invoices'], ['Doctor', 'specialization, experience, contact', '1 Doctor → many Appointments, Availability slots'], ['Staff', 'role (nurse/receptionist), contact', '1 Staff → many operational actions'], ['DoctorAvailability', 'day, startTime, endTime, breaks, leaveDates', '1 Doctor → many Availability slots'], ['Appointment', 'date, time, status', 'Appointment → Patient + Doctor'], ['Service', 'name, price', '1 Service → many InvoiceItems'], ['Invoice', 'subtotal, discount, tax, total, status', '1 Invoice → many Items, Payments'], ['InvoiceItem', 'serviceId, quantity, amount', 'InvoiceItem → Service'], ['Payment', 'method, amount, transactionRef, status', 'Payment → Invoice'], ['Room', 'number, type, status', '1 Room → many Beds, Admissions'], ['Bed', 'number, status', '1 Bed → 1 Admission (when occupied)'], ['Admission', 'admittedAt, reason, status', 'Admission → Patient + Doctor + Room/Bed'], ['Discharge', 'dischargedAt, finalBillStatus', 'Discharge → Admission'], ['Notification', 'type, message, read', 'Notification → User']] }] },
      { key: 'relationships', title: 'Relationships at a glance', body: 'Referential integrity is enforced at the application level, and the important relationships are indexed for fast lookups.', tables: [{ title: 'Relationships', headers: ['Relationship', 'Type', 'Example'], rows: [['Patient ↔ Appointment', '1:N', 'One patient can have many appointments'], ['Doctor ↔ Appointment', '1:N', 'One doctor can have many appointments'], ['Department ↔ Doctor', '1:N', 'One department has many doctors'], ['Invoice ↔ InvoiceItem', '1:N', 'One invoice lists many services'], ['Invoice ↔ Payment', '1:N', 'One invoice can be paid in instalments'], ['Room ↔ Bed', '1:N', 'One room contains several beds'], ['Admission ↔ Room/Bed', 'N:1', 'Many admissions happen in one room over time']] }] },
      { key: 'indexes', title: 'Important indexes', body: 'Indexes keep the hospital system fast as data grows. These are the queries the system runs constantly.', bullets: ['patients(email) — unique, for login and search', 'appointments(doctorId, date, time) — double-booking prevention', 'appointments(patientId, date) — patient history', 'appointments(status, date) — daily schedules and reports', 'invoices(status) — pending payment reports', 'rooms(status) — availability lookups', 'admissions(status) — occupancy reports'] },
      { key: 'query-examples', title: 'Query examples', body: 'The exact queries taught in the SQL milestone.', tables: [{ title: 'Queries', headers: ['Question', 'SQL'], rows: [["Today's appointments", 'SELECT * FROM appointments WHERE date = CURDATE();'], ['Appointments per doctor', 'SELECT doctor_id, COUNT(*) FROM appointments GROUP BY doctor_id;'], ['Patient appointment report', 'SELECT p.name, a.date FROM patients p JOIN appointments a ON p.id = a.patient_id;'], ['Total revenue', "SELECT SUM(total) FROM invoices WHERE status = 'Paid';"], ['Pending payments', "SELECT * FROM invoices WHERE status IN ('Pending', 'Partially Paid');"], ['Busiest departments', 'SELECT d.name, COUNT(a.id) FROM departments d JOIN doctors doc ON d.id = doc.department_id JOIN appointments a ON doc.id = a.doctor_id GROUP BY d.name ORDER BY COUNT(a.id) DESC;']] }] },
      { key: 'nosql', title: 'NoSQL (MongoDB) perspective', body: 'The same domain in MongoDB would store a patient with embedded appointment references and a doctor with an embedded availability schedule. The NoSQL milestone compares document modelling with relational modelling.', bullets: ['Patients collection with embedded contact/emergencyContact', 'Appointments collection referencing patientId + doctorId', 'DoctorAvailability embedded in the doctor document', 'Trade-offs: denormalization vs joins'] },
    ],
  },
  {
    slug: 'ui-frontend',
    title: 'UI & Frontend',
    badge: 'Educational Case Study',
    subtitle: 'Every screen the hospital system needs',
    intro: 'The frontend is built in three stages: static HTML pages (Milestone 1), styled with CSS (Milestone 2), made interactive with JavaScript (Milestone 3), and converted into a React application (Milestone 4).',
    sections: [
      { key: 'pages', title: 'Pages', body: 'Each module gets its own screen.', tables: [{ title: 'Pages', headers: ['Page', 'Milestone', 'Key concepts'], rows: [['Home / Dashboard', '1, 2, 4', 'Layout, cards, role-based stats'], ['Doctor listing', '1, 3, 4', 'Cards, search, filter'], ['Patient registration', '1, 2, 3', 'Form, validation'], ['Appointment booking', '1, 2, 3', 'Form, availability, slot selection'], ['Services page', '1, 2', 'Cards, pricing table'], ['Patient table', '1, 2, 3', 'Tables, dynamic rows'], ['Billing / invoice', '2, 3', 'Tables, calculations'], ['Rooms / admissions', '2, 4', 'Status badges, occupancy']] }] },
      { key: 'components', title: 'React components', body: 'The React milestone decomposes every screen into reusable components.', bullets: ['Navbar, Sidebar', 'DoctorCard, PatientCard, AppointmentCard, DashboardCard', 'FormInput, Modal, Table, Pagination', 'Loading, ErrorState'] },
      { key: 'styling', title: 'Styling approach', body: 'CSS milestones cover the full design system: navigation bars, cards, tables, forms, dashboards, flexbox and grid layouts, transitions, animations and responsive design. Bootstrap is introduced as a utility framework.', bullets: ['Semantic + accessible markup', 'Flexbox for nav and card rows', 'Grid for dashboards and page layout', 'Responsive breakpoints for mobile'] },
    ],
  },
  {
    slug: 'backend-api',
    title: 'Backend & REST API',
    badge: 'Educational Case Study',
    subtitle: 'Resources, endpoints and auth for the hospital services',
    intro: "The hospital services are exposed as a REST API. The REST milestone builds these endpoints with Django REST Framework; the same resource design applies to any backend. Pathway's own LMS backend stays on Node.js + Express + MongoDB.",
    sections: [
      { key: 'resources', title: 'Core resources', body: 'Each resource maps to an entity and standard CRUD operations.', tables: [{ title: 'Endpoints', headers: ['Method', 'Endpoint', 'Purpose'], rows: [['GET', '/patients', 'List patients (search/filter)'], ['POST', '/patients', 'Register a patient'], ['GET', '/patients/:id', 'Patient profile + history'], ['PUT', '/patients/:id', 'Update patient'], ['GET', '/doctors', 'List doctors (by department)'], ['POST', '/doctors', 'Add a doctor'], ['GET', '/doctors/:id/availability', 'View availability'], ['PUT', '/doctors/:id/availability', 'Update availability'], ['GET', '/appointments', 'List appointments (by date/status)'], ['POST', '/appointments', 'Book an appointment'], ['PUT', '/appointments/:id', 'Update status (confirm, cancel, complete)'], ['DELETE', '/appointments/:id', 'Cancel/delete an appointment'], ['GET', '/departments', 'List departments'], ['GET', '/services', 'List services & pricing'], ['POST', '/invoices', 'Create invoice'], ['POST', '/invoices/:id/payments', 'Record a payment'], ['GET', '/rooms', 'List rooms with status'], ['POST', '/admissions', 'Admit a patient'], ['POST', '/discharges', 'Discharge a patient']] }] },
      { key: 'patterns', title: 'API patterns taught', body: 'The REST milestone teaches the design patterns behind these endpoints.', bullets: ['Resource naming: plural nouns, no verbs', 'Status codes: 200, 201, 204, 400, 401, 403, 404', 'Serializers to shape request/response data', 'ViewSets to reduce repetitive view code', 'Authentication: Token auth first, then JWT', 'Permissions: role-based access per endpoint'] },
      { key: 'testing', title: 'Testing with Postman', body: 'Every endpoint is exercised in Postman: collections for patients, doctors, appointments, billing and rooms, plus auth flows for each role.', bullets: ['Environment variables for base URL and tokens', 'Test scripts asserting status codes', 'Workflow tests: book → confirm → complete an appointment'] },
    ],
  },
  {
    slug: 'auth-roles',
    title: 'Authentication & Roles',
    badge: 'Educational Case Study',
    subtitle: 'Who can do what in the hospital system',
    intro: "The HMS implements role-based access control. Every screen and endpoint checks the caller's role before acting. This is taught in the Django, REST API and React milestones (login, signup, sessions, tokens, protected routes).",
    sections: [
      { key: 'roles', title: 'The six roles', body: 'Each role has a clear permission scope.', tables: [{ title: 'Roles', headers: ['Role', 'Can do'], rows: [['Super Admin', 'Manage hospitals, administrators, users, global reports, system settings'], ['Hospital Admin', 'Manage doctors, departments, staff, services, rooms, appointments, patients, billing; view reports'], ['Doctor', 'View profile, manage availability, view appointments and assigned patients, update appointment status, add consultation notes and prescription references where appropriate'], ['Receptionist', 'Register patients, search patients, book and manage appointments, manage admissions and discharge workflow, generate bills, manage payments'], ['Nurse / Staff', 'View assigned patients and appointments, update operational status, manage room/bed assignment where authorized'], ['Patient', 'Register, login, manage profile, search doctors, view departments, services and availability, book and cancel appointments, view appointment history, bills and notifications']] }] },
      { key: 'access-control', title: 'Access control patterns', body: 'The same permission model is implemented in each stack as it is taught.', bullets: ['Login & signup flows (Django auth, JWT/token, React protected routes)', 'Session & cookie management (Django sessions, refresh tokens)', 'Role checks in views/serializers and client-side route guards', 'Demonstrated with demo accounts for every role'] },
    ],
  },
  {
    slug: 'reports',
    title: 'Reports',
    badge: 'Educational Case Study',
    subtitle: 'The dashboards and statistics the system produces',
    intro: 'Reports turn raw records into decisions. Each report is taught with the concept it needs: aggregates (SQL), data processing (Python), and chart rendering (JavaScript/React).',
    sections: [
      { key: 'reports-list', title: 'Report catalogue', body: 'Every report is produced from a specific query or data transformation.', tables: [{ title: 'Reports', headers: ['Report', 'Source', 'Concept taught'], rows: [['Daily appointments', 'appointments WHERE date = today', 'SQL WHERE + ORDER BY'], ['Doctor appointment count', 'GROUP BY doctor_id', 'SQL GROUP BY + COUNT'], ['Department appointment count', 'GROUP BY department', 'SQL JOIN + COUNT'], ['Patient registration count', 'COUNT(patients) by month', 'SQL aggregate functions'], ['Revenue report', 'SUM(invoices.total)', 'SQL SUM'], ['Pending payments', 'invoices WHERE status = Pending', 'SQL filtering'], ['Room occupancy', 'rooms JOIN admissions', 'SQL JOIN + status'], ['Admission/discharge statistics', 'COUNT by status + dates', 'SQL aggregates']] }] },
      { key: 'dashboards', title: 'Role-based dashboards', body: 'The dashboard module shows each role only what it needs.', bullets: ["Hospital Admin: total patients, doctors, today's appointments, pending appointments, admissions, available rooms, revenue summary, recent activity", "Doctor: today's and upcoming appointments, patients, availability", "Receptionist: today's appointments, new patients, pending admissions, pending payments", 'Patient: upcoming appointment, history, bills, notifications'] },
    ],
  },
  {
    slug: 'capstone',
    title: 'Full Stack Capstone',
    badge: 'Educational Case Study',
    subtitle: 'Bring every concept together in one hospital system',
    intro: 'The final project combines everything from the nine courses into one full-stack Hospital Management System. It is the proof that every lesson was connected to a real goal: by the end you can build, style, script, componentize, automate, model, expose, query and ship the same application.',
    sections: [
      { key: 'capstone-brief', title: 'The capstone brief', body: 'Build a complete Hospital Management System that covers authentication, role-based access, patient and doctor management, departments, appointments, availability, services, billing, payments, rooms, admissions, discharge, notifications and reports — then deploy it.', bullets: ['Frontend: React app with role-based dashboards', 'Backend: REST API with serializers, validation and auth', 'Database: relational schema with indexes and reports', 'Workflow: version-controlled with branches, PRs and env vars', 'Deployment: production build served over HTTPS'] },
      { key: 'concept-map', title: 'Which course concept applies where', body: 'Each capstone module is the place where a course concept becomes real.', tables: [{ title: 'Capstone modules', headers: ['Capstone module', 'Course concept applied'], rows: [['Authentication & roles', 'Django auth, REST token/JWT, React protected routes, environment variables'], ['Patient management', 'HTML forms, JS validation, React props/state, Django models & ORM, REST CRUD, SQL INSERT/UPDATE'], ['Doctor & department management', 'HTML tables, CSS cards, React components, Django admin, SQL JOINs'], ['Appointments & availability', 'JS control flow, functions, arrays; Django views; REST ViewSets; SQL WHERE + indexes'], ['Billing & payments', 'Python operators, functions, map/filter/reduce; SQL aggregates (SUM, GROUP BY)'], ['Rooms, admissions & discharge', 'CSS grid/flexbox, JS objects, Django models, SQL subqueries'], ['Notifications', 'JS events, promises/async-await, fetch API, REST POST'], ['Reports', 'Python processing, SQL aggregates, React useEffect data loading'], ['Deployment', 'Git branches, pull requests, production build, environment variables, deployment concepts']] }] },
      { key: 'capstone-deliverable', title: 'Deliverable', body: 'The finished project is a deployable full-stack application with demo accounts for every role (super admin, hospital admin, doctor, receptionist, nurse/staff, patient), seeded demo data, and the reports catalogue implemented against real queries.', bullets: ['Deployed web app with the six role-based dashboards', 'Seed/demo data for patients, doctors, appointments, invoices, rooms, admissions', 'The complete reports catalogue', 'README documenting setup, env vars and demo accounts'] },
    ],
  },
  {
    slug: 'demo-data',
    title: 'Reference Data',
    badge: 'Educational Case Study',
    subtitle: 'The demo dataset used across all milestones',
    intro: 'All milestones share one coherent demo dataset so students can compare implementations. It is clearly labelled demo data and is safe for learning.',
    sections: [
      { key: 'departments', title: 'Departments', body: 'Administrative categories only.', tables: [{ title: 'Departments', headers: ['Name', 'Code', 'Head'], rows: [['Cardiology', 'CAR', 'Dr. A. Mehta'], ['Neurology', 'NEU', 'Dr. R. Iyer'], ['Pediatrics', 'PED', 'Dr. S. Nair'], ['Orthopedics', 'ORT', 'Dr. K. Rao'], ['General Medicine', 'GEN', 'Dr. P. Das'], ['Dermatology', 'DER', 'Dr. L. Gupta']] }] },
      { key: 'services', title: 'Services & pricing', body: 'Billable services with prices.', tables: [{ title: 'Services', headers: ['Service', 'Department', 'Price'], rows: [['General Consultation', 'General Medicine', '$40'], ['Specialist Consultation', 'Cardiology', '$80'], ['Laboratory — Blood Test', 'Laboratory', '$25'], ['Radiology — X-Ray', 'Radiology', '$60'], ['Physiotherapy Session', 'Physiotherapy', '$50'], ['Full Health Checkup', 'General Medicine', '$150']] }] },
      { key: 'staff', title: 'Sample staff', body: 'One demo account per role.', tables: [{ title: 'Demo accounts', headers: ['Name', 'Role', 'Login'], rows: [['CityCare Admin', 'Hospital Admin', 'admin@citycare.demo'], ['Dr. A. Mehta', 'Doctor', 'doctor@citycare.demo'], ['R. Fernandez', 'Receptionist', 'reception@citycare.demo'], ['N. Thomas', 'Nurse / Staff', 'nurse@citycare.demo'], ['J. Patel', 'Patient', 'patient@citycare.demo'], ['System Owner', 'Super Admin', 'superadmin@citycare.demo']] }] },
      { key: 'rooms', title: 'Rooms & beds', body: 'Ward, private and ICU rooms with availability status.', tables: [{ title: 'Rooms', headers: ['Room', 'Type', 'Beds', 'Status'], rows: [['W-101', 'General Ward', '4', 'Available'], ['W-102', 'General Ward', '4', 'Occupied'], ['P-201', 'Private', '1', 'Available'], ['P-202', 'Private', '1', 'Maintenance'], ['ICU-01', 'ICU', '1', 'Occupied']] }] },
      { key: 'samples', title: 'Sample records', body: 'A small, consistent dataset for exercises.', bullets: ['8 patients with contact + emergency contact', '6 doctors linked to departments', '12 appointments across dates and statuses', '4 invoices with items and payment status', '3 admissions with room assignments'] },
    ],
  },
];
