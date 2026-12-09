// /oa/result/:id — score, reason banner, violation timeline, topic breakdown and question review.
import { useState } from 'react';
import { api, Link, useApi } from '../lib.jsx';
import { ErrorState, Loading } from '../ui.jsx';
import { VIOLATION_TEXT } from './useProctor.js';
import { clock, duration, fmtDateTime, testPath } from './shared.js';
import './oa.css';

const FILTERS = [['all', 'All'], ['wrong', 'Wrong'], ['skipped', 'Skipped'], ['marked', 'Marked']];
const BANNER = {
  auto_submitted_violations: (n) => `Auto-submitted: ${n} violations`,
  auto_submitted_time: () => 'Auto-submitted: time ran out',
};

function ScoreCircle({ r }) {
  const p = Math.round(r.percent);
  const color = r.passed ? '#22c55e' : '#ef4444';
  return (
    <div className="oa-score" style={{ background: `conic-gradient(${color} 0 ${p}%, var(--line) ${p}% 100%)` }} role="img" aria-label={`${p} percent`}>
      <div><b>{p}%</b><span>{r.passed ? 'Passed' : 'Not passed'}</span></div>
    </div>
  );
}

function Review({ q, open, onToggle }) {
  return (
    <li className={`oa-review ${q.status}`}>
      <button type="button" className="oa-review-head" aria-expanded={open} onClick={onToggle}>
        <span className="oa-review-n">{q.n}</span>
        <span className="oa-review-prompt">{q.prompt}</span>
        <span className={`chip ${q.status === 'correct' ? 'ok' : q.status === 'wrong' ? 'hard' : ''}`}>
          {q.status === 'correct' ? 'Correct' : q.status === 'wrong' ? 'Wrong' : 'Skipped'}
        </span>
        {q.marked && <span className="chip imp">★ Marked</span>}
      </button>
      {open && (
        <div className="oa-review-body">
          <p className="tiny muted">{q.topicTag}{q.type === 'multi' ? ' · select all that apply' : ''}</p>
          {q.table && (
            <div className="exam-table-wrap"><table className="exam-table">
              <thead><tr>{q.table.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>{q.table.rows.map((row, i) => <tr key={i}>{row.map((v, j) => <td key={j}>{v === null ? 'NULL' : String(v)}</td>)}</tr>)}</tbody>
            </table></div>
          )}
          {q.code && <pre className="exam-code"><code>{q.code}</code></pre>}
          <ul className="oa-review-options">
            {q.options.map((o) => {
              const correct = q.correct.includes(o.key);
              const yours = q.yours.includes(o.key);
              return (
                <li key={o.key} className={correct ? 'correct' : yours ? 'wrong' : ''}>
                  <span className="exam-letter">{o.key}</span>
                  <span className="oa-opt-text">{o.text}</span>
                  {correct && <span className="chip ok">Correct answer</span>}
                  {yours && <span className={`chip ${correct ? 'ok' : 'hard'}`}>Your answer</span>}
                </li>
              );
            })}
          </ul>
          <div className="oa-explain"><b>Why:</b> {q.explanation}</div>
          {q.lessonUrl && <Link to={q.lessonUrl} className="small bold">Revise this lesson →</Link>}
        </div>
      )}
    </li>
  );
}

export default function OaResult({ params }) {
  const { data: r, error, loading, reload } = useApi(() => api.oaResult(params.id), [params.id]);
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState({});
  if (loading && !r) return <Loading rows={3} />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const t = r.test;
  const shown = r.questions.filter((q) => filter === 'all' || (filter === 'marked' ? q.marked : q.status === filter));
  const count = { all: r.questions.length, wrong: r.counts.wrong, skipped: r.counts.skipped, marked: r.counts.marked };

  return (
    <div className="page oa">
      <div className="crumbs"><Link to="/oa">OA tests</Link> › <Link to={testPath(t.id)}>{t.subjectName} · Test {t.number}</Link> › Result</div>
      {BANNER[r.status] && <div className="oa-reason" role="status">{BANNER[r.status](r.violations.length)}</div>}
      {r.reason === 'navigation' && <div className="oa-reason soft" role="status">Submitted when you left the test page</div>}

      <section className="oa-card oa-result-head" style={{ '--sub-bg': t.bg, '--sub-fg': t.fg }}>
        <ScoreCircle r={r} />
        <div className="oa-result-copy">
          <span className="chip oa-level">{t.level}</span>
          <h1>{t.subjectName} · Test {t.number}: {t.title}</h1>
          <p className="oa-big">{r.score}/{r.maxScore} · {Math.round(r.percent)}% · {r.passed ? 'Passed' : 'Not passed'}</p>
          <p className="muted">Pass mark {t.passPercent}% · time taken {duration(r.timeTakenSec)} of {t.durationMin} min · {fmtDateTime(r.submittedAt)}</p>
          <div className="chips">
            <span className="chip ok">{r.counts.correct} correct</span>
            <span className="chip hard">{r.counts.wrong} wrong</span>
            <span className="chip">{r.counts.skipped} skipped</span>
            <span className="chip">{r.violations.length} violation{r.violations.length === 1 ? '' : 's'}</span>
          </div>
          <div className="oa-actions">
            <Link to={testPath(t.id)} className="btn outline pill">Retake</Link>
            {r.nextTest && <Link to={testPath(r.nextTest.id)} className="btn blue pill">Next test →</Link>}
            <Link to="/oa" className="btn soft pill">OA home</Link>
          </div>
        </div>
      </section>

      <div className="oa-grid-2">
        <section className="oa-card">
          <h2>By topic</h2>
          <ul className="oa-breakdown">
            {r.breakdown.map((b) => (
              <li key={b.tag}>
                <div className="oa-breakdown-head"><b>{b.tag}</b><span className="mono small">{b.correct}/{b.total} · {b.percent}%</span></div>
                <div className="bar thick"><span style={{ width: `${b.percent}%`, background: b.percent >= t.passPercent ? '#22c55e' : b.percent >= 40 ? 'var(--yellow)' : '#ef4444' }} /></div>
                {b.percent < 100 && (b.lessonUrl
                  ? <Link to={b.lessonUrl} className="small bold">Revise this lesson →</Link>
                  : b.practice && <Link to={testPath(b.practice.testId)} className="small bold">Practise {t.subjectName} Test {b.practice.number} →</Link>)}
              </li>
            ))}
          </ul>
        </section>

        <section className="oa-card">
          <h2>Violation timeline</h2>
          {r.violations.length === 0 ? <div className="empty">No violations — clean attempt.</div> : (
            <ol className="oa-timeline">
              {r.violations.map((v, i) => (
                <li key={i}>
                  <span className="mono small">{clock(v.offsetSec * 1000)}</span>
                  <span><b>Violation {i + 1}</b> — {VIOLATION_TEXT[v.type] || v.type}{v.details?.key ? ` (${v.details.key})` : ''}</span>
                </li>
              ))}
            </ol>
          )}
          <p className="tiny muted">Times are minutes:seconds after the test started.</p>
        </section>
      </div>

      <section className="oa-card">
        <div className="card-title">
          <h2>Review your answers</h2>
          <div className="tabs" role="tablist">
            {FILTERS.map(([k, label]) => (
              <button key={k} type="button" role="tab" aria-selected={filter === k} className={`tab ${filter === k ? 'on' : ''}`} onClick={() => setFilter(k)}>
                {label}<span className="count">{count[k]}</span>
              </button>
            ))}
          </div>
        </div>
        {shown.length === 0 ? <div className="empty">Nothing here.</div> : (
          <ol className="oa-review-list">
            {shown.map((q) => <Review key={q.id} q={q} open={!!open[q.id]} onToggle={() => setOpen((o) => ({ ...o, [q.id]: !o[q.id] }))} />)}
          </ol>
        )}
      </section>
    </div>
  );
}
