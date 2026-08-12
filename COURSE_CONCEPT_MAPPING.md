# Course concept mapping

Pathway teaches nine courses whose every topic is connected to one running project: the **Hospital Management System — Educational Case Study**. Each lesson explains the concept, shows a simple beginner example, then shows the hospital use case, and ends with a recall activity, a quiz, and a practical challenge.

The hospital case study is a safe, administrative/operational demo project. It never provides medical diagnosis or clinical decision-making, and its data is demo/reference data only.

Legend for the tables:

- **Topic** — the official curriculum topic (every one of the 108 topics is present).
- **Lesson** — the seeded lesson that teaches it (slug in parentheses).
- **Concept** — one-line explanation.
- **Hospital example** — how the concept builds a part of the Hospital Management System.
- **Activity** — the practical challenge in the lesson.
- **Quiz** — the recall/quiz check in the lesson.

---

## Course 1 — HTML (10/10 topics) · Milestone 1: HTML Hospital Website

| Topic | Lesson | Concept | Hospital example | Activity | Quiz |
| --- | --- | --- | --- | --- | --- |
| Introduction to HTML | Introduction to HTML (`html-introduction`) | HTML is a markup language that structures content | The CityCare Hospital home page starts as a plain HTML document | Write your first hospital heading and welcome paragraph | Which best describes what HTML is? |
| HTML Document Structure | HTML Document Structure (`html-document-structure`) | Every page shares the `<!DOCTYPE html>` + `<html><head><body>` skeleton | The hospital page skeleton with title, charset and viewport | Build the skeleton for the hospital home page | Where does visible content live? |
| Basic HTML Tags | Basic HTML Tags (`html-basic-tags`) | Headings, paragraphs, emphasis and breaks describe content | A hospital "About us" blurb using `<h1>`–`<h3>` and `<p>` | Mark up a hospital info card with basic tags | Which tag creates a top-level heading? |
| Links & Navigation | Links & Navigation (`html-links-navigation`) | `<a>` connects pages with relative and absolute URLs | The hospital navigation bar linking Home, Doctors, Appointments | Build the hospital nav links | Which attribute holds the link destination? |
| Images & Multimedia | Images & Multimedia (`html-images-multimedia`) | `<img>`, `<audio>` and `<video>` embed media | Doctor profile photos and a hospital facilities video | Embed a doctor photo with alt text | Which element embeds an image? |
| HTML List Tag | HTML List Tag (`html-list-tag`) | Ordered, unordered and description lists organise items | The hospital department list and doctor schedule | Build the department list with `<ul>`/`<ol>` | Which list is best for navigation links? |
| HTML Tables | HTML Tables (`html-tables`) | `<table>` lays out row-and-column data | The patient information table (name, age, contact, status) | Build a patient table with header row | Which element defines a table header cell? |
| HTML Forms | HTML Forms (`html-forms`) | `<form>`, `<input>`, `<select>`, `<textarea>`, `<button>` capture input | The patient registration form | Build the patient registration form | Which element should be used for patient registration? |
| Semantic HTML5 | Semantic HTML5 (`html-semantic-html5`) | `<header>`, `<nav>`, `<main>`, `<footer>` carry meaning | Rebuild the hospital home page with landmarks | Convert the hospital page to semantic tags | Which element wraps the main content? |
| HTML Layout & Embedded Content | HTML Layout & Embedded Content (`html-layout-embedded-content`) | `div`/`span` grouping and `<iframe>` embedding | Milestone 1 hospital home page with a map iframe | Build the complete hospital home page (Milestone 1) | Which tag embeds another web page? |

## Course 2 — CSS (19/19 topics) · Milestone 2: CSS Hospital UI

