// /premium/report/:id — interview report. "Download PDF" uses the browser's print dialog.
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { api, Link, navigate, useApi } from '../../lib.jsx';
import { ErrorState, Loading } from '../../ui.jsx';
import { LEVEL_LABEL, PremiumGate, PremiumTop, ScoreBar, scoreChip } from './Shared.jsx';

function Report({ iv }) {
  const r = iv.report;
  const [open, setOpen] = useState(() => new Set([r.perQuestion.reduce((low, q, i, all) => (q.score < all[low].score ? i : low), 0)]));
  const [printing, setPrinting] = useState(false);
  useEffect(() => {
    // Open every answer before the print dialog takes its snapshot.
    const before = () => flushSync(() => setPrinting(true));
    const after = () => setPrinting(false);
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => { window.removeEventListener('beforeprint', before); window.removeEventListener('afterprint', after); };
  }, []);
  const toggle = (i) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });

  return <>
    <PremiumTop title="Interview report" actions={<>
      <button type="button" className="btn outline pill" onClick={() => window.print()}>Download PDF</button>
      <Link to="/premium" className="btn blue pill">New interview →</Link>
    </>} />
    <div className="page prem">
      <div className="prem-split">
        <section className="prem-card prem-blue rp-hero" aria-labelledby="report-verdict">
          <div className="score-circle tilt" role="img" aria-label={`Score ${r.score} out of 10`}>
            <b>{r.score}</b><span>out of 10</span>
          </div>
          <div>
            <div className="prem-label">{iv.role} · {LEVEL_LABEL[iv.level]} · {r.questions} questions · {r.minutes} min</div>
            <h1 id="report-verdict">{r.verdict}</h1>
            <p>{r.summary}</p>
          </div>
        </section>
        <section className="prem-card" aria-labelledby="breakdown-title">
          <h2 id="breakdown-title" style={{ marginBottom: 16 }}>Score breakdown</h2>
          <div className="sbar-list">
            {r.breakdown.map((b) => <div className="sbar-row" key={b.skill}>
              <div><span>{b.skill}</span><span>{b.score}/10</span></div>
              <ScoreBar value={b.score} label={b.skill} />
            </div>)}
          </div>
        </section>
      </div>

      <div className="bento-2">
        <section className="prem-card rp-good"><h2>What went well</h2><ul className="rp-list">{r.strengths.map((s) => <li key={s}>{s}</li>)}</ul></section>
        <section className="prem-card rp-bad">
          <h2>Work on this next</h2>
          <ul className="rp-list">{r.improve.map((s) => <li key={s}>{s}</li>)}</ul>
          {r.suggestedLessons.length > 0 && <div className="rp-links no-print">
            {r.suggestedLessons.map((l) => <Link key={l.slug} to={`/learn/${l.sectionSlug}/${l.slug}`} className="btn outline pill sm">Read: {l.title} →</Link>)}
          </div>}
        </section>
      </div>

      <h2 className="prem-h2">Question by question</h2>
      <section className="prem-card acc">
        {r.perQuestion.map((q, i) => {
          const isOpen = printing || open.has(i);
          return <div className="acc-item" key={i}>
            <button type="button" className="acc-btn" aria-expanded={isOpen} aria-controls={`q-${i}`} onClick={() => toggle(i)}>
              <span className="qn">Q{q.n}</span>
              <span className="q">{q.question}</span>
              <span className={`pchip ${scoreChip(q.score)}`}>{q.score}/10</span>
              <span className="plus no-print" aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <div className="acc-body" id={`q-${i}`}>
              <p><b>You said:</b> <span className="muted">{q.yourAnswerShort}</span></p>
              {q.betterAnswer && <div className="better"><b>A stronger answer:</b> “{q.betterAnswer}”</div>}
            </div>}
          </div>;
        })}
      </section>
      <p className="small muted">Numbers in [brackets] are placeholders — only use them if they’re true for you.</p>
    </div>
  </>;
}

function ReportPage({ id }) {
  const { data, error, reload } = useApi(() => api.interview(id), [id]);
  useEffect(() => {
    if (data && data.status === 'active') navigate(`/premium/interview/${id}`, { replace: true });
  }, [data, id]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!data) return <Loading rows={3} />;
  if (!data.report) {
    return <div className="page prem"><section className="prem-card state">
      <h2>No report for this interview</h2>
      <p>It ended before any answers were scored.</p>
      <Link to="/premium" className="btn blue pill">Back to Premium</Link>
    </section></div>;
  }
  return <Report iv={data} />;
}

export default function PremiumReport({ params }) {
  return <PremiumGate>{() => <ReportPage id={params.id} />}</PremiumGate>;
}
