// /oa — hero with stats, 6 subject cards with 5 test pills each. /oa/history — table of attempts.
import { api, Link, useApi } from '../lib.jsx';
import { ErrorState, Icon, Loading, PremiumBanner } from '../ui.jsx';
import { duration, fmtDateTime, pctText, REASON_LABEL, STATUS_LABEL, testPath } from './shared.js';
import './oa.css';

const OA_PITCH = 'OA tests are a Premium feature — 30 timed, proctored online assessments for MERN, OOPs, Java, SQL, ML and AI, with a topic-by-topic breakdown.';

function TestPill({ t, locked }) {
  const state = t.passed ? 'passed' : t.attempts ? 'tried' : 'new';
  const short = t.level === 'Full mock OA' ? 'Mock OA' : t.level.split('–')[0];
  return (
    <Link to={testPath(t.id)} className={`oa-pill ${state}`} title={`${t.title} · ${t.questionCount} questions · ${t.durationMin} min`}>
      <b>{t.number}</b> {short} · {t.attempts ? <>{pctText(t.best)}{t.passed && ' ✓'}</> : 'not taken'}
      {locked && <Icon name="lock" size={13} className="lock-icon" />}
    </Link>
  );
}

export default function OaHome() {
  const { data, error, loading, reload } = useApi(api.oaSubjects, []);
  if (loading && !data) return <Loading rows={3} />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  const s = data.stats;
  return (
    <div className="page oa">
      <section className="hero-blue">
        <div className="hero-blue-copy">
          <span className="prem-tag">★ Premium</span>
          <h1>Online Assessments — test yourself like a real OA</h1>
          <p>Timed, full-screen tests with shuffled questions and a 5-strike rule, just like company online assessments. Every answer comes with an explanation and a link to the lesson.</p>
          <div className="oa-actions">
            <Link to="/oa/history" className="btn yellow pill">Your history</Link>
          </div>
        </div>
        <div className="stat-tiles">
          <div className="stat-tile"><b>{s.testsPassed}<small>/{s.totalTests}</small></b><span>tests passed</span></div>
          <div className="stat-tile"><b>{s.averageScore === null ? '—' : `${s.averageScore}%`}</b><span>average score</span></div>
          <div className="stat-tile"><b className="sm">{s.bestSubject ? s.bestSubject.name : '—'}</b><span>best subject{s.bestSubject ? ` · ${s.bestSubject.percent}%` : ''}</span></div>
          <div className="stat-tile"><b>{s.violationsThisMonth}</b><span>violations this month</span></div>
        </div>
      </section>

      {data.locked && <PremiumBanner>{OA_PITCH}</PremiumBanner>}
      {data.inProgress && (
        <div className="oa-reason soft" role="status">
          “{data.inProgress.title}” is in progress. <Link to={testPath(data.inProgress.testId)}>Resume it →</Link>
        </div>
      )}

      <div className="oa-subjects">
        {data.subjects.map((sub) => (
          <section key={sub.slug} className={`oa-subject ${sub.locked ? 'is-locked' : ''}`} style={{ '--sub-bg': sub.bg, '--sub-fg': sub.fg }}>
            <div className="oa-subject-head">
              <span className="oa-code" aria-hidden="true">{sub.code}</span>
              <div>
                <h2>{sub.name}</h2>
                <span className="small">{sub.tests.length} tests · {sub.tests.reduce((n, t) => n + t.questionCount, 0)} questions</span>
              </div>
              {sub.locked && <Icon name="lock" size={20} className="lock-icon" />}
            </div>
            <div className="oa-pills">{sub.tests.map((t) => <TestPill key={t.id} t={t} locked={sub.locked} />)}</div>
            {!sub.tests.length && <p className="small">Tests are coming soon.</p>}
          </section>
        ))}
      </div>
      <ul className="oa-legend">
        <li><i className="oa-pill passed" /> Passed</li>
        <li><i className="oa-pill tried" /> Attempted, not passed</li>
        <li><i className="oa-pill new" /> Not taken</li>
      </ul>
    </div>
  );
}

export function OaHistory() {
  const { data, error, loading, reload } = useApi(api.oaHistory, []);
  if (loading && !data) return <Loading rows={2} />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  return (
    <div className="page oa">
      <div className="crumbs"><Link to="/oa">OA tests</Link> › History</div>
      <h1 className="page-title">Your OA history</h1>
      <section className="oa-card" style={{ padding: 0 }}>
        {data.length === 0 ? <div style={{ padding: 18 }}><div className="empty">No attempts yet. <Link to="/oa">Pick a test →</Link></div></div> : (
          <div className="table-scroll">
            <table className="utable oa-table">
              <thead><tr><th>TEST</th><th>DATE</th><th>SCORE</th><th>RESULT</th><th>TIME</th><th>VIOLATIONS</th><th>HOW IT ENDED</th></tr></thead>
              <tbody>
                {data.map((a) => (
                  <tr key={a.id}>
                    <td>
                      {a.status === 'in_progress'
                        ? <Link to={testPath(a.testId)}><b>{a.subjectName} · Test {a.number}</b></Link>
                        : <Link to={`/oa/result/${a.id}`}><b>{a.subjectName} · Test {a.number}</b></Link>}
                      <span className="tiny muted" style={{ display: 'block' }}>{a.title}</span>
                    </td>
                    <td className="small">{fmtDateTime(a.startedAt)}</td>
                    <td className="num">{a.status === 'in_progress' ? '—' : `${a.score}/${a.maxScore} · ${pctText(a.percent)}`}</td>
                    <td>{a.status === 'in_progress' ? <span className="chip">In progress</span> : a.passed ? <span className="chip ok">Passed</span> : <span className="chip hard">Not passed</span>}</td>
                    <td className="num">{duration(a.timeTakenSec)}</td>
                    <td className="num">{a.violations}</td>
                    <td className="small">{a.status === 'submitted' ? REASON_LABEL[a.reason] || 'Submitted' : STATUS_LABEL[a.status]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
