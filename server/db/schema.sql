-- PrepNotebook schema (PostgreSQL / Neon)
-- Setup applies migrations and inserts missing built-in content.

CREATE TABLE IF NOT EXISTS sections (
  slug         TEXT PRIMARY KEY,
  name         TEXT NOT NULL,
  code         TEXT NOT NULL,
  bg           TEXT NOT NULL,
  fg           TEXT NOT NULL,
  sub          TEXT NOT NULL DEFAULT '',
  description  TEXT NOT NULL DEFAULT '',
  tracks       JSONB,
  videos       JSONB NOT NULL DEFAULT '[]',
  track_videos JSONB NOT NULL DEFAULT '{}',
  sort         INT  NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS topics (
  slug         TEXT PRIMARY KEY,
  section_slug TEXT NOT NULL REFERENCES sections(slug) ON UPDATE CASCADE ON DELETE CASCADE,
  track        TEXT,
  level        TEXT NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
  title        TEXT NOT NULL,
  summary      TEXT NOT NULL DEFAULT '',
  mins         INT  NOT NULL DEFAULT 5,
  sort         INT  NOT NULL,
  content      JSONB NOT NULL
);
CREATE INDEX IF NOT EXISTS topics_section_idx ON topics (section_slug, sort);

CREATE TABLE IF NOT EXISTS questions (
  id         TEXT PRIMARY KEY,
  topic_slug TEXT NOT NULL REFERENCES topics(slug) ON UPDATE CASCADE ON DELETE CASCADE,
  question   TEXT NOT NULL,
  answer     TEXT NOT NULL,
  sort       INT  NOT NULL
);
CREATE INDEX IF NOT EXISTS questions_topic_idx ON questions (topic_slug, sort);

CREATE TABLE IF NOT EXISTS dsa_topics (
  slug    TEXT PRIMARY KEY,
  name    TEXT NOT NULL,
  sort    INT  NOT NULL,
  intro   TEXT NOT NULL,
  analogy TEXT NOT NULL,
  points  JSONB NOT NULL DEFAULT '[]',
  tips    JSONB NOT NULL DEFAULT '[]',
  videos  JSONB NOT NULL DEFAULT '[]'
);

CREATE TABLE IF NOT EXISTS dsa_problems (
  slug       TEXT PRIMARY KEY,           -- LeetCode slug
  topic_slug TEXT NOT NULL REFERENCES dsa_topics(slug) ON DELETE CASCADE,
  title      TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  pattern    TEXT NOT NULL DEFAULT '',
  sort       INT  NOT NULL
);
CREATE INDEX IF NOT EXISTS dsa_problems_topic_idx ON dsa_problems (topic_slug, sort);

CREATE TABLE IF NOT EXISTS companies (
  slug         TEXT PRIMARY KEY,
  name         TEXT NOT NULL,
  sort         INT  NOT NULL,
  rounds       JSONB NOT NULL DEFAULT '[]',
  also         JSONB NOT NULL DEFAULT '[]',
  total_tagged INT  NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS company_problems (
  company_slug TEXT NOT NULL REFERENCES companies(slug) ON DELETE CASCADE,
  slug         TEXT NOT NULL,            -- LeetCode slug (shared progress with DSA)
  title        TEXT NOT NULL,
  difficulty   TEXT NOT NULL,
  frequency    NUMERIC NOT NULL DEFAULT 0,
  topics       TEXT NOT NULL DEFAULT '',
  recent       BOOLEAN NOT NULL DEFAULT FALSE,
  sort         INT  NOT NULL,
  PRIMARY KEY (company_slug, slug)
);

-- ---------------------------------------------------------------- accounts
CREATE TABLE IF NOT EXISTS users (
  id             SERIAL PRIMARY KEY,
  name           TEXT NOT NULL,
  email          TEXT NOT NULL UNIQUE,
  password_hash  TEXT NOT NULL,
  role           TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,                -- sha256 of the cookie value
  user_id    INT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user_idx ON sessions (user_id);

-- Version 1 stored progress for a single person. Keep it as a backup table.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = 'progress')
     AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'progress' AND column_name = 'user_id') THEN
    ALTER TABLE progress RENAME TO progress_v1_backup;
    ALTER INDEX IF EXISTS progress_pkey RENAME TO progress_v1_backup_pkey;
    ALTER INDEX IF EXISTS progress_updated_idx RENAME TO progress_v1_backup_updated_idx;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = 'activity')
     AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'activity' AND column_name = 'user_id') THEN
    ALTER TABLE activity RENAME TO activity_v1_backup;
    ALTER INDEX IF EXISTS activity_pkey RENAME TO activity_v1_backup_pkey;
  END IF;