| Topic | Lesson | Concept | Hospital example | Activity | Quiz |
| --- | --- | --- | --- | --- | --- |
| Introduction to CSS | Introduction to CSS (`css-introduction`) | CSS adds style to HTML structure | First styling pass on the hospital home page | Style the hospital heading and welcome text | How do CSS and HTML work together? |
| CSS Selectors | CSS Selectors (`css-selectors`) | Element, class, id and descendant selectors target elements | Style hospital nav links and doctor cards by class | Target specific hospital elements with selectors | Which selector matches a class? |
| CSS Colors & Units | CSS Color & Units (`css-color-units`) | Hex/rgb/hsl colors and px/rem/% units | CityCare brand palette on cards and buttons | Color the hospital dashboard cards | Which unit is relative to the root font size? |
| CSS Background | CSS Background (`css-background`) | `background-color`, gradients and images | Hospital hero banner with a gradient | Add a background to the hospital hero | Which property sets the background color? |
| CSS Typography | CSS Typography (`css-typography`) | Fonts, sizes, weights, line-height and spacing | Readable patient information typography | Set typography for patient details | Which property changes letter spacing? |
| CSS Box Model | CSS Box Model (`css-box-model`) | content, padding, border and margin | Spacing around patient cards on the dashboard | Add padding/margin to the hospital cards | Which box-model layer is outside the border? |
| CSS Borders & Shadows | CSS Borders & Shadows (`css-borders-shadows`) | `border`, `border-radius`, `box-shadow` | Polished doctor cards and buttons | Style borders and shadows for hospital cards | Which property softens card corners? |
| CSS Display & Visibility | CSS Display & Visibility (`css-display-visibility`) | block, inline, flex, none and visibility | Show/hide appointment sections | Control the hospital layout display | Which display value removes an element from layout? |
| CSS Positioning | CSS Positioning (`css-positioning`) | static, relative, absolute, fixed, sticky | Sticky hospital navbar and floating "Book appointment" button | Position hospital UI elements | Which value keeps an element fixed while scrolling? |
| CSS Flexbox | CSS Flexbox (`css-flexbox`) | One-dimensional layout with `flex` | Hospital dashboard cards row | Build a row of dashboard cards with flexbox | Which property centers items on the main axis? |
| CSS Grid | CSS Grid (`css-grid`) | Two-dimensional layout with `grid-template-*` | The hospital dashboard grid | Build the dashboard grid | Which property defines the grid columns? |
| CSS Lists & Tables | CSS Lists & Tables (`css-lists-tables`) | Styling list markers and table rows/columns | The styled patient and appointments tables | Style the hospital patient table | Which property removes list markers? |
| CSS Navigation Bar | CSS Navigation Bar (`css-navigation-bar`) | The complete nav bar pattern | Hospital navigation with hover states | Build the styled hospital nav bar | Which display turns nav links into a row? |
| CSS Pseudo Classes & Pseudo Elements | CSS Pseudo Classes & Pseudo Elements (`css-pseudo-classes-elements`) | `:hover`, `:focus`, `::before`, `::after` | Hover states on appointment buttons and nav links | Add hover/focus styles to hospital controls | Which pseudo-class triggers on hover? |
| CSS Transforms & Transitions | CSS Transforms & Transitions (`css-transforms-transitions`) | `transform` and `transition` create motion | Smooth button and notification interactions | Add transitions to hospital buttons | Which property animates between states? |
| CSS Animation | CSS Animation (`css-animation`) | `@keyframes` and `animation` | Loading spinners and status pulse for admissions | Animate a hospital loading state | Which rule defines keyframes? |
| CSS Responsive Web Design | CSS Responsive Web Design (`css-responsive-design`) | Media queries and fluid layouts | The hospital site on phones, tablets and desktops | Make the hospital dashboard responsive | Which media query feature targets screen width? |
| CSS Case Studies | CSS Case Studies (`css-case-studies`) | Combining everything into real layouts | The complete styled hospital dashboard | Polish the full hospital UI (Milestone 2) | What order do you combine layouts in? |
| Bootstrap Basics | Bootstrap Basics (`bootstrap-basics`) | A utility/component CSS framework | Hospital cards, nav and forms built with Bootstrap classes | Rebuild hospital components with Bootstrap | What is a Bootstrap class like `btn`? |

