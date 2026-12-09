# PrepNotebook — your complete interview prep site

React (Vite) + Node.js/Express + PostgreSQL (Neon), with light and dark themes. Use the sun or moon button to override your system theme. PrepNotebook remembers your choice in this browser. Everything you need in one place:

- **Landing page** at `/` with sign-up and log-in (email + password). Each person’s progress is saved to their own account.
- **Dashboard** — resume your next lesson, check interview readiness and subject progress, switch between 4 and 12 weeks of activity, and open your revision queue.
- **Learn** — 11 sections, 190 lessons, 380 interview questions: AI & GenAI (36 lessons: deep learning → transformers → LLMs → RAG → agents), Machine Learning (37 lessons: maths → data prep → every classic algorithm → evaluation → MLOps), MERN Stack, JavaScript, OOPs, System Design, Python, SQL & PostgreSQL, DevOps, CS Fundamentals (OS, DBMS, Networks), Git & Tools.
  Every lesson, in simple English: in one line → why should I care → step by step → picture it → **Samjho aise** (Hinglish summary) → code + “read it like this” → remember this → **say this in the interview** → interview Q&A, with Hindi videos beside it.
- **Admin panel** (`/admin`) includes site analytics, user management and a browser editor for lessons and interview questions.
- **TCS Prep** (`/learn/tcs-prep`) contains 60 original practice questions each in Aptitude, Reasoning and English, plus 19 candidate-reported TCS NQT coding exercises. The Foundation practice timer is optional. Answers are saved in the current browser.
- **DSA** — 18 topics in learning order, Hindi video playlists you can watch on the page, key patterns, and 269 LeetCode problems split Easy / Medium / Hard.
- **Company wise (★ Premium)** — the top LeetCode problems for 18 companies (Amazon, Google, Microsoft, Meta, Apple, Adobe, Flipkart, Uber, Goldman Sachs, Atlassian, Walmart Labs, Salesforce, Oracle, Bloomberg, PayPal, Swiggy, Zomato, Paytm), ranked by frequency, plus how each interview loop usually goes. Free accounts see the company grid and a short preview (the first 3 problems of each company, `COMPANY_FREE_PREVIEW`); the full lists and the "asked at" company tags are Premium.
- **OA tests (★ Premium)** (`/oa`) — 30 timed, proctored multiple-choice online assessments (MERN, OOPs, Java, SQL, ML, AI — 5 tests each), graded on the server, with a topic breakdown, explanations and links back to the lessons.
- **Tags everywhere** — mark lessons read, questions “I can answer”, problems solved, and tag anything ★ Important or ↻ Need revision. It all saves to your database and shows up on the Revision page.
- **Search** across lessons, questions, problems and companies.
- **★ Premium** (`/premium`) — full company-wise practice, OA tests, and: upload your resume PDF and get an AI mock interview about your own projects (text or voice) with a scored report, an honest **Roast my resume**, and **Fix my resume** rewrites. Premium is ₹199 per month, shown as text on the upgrade page. There is no payment gateway: users ask the admin, and the admin turns Premium on for their account.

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
│                           premium/  Premium home, live interview, report, roast, fix, upgrade
│       └── oa/             OA tests: Home + History, Instructions, Exam, Result, useProctor.js, oa.css
├── server/                 Express API
│   ├── src/index.js        app + serves client/dist in production
│   ├── src/routes.js       learning + progress endpoints (per user)
│   ├── src/auth.js         sign-up, log-in, sessions, password hashing
│   ├── src/admin*.js       admin analytics, user actions, CMS and audit logging
│   ├── src/track.js        public page-view tracking
│   ├── src/premium.js      Premium API (resume, interviews, roast, fix, limits)
│   ├── src/premium-access.js  the one "is this user premium?" rule + requirePremium
│   ├── src/oa.js           OA tests API (/api/oa): start, autosave, violations, server grading, results
│   ├── src/admin-oa.js     admin OA endpoints (/api/admin/oa)
│   ├── src/ai/             generateJSON(): Gemini → Groq fallback, mock mode, prompts, validators
│   ├── src/db.js           Postgres connection
│   ├── db/schema.sql       tables
│   ├── db/setup.js         creates tables + loads content (npm run db:setup)
│   ├── db/validate-oa.js   checks the OA question bank (npm run oa:validate)
│   ├── db/seed-oa.js       upserts OA subjects, tests and questions by id
│   └── data/
│       ├── sections/*.js   built-in lesson source used for seeding
│       ├── sections/simple/*.js  why / steps / Hinglish / interview answer for non-AI/ML lessons
│       ├── videos.js       Hindi YouTube playlists/videos
│       ├── dsa.json        DSA topics + LeetCode problems
│       ├── companies.json  company-wise problem lists
│       └── oa/             OA question bank: subjects.js + one file per subject
└── tools/                  scripts used to build dsa.json / companies.json
```

## Admin panel

Open `/admin` from the header after signing in as an administrator. The three areas appear in the sidebar on desktop and as tabs on mobile.

- **Overview & Views** shows views today, seven-day views and unique visitors, sign-ups, conversion, daily and weekly active users, and 30 days of views. The 7/30/90-day selector applies to the rankings, device split and conversion. Conversion divides all sign-ups in the period by unique landing-page visitors in that period. It measures a site-wide ratio across those two groups. Lesson and DSA rankings count users who currently have the item marked done and completed it in the selected period. The existing 14-day sign-up chart is at the bottom. Page views use a random browser ID, a pathname, the referrer origin and a device category. Tracking skips admin pages.
- **Users** provides the registered-user table, search, sort, CSV export and account details. Open an account or use its **⋯** menu to grant or remove admin access, suspend or unsuspend, end sessions, reset progress, set a new password or delete the account. `ADMIN_EMAIL` admins are protected from demotion. Deletion requires typing the account email and reset requires confirmation. Suspension and password changes end all existing sessions. The activity log shows the latest 100 user and content changes.
- **Content** lists sections and their lesson and question counts. Open a section to edit its details and Hindi videos, manage its tracks and track videos, or search and reorder lessons by track and level. Deleting a track lets you choose where to move its lessons. Use **New lesson** to add content, videos and questions in one form. Preview shares the live lesson layout. Save as **Draft** while editing and choose **Published** when ready. Duplicating creates a draft with new question IDs. Editing or reordering an existing question keeps its ID and saved progress. Deleting a lesson or section removes the related lesson and question progress.

## Premium (AI interview + resume)

Premium adds three tools at `/premium`: **AI interview** (8 questions planned from the user's resume, with follow-ups, then a scored report that links to real lessons), **Roast my resume** (weaknesses ranked big → small, an ATS check and missing keywords) and **Fix my resume** (before → after rewrites the user can accept, copy, regenerate and download as a Markdown resume).

### 1. Get free API keys and set the env vars

1. Gemini: sign in at https://aistudio.google.com/apikey and create a key.
2. Groq (backup when Gemini is busy): create a key at https://console.groq.com/keys.
3. Add them to `server/.env` (never to the client, and never commit them):

   ```bash
   GEMINI_API_KEY=your-gemini-key
   GEMINI_MODEL=gemini-3.5-flash-lite,gemini-3-flash-preview
   GROQ_API_KEY=your-groq-key
   GROQ_MODEL=openai/gpt-oss-120b
   AI_PROVIDERS=gemini,groq
   ```

   Model IDs change often, so check the providers' model lists. If a model ID is rejected, the server log says which variable to fix. A model variable may list backups separated by commas; they are tried in order. Requests go to the providers in `AI_PROVIDERS` order. On a rate limit or "overloaded" reply, the server waits up to twice if the provider asks for a short pause (up to 15 s each). After that, or after a retired model ID, a 20-second timeout or two invalid replies (each reply is checked against the expected shape), it moves to the next model, then the next provider. One request never takes longer than `AI_TOTAL_BUDGET_MS` (45 s). Pick fast "flash-lite" style models: slower thinking models can take 40 s or more per call.
4. Run `npm install --prefix server` (adds the `unpdf` PDF-text library) and `npm run db:setup` (adds the Premium tables), then restart the API.

**Mock mode for development.** With `AI_PROVIDERS=mock`, or in development with no key set, the AI returns realistic sample answers instantly, so every screen works offline. Premium pages show a "Demo mode" note while mock mode is on. Production (`NODE_ENV=production`) never falls back to mock silently.

### 2. Make someone premium (₹199/month, arranged with the admin — no payment gateway)

- **Directly:** Admin → Users → open a user → **Premium** card. Choose an optional **Until** date (or **1 month**, **3 months**, **No end date**) and press **Make premium**. Use **Remove premium** to take it away. Access ends at the end of the chosen day in `APP_TIMEZONE`.
- **From a request:** a free user opens `/premium` (or `/premium/upgrade`) and presses **Request Premium**, with an optional message. Admin → Overview shows the **Premium users** count, how many requests are waiting, and a **Premium requests** list with **Approve** (optional end date) and **Decline**.
- Admins and `ADMIN_EMAIL` accounts are always premium. In the Users table, **★ PRO** marks premium users, and the **★ Premium only** toggle filters them. Every grant, removal, approval and decline appears in the activity log.

### 3. Daily limits

Per premium user, per day in `APP_TIMEZONE`: `PREMIUM_DAILY_INTERVIEWS=3`, `PREMIUM_DAILY_ROASTS=10` and `PREMIUM_DAILY_FIXES=10` (defaults). "Try another version" on a fix counts against a separate allowance of 5× the fix limit, and resume uploads are capped at 10 a day. Admins are unlimited. Failed AI calls are not counted. Each user can also make only one AI request every 3 seconds per action, which stops double-clicks.

### 4. Privacy

- The PDF file is never stored. Only its extracted text (max 3 pages, 2 MB, about 20,000 characters) and an AI-extracted profile are saved in `resumes`. Users can delete it any time from the Premium page. Past interviews, roasts and fixes stay in their history until the account is deleted.
- Resume text and interview answers are sent to the configured AI provider. **Free tiers may use submitted data to improve their models** — check Google's and Groq's terms before using real resumes in production.
- Voice answers use the browser's Web Speech API (Chrome and Edge). No audio is uploaded or stored — only the final text.
- Server logs record only the provider, status, latency and token counts, never prompts or resume text.
- Prompts treat the resume as data and tell the model to ignore instructions inside it. Fixes must not invent experience; unknown numbers become `[placeholders]` for the user to fill in truthfully. Roasts criticise the resume, never the person.

### Premium API

All routes need a signed-in user; everything except `/status` and `/request` also needs Premium (otherwise `403 { code: 'PREMIUM_REQUIRED' }`).

| Route | Purpose |
|---|---|
| `GET /api/premium/status`, `POST /api/premium/request` | Plan, limits and today's usage; request Premium |
| `POST/GET/DELETE /api/premium/resume` | Upload `{ fileName, dataBase64 }` (PDF), read (`?withText=1`), delete |
| `POST /api/premium/interviews`, `GET /api/premium/interviews[/:id]` | Start (`{ role, level, mode }`), history, one interview |
| `POST /api/premium/interviews/:id/answer` · `/skip` · `/finish` | Answer (`{ text }`), skip, build the report |
| `POST /api/premium/roast`, `GET /api/premium/roasts[/:id|latest]` | Roast (`{ role, spice }`), history |
| `POST /api/premium/fix`, `GET /api/premium/fixes[/:id|latest]` | Fixes for a roast (`{ role, roastId? }`), history |
| `PATCH /api/premium/fix/:id/items/:itemId`, `POST …/regenerate` | Accept/unaccept a fix, write another version |
| `PUT /api/admin/users/:id/premium` | Admin: `{ premium, until: 'YYYY-MM-DD' | null, note? }` |
| `GET /api/admin/premium-requests`, `POST …/:id/approve` · `/decline` | Admin: requests |

## Premium: company-wise practice

Company lists are part of Premium (the same `isPremium` rule and `requirePremium` middleware as the AI tools — admins are always premium; Premium is only given from the admin panel).

- `GET /api/companies` works for everyone, but free users only get `{ slug, name, listed, locked: true }` — no problem lists.
- `GET /api/companies/:slug` sends free users the company info, the first `COMPANY_FREE_PREVIEW` problems (default 3, `0` = none), `locked: true` and `totalProblems`. The rest of the list never leaves the server.
- The company ↔ problem mapping is also hidden for free users in the DSA "asked at" tags, the search results (companies come back with `locked: true`) and the dashboard's **Practice by company** card. Problem titles stay visible.
- Progress is shared with the DSA pages exactly as before; nobody's progress is touched when Premium starts or ends.

Set it in `server/.env` (optional):

```bash
COMPANY_FREE_PREVIEW=3
```

## Premium: OA (online assessment) tests

`/oa` lists 6 subjects × 5 tests (Beginner 15 Q / 20 min, Beginner–Intermediate 15 / 20, Intermediate 20 / 30, Advanced 20 / 30, Full mock OA 25 / 40). Pass mark 60%, no negative marking. Question types: `single`, `multi` (select all that apply, all-or-nothing) and `output` (predict what a JS / Java / SQL / Python snippet prints).

**How a test runs**

1. The instructions page shows the rules, a system check (Fullscreen API available; a laptop/desktop at least 1024 px wide that isn't touch-only) and an "I have read the rules" box. **Enter full screen & start** asks for full screen first, then calls `POST /api/oa/tests/:id/start`.
2. The server shuffles the questions and the options, sets `deadline_at` from **its own clock** and sends the questions without answers or explanations. Only one test can be in progress per user.
3. Every answer and "mark for review" change autosaves (300 ms debounce, retried, shown as Saved ✓ / Saving… / Offline – will retry). A refresh resumes the same attempt.
4. Violations are reported to the server, which de-duplicates (1.5 s), counts them and auto-submits at 5. The timer auto-submits at 0 (and the server closes any attempt 10 s after its deadline on its own).
5. Grading happens on the server. The result page shows the score, the reason for an auto-submit, a violation timeline, a topic breakdown with "Revise this lesson →" links and a full answer review.

**What browser proctoring can and can't do.** It uses only standard browser APIs (Fullscreen, Page Visibility, focus/blur, clipboard, context-menu and key events, `beforeunload`, history). It **detects and penalises** leaving full screen, switching tab or window, right-click, copy/cut/paste, Ctrl/Cmd + C/V/X/A/P/S/U/R, F5, F12, Ctrl+Shift+I/J/C, Print Screen (detected only), reloading and leaving the page. It **cannot block** Alt+Tab, the Windows/Cmd key, Esc leaving full screen, OS screenshots or screen recording, a second monitor, virtual machines, browser extensions, or a phone / second device / another person in the room. Treat it as a deterrent, not real proctoring.

**Add a new OA subject later**

1. Add a row to `server/data/oa/subjects.js` (`slug`, `name`, `code`, `bg`/`fg` colours, `sectionSlug` of its lessons or `null`, optional `linkSections`, `sort`).
2. Create `server/data/oa/<slug>.js` exporting 5 tests in the same shape as `mern.js`: `{ number, title, level, durationMin, passPercent, questions: [{ id, type, prompt, code?, lang?, table?, options: [4], correct: [indexes], explanation, topicTag, topicSlug | null, difficulty }] }`.
3. Raise the expected subject count in `server/db/validate-oa.js` (it checks for exactly 6 today), run `npm run oa:validate` until it prints "OA bank OK", then `npm run db:setup`. Seeding inserts or updates by id; questions removed from a file are retired (kept for old results), and attempts are never deleted.

**Admin.** Overview shows "OA attempts this week", "Auto-submitted for violations" and the hardest tests (lowest average %). A user's page has an **OA attempts** card with **Reset attempt** (deletes that attempt; logged in the activity log).

### OA API (`/api/oa`, signed-in users; starting, resuming and answering also need Premium)

| Route | Purpose |
|---|---|
| `GET /subjects` | Subjects, tests, your best %, attempts, passed, stats (`locked: true` for free users) |
| `GET /tests/:testId` | Test info, rules, topic tags and your past attempts — never the questions |
| `POST /tests/:testId/start` | Create (or return) the in-progress attempt: shuffled questions, `deadlineAt`, `serverNow` |
| `GET /attempts/:id` | Resume (auto-submits first if the deadline has passed) |
| `PUT /attempts/:id/answer` | Autosave `{ questionId, selected: ['A'], marked }` (rejected after deadline + 10 s) |
| `POST /attempts/:id/violation` | Record `{ type, details }`; returns `{ violations, maxViolations, autoSubmitted, resultUrl? }` |
| `POST /attempts/:id/submit` | Grade and finish (idempotent) |
| `GET /attempts/:id/result` · `GET /history` | Result with review and breakdown · your attempts |
| `GET /api/admin/oa/overview` · `GET /api/admin/oa/users/:id/attempts` · `POST /api/admin/oa/attempts/:id/reset` | Admin |

## Database commands

Run these from the directory containing the top-level `package.json`.

| Command | Behaviour |
|---|---|
| `npm run oa:validate` | Checks the OA question bank (6 subjects × 5 tests, counts, ids, options, answers, explanations, lesson links). `db:setup` runs the same check and stops on any problem. |
| `npm run db:setup` | Applies migrations and inserts missing built-in rows; inserts or updates the OA tests by id. Existing CMS changes and deletions are preserved. Use this for ordinary updates. |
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
