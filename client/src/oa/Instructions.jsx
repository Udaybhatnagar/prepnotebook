// /oa/:subject/:number — rules, system check, agree box, "Enter full screen & start", past attempts.
import { useEffect, useState } from 'react';
import { api, Link, navigate, useApi } from '../lib.jsx';
import { ErrorState, Icon, Loading, PremiumBanner } from '../ui.jsx';
import { deviceCheck, enterFullscreen, exitFullscreen, fullscreenSupported } from './useProctor.js';
import { clock, duration, fmtDateTime, pctText, REASON_LABEL, stashStart, STATUS_LABEL, testPath } from './shared.js';
import './oa.css';

function Check({ ok, children }) {
  return <li className={ok ? 'ok' : 'bad'}><span aria-hidden="true">{ok ? '✓' : '✗'}</span>{children}<span className="sr-only">{ok ? ' (passed)' : ' (failed)'}</span></li>;
}

export default function OaInstructions({ params }) {
  const testId = `${params.subject}-${params.number}`;
  const { data: t, error, loading, reload } = useApi(() => api.oaTest(testId), [testId]);
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const [device] = useState(deviceCheck);
  const [fsOk] = useState(fullscreenSupported);
  const [now, setNow] = useState(Date.now());
  const [loadedAt, setLoadedAt] = useState(Date.now());
  useEffect(() => { setLoadedAt(Date.now()); setNow(Date.now()); }, [t]);

  useEffect(() => {
    if (!t?.inProgress) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [t?.inProgress]);

  if (loading && !t) return <Loading rows={2} />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const systemOk = fsOk && device.ok;
  const resume = t.inProgress;
  const left = resume ? new Date(resume.deadlineAt).getTime() - (new Date(resume.serverNow).getTime() + (now - loadedAt)) : 0;

  // Full screen MUST be requested first, straight from the click; only then is the attempt started.
  const start = async () => {
    setProblem(null);
    setBusy(true);
    const ok = await enterFullscreen();
    if (!ok) {
      setBusy(false);
      setProblem('Your browser didn’t allow full screen, so the test was not started. Click the button again and choose “Allow” if asked. If nothing happens, check that full screen isn’t blocked for this site (click the icon left of the address bar → Site settings), and don’t start the test from inside another app’s window or an embedded frame.');
      return;
    }
    try {
      const payload = await api.oaStart(testId);
      stashStart(payload);
      navigate(`/oa/attempt/${payload.attemptId}`);
    } catch (err) {
      await exitFullscreen();
      setBusy(false);
      if (err.code === 'ATTEMPT_IN_PROGRESS') setProblem(<>{err.message} <Link to={`/oa/attempt/${err.data.attemptId}`}>Resume it →</Link></>);
      else if (err.code === 'PREMIUM_REQUIRED') reload();
      else setProblem(err.message);
    }
  };

  return (
    <div className="page oa">
      <div className="crumbs"><Link to="/oa">OA tests</Link> › {t.subjectName} › Test {t.number}</div>
      {t.locked && <PremiumBanner>OA tests are a Premium feature — 30 timed, proctored tests for MERN, OOPs, Java, SQL, ML and AI with a topic-by-topic breakdown.</PremiumBanner>}

      <section className="oa-card oa-intro" style={{ '--sub-bg': t.bg, '--sub-fg': t.fg }}>
        <span className="oa-code" aria-hidden="true">{t.subjectCode}</span>
        <div>
          <div className="chips"><span className="chip oa-level">{t.level}</span><span className="chip">{t.subjectName}</span></div>
          <h1>Test {t.number} · {t.title}</h1>
          <p className="oa-facts">{t.questionCount} questions · {t.durationMin} min · pass {t.passPercent}% · no negative marking</p>
          <div className="chips">{t.topicTags.map((x) => <span key={x} className="chip">{x}</span>)}</div>
        </div>
      </section>

      <div className="oa-grid-2">
        <section className="oa-card">
          <h2>Rules</h2>
          <ol className="oa-rules">{t.rules.map((r) => <li key={r}>{r}</li>)}</ol>
          <div className="oa-strike">
            <b>{t.maxViolations}-strike rule</b>
            <p>Each of these counts once: leaving full screen (Esc), switching tab or window (Alt+Tab), right-click, copy/cut/paste, Ctrl/Cmd + C, V, X, A, P, S, U, F12 or developer-tools keys, Print Screen, reloading the page, or trying to leave the test. After {t.maxViolations} violations the test is submitted automatically.</p>
          </div>
        </section>

        <section className="oa-card oa-start">
          {resume ? (
            <>
              <h2>You have this test in progress</h2>
              <p>The timer kept running while you were away.</p>
              {left > 0 ? (
                <button type="button" className="btn yellow pill lg" disabled={busy || t.locked}
                  onClick={async () => { if (await enterFullscreen()) navigate(`/oa/attempt/${resume.id}`); else setProblem('Allow full screen to resume the test.'); }}>
                  {`Resume test (${clock(left)} left)`}
                </button>
              ) : (
                // The server submits it 10 s after the deadline; reloading picks that up.
                <button type="button" className="btn soft pill lg" onClick={reload}>Time is up — see your result</button>
              )}
            </>
          ) : (
            <>
              <h2>Before you start</h2>
              <ul className="oa-checks">
                <Check ok={fsOk}>Full screen is available in this browser</Check>
                <Check ok={device.ok}>{device.ok ? 'Laptop or desktop screen' : 'OA tests need a laptop or desktop'}</Check>
              </ul>
              {!fsOk && <p className="oa-warn">Your browser can’t run full screen here. Use the latest Chrome, Edge or Firefox on a laptop or desktop.</p>}
              {!device.ok && <p className="oa-warn">OA tests need a laptop or desktop (a screen at least 1024 px wide with a mouse or trackpad).</p>}
              {t.otherInProgress && (
                <p className="oa-warn">You have “{t.otherInProgress.title}” in progress. <Link to={testPath(t.otherInProgress.testId)}>Open it</Link> and finish it first.</p>
              )}
              <label className="oa-agree">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <span>I have read the rules. I understand that leaving full screen or the page is counted, and that {t.maxViolations} violations submit my test.</span>
              </label>
              <button type="button" className="btn blue pill lg oa-go" onClick={start}
                disabled={!agree || !systemOk || busy || t.locked || !!t.otherInProgress}>
                <Icon name="lock" size={18} /> {busy ? 'Starting…' : 'Enter full screen & start'}
              </button>
            </>
          )}
          {problem && <p className="oa-warn" role="alert">{problem}</p>}
        </section>
      </div>

      <section className="oa-card">
        <div className="card-title"><h2>Your past attempts</h2><Link to="/oa/history" className="small bold">All history →</Link></div>
        {t.attempts.length === 0 ? <div className="empty">You haven’t taken this test yet.</div> : (
          <div className="table-scroll">
            <table className="utable oa-table">
              <thead><tr><th>DATE</th><th>SCORE</th><th>RESULT</th><th>TIME</th><th>VIOLATIONS</th><th>HOW IT ENDED</th><th /></tr></thead>
              <tbody>
                {t.attempts.map((a) => (
                  <tr key={a.id}>
                    <td>{fmtDateTime(a.startedAt)}</td>
                    <td className="num">{a.score}/{a.maxScore} · {pctText(a.percent)}</td>
                    <td>{a.passed ? <span className="chip ok">Passed</span> : <span className="chip hard">Not passed</span>}</td>
                    <td className="num">{duration(Math.round((new Date(a.submittedAt) - new Date(a.startedAt)) / 1000))}</td>
                    <td className="num">{a.violations}</td>
                    <td className="small">{STATUS_LABEL[a.status] === 'Submitted' ? REASON_LABEL[a.reason] || 'Submitted' : STATUS_LABEL[a.status]}</td>
                    <td><Link to={`/oa/result/${a.id}`} className="small bold">Result →</Link></td>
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