## Course 3 — JavaScript (12/12 topics) · Milestone 3: JavaScript Hospital Interactions

| Topic | Lesson | Concept | Hospital example | Activity | Quiz |
| --- | --- | --- | --- | --- | --- |
| Introduction to JavaScript | Introduction to JavaScript (`js-introduction`) | JS adds behavior to web pages | First script on the hospital page | Log a welcome message for the hospital | Where does browser JavaScript run? |
| Variables | Variables (`js-variables`) | `let`, `const` and naming | Store patient and doctor data | Create variables for a patient record | Which keyword declares a constant? |
| Data Types & Operators | Data Types & Operators (`js-data-types-operators`) | Primitives, arithmetic and comparison | Appointment and billing math | Calculate a bill from service prices | What does `%` do? |
| Control Statements | Control Statements (`js-control-statements`) | `if`/`else` and loops | Validate appointment input and loop doctor lists | Write status logic and loops for appointments | Predict the output of this loop |
| Functions & Scope | Functions & Scope (`js-functions-scope`) | Function declarations, expressions and scope | Billing calculation function | Write a reusable billing function | What is a function's return value? |
| Arrays & Objects | Arrays & Objects (`js-arrays-objects`) | Collections of data | Patient records and doctor lists | Build a patients array of objects | How do you access an object property? |
| DOM Manipulation | DOM Manipulation (`js-dom-manipulation`) | Selecting and updating the DOM | Render doctor cards dynamically | Build the doctor list from an array | Which method selects an element by id? |
| Event Handling | Event Handling (`js-event-handling`) | `addEventListener` and events | Book-appointment button and form submit | Handle the booking form submission | Which event fires on a button click? |
| ES6 Features | ES6 Features (`js-es6-features`) | `let`, `const`, arrows, destructuring | Modern hospital code style | Refactor hospital functions to arrows | What does destructuring do? |
| Promises & Async/Await | Promises & Async/Await (`js-promises-async-await`) | Async control flow | Load appointment data without blocking | Fetch appointment data with async/await | Which keyword pauses until a promise settles? |
| Fetch API & AJAX | Fetch API & AJAX (`js-fetch-ajax`) | `fetch` to request data | Load doctors from an API | Fetch and render the doctor list | Which method starts a fetch request? |
| JSON Handling | JSON Handling (`js-json-handling`) | `JSON.parse`/`stringify` | Parse patient and appointment JSON | Convert hospital data to and from JSON | Which method converts JSON to an object? |

## Course 4 — React Basics (7/7 topics) · Milestone 4: React Hospital Frontend

| Topic | Lesson | Concept | Hospital example | Activity | Quiz |
| --- | --- | --- | --- | --- | --- |
| Introduction to React | Introduction to React (`react-introduction`) | Component-based UI | The hospital UI as components | Create your first hospital component | What is a component? |
| Components & JSX | Components & JSX (`react-components-jsx`) | JSX and component composition | `DoctorCard`, `PatientCard`, `AppointmentCard` | Build a reusable `DoctorCard` | What does JSX compile to? |
| Props & State | Props & State (`react-props-state`) | Data in and state within components | Patient list from props; booking form state | Pass patient props and manage form state | What happens when state changes? |
| Event Handling | Event Handling (`react-event-handling`) | `onClick`, `onChange`, handlers | Book and cancel appointment handlers | Handle the booking form submit | How do you attach a click handler? |
| React Hooks | React Hooks: useState & useEffect (`react-hooks`) | `useState` and `useEffect` | Load appointments into the dashboard | Fetch appointments with `useEffect` | Which hook loads data after render? |
| Routing with React Router | Routing with React Router (`react-routing`) | URL-based navigation | Routes for dashboard, doctors, patients, appointments | Set up hospital app routes | Which component renders matched routes? |
| Connecting React with Backend API | Connecting React with Backend API (`react-backend-api`) | API service layer | Appointment API service | Wire the dashboard to the API | Why keep API calls in a service? |