END $$;

-- Each user's progress. item_type: topic (lesson read), question (can answer), problem (LeetCode solved)
CREATE TABLE IF NOT EXISTS progress (
  user_id    INT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_type  TEXT NOT NULL CHECK (item_type IN ('topic', 'question', 'problem')),
  item_key   TEXT NOT NULL,
  done       BOOLEAN NOT NULL DEFAULT FALSE,
  important  BOOLEAN NOT NULL DEFAULT FALSE,
  revision   BOOLEAN NOT NULL DEFAULT FALSE,
  note       TEXT NOT NULL DEFAULT '',
  done_at    TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, item_type, item_key)
);
CREATE INDEX IF NOT EXISTS progress_user_updated_idx ON progress (user_id, updated_at DESC);

-- One row per user per day: how many things they completed (streaks, weekly chart, admin stats)
CREATE TABLE IF NOT EXISTS activity (
  user_id INT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day     DATE NOT NULL,
  count   INT  NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);

-- Admin CMS, account controls, and analytics.
ALTER TABLE users ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'active'
  CHECK (status IN ('active', 'suspended'));
ALTER TABLE topics ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'published'
  CHECK (status IN ('draft', 'published'));
ALTER TABLE topics ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT now();
ALTER TABLE topics ADD COLUMN IF NOT EXISTS updated_by INT REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE sections ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT now();

