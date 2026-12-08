# PrepNotebook — your complete interview prep site

React (Vite) + Node.js/Express + PostgreSQL (Neon), with light and dark themes. Use the sun or moon button to override your system theme. PrepNotebook remembers your choice in this browser. Everything you need in one place:

- **Landing page** at `/` with sign-up and log-in (email + password). Each person’s progress is saved to their own account.
- **Dashboard** — resume your next lesson, check interview readiness and subject progress, switch between 4 and 12 weeks of activity, and open your revision queue.
- **Learn** — 11 sections, 190 lessons, 380 interview questions: AI & GenAI (36 lessons: deep learning → transformers → LLMs → RAG → agents), Machine Learning (37 lessons: maths → data prep → every classic algorithm → evaluation → MLOps), MERN Stack, JavaScript, OOPs, System Design, Python, SQL & PostgreSQL, DevOps, CS Fundamentals (OS, DBMS, Networks), Git & Tools.
  Every lesson, in simple English: in one line → why should I care → step by step → picture it → **Samjho aise** (Hinglish summary) → code + “read it like this” → remember this → **say this in the interview** → interview Q&A, with Hindi videos beside it.
- **Admin panel** (`/admin`) includes site analytics, user management and a browser editor for lessons and interview questions.
- **TCS Prep** (`/learn/tcs-prep`) contains 60 original practice questions each in Aptitude, Reasoning and English, plus 19 candidate-reported TCS NQT coding exercises. The Foundation practice timer is optional. Answers are saved in the current browser.
- **DSA** — 18 topics in learning order, Hindi video playlists you can watch on the page, key patterns, and 269 LeetCode problems split Easy / Medium / Hard.
- **Company wise** — the top LeetCode problems for 18 companies (Amazon, Google, Microsoft, Meta, Apple, Adobe, Flipkart, Uber, Goldman Sachs, Atlassian, Walmart Labs, Salesforce, Oracle, Bloomberg, PayPal, Swiggy, Zomato, Paytm), ranked by frequency, plus how each interview loop usually goes.
- **Tags everywhere** — mark lessons read, questions “I can answer”, problems solved, and tag anything ★ Important or ↻ Need revision. It all saves to your database and shows up on the Revision page.
- **Search** across lessons, questions, problems and companies.

---

## 1. What you need

- **Node.js 20.6 or newer** (`node -v` to check). Download from https://nodejs.org
- Your Neon database — already filled in `server/.env`.
- Set `ADMIN_EMAIL` in `server/.env` to the email you will sign up with. Separate multiple addresses with commas. Active accounts listed there have admin access. The Users area can grant admin access to other accounts through their database role.

## 2. First-time setup (one command)

Open a terminal in this folder and run:

```bash
npm run setup
```

This installs the server and client packages, creates or migrates the database tables, and inserts missing built-in content.

> Upgrading from the first version? Progress is now per account, so the old single-user `progress` and `activity` tables are renamed to `progress_v1_backup` / `activity_v1_backup` (nothing is deleted). Sign up and start fresh.

## 3. Run it

Open **two** terminals in this folder:

```bash
# terminal 1 — API on http://localhost:5000
npm run dev:server

# terminal 2 — website on http://localhost:5173
npm run dev:client
```

Open **http://localhost:5173** in your browser → **Start free** → create your account with the email you put in `ADMIN_EMAIL`.

## 4. Run it as one app (production)

```bash
npm run build      # builds the React app into client/dist
npm start          # Express serves the API and the website on http://localhost:5000
```

To deploy (Render, Railway, a VPS), set `DATABASE_URL`, `ADMIN_EMAIL` and `NODE_ENV=production`. You can set `APP_TIMEZONE` for analytics dates and streaks (default `Asia/Kolkata`). Set `CLIENT_ORIGIN` to the exact browser origin, including the scheme and any non-default port, if the frontend is served separately or your proxy changes the public host. Run `npm run setup && npm run build` followed by `npm start`. Serve the app over HTTPS so the production session cookie works.

**Accounts & security:** passwords are hashed with scrypt (Node’s built-in crypto); sessions are random tokens stored hashed in Postgres and sent as an httpOnly cookie that lasts 30 days. Sign-up and log-in are rate-limited per IP.

---

## Project structure

