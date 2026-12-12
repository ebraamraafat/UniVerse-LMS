# UniVerse LMS

Responsive UniVerse LMS web prototype for students, Doctor/TA users, and administrators. The current deployment is a preview: sample content is clearly marked, and academic-domain pages show empty states until a university API is connected.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
cd ~/Desktop/lms
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production bundle with `npm run build`; preview it with `npm run preview`.

## Demo accounts

All demo accounts use `universe123`.

| Role | Email |
| --- | --- |
| Student | `sarah.ahmed@universe.edu` |
| Doctor / TA | `dr.morgan@universe.edu` |
| Administrator | `admin@universe.edu` |

Authentication and permissions are mock-only for the browser preview. Do not use these credentials for real accounts. Production authorization must be enforced by the API through the approved role/permission mapping.

## Current interface

- Role-select sign-in with student, Doctor/TA, and administrator themes.
- Student home, course workspace, academic portal, calendar, assignments, attendance, notifications, messages, and service links.
- Student portal includes semester course-result and exam-schedule panels. Grade components follow the approved lab/no-lab weighting; totals are derived and GPA mapping follows the applicable bylaw. The model does not show seat assignments.
- Doctor/TA views for courses, groups, materials, grading, attendance, exams, announcements, requests, messages, and calendar.
- Admin views for semester setup, departments/bylaws, global course catalog and study plans, sections, registration, timetables, exams, semester fees, requests, gate logs, notifications, access control, and reports.
- Academic-domain pages display approved entities and rules, with empty states instead of invented university records, policy thresholds, or fee amounts.
- Responsive layouts, focus-visible controls, accessible labels, and feedback states.

## Architecture and integration

- `src/main.jsx`: app shell, UI, role-specific navigation, and demo route checks.
- `src/services.js`: replaceable mock authentication and sample data adapter for the existing visual prototype.
- `src/platform/models.ts`: typed contracts for approved academic-domain records. Semester-linked financial records use `Semester_ID`.
- `src/platform/api.ts`: typed REST client boundary for an ASP.NET Core API; the browser never connects directly to SQL Server. Configure `VITE_API_BASE_URL` when a compatible API exists.
- `src/platform/permissions.ts`: demo mirror of Role_Permissions, for interface visibility only. The API remains authoritative.
- `src/PlatformModulePage.tsx`: domain module previews, business rules, and API-not-connected/empty states.
- `src/styles.css`: responsive components and the agreed student palette (`#795547`, `#5B4036`, `#F2ECE4`, `#FAF8F5`, `#FFFFFF`), with orange/white Doctor/TA and black/gray/white Admin themes.

## Backend and database handoff

The frontend is not a production LMS backend. The planned integration is a React/TypeScript web client calling REST endpoints in an ASP.NET Core/C# modular monolith, backed by Entity Framework and SQL Server `UniverseDB`; a Flutter mobile client can use the same API. Implement business validation, authorization, transactions, uploads, and audit logging on the server.

Use the approved 37-table baseline and business rules. In particular:

- `Semester_ID` is the key for semester-based fee rates and other semester transactions; do not key fees by academic year.
- Preserve the shared global `Courses` catalog; curriculum placement belongs in `Study_Plan`.
- Do not add `Student_Section`, `Academic_Progression_Rules`, `Exam_Halls`, or `Exam_Hall_Students`.
- Keep attendance verification, grade weights, retake/grade-improvement rules, invoice calculation, request review, notification recipients, and role permission checks on the API using the approved model.
- Do not insert real department names, fee prices, warning thresholds, or grade boundaries until the university supplies the approved values.

.NET and Flutter toolchains are not part of this web-only project. Implement and configure those services separately before connecting `VITE_API_BASE_URL`.
