import { useEffect, useState } from 'react';
import { Link, api } from '../lib.jsx';
import { ThemeToggle } from '../theme.jsx';
import { DiffChip, Icon } from '../ui.jsx';

const FEATURES = [
  ['book', 'Simple English + Hinglish', 'Learn one idea at a time with explanations, examples and a Hinglish summary.'],
  ['message', 'Interview questions', 'Practise answering common questions out loud with sample answers from each lesson.'],
  ['play', 'Hindi video lessons', 'Watch selected explainers and playlists alongside the lessons.'],
  ['code', 'A structured DSA roadmap', 'Solve LeetCode problems by pattern and difficulty, from arrays to dynamic programming.'],
  ['cases', 'Company-wise practice', 'Focus on problems that come up often at the companies you’re applying to.'],
  ['star', 'Revision in one place', 'Save lessons, questions and problems to revisit from your dashboard.'],
];

const SYLLABUS = [
  ['DSA', 'Roadmap, Hindi videos, LeetCode practice'],
  ['AI & GenAI', 'Neural nets, transformers, LLMs, RAG, agents'],
  ['Machine Learning', 'Maths, data prep, every algorithm, evaluation, MLOps'],
  ['MERN Stack', 'MongoDB, Express, React, Node.js'],
  ['JavaScript', 'Core JS, async, browser, tricky outputs'],
  ['System Design', 'Building blocks + case studies'],
  ['OOPs', 'Pillars, SOLID, design patterns, LLD'],
  ['Python', 'Basics to decorators, generators, async'],
  ['SQL & PostgreSQL', 'Joins, window functions, indexes, transactions'],
  ['DevOps', 'Linux, Docker, CI/CD, Kubernetes, cloud'],
  ['CS Fundamentals', 'Operating systems, DBMS, computer networks'],
  ['Git & Tools', 'Git, npm, testing, HTML/CSS'],
];

const PROBLEMS = [
  ['Longest Substring Without Repeating Characters', 'Medium', true],
  ['Permutation in String', 'Medium'],
  ['Minimum Window Substring', 'Hard'],
];
const ACTIVITY = [20, 35, 15, 50, 40, 70, 30, 60, 45, 80, 55, 90, 65, 100];

function Preview() {
  return <section className="l-wrap" aria-labelledby="preview-title">
    <h2 className="l-h2" id="preview-title">A look inside.</h2>
    <div className="l-preview">
      <article className="card preview-lesson">
        <span className="preview-label"><Icon name="book" /> Sample lesson</span>
        <h3>What is a neural network?</h3>
        <p>Each layer combines the inputs it receives and passes the result to the next layer.</p>
        <div className="box hinglish">
          <span className="eyebrow">Samjho aise</span>
          <p>Jaise team mein har banda thoda kaam karke aage pass karta hai.</p>
        </div>
      </article>
      <article className="card preview-practice">
        <span className="preview-label"><Icon name="code" /> Sample practice</span>
        <h3>Sliding window</h3>
        <ul>
          {PROBLEMS.map(([title, difficulty, done]) => <li key={title}>
            <span className={`preview-check ${done ? 'done' : ''}`} aria-hidden="true">{done && '✓'}</span>
            <span className="preview-problem">{title}</span>
            <DiffChip d={difficulty} />
          </li>)}
        </ul>
      </article>
      <article className="card preview-readiness">
        <span className="preview-label"><Icon name="activity" /> Example dashboard</span>
        <h3>Interview readiness</h3>
        <strong className="huge-num">38%</strong>
        <div className="preview-bars" aria-hidden="true">
          {ACTIVITY.map((height, i) => <span key={i} style={{ height: `${height}%` }} />)}
        </div>
        <span className="small muted">9-day streak · 31 items completed this week</span>
      </article>
    </div>
  </section>;
}

export default function Landing() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.publicStats().then(setStats).catch(() => {}); }, []);
  const n = (key, fallback) => stats?.[key] ?? fallback;

  return (
    <div className="landing">
      <header className="l-header">
        <Link to="/" className="brand"><span className="brand-mark">&gt;_</span>prepnotebook</Link>
        <nav className="l-nav" aria-label="Page sections">
          <a href="#features">Features</a>
          <a href="#syllabus">Syllabus</a>
          <a href="#how">How it works</a>
        </nav>
        <div className="l-header-actions">
          <ThemeToggle />
          <Link to="/login" className="btn ghost">Log in</Link>
        </div>
      </header>

      <main>
        <section className="l-hero">
          <div className="l-hero-copy">
            <h1>Get ready for your <em>technical interview.</em></h1>
            <p>Learn in simple English and Hinglish, solve LeetCode problems by pattern, and keep track of what to revise next.</p>
            <div className="l-cta">
              <Link to="/signup" className="btn lg">Create free account <Icon name="arrow" /></Link>
              <a href="#syllabus" className="btn ghost lg">See syllabus</a>
            </div>
          </div>
          <img className="l-hero-image" src="/prep-desk.webp" alt="" width="1254" height="1254" fetchPriority="high" />
        </section>

        <section className="l-counts" aria-label="What’s inside">
          <dl>
            <div><dt>Lessons</dt><dd>{n('lessons', 190)}</dd></div>
            <div><dt>Interview questions</dt><dd>{n('questions', 380)}</dd></div>
            <div><dt>DSA problems</dt><dd>{n('problems', 269)}</dd></div>
            <div><dt>Companies</dt><dd>{n('companies', 18)}</dd></div>
          </dl>
        </section>

        <Preview />

        <section className="l-wrap" id="features">
          <h2 className="l-h2">Everything you need to practise.</h2>
          <div className="feature-grid">
            {FEATURES.map(([icon, title, text]) => (
              <article key={title} className="feature">
                <span className="feature-icon"><Icon name={icon} size={20} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="l-wrap" id="syllabus">
          <h2 className="l-h2">Explore the syllabus.</h2>
          <div className="syllabus">
            {SYLLABUS.map(([name, sub]) => (
              <Link key={name} to="/signup">
                <span className="syllabus-copy"><b>{name}</b><span>{sub}</span></span>
                <Icon name="arrow" size={19} />
              </Link>
            ))}
          </div>
        </section>

        <section className="l-wrap" id="how">
          <h2 className="l-h2">A simple daily routine.</h2>
          <ol className="how-grid">
            <li className="how"><h3>Read one lesson</h3><p>Follow the lessons in order, from beginner to advanced.</p></li>
            <li className="how"><h3>Watch and solve</h3><p>Watch a Hindi video, then solve a few problems from your current DSA topic.</p></li>
            <li className="how"><h3>Review your saved items</h3><p>Revisit anything you tagged for revision from your dashboard.</p></li>
          </ol>
        </section>

        <section className="l-wrap">
          <div className="l-final">
            <div>
              <h2>Start with your first lesson.</h2>
              <p>Create a free account to save your progress.</p>
            </div>
            <Link to="/signup" className="btn lg">Create free account <Icon name="arrow" /></Link>
          </div>
        </section>
      </main>

      <footer className="l-footer">
        <span>© PrepNotebook</span>
        <span>Videos belong to their creators · Problems link to LeetCode</span>
      </footer>
    </div>
  );
}