```
prepnotebook/
├── client/                 React app (Vite)
│   └── src/
│       ├── App.jsx         header, user menu, routes + login guard
│       ├── lib.jsx         router, API client, auth store, data hook, toasts
│       ├── ui.jsx          shared components (cards, video player, tags…)
│       ├── styles.css      the Midnight Focus theme
│       └── pages/          Landing, Auth (login/signup), Dashboard, Learn, Section, Lesson,
│                           DsaHome, DsaTopic, Companies, Company, Revision, Search,
│                           Admin, AdminUser
├── server/                 Express API
│   ├── src/index.js        app + serves client/dist in production
│   ├── src/routes.js       learning + progress endpoints (per user)
│   ├── src/auth.js         sign-up, log-in, sessions, password hashing
│   ├── src/admin*.js       admin analytics, user actions, CMS and audit logging
│   ├── src/track.js        public page-view tracking
│   ├── src/db.js           Postgres connection
│   ├── db/schema.sql       tables
│   ├── db/setup.js         creates tables + loads content (npm run db:setup)
│   └── data/
│       ├── sections/*.js   built-in lesson source used for seeding
│       ├── sections/simple/*.js  why / steps / Hinglish / interview answer for non-AI/ML lessons
│       ├── videos.js       Hindi YouTube playlists/videos
│       ├── dsa.json        DSA topics + LeetCode problems
│       └── companies.json  company-wise problem lists
└── tools/                  scripts used to build dsa.json / companies.json
```

## Admin panel

Open `/admin` from the header after signing in as an administrator. The three areas appear in the sidebar on desktop and as tabs on mobile.

- **Overview & Views** shows views today, seven-day views and unique visitors, sign-ups, conversion, daily and weekly active users, and 30 days of views. The 7/30/90-day selector applies to the rankings, device split and conversion. Conversion divides all sign-ups in the period by unique landing-page visitors in that period. It measures a site-wide ratio across those two groups. Lesson and DSA rankings count users who currently have the item marked done and completed it in the selected period. The existing 14-day sign-up chart is at the bottom. Page views use a random browser ID, a pathname, the referrer origin and a device category. Tracking skips admin pages.
- **Users** provides the registered-user table, search, sort, CSV export and account details. Open an account or use its **⋯** menu to grant or remove admin access, suspend or unsuspend, end sessions, reset progress, set a new password or delete the account. `ADMIN_EMAIL` admins are protected from demotion. Deletion requires typing the account email and reset requires confirmation. Suspension and password changes end all existing sessions. The activity log shows the latest 100 user and content changes.
- **Content** lists sections and their lesson and question counts. Open a section to edit its details and Hindi videos, manage its tracks and track videos, or search and reorder lessons by track and level. Deleting a track lets you choose where to move its lessons. Use **New lesson** to add content, videos and questions in one form. Preview shares the live lesson layout. Save as **Draft** while editing and choose **Published** when ready. Duplicating creates a draft with new question IDs. Editing or reordering an existing question keeps its ID and saved progress. Deleting a lesson or section removes the related lesson and question progress.

## Database commands

Run these from the directory containing the top-level `package.json`.

| Command | Behaviour |
|---|---|
| `npm run db:setup` | Applies migrations and inserts missing built-in rows. Existing CMS changes and deletions are preserved. Use this for ordinary updates. |
| `npm run db:reset-content -- --yes` | Replaces the full content catalog with the built-in seed files, including DSA and company lists. This discards CMS content and restores built-in rows previously deleted in the CMS. The command requires `--yes`. |

Both commands preserve accounts, sessions, progress and activity. After a full reset, progress tied to removed custom content remains in the database. The corresponding items are unavailable in the app.

## Manual test checklist

Use a test admin and a separate test member in another browser profile.

1. In **Content**, create a section and add a track. Open **New lesson** and enter its title, one-line summary, a step, Hinglish text, a code sample, a YouTube playlist and three questions. Open **Preview** and check the rendering.
2. Save as **Draft**. As the member, check that the lesson is absent in the section, search and dashboard, and that its direct link is unavailable. Publish it, refresh the member session, open the lesson and mark it read.
3. As the member, mark the first question **I can answer this**. As admin, edit its text and move it down. Reload the lesson as the member and check that the edited question is still ticked.
4. Suspend the test member and verify their previous session stops working and login shows **Your account is suspended**. Delete the test member after typing their email. Confirm the user disappears from the list and both actions appear in the audit log.
5. Run `npm run db:setup` again, then refresh **Content**. Check that the new lesson and its edited questions still exist.
6. With a signed-out browser and a signed-in browser, visit several public or learning pages. Refresh **Overview & Views** and check that views and top pages update. A series of admin-only navigations should leave the view count unchanged.

