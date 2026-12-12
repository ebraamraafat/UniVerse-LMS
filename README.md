# UniVerse LMS

A responsive learning management system prototype for students, teaching staff, and campus administrators. It currently uses realistic local mock data and role-specific demo authentication, with a small service adapter that can be replaced by an API/database integration.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
cd ~/Desktop/lms
npm install
npm run dev
```

Open the local URL printed by Vite. To make an optimized production bundle, run `npm run build`; preview it with `npm run preview`.

## Demo accounts

All demo accounts use the password `universe123`.

| Role | Email |
| --- | --- |
| Student | `sarah.ahmed@universe.edu` |
| Doctor / TA | `dr.morgan@universe.edu` |
| Administrator | `admin@universe.edu` |

The login screen includes role-specific credentials that can be selected to prefill the form. Authentication is a UI prototype only; credentials are stored in the source for demonstration and must never be used for real accounts.

## Features

- Role-select login, local session persistence, role-specific navigation, and dashboard themes.
- Student dashboard with course cards, urgent alerts, deadlines, attendance, week schedule, and notifications.
- Course workspace with overview, lecture/section/lab materials, assignments, grades, attendance, announcements, discussions, and resources.
- Student portal with midterm/coursework/final/total grades and exam dates, times, halls, seats, and course codes.
- Doctor/TA dashboard with courses, groups, materials, grading queue, schedule, and student contacts.
- Administrator overview with campus activity, department summaries, key indicators, reports, people, and system status.
- Responsive layouts, keyboard focus styles, accessible labels, empty/help states, search overlay, and action feedback.

## Architecture and integration

- `src/main.jsx` contains the reusable React UI, navigation, and role guards. Each view is selected from the signed-in session’s role; the client-side guard is for demo UX only.
- `src/services.js` is the replaceable mock data/service adapter. Its exports define stable shapes for users, courses, tasks, alerts, grades, schedule, people, and messages.
- `src/styles.css` contains the shared responsive design system and the distinct Student (`#795547`, `#5B4036`, `#F2ECE4`, `#FAF8F5`, `#FFFFFF`), Doctor/TA (orange and white), and Admin (black, gray, and white) themes.

For a real deployment, replace `authenticate()` and mock arrays in `src/services.js` with calls to a server API. Enforce authorization and role permissions on the server, use a secure identity provider, store secrets only on the server, and persist records in a database. Suggested entities include users, roles, departments, courses, enrollments, sections, materials, assignments, submissions, grades, attendance, exams, announcements, discussions, messages, and notifications. Keep database credentials in environment variables on the server; do not expose them in the browser bundle. Persist uploads in private object storage and use signed access links. Validate inputs and audit administrative changes.