## Course 5 — Python Programming Fundamentals (16/16 topics) · Milestone 5: Python Hospital Logic

| Topic | Lesson | Concept | Hospital example | Activity | Quiz |
| --- | --- | --- | --- | --- | --- |
| Introduction & Installation | Python Introduction & Installation (`python-introduction-installation`) | Installing and running Python | Hospital scripts start with a `print()` | Print a hospital welcome message | What does `print()` do? |
| Variables & Data Types | Variables & Data Types (`python-variables-data-types`) | Types: int, float, str, bool | Patient record variables | Build a patient record | What type is `3.5`? |
| Operators | Operators (`python-operators`) | Arithmetic, comparison, logical | Billing calculations | Compute a hospital bill | Which operator is modulo? |
| Conditional Statements | Conditional Statements (`python-conditional-statements`) | `if`/`elif`/`else` | Appointment status logic | Classify appointment statuses | What happens when no condition matches? |
| Loops | Loops (`python-loops`) | `for` and `while` | Process doctor and patient lists | Loop over the appointment schedule | How many times does a `while` loop run? |
| Strings & String Methods | Strings & String Methods (`python-strings`) | Slicing, formatting, methods | Format patient names and phone numbers | Format patient contact strings | Which method uppercases a string? |
| Lists | Lists (`python-lists`) | Ordered mutable collections | Appointment schedule list | Manage an appointments list | How do you append to a list? |
| Tuples | Tuples (`python-tuples`) | Immutable sequences | Doctor shift (fixed) records | Store immutable shift data | Can you change a tuple? |
| Sets | Sets (`python-sets`) | Unique unordered collections | Unique departments list | Find unique hospital departments | Which set operation removes duplicates? |
| Dictionaries | Dictionaries (`python-dictionaries`) | Key-value records | Patient record dictionaries | Build and query patient records | How do you get a value by key? |
| Functions | Functions (`python-functions`) | `def`, parameters, returns | Billing and availability functions | Write a billing function | What is a function parameter? |
| map() | map() (`python-map`) | Apply a function to every item | Transform patient names to uppercase | Map over the patient list | What does `map()` return? |
| filter() | filter() (`python-filter`) | Keep items matching a predicate | Filter doctors by department | Filter available doctors | Which items does `filter()` keep? |
| reduce() | reduce() (`python-reduce`) | Fold a sequence into one value | Total hospital revenue | Sum revenue with `reduce()` | What is the accumulator? |
| File Handling | File Handling (`python-file-handling`) | Reading and writing files | Save/load patient records to a CSV | Write and read a patients file | Which mode opens a file for writing? |
| Exception Handling | Exception Handling (`python-exception-handling`) | `try`/`except` | Safe booking and billing input | Guard the booking input with try/except | What happens in an `except` block? |

## Course 6 — Django Framework (10/10 topics) · Milestone 6: Django Hospital Backend (Educational)

| Topic | Lesson | Concept | Hospital example | Activity | Quiz |
| --- | --- | --- | --- | --- | --- |
| Introduction & MVT | Introduction to Django & MVT (`django-introduction-mvt`) | Model-View-Template architecture | The hospital system as a Django app | Map hospital modules onto MVT | What does the model layer hold? |
| Setting Up a Project | Setting Up a Django Project (`django-project-setup`) | `django-admin startproject` | Create the hospital project | Scaffold a Django project | Which command starts a project? |
| Apps & URL Routing | Django Apps & URL Routing (`django-apps-url-routing`) | Apps, `urls.py`, path routing | `patients`, `appointments` and `billing` apps | Route hospital app URLs | Where do URLs live? |
| Models & ORM | Django Models & ORM (`django-models-orm`) | Model fields, `objects` queries | The `Patient` model | Define and query the Patient model | What does `objects.all()` return? |
| Views & Templates | Django Views & Templates (`django-views-templates`) | Function/class views, template rendering | Hospital pages rendered from views | Render the doctor listing page | What does a view return? |
| Admin Panel | Django Admin Panel (`django-admin-panel`) | Registering models in admin | Manage hospital records in admin | Register Patient with Django admin | What decorator registers a model? |
| Forms & Validation | Django Forms & Validation (`django-forms-validations`) | `forms.Form`, `ModelForm`, validation | The patient registration form | Build a validated patient form | What validates a form? |
| Static & Media Files | Static & Media Files (`django-static-media`) | `static/` and `media/` settings | Hospital images and uploads | Serve a hospital logo statically | Where do static files live? |
| User Authentication | User Authentication: Login & Signup (`django-authentication`) | `auth` views, login/signup | Hospital login and signup | Build login and signup views | What does `login()` do? |
| Sessions & Cookies | Sessions & Cookies (`django-sessions-cookies`) | Session middleware and cookies | Keep the receptionist logged in | Read/write session data | Where is session data stored? |

