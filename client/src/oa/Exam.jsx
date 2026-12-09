// Distraction-free exam screen (/oa/attempt/:id). The site header and footer are hidden for this route (App.jsx).
// The server owns the deadline, grading and violation count; this page only displays them and reports events.
import { useCallback, useEffect, useRef, useState } from 'react';
import { api, navigate, notify, useLeaveGuard } from '../lib.jsx';
import { useProctor, VIOLATION_TEXT, enterFullscreen, exitFullscreen, isFullscreen } from './useProctor.js';
import { clock, takeStart } from './shared.js';
import './oa.css';

// sessionStorage flag: set while an attempt is open in this tab. If a NEW page load finds it, the page was
// reloaded or reopened mid-test → one 'page_reload' violation. (PAGE_LOAD makes React StrictMode's double mount harmless.)
const PAGE_LOAD = Math.random().toString(36).slice(2);
const FLAG = (id) => `pn-oa-open-${id}`;
const VISITED = (id) => `pn-oa-visited-${id}`;
const reloadPending = new Set();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function readJson(key, fallback) {
  try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}

function QuestionBody({ q }) {
  return <>
    <p className="exam-prompt">{q.prompt}</p>
    {q.table && (
      <div className="exam-table-wrap">
        <table className="exam-table">
          <thead><tr>{q.table.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{q.table.rows.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}>{v === null ? 'NULL' : String(v)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    )}
    {q.code && <pre className="exam-code" data-lang={q.lang || ''}><code>{q.code}</code></pre>}
  </>;
}

export default function OaExam({ params }) {
  const id = params.id;
  const [exam, setExam] = useState(null);
  const [error, setError] = useState(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [visited, setVisited] = useState({});
  const [violations, setViolations] = useState(0);
  const [warning, setWarning] = useState(null);        // { type, count, pending, offline }
  const [fsError, setFsError] = useState(false);
  const [needFullscreen, setNeedFullscreen] = useState(false);
  const [dialog, setDialog] = useState(null);           // 'submit' | 'leave'
  const [saveState, setSaveState] = useState('saved');  // saved | saving | offline
  const [closed, setClosed] = useState(false);
  const [now, setNow] = useState(Date.now());
  const offset = useRef(0);
  const finished = useRef(false);
  const pending = useRef(new Map());
  const saveTimer = useRef(null);
  const flushing = useRef(null);
  const backoff = useRef(1000);
  const toasts = useRef({});
  const lastWarning = useRef(null);

  /* ---------------------------------------------------------------- finish + navigate to the result */
  const done = useCallback(async (url) => {
    finished.current = true;
    setClosed(true);
    clearTimeout(saveTimer.current);
    sessionStorage.removeItem(FLAG(id));
    sessionStorage.removeItem(VISITED(id));
    await exitFullscreen();
    navigate(url || `/oa/result/${id}`, { replace: true, ignoreGuard: true });
  }, [id]);

  /* ---------------------------------------------------------------- autosave (debounced 300 ms, retried) */
  const flush = useCallback(() => {
    if (flushing.current) return flushing.current;
    flushing.current = (async () => {
      while (pending.current.size && !finished.current) {
        const [qid, patch] = pending.current.entries().next().value;
        pending.current.delete(qid);
        try {
          await api.oaAnswer(id, { questionId: qid, ...patch });
          backoff.current = 1000;
        } catch (err) {
          if (err.code === 'ATTEMPT_CLOSED' || err.code === 'TIME_UP') { done(); return; }
          if (err.status === 400) continue;
          pending.current.set(qid, { ...patch, ...(pending.current.get(qid) || {}) });
          setSaveState('offline');
          clearTimeout(saveTimer.current);
          saveTimer.current = setTimeout(() => flush(), backoff.current);
          backoff.current = Math.min(backoff.current * 2, 15_000);
          return;
        }
      }
      if (!pending.current.size) setSaveState('saved');
    })().finally(() => { flushing.current = null; });
    return flushing.current;
  }, [id, done]);

  const queueSave = (qid, patch) => {
    pending.current.set(qid, { ...(pending.current.get(qid) || {}), ...patch });
    setSaveState((s) => (s === 'offline' ? s : 'saving'));
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => flush(), 300);
  };

  useEffect(() => {
    const online = () => flush();
    window.addEventListener('online', online);
    return () => window.removeEventListener('online', online);
  }, [flush]);

  /* ---------------------------------------------------------------- submit */
  const submit = useCallback(async (reason) => {
    if (finished.current) return;
    finished.current = true;
    setClosed(true);
    setDialog(null);
    clearTimeout(saveTimer.current);
    // Give queued answers a few seconds to reach the server (the server accepts them for 10 s after the deadline).
    await Promise.race([(async () => { for (let i = 0; i < 3 && pending.current.size; i++) { finished.current = false; await flush(); finished.current = true; } })(), sleep(5000)]);
    finished.current = true;
    let res = null;
    for (let i = 0; i < 4 && !res; i++) {
      try { res = await api.oaSubmit(id, reason); } catch { await sleep(1000 * (i + 1)); }
    }
    done(res?.resultUrl);
  }, [id, flush, done]);

  /* ---------------------------------------------------------------- violations (counted by the server) */
  const onViolation = useCallback(async (type, details) => {
    if (finished.current) return;
    const leaving = type === 'navigation';
    if (!leaving) setWarning((w) => ({ type, count: w?.count ?? null, pending: true }));
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const r = await api.oaViolation(id, type, details);
        if (r.autoSubmitted || (r.status && r.status !== 'in_progress')) {
          finished.current = true;
          notify(r.autoSubmitted ? 'Your test was submitted automatically after 5 violations.' : 'Your test has ended.', 'error');
          done(r.resultUrl);
          return;
        }
        setViolations(r.violations);
        if (r.ignored) {
          // The server merged this with the previous event (same action) — keep whatever was showing.
          if (!leaving) setWarning(lastWarning.current && isFullscreen() ? null : lastWarning.current || { type, count: r.violations });
          return;
        }
        const next = { type, count: r.violations, max: r.maxViolations };
        if (!leaving) { lastWarning.current = next; setWarning(next); }
        return;
      } catch (err) {
        if (err.status && err.status < 500 && err.status !== 429) { if (!leaving) setWarning(null); return; }
        if (!leaving) setWarning({ type, count: null, offline: true });
        await sleep(2000 * (attempt + 1));
      }
    }
  }, [id, done]);

  const active = !!exam && !closed;
  const proctor = useProctor({ active, onViolation });

  /* ---------------------------------------------------------------- load / resume */
  useEffect(() => {
    let alive = true;
    const flag = sessionStorage.getItem(FLAG(id));
    if (flag && flag !== PAGE_LOAD) reloadPending.add(id);
    sessionStorage.setItem(FLAG(id), PAGE_LOAD);
    const cached = takeStart(id);
    (cached ? Promise.resolve(cached) : api.oaAttempt(id)).then((p) => {
      if (!alive) return;
      if (p.status !== 'in_progress') { done(p.resultUrl); return; }
      offset.current = new Date(p.serverNow).getTime() - Date.now();
      setAnswers(p.answers || {});
      setMarked(p.marked || {});
      setViolations(p.violations);
      const seen = readJson(VISITED(id), {});
      setVisited({ ...seen, [p.questions[0]?.id]: true });
      setExam(p);
      if (!isFullscreen()) setNeedFullscreen(true);
    }).catch((err) => alive && setError(err));
    return () => { alive = false; };
  }, [id, done]);

  // Report the reload once the proctor is listening.
  useEffect(() => {
    if (active && reloadPending.has(id)) {
      reloadPending.delete(id);
      proctor.report('page_reload');
    }
  }, [active, id, proctor]);

  /* ---------------------------------------------------------------- timer (server deadline + clock offset) */
  useEffect(() => {
    if (!active) return undefined;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [active]);
  const remaining = exam ? new Date(exam.deadlineAt).getTime() - (now + offset.current) : 0;
  useEffect(() => {
    if (!active) return;
    if (remaining <= 0) { submit('time'); return; }
    if (remaining <= 5 * 60_000 && remaining > 4.5 * 60_000 && !toasts.current.five) { toasts.current.five = true; notify('5 minutes left'); }
    if (remaining <= 60_000 && !toasts.current.one) { toasts.current.one = true; notify('1 minute left — your test submits at 0', 'error'); }
  }, [active, remaining, submit]);

  /* ---------------------------------------------------------------- block router navigation and the Back button */
  const guard = useCallback(() => {
    if (finished.current) return true;
    proctor.report('navigation', { via: 'router' });
    setDialog('leave');
    return false;
  }, [proctor]);
  useLeaveGuard(active ? guard : null);

  // The browser Back button: after a reload the previous history entry belongs to another document, so the router
  // never sees it. Keep one extra entry for this same URL on top; Back pops it, we show the dialog and put it back.
  useEffect(() => {
    if (!active) return undefined;
    const here = `/oa/attempt/${id}`;
    if (!window.history.state?.oaTrap) window.history.pushState({ ...window.history.state, oaTrap: true }, '', window.location.href);
    const onPop = () => {
      if (finished.current || window.location.pathname !== here || window.history.state?.oaTrap) return;
      window.history.pushState({ ...window.history.state, oaTrap: true }, '', window.location.href);
      proctor.report('navigation', { via: 'back' });
      setDialog('leave');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [active, id, proctor]);

  /* ---------------------------------------------------------------- answering */
  const questions = exam?.questions || [];
  const q = questions[index];
  const blocked = !!warning || needFullscreen || !!dialog || closed;

  const go = useCallback((i) => {
    const n = Math.max(0, Math.min(questions.length - 1, i));
    setIndex(n);
    setVisited((v) => {
      const next = { ...v, [questions[n].id]: true };
      sessionStorage.setItem(VISITED(id), JSON.stringify(next));
      return next;
    });
  }, [questions, id]);

  const choose = useCallback((key) => {
    if (!q || blocked) return;
    const cur = answers[q.id] || [];
    const next = q.type === 'multi'
      ? (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key].sort())
      : (cur[0] === key ? [] : [key]);
    setAnswers((a) => ({ ...a, [q.id]: next }));
    queueSave(q.id, { selected: next });
  }, [q, answers, blocked]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleMark = () => {
    if (!q || blocked) return;
    const next = !marked[q.id];
    setMarked((m) => ({ ...m, [q.id]: next }));
    queueSave(q.id, { marked: next });
  };

  // Keys: 1–4 or A–D choose, N next, P previous. Everything else stays blocked by the proctor.
  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => {
      if (blocked || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const k = e.key.toLowerCase();
      const opt = { 1: 'A', 2: 'B', 3: 'C', 4: 'D', a: 'A', b: 'B', c: 'C', d: 'D' }[k];
      if (opt) { e.preventDefault(); choose(opt); } else if (k === 'n') { e.preventDefault(); go(index + 1); } else if (k === 'p') { e.preventDefault(); go(index - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, blocked, choose, go, index]);

  const backToTest = async () => {
    setFsError(false);
    if (await enterFullscreen()) { setWarning(null); setNeedFullscreen(false); lastWarning.current = null; } else setFsError(true);
  };

  /* ---------------------------------------------------------------- render */
  if (error) {
    const premium = error.code === 'PREMIUM_REQUIRED';
    return <div className="exam-state">
      <div className="oa-card">
        <h1>{premium ? 'OA tests are a Premium feature' : 'Couldn’t open this test'}</h1>
        <p>{error.message}</p>
        <button type="button" className="btn yellow pill" onClick={() => navigate(premium ? '/premium/upgrade' : '/oa', { ignoreGuard: true })}>{premium ? 'Get Premium' : 'Back to OA tests'}</button>
      </div>
    </div>;
  }
  if (!exam || !q) return <div className="exam-state" aria-busy="true"><div className="skeleton" style={{ width: 'min(900px, 90vw)', height: 380 }} /></div>;

  const answered = questions.filter((x) => answers[x.id]?.length).length;
  const markedCount = questions.filter((x) => marked[x.id]).length;
  const notVisited = questions.filter((x) => !visited[x.id]).length;
  const max = exam.maxViolations;
  const mine = answers[q.id] || [];
  const last = index === questions.length - 1;
  const timeClass = remaining <= 2 * 60_000 ? 'red' : remaining <= 5 * 60_000 ? 'amber' : '';
  const violClass = violations >= 4 ? 'red' : violations >= 3 ? 'yellow' : '';

  return (
    <div className="exam" aria-hidden={blocked ? undefined : undefined}>
      <header className="exam-top">
        <div className="exam-name"><b>{exam.test.subjectName} · Test {exam.test.number}</b><span>{exam.test.title}</span></div>
        <span className={`exam-save ${saveState}`} role="status">
          {saveState === 'saved' ? 'Saved ✓' : saveState === 'saving' ? 'Saving…' : 'Offline – will retry'}
        </span>
        <span className={`exam-viol ${violClass}`} title="Leaving full screen, switching tabs, right-click, copy/paste and blocked shortcuts count">
          Violations {violations}/{max}
        </span>
        <span className={`exam-timer ${timeClass}`} role="timer" aria-label="Time left">{clock(remaining)}</span>
        <button type="button" className="btn yellow pill" disabled={closed} onClick={() => setDialog('submit')}>Submit test</button>
      </header>

      <div className="exam-body">
        <main className="exam-main">
          <div className="exam-qhead">
            <span>Question {index + 1} of {questions.length}</span>
            {q.type === 'multi' && <span className="pchip yellow">Select all that apply</span>}
            {q.type === 'output' && <span className="pchip blue">Predict the output</span>}
          </div>
          <QuestionBody q={q} />
          <div className={`exam-options ${q.type === 'multi' ? 'multi' : ''}`} role={q.type === 'multi' ? 'group' : 'radiogroup'} aria-label="Options">
            {q.options.map((o, i) => {
              const on = mine.includes(o.key);
              return (
                <button key={o.key} type="button" role={q.type === 'multi' ? 'checkbox' : 'radio'} aria-checked={on}
                  className={`exam-opt ${on ? 'on' : ''}`} onClick={() => choose(o.key)} disabled={blocked}>
                  <span className="exam-letter" aria-hidden="true">{q.type === 'multi' ? (on ? '✓' : o.key) : o.key}</span>
                  <span className="exam-opt-text">{o.text}</span>
                  <span className="sr-only">{`Option ${o.key}, key ${i + 1}`}</span>
                </button>
              );
            })}
          </div>
          <div className="exam-nav">
            <button type="button" className="btn soft pill" disabled={index === 0 || blocked} onClick={() => go(index - 1)}>← Previous</button>
            <button type="button" className={`btn pill ${marked[q.id] ? 'yellow' : 'outline'}`} disabled={blocked} onClick={toggleMark} aria-pressed={!!marked[q.id]}>
              {marked[q.id] ? '★ Marked for review' : 'Mark for review'}
            </button>
            <button type="button" className="btn blue pill" disabled={blocked} onClick={() => (last ? setDialog('submit') : go(index + 1))}>
              {last ? 'Save & finish' : 'Save & next →'}
            </button>
          </div>
          <p className="exam-keys">Keys: 1–4 or A–D choose · N next · P previous</p>
        </main>

        <aside className="exam-side" aria-label="Question palette">
          <h2>Questions</h2>
          <div className="exam-palette">
            {questions.map((x, i) => {
              const a = !!answers[x.id]?.length;
              const m = !!marked[x.id];
              const cls = [a && m ? 'answered marked' : m ? 'marked' : a ? 'answered' : visited[x.id] ? 'seen' : '', i === index ? 'current' : ''].join(' ');
              return <button key={x.id} type="button" className={`exam-pal ${cls}`} disabled={blocked} onClick={() => go(i)}
                aria-label={`Question ${i + 1}${a ? ', answered' : ''}${m ? ', marked for review' : ''}`} aria-current={i === index ? 'step' : undefined}>{i + 1}</button>;
            })}
          </div>
          <ul className="exam-legend">
            <li><i className="exam-pal" /> Not visited</li>
            <li><i className="exam-pal seen" /> Seen, not answered</li>
            <li><i className="exam-pal answered" /> Answered</li>
            <li><i className="exam-pal marked" /> Marked for review</li>
            <li><i className="exam-pal answered marked" /> Answered + marked</li>
          </ul>
          <dl className="exam-counts">
            <div><dt>Answered</dt><dd>{answered}</dd></div>
            <div><dt>Not answered</dt><dd>{questions.length - answered}</dd></div>
            <div><dt>Marked</dt><dd>{markedCount}</dd></div>
            <div><dt>Not visited</dt><dd>{notVisited}</dd></div>
          </dl>
        </aside>
      </div>

      {/* After a violation: input is blocked (the timer keeps running) until they return to full screen. */}
      {warning && !closed && (
        <div className="exam-overlay" role="alertdialog" aria-modal="true" aria-labelledby="viol-title">
          <div className="oa-card exam-modal danger">
            <span className="exam-modal-icon" aria-hidden="true">!</span>
            {warning.count === null ? (
              <h2 id="viol-title">{warning.offline ? 'Violation — reconnecting…' : 'Violation detected…'}</h2>
            ) : (
              <h2 id="viol-title">Violation {warning.count} of {max} — {VIOLATION_TEXT[warning.type]}.</h2>
            )}
            {warning.count !== null && (
              <p>{max - warning.count} more and your test is submitted automatically. The timer keeps running.</p>
            )}
            {warning.offline && <p>We couldn’t reach the server. It will be counted as soon as you’re back online.</p>}
            <button type="button" className="btn blue pill lg" onClick={backToTest}>Return to test</button>
            {fsError && <p className="exam-fs-error">Full screen was blocked. Click the button again, and if your browser asks, choose “Allow”.</p>}
          </div>
        </div>
      )}

      {needFullscreen && !warning && !closed && (
        <div className="exam-overlay" role="dialog" aria-modal="true" aria-labelledby="fs-title">
          <div className="oa-card exam-modal">
            <h2 id="fs-title">Return to full screen to continue</h2>
            <p>The test only runs in full screen. Your time is still running: {clock(remaining)} left.</p>
            <button type="button" className="btn blue pill lg" onClick={backToTest}>Enter full screen</button>
            {fsError && <p className="exam-fs-error">Full screen was blocked. Click again and allow full screen for this site.</p>}
          </div>
        </div>
      )}

      {dialog === 'submit' && !closed && (
        <div className="exam-overlay" role="dialog" aria-modal="true" aria-labelledby="submit-title">
          <div className="oa-card exam-modal">
            <h2 id="submit-title">Submit your test?</h2>
            <dl className="exam-counts big">
              <div><dt>Answered</dt><dd>{answered}</dd></div>
              <div><dt>Unanswered</dt><dd>{questions.length - answered}</dd></div>
              <div><dt>Marked for review</dt><dd>{markedCount}</dd></div>
            </dl>
            <p>You can’t change your answers after submitting.</p>
            <div className="exam-modal-buttons">
              <button type="button" className="btn soft pill" onClick={() => setDialog(null)}>Back to test</button>
              <button type="button" className="btn yellow pill" onClick={() => submit('manual')}>Submit test</button>
            </div>
          </div>
        </div>
      )}

      {dialog === 'leave' && !closed && (
        <div className="exam-overlay" role="alertdialog" aria-modal="true" aria-labelledby="leave-title">
          <div className="oa-card exam-modal danger">
            <h2 id="leave-title">Submit and leave?</h2>
            <p>Leaving the page ends your test and submits your answers. Trying to leave counts as a violation ({violations}/{max}).</p>
            <div className="exam-modal-buttons">
              <button type="button" className="btn blue pill" onClick={async () => { setDialog(null); if (!isFullscreen()) await backToTest(); }}>Stay in the test</button>
              <button type="button" className="btn dark pill" onClick={() => submit('navigation')}>Submit and leave</button>
            </div>
          </div>
        </div>
      )}

      {closed && <div className="exam-overlay"><div className="oa-card exam-modal"><h2>Submitting your test…</h2><p>Please wait.</p></div></div>}
    </div>
  );
}