-- Slug edits must preserve the section/lesson relationships and question IDs.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'topics'::regclass
             AND conname = 'topics_section_slug_fkey' AND confupdtype <> 'c') THEN
    ALTER TABLE topics DROP CONSTRAINT topics_section_slug_fkey;
    ALTER TABLE topics ADD CONSTRAINT topics_section_slug_fkey
      FOREIGN KEY (section_slug) REFERENCES sections(slug) ON UPDATE CASCADE ON DELETE CASCADE;
  END IF;
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'questions'::regclass
             AND conname = 'questions_topic_slug_fkey' AND confupdtype <> 'c') THEN
    ALTER TABLE questions DROP CONSTRAINT questions_topic_slug_fkey;
    ALTER TABLE questions ADD CONSTRAINT questions_topic_slug_fkey
      FOREIGN KEY (topic_slug) REFERENCES topics(slug) ON UPDATE CASCADE ON DELETE CASCADE;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS page_views (
  id         BIGSERIAL PRIMARY KEY,
  path       TEXT NOT NULL,
  user_id    INT REFERENCES users(id) ON DELETE SET NULL,
  visitor_id TEXT NOT NULL,
  referrer   TEXT NOT NULL DEFAULT '',
  device     TEXT NOT NULL CHECK (device IN ('mobile', 'desktop')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS page_views_created_idx ON page_views (created_at);
CREATE INDEX IF NOT EXISTS page_views_path_idx ON page_views (path);
CREATE INDEX IF NOT EXISTS page_views_user_idx ON page_views (user_id) WHERE user_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS admin_actions (
  id          BIGSERIAL PRIMARY KEY,
  admin_id    INT REFERENCES users(id) ON DELETE SET NULL,
  action      TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id   TEXT NOT NULL,
  details     JSONB NOT NULL DEFAULT '{}',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS admin_actions_admin_idx ON admin_actions (admin_id);

-- Remember CMS deletions and old slugs so setup cannot resurrect removed built-in rows.
CREATE TABLE IF NOT EXISTS content_seed_exclusions (
  item_type TEXT NOT NULL CHECK (item_type IN ('section', 'topic', 'question')),
  item_key  TEXT NOT NULL,
  PRIMARY KEY (item_type, item_key)
);
CREATE INDEX IF NOT EXISTS progress_item_idx ON progress (item_type, item_key);

-- ---------------------------------------------------------------- premium (AI interview + resume tools)
-- A user is premium when: role = 'admin', OR email is in ADMIN_EMAIL,
-- OR (is_premium AND (premium_until IS NULL OR premium_until > now())). See src/premium-access.js.
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_premium BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS premium_until TIMESTAMPTZ;
ALTER TABLE users ADD COLUMN IF NOT EXISTS premium_granted_by INT REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS premium_granted_at TIMESTAMPTZ;

-- Only the extracted text is kept; the PDF file itself is never stored.
CREATE TABLE IF NOT EXISTS resumes (
  user_id     INT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  file_name   TEXT NOT NULL,
  pages       INT  NOT NULL,
  text        TEXT NOT NULL,
  profile     JSONB NOT NULL DEFAULT '{}',
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS interviews (
  id            SERIAL PRIMARY KEY,
  user_id       INT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role          TEXT NOT NULL,
  level         TEXT NOT NULL CHECK (level IN ('easy', 'medium', 'hard')),
  mode          TEXT NOT NULL CHECK (mode IN ('text', 'voice')),
  status        TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'finished', 'abandoned')),
  plan          JSONB NOT NULL DEFAULT '[]',
  messages      JSONB NOT NULL DEFAULT '[]',
  current_index INT  NOT NULL DEFAULT 0,
  report        JSONB,
  score         NUMERIC(3,1),
  started_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at   TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS interviews_user_idx ON interviews (user_id, started_at DESC);

CREATE TABLE IF NOT EXISTS resume_reviews (
  id               SERIAL PRIMARY KEY,
  user_id          INT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind             TEXT NOT NULL CHECK (kind IN ('roast', 'fix')),
  role             TEXT NOT NULL,
  spice            TEXT CHECK (spice IN ('honest', 'spicy', 'extra')),
  result           JSONB NOT NULL,
  score            INT,
  source_review_id INT REFERENCES resume_reviews(id) ON DELETE SET NULL,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS resume_reviews_user_idx ON resume_reviews (user_id, kind, created_at DESC);

-- Daily AI limits, counted per APP_TIMEZONE day (same as the activity table).
CREATE TABLE IF NOT EXISTS ai_usage (
  user_id INT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day     DATE NOT NULL,
  kind    TEXT NOT NULL,
  count   INT  NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day, kind)
);

CREATE TABLE IF NOT EXISTS premium_requests (
  id         SERIAL PRIMARY KEY,
  user_id    INT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message    TEXT NOT NULL DEFAULT '',
  status     TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  decided_by INT REFERENCES users(id) ON DELETE SET NULL,
  decided_at TIMESTAMPTZ
);
CREATE UNIQUE INDEX IF NOT EXISTS premium_requests_one_pending ON premium_requests (user_id) WHERE status = 'pending';
CREATE INDEX IF NOT EXISTS premium_requests_status_idx ON premium_requests (status, created_at);

-- ---------------------------------------------------------------- OA (online assessment) tests — Premium
-- Content comes from server/data/oa/*.js (seeded by id; seeding never deletes attempts).
CREATE TABLE IF NOT EXISTS oa_subjects (
  slug         TEXT PRIMARY KEY,
  name         TEXT NOT NULL,
  code         TEXT NOT NULL,
  bg           TEXT NOT NULL,
  fg           TEXT NOT NULL,
  section_slug TEXT,
  sort         INT  NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS oa_tests (
  id             TEXT PRIMARY KEY,                 -- e.g. 'java-3'
  subject_slug   TEXT NOT NULL REFERENCES oa_subjects(slug) ON UPDATE CASCADE,
  number         INT  NOT NULL CHECK (number BETWEEN 1 AND 5),
  title          TEXT NOT NULL,
  level          TEXT NOT NULL,
  duration_min   INT  NOT NULL CHECK (duration_min > 0),
  pass_percent   INT  NOT NULL CHECK (pass_percent BETWEEN 1 AND 100),
  question_count INT  NOT NULL CHECK (question_count > 0),
  published      BOOLEAN NOT NULL DEFAULT TRUE,
  sort           INT  NOT NULL DEFAULT 0,
  UNIQUE (subject_slug, number)
);

CREATE TABLE IF NOT EXISTS oa_questions (
  id          TEXT PRIMARY KEY,
  test_id     TEXT NOT NULL REFERENCES oa_tests(id) ON DELETE CASCADE,
  type        TEXT NOT NULL CHECK (type IN ('single', 'multi', 'output')),
  prompt      TEXT NOT NULL,
  code        TEXT,
  lang        TEXT,
  data_table  JSONB,
  options     JSONB NOT NULL,
  correct     JSONB NOT NULL,
  explanation TEXT NOT NULL,
  topic_tag   TEXT NOT NULL,
  topic_slug  TEXT,
  difficulty  TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  sort        INT  NOT NULL DEFAULT 0
);
-- Questions removed from the data files are retired (kept so old results still show them).
ALTER TABLE oa_questions ADD COLUMN IF NOT EXISTS retired BOOLEAN NOT NULL DEFAULT FALSE;
CREATE INDEX IF NOT EXISTS oa_questions_test_idx ON oa_questions (test_id, sort);

CREATE TABLE IF NOT EXISTS oa_attempts (
  id             SERIAL PRIMARY KEY,
  user_id        INT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  test_id        TEXT NOT NULL REFERENCES oa_tests(id) ON UPDATE CASCADE,
  status         TEXT NOT NULL DEFAULT 'in_progress'
                 CHECK (status IN ('in_progress', 'submitted', 'auto_submitted_violations', 'auto_submitted_time')),
  question_order JSONB NOT NULL DEFAULT '[]',     -- [questionId] in the order shown
  option_order   JSONB NOT NULL DEFAULT '{}',     -- { questionId: [original option index for display key A, B, C, D] }
  answers        JSONB NOT NULL DEFAULT '{}',     -- { questionId: ['A', 'C'] } (display keys)
  marked         JSONB NOT NULL DEFAULT '{}',     -- { questionId: true }
  started_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  deadline_at    TIMESTAMPTZ NOT NULL,
  submitted_at   TIMESTAMPTZ,
  score          INT,
  max_score      INT,
  percent        NUMERIC(5,2),
  passed         BOOLEAN,
  violations     INT  NOT NULL DEFAULT 0,
  submit_reason  TEXT
);
-- Only ONE in-progress attempt per user at a time.
CREATE UNIQUE INDEX IF NOT EXISTS oa_attempts_one_active ON oa_attempts (user_id) WHERE status = 'in_progress';
CREATE INDEX IF NOT EXISTS oa_attempts_user_idx ON oa_attempts (user_id, started_at DESC);
CREATE INDEX IF NOT EXISTS oa_attempts_test_idx ON oa_attempts (test_id, status);

CREATE TABLE IF NOT EXISTS oa_violations (
  id         BIGSERIAL PRIMARY KEY,
  attempt_id INT  NOT NULL REFERENCES oa_attempts(id) ON DELETE CASCADE,
  type       TEXT NOT NULL CHECK (type IN ('fullscreen_exit', 'tab_switch', 'window_blur', 'right_click', 'copy_paste',
                                           'blocked_shortcut', 'devtools_shortcut', 'page_reload', 'navigation')),
  details    JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS oa_violations_attempt_idx ON oa_violations (attempt_id, created_at);