## Course 7 — REST API (7/7 topics) · Milestone 7: REST API Hospital Services

| Topic | Lesson | Concept | Hospital example | Activity | Quiz |
| --- | --- | --- | --- | --- | --- |
| Introduction to REST | Introduction to REST APIs (`rest-introduction`) | Resources, HTTP methods, status codes | Hospital resources: patients, doctors, appointments | Design the hospital resource map | Which method creates a resource? |
| DRF Setup | Django REST Framework Setup (`drf-setup`) | Installing and configuring DRF | The hospital API project | Configure DRF in the hospital project | What does DRF add to Django? |
| Serializers | Serializers (`drf-serializers`) | Shaping data in/out | `PatientSerializer` | Write a Patient serializer | What does a serializer do? |
| API Views & ViewSets | API Views & ViewSets (`drf-api-views`) | `APIView`, `ViewSet`, routers | Appointment viewset | Build an appointment ViewSet | What does a router register? |
| CRUD Operations | CRUD Operations (`drf-crud`) | Create, read, update, delete endpoints | Full patient/appointment CRUD | Implement CRUD for patients | Which method updates a resource? |
| Authentication & Permissions | Authentication & Permissions (`drf-authentication`) | Token and JWT auth, permissions | Doctor-only endpoints | Protect hospital endpoints with token/JWT | What does `IsAuthenticated` do? |
| API Testing with Postman | API Testing with Postman (`drf-postman-testing`) | Collections, environments, assertions | Test all hospital endpoints | Exercise the appointment workflow in Postman | What is a Postman collection? |

## Course 8 — Database & SQL (7/7 topics) · Milestone 8: SQL Hospital Database

| Topic | Lesson | Concept | Hospital example | Activity | Quiz |
| --- | --- | --- | --- | --- | --- |
| Introduction to DBMS | Introduction to DBMS (`db-introduction-dbms`) | Databases, tables, keys | The hospital database schema | Design hospital tables | What is a primary key? |
| SQL Basics | SQL Basics (`sql-basics`) | `SELECT`, `WHERE`, `ORDER BY`, `LIMIT` | Query patients and appointments | Query the patients table | Which clause filters rows? |
| Joins | Joins (`sql-joins`) | `INNER JOIN` etc. across tables | Patient-appointment report | Write a JOIN between patients and appointments | Which JOIN keeps unmatched rows? |
| Aggregate Functions & Grouping | Aggregate Functions & Grouping (`sql-aggregation`) | `COUNT`, `SUM`, `AVG`, `GROUP BY` | Revenue by department | Write a GROUP BY revenue report | What does `SUM()` do? |
| Subqueries | Subqueries (`sql-subqueries`) | Queries inside queries | The busiest doctor | Write a subquery for doctor workload | Where does a subquery appear? |
| MySQL with Python | MySQL with Python (`sql-mysql-python`) | Connecting and querying MySQL from Python | Python hospital queries | Query hospital tables from Python | Which library connects Python to MySQL? |
| Introduction to NoSQL | Introduction to NoSQL (`db-nosql-introduction`) | Document stores, MongoDB | Hospital collections in MongoDB | Model a patient document | What is a document? |