## API

`/api/health`, `/api/public/stats`, `/api/track` and `/api/auth/*` are public. Learning endpoints require a signed-in user. All `/api/admin/*` endpoints require an active administrator. Browser writes require an `Origin` matching the site or `CLIENT_ORIGIN`. Content validation errors return `{ error, field }` when a field applies.

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/track` | Record a page view with `{ path, visitorId, referrer }` |
| POST | `/api/auth/signup` · `/api/auth/login` · `/api/auth/logout` | Create account, log in, or log out |
| GET | `/api/auth/me` · `/api/public/stats` | Current user and published content counts |
| GET | `/api/admin/overview?days=30` | User stats and analytics for a 7-, 30- or 90-day range |
| GET | `/api/admin/users?q=&sort=` · `/api/admin/users/:id` | Registered users and one user’s detail |
| GET | `/api/admin/users/export` · `/api/admin/activity` | Download user CSV and fetch the latest 100 admin actions |
| POST | `/api/admin/users/:id/:action` | Actions include `make-admin`, `remove-admin`, `suspend`, `unsuspend`, `force-logout`, `reset-progress` (requires `{ confirm: true }`), and `temporary-password` (requires `{ password }`) |
| DELETE | `/api/admin/users/:id` | Delete an account with exact confirmation `{ email }` |

Content paths below are relative to `/api/admin/content`. Reorder endpoints accept `{ direction: 'up' }` or `{ direction: 'down' }`. Encode track names when including them in a URL.

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `/sections` | List sections, create a section |
| GET, PUT, DELETE | `/sections/:section` | Read, edit or delete a section. Delete requires `{ confirmSlug }` |
| POST | `/sections/:section/reorder` | Move a section |
| POST | `/sections/:section/tracks` | Add a track with `{ name }` |
| PUT, DELETE | `/sections/:section/tracks/:track` | Rename with `{ name }` or delete with optional `{ moveTo }` |
| POST, PUT | `/sections/:section/tracks/:track/reorder` · `/sections/:section/tracks/:track/videos` | Move a track or replace its videos |
| GET, POST | `/sections/:section/topics` | List lessons and create a lesson |
| GET, PUT, DELETE | `/topics/:topic` | Read, edit or delete a lesson. Create and edit accept an optional inline `questions` array. Delete requires `{ confirmSlug }` |
| POST | `/topics/:topic/duplicate` · `/topics/:topic/reorder` | Duplicate to a draft with `{ slug }` or move within a track and level |
| GET, POST | `/topics/:topic/questions` | List or add interview questions |
| PUT, DELETE | `/topics/:topic/questions/:id` | Edit or delete an existing question by ID |
| POST | `/topics/:topic/questions/:id/reorder` | Move an existing question |
| POST | `/preview-videos` | Normalize a list of YouTube links or search strings for preview |

| Method | Learning API |
|---|---|
| GET | `/api/dashboard` · `/api/revision` · `/api/search?q=` |
| GET | `/api/sections` · `/api/sections/:slug` · `/api/topics/:slug` |
| GET | `/api/dsa` · `/api/dsa/:slug` · `/api/companies` · `/api/companies/:slug` |
| PUT | `/api/progress/:type/:key` saves `{ done, important, revision, note }` for a `topic`, `question` or `problem` |

## Sources

- **Videos (Hindi):** Aditya Verma (DP, recursion, backtracking, binary search, sliding window, stack, heap), CodeHelp – Love Babbar and Apna College (DSA), COPS IIT BHU (graphs), Chai aur Code (JavaScript, React, backend), Piyush Garg (Node.js), CodeWithHarry (Python, JavaScript), Krish Naik Hindi (ML, statistics, Git), CampusX (100 Days of ML, 100 Days of Deep Learning — plus per-lesson CampusX searches), Gate Smashers (OS, DBMS, CN, AI), TrainWithShubham (DevOps). Where no single Hindi playlist fits a topic, the page gives a ready YouTube search for that topic in Hindi.
- **Company lists:** LeetCode company tags from the open-source repo `liquidslr/interview-company-wise-problems` (snapshot June 2025). Some problems may need LeetCode Premium.
