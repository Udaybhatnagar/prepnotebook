// /premium/roast — an honest list of what's weak in the resume.
import { useEffect, useState } from 'react';
import { api, Link, navigate, notify, useApi } from '../../lib.jsx';
import { ErrorState } from '../../ui.jsx';
import { DemoNote, errorMessage, PremiumGate, PremiumTop, ROLES, SPICE_LABEL } from './Shared.jsx';

const LOADING = ['Reading your resume…', 'Finding the weak spots…', 'Counting the buzzwords…', 'Checking what hiring software sees…', 'Sharpening the jokes (gently)…'];
const LEVEL_TEXT = { big: 'BIG', medium: 'MEDIUM', small: 'SMALL' };

function RoastLoading() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % LOADING.length), 1600); return () => clearInterval(t); }, []);
  return <div className="rs-loading" aria-busy="true">
    <p className="msg" role="status">{LOADING[i]}</p>
    <div className="skeleton" style={{ height: 250, borderRadius: 26 }} />
    <div className="prem-split">
      <div className="prem-stack">{[0, 1, 2].map((k) => <div key={k} className="skeleton" style={{ height: 180, borderRadius: 26 }} />)}</div>
      <div className="skeleton" style={{ height: 380, borderRadius: 26 }} />
    </div>
  </div>;
}

function RoastView({ roast }) {
  return <>
    <section className="prem-card prem-red rs-hero" aria-labelledby="roast-headline">
      <div className="score-circle red" role="img" aria-label={`Resume score ${roast.score} out of 100`}><b>{roast.score}</b><span>out of 100</span></div>
      <div className="rs-hero-main">
        <div className="prem-label">For: {roast.role} · {roast.issues.length} issues found</div>
        <h1 id="roast-headline">{roast.headline}</h1>
        <blockquote className="rs-oneliner">“{roast.oneLiner}”</blockquote>
      </div>
      <div className="rs-counts" aria-label="Issues by size">
        <span className="pchip solid-red">{roast.counts.big} big problem{roast.counts.big === 1 ? '' : 's'}</span>
        <span className="pchip solid-yellow">{roast.counts.medium} medium</span>
        <span className="pchip outline">{roast.counts.small} small</span>
      </div>
    </section>

    <div className="prem-split">
      <div className="prem-stack">
        <h2 className="prem-h2">What’s hurting you</h2>
        {roast.issues.map((x) => <article key={x.id} className="prem-card rs-issue" aria-labelledby={`issue-${x.id}`}>
          <div className="rs-issue-head"><span className={`lvl ${x.level}`}>{LEVEL_TEXT[x.level]}</span><span className="small bold muted">{x.section}</span></div>
          <h3 id={`issue-${x.id}`}>{x.title}</h3>
          <p className="rs-quote">“{x.quote}”</p>
          <p>{x.why}</p>
        </article>)}
      </div>
      <aside className="prem-side" aria-label="Checks and next step">
        <section className="prem-card">
          <h2>ATS check</h2>
          <p className="muted small" style={{ margin: '2px 0 0' }}>Can hiring software read your resume?</p>
          <ul className="check-list">
            {roast.ats.map((a) => <li key={a.check}>
              <span className={`check-dot ${a.pass ? 'pass' : 'fail'}`} aria-hidden="true">{a.pass ? '✓' : '✗'}</span>
              <span>{a.check}<span className="sr-only">{a.pass ? ' — passed' : ' — needs work'}</span></span>
            </li>)}
          </ul>
        </section>
        {roast.missingKeywords.length > 0 && <section className="prem-card">
          <h2>Missing keywords</h2>
          <p className="muted small" style={{ margin: '2px 0 0' }}>Common in {roast.role} job posts — only add what you really know.</p>
          <div className="kw">{roast.missingKeywords.map((k) => <span key={k}>+ {k}</span>)}</div>
        </section>}
        <Link to={`/premium/fix?roastId=${roast.id}`} className="rs-cta">
          <b>Fix all of this →</b>
          <span className="small bold">{Math.max(roast.issues.length, 8)}+ ready-made rewrites</span>
        </Link>
      </aside>
    </div>
  </>;
}

function RoastPage({ status, query }) {
  const { data, error, loading, reload, setData } = useApi(() => api.roastById(query.id || 'latest'), [query.id]);
  const [spice, setSpice] = useState('spicy');
  const [role, setRole] = useState(null);
  const [busy, setBusy] = useState(false);
  const currentRole = role || data?.role || ROLES[0];

  const run = async () => {
    setBusy(true);
    try {
      const r = await api.roast({ role: currentRole, spice });
      setData(r);
      if (query.id) navigate('/premium/roast', { replace: true });
    } catch (err) {
      notify(errorMessage(err), 'error');
    } finally {
      setBusy(false);
    }
  };

  const roles = ROLES.includes(currentRole) ? ROLES : [currentRole, ...ROLES];
  return <>
    <PremiumTop title="Roast my resume" actions={status.hasResume && <>
      <label htmlFor="roast-role">Role</label>
      <select id="roast-role" className="prem-select" value={currentRole} onChange={(e) => setRole(e.target.value)} disabled={busy}>
        {roles.map((r) => <option key={r}>{r}</option>)}
      </select>
      <label htmlFor="roast-level">Roast level</label>
      <select id="roast-level" className="prem-select" value={spice} onChange={(e) => setSpice(e.target.value)} disabled={busy}>
        {Object.entries(SPICE_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
      </select>
      <button type="button" className="btn outline pill" onClick={run} disabled={busy}>{busy ? 'Roasting…' : data ? 'Roast again' : 'Roast it'}</button>
    </>} />
    <div className="page prem">
      <DemoNote status={status} />
      {!status.hasResume ? <section className="prem-card state">
        <h2>Upload your resume first</h2>
        <p>The roast reads the text of your resume PDF.</p>
        <Link to="/premium" className="btn blue pill">Upload resume</Link>
      </section>
        : busy ? <RoastLoading />
          : loading && !data ? <div className="skeleton" style={{ height: 260 }} />
          : error ? <ErrorState error={error} onRetry={reload} />
            : !data ? <section className="prem-card prem-red state">
              <h2>Ready for some honest feedback?</h2>
              <p>Pick your role and roast level, then hit the button. We criticise the resume — never you.</p>
              <button type="button" className="btn dark pill lg" onClick={run}>Roast it →</button>
            </section>
              : <RoastView roast={data} />}
    </div>
  </>;
}

export default function PremiumRoast({ query }) {
  return <PremiumGate>{(status) => <RoastPage status={status} query={query} />}</PremiumGate>;
}