## Course 9 — Version Control & Deployment (20/20 topics) · Milestone 9: GitHub & Deployment

| Topic | Lesson | Concept | Hospital example | Activity | Quiz |
| --- | --- | --- | --- | --- | --- |
| Git Introduction | Git Introduction (`git-introduction`) | What version control is | Tracking the hospital project | Explain what git tracks | What does version control record? |
| Installation & Configuration | Git Installation & Configuration (`git-installation-configuration`) | Installing git, `user.name`/`user.email` | Configure git for the hospital repo | Configure your git identity | Which command sets your name? |
| Git Repository | Git Repository (`git-repository`) | Repos, working tree, commits | The hospital repository | Understand repo concepts | What is a repository? |
| git init | git init (`git-init`) | Starting a repository | Start the hospital repo | `git init` a new hospital project | What does `git init` create? |
| git status | git status (`git-status`) | Checking working tree state | Check hospital changes | Run `git status` on changes | Which command shows changed files? |
| git add | git add (`git-add`) | Staging changes | Stage the patient form | Stage hospital file changes | What does `git add` do? |
| git commit | git commit (`git-commit`) | Saving a snapshot | Commit the appointment feature | Commit hospital changes | What is a commit message for? |
| git log | git log (`git-log`) | Viewing history | Review hospital history | Read the hospital project log | Which command shows commits? |
| .gitignore | .gitignore (`git-gitignore`) | Ignoring files | Ignore `.env` and secrets | Write a hospital `.gitignore` | Which file lists ignored paths? |
| Branches | Branches (`git-branches`) | Parallel lines of work | Feature branches (billing, appointments) | Create a hospital feature branch | What is a branch? |
| Switching Branches | Switching Branches (`git-switching-branches`) | `git checkout`/`git switch` | Switch between features | Switch hospital branches | Which command switches branches? |
| Merging | Merging (`git-merging`) | Combining branches | Merge the appointment feature | Merge a hospital feature | What does a merge do? |
| Merge Conflicts | Merge Conflicts (`git-merge-conflicts`) | Resolving overlapping edits | Conflict on the patient form | Resolve a hospital merge conflict | When does a conflict happen? |
| GitHub | GitHub (`git-github`) | Remote hosting | Host the hospital repo | Create a hospital repo on GitHub | What is a remote? |
| Push & Pull | Push & Pull (`git-push-pull`) | Syncing with remotes | Sync the team's hospital repo | Push and pull changes | Which command uploads commits? |
| Pull Requests | Pull Requests (`git-pull-requests`) | Review before merging | PR for the billing module | Open a PR for a feature | What does a PR enable? |
| Collaborative Development | Collaborative Development (`git-collaborative-development`) | Team workflows | Team building the hospital system | Simulate a team workflow | Why do teams use branches? |
| Environment Variables | Environment Variables (`git-environment-variables`) | Config outside code | Hospital API keys and secrets | Move hospital config to env vars | Why keep secrets out of code? |
| Production Build | Production Build (`git-production-build`) | Building the app for production | Build the hospital app | Create a production build | What does a build do? |
| Deployment Concepts | Deployment Concepts (`git-deployment-concepts`) | Hosting, HTTPS, monitoring | Deploy the hospital system | Plan the hospital deployment | What does a reverse proxy do? |

---

## Coverage check

| Course | Topics | Lessons |
| --- | --- | --- |
| HTML | 10/10 | 10 |
| CSS | 19/19 | 19 |
| JavaScript | 12/12 | 12 |
| React | 7/7 | 7 |
| Python | 16/16 | 16 |
| Django | 10/10 | 10 |
| REST API | 7/7 | 7 |
| Database & SQL | 7/7 | 7 |
| Git & Deployment | 20/20 | 20 |
| **Total** | **108/108** | **108** |

Every topic has an explanation, a beginner example, a hospital example, an activity, and a quiz.
