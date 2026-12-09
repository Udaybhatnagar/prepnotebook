// /premium/fix — before → after rewrites, accept/copy/regenerate, download a fixed resume (.md).
import { useEffect, useRef, useState } from 'react';
import { api, Link, navigate, notify, useApi } from '../../lib.jsx';
import { ErrorState } from '../../ui.jsx';
import { copyText, DemoNote, errorMessage, PremiumGate, PremiumTop, ROLES } from './Shared.jsx';

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Replace `before` in `text`, ignoring differences in spaces/line breaks. Returns null if not found. */
function replaceLoose(text, before, after) {
  const words = before.replace(/[“”"…]/g, ' ').trim().split(/\s+/).filter(Boolean);
  if (words.length < 2) return null;
  const re = new RegExp(words.map(escapeRe).join('\\s+'));
  return re.test(text) ? text.replace(re, after) : null;
}

/** Highlights [placeholders] for the user to fill in. */
function WithBrackets({ text }) {
  return text.split(/(\[[^\]]{1,40}\])/g).map((part, i) => (/^\[.*\]$/.test(part) ? <mark key={i}>{part}</mark> : part));
}

function buildMarkdown(fix, resume) {
  let body = resume.text;
  const unplaced = [];
  for (const f of fix.fixes.filter((x) => x.accepted)) {
    const next = f.section === 'Layout' ? null : replaceLoose(body, f.before, f.after);
    if (next === null) unplaced.push(f);
    else body = next;
  }
  const name = resume.profile?.name || resume.text.split('\n')[0];
  const lines = [
    `# ${name}`,
    '',
    '> Fill in every [bracket] with a true number, or delete it before you send this resume.',
    '',
    '## Summary',
    '',
    fix.newSummary,
    '',
  ];
  if (fix.skillsGrouped?.length) {
    lines.push('## Skills', '', ...fix.skillsGrouped.map((g) => `- **${g.group}:** ${g.items.join(', ')}`), '');
  }
  lines.push('## Resume (with your accepted fixes)', '', body.replace(/\n{2,}/g, '\n\n'), '');
  if (unplaced.length) {
    lines.push('## Accepted changes to make by hand', '', ...unplaced.map((f) => `- **${f.section} — ${f.title}:** ${f.after}`), '');
  }
  return lines.join('\n');
}

function download(filename, content) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function FixCard({ item, onAccept, onRegenerate, busy }) {
  return <article className="prem-card fx-card" aria-labelledby={`fix-${item.id}`}>
    <div className="fx-card-head">
      <span className="pchip blue">{item.section}</span>
      <h3 id={`fix-${item.id}`}>{item.title}</h3>
      {item.accepted && <span className="pchip solid-green">✓ Accepted</span>}
    </div>
    <div className="fx-ba">
      <div className="fx-box before"><div className="prem-label">Before</div><p>{item.before}</p></div>
      <div className="fx-box after" aria-live="polite"><div className="prem-label">After</div>
        <p>{busy ? 'Writing another version…' : <WithBrackets text={item.after} />}</p></div>
    </div>
    <p className="fx-why"><b>Why it’s better:</b> {item.why}</p>
    <div className="fx-buttons">
      <button type="button" className={`btn pill sm ${item.accepted ? 'outline' : 'green'}`} aria-pressed={item.accepted} onClick={onAccept} disabled={busy}>
        {item.accepted ? 'Undo accept' : '✓ Accept'}
      </button>
      <button type="button" className="btn outline pill sm" onClick={() => copyText(item.after, 'Fix copied')}>Copy</button>
      <button type="button" className="btn soft pill sm" onClick={onRegenerate} disabled={busy}>{busy ? 'Thinking…' : 'Try another version'}</button>
    </div>
  </article>;
}

function FixView({ fix, setFix }) {
  const [tab, setTab] = useState('All');
  const [regen, setRegen] = useState(null);
  const sections = [...new Set(fix.fixes.map((f) => f.section))];
  const shown = tab === 'All' ? fix.fixes : fix.fixes.filter((f) => f.section === tab);
  const accepted = fix.fixes.filter((f) => f.accepted).length;

  const patchItem = (itemId, patch) => setFix((d) => ({ ...d, fixes: d.fixes.map((f) => (f.id === itemId ? { ...f, ...patch } : f)) }));
  const accept = async (item) => {
    patchItem(item.id, { accepted: !item.accepted });
    try {
      await api.setFixItem(fix.id, item.id, !item.accepted);
    } catch (err) {
      patchItem(item.id, { accepted: item.accepted });
      notify(errorMessage(err), 'error');
    }
  };
  const regenerate = async (item) => {
    setRegen(item.id);
    try {
      patchItem(item.id, await api.regenerateFixItem(fix.id, item.id));
    } catch (err) {
      notify(errorMessage(err), 'error');
    } finally {
      setRegen(null);
    }
  };

  return <>
    <section className="prem-card prem-green fx-hero" aria-labelledby="fix-title">
      <div className="fx-hero-main">
        <div className="prem-label">{fix.fixes.length} fixes · based on your roast</div>
        <h1 id="fix-title">Same you. Stronger words.</h1>
        <p>Accept the fixes you like. We never invent experience — numbers in [brackets] are for you to fill in truthfully.</p>
        <div className="fx-progress">
          <div className="sbar thin" role="progressbar" aria-valuemin={0} aria-valuemax={fix.fixes.length} aria-valuenow={accepted} aria-label="Fixes accepted">
            <span style={{ width: `${(100 * accepted) / fix.fixes.length}%`, background: '#22c55e' }} />
          </div>
          <b>{accepted} of {fix.fixes.length} accepted</b>
        </div>
      </div>
      <div className="fx-scores" aria-label={`Score ${fix.scoreBefore} before, about ${fix.scoreAfter} after all fixes`}>
        <figure><div className="score-circle pink" style={{ '--size': '120px' }}><b>{fix.scoreBefore}</b></div><figcaption>before</figcaption></figure>
        <span aria-hidden="true" style={{ fontSize: 30 }}>→</span>
        <figure><div className="score-circle green" style={{ '--size': '150px' }}><b>{fix.scoreAfter}</b></div><figcaption>after all fixes</figcaption></figure>
      </div>
    </section>

    <div className="fx-tabs" role="group" aria-label="Filter fixes by section">
      {['All', ...sections].map((s) => <button key={s} type="button" aria-pressed={tab === s} onClick={() => setTab(s)}>
        {s} {s === 'All' ? fix.fixes.length : fix.fixes.filter((f) => f.section === s).length}
      </button>)}
    </div>

    <div className="prem-split">
      <div className="prem-stack">
        {shown.map((item) => <FixCard key={item.id} item={item} busy={regen === item.id}
          onAccept={() => accept(item)} onRegenerate={() => regenerate(item)} />)}
      </div>
      <aside className="prem-side" aria-label="Summary, skills and next step">
        <section className="prem-card prem-blue fx-summary">
          <div className="prem-label" style={{ color: 'var(--yellow)' }}>Your new summary</div>
          <p><WithBrackets text={fix.newSummary} /></p>
          <button type="button" className="btn yellow pill sm" onClick={() => copyText(fix.newSummary, 'Summary copied')}>Copy summary</button>
        </section>
        {fix.skillsGrouped?.length > 0 && <section className="prem-card">
          <h2>Skills, grouped</h2>
          <ul className="fx-skills">{fix.skillsGrouped.map((g) => <li key={g.group}><b>{g.group}:</b> {g.items.join(', ')}</li>)}</ul>
        </section>}
        <section className="prem-card prem-lemon iv-tip tilt-r">
          <h2>Next step</h2>
          <p>Practise talking about these new lines out loud.</p>
          <Link to="/premium" className="btn blue pill sm" style={{ marginTop: 14 }}>Start AI interview →</Link>
        </section>
      </aside>
    </div>
  </>;
}

function FixPage({ status, query }) {
  const target = query.id || 'latest';
  const { data, error, loading, setData, reload } = useApi(() => api.fixById(target), [target]);
  const [busy, setBusy] = useState(false);
  const [role, setRole] = useState(ROLES[0]);
  const autoRan = useRef(false);

  const generate = async (roastId) => {
    setBusy(true);
    try {
      const fix = await api.fix(roastId ? { roastId: Number(roastId) } : { role });
      setData(fix);
      if (query.id || query.roastId) navigate('/premium/fix', { replace: true });
    } catch (err) {
      notify(errorMessage(err), 'error');
    } finally {
      setBusy(false);
    }
  };

  // "Fix all of this" from a roast: build fixes for that roast unless the latest fix already uses it.
  useEffect(() => {
    if (!query.roastId || loading || error || autoRan.current || !status.hasResume) return;
    autoRan.current = true;
    if (!data || String(data.roastId) !== String(query.roastId)) generate(query.roastId);
  }, [query.roastId, loading, data, error]); // eslint-disable-line react-hooks/exhaustive-deps

  const copyAll = () => copyText(data.fixes.map((f) => `${f.section} — ${f.title}\nBefore: ${f.before}\nAfter: ${f.after}`).join('\n\n'), 'All fixes copied');
  const downloadFixed = async () => {
    if (!data.fixes.some((f) => f.accepted) && !window.confirm('You haven’t accepted any fixes yet. Download with only the new summary and skills?')) return;
    try {
      const { resume } = await api.resume(true);
      if (!resume) return notify('Upload your resume again to download a fixed copy.', 'error');
      download(`${resume.fileName.replace(/\.pdf$/i, '')}_fixed.md`, buildMarkdown(data, resume));
    } catch (err) {
      notify(errorMessage(err), 'error');
    }
  };

  return <>
    <PremiumTop title="Fix my resume" actions={data && !busy && <>
      <button type="button" className="btn outline pill" onClick={copyAll}>Copy all fixes</button>
      <button type="button" className="btn yellow pill" onClick={downloadFixed}>Download fixed resume</button>
    </>} />
    <div className="page prem">
      <DemoNote status={status} />
      {!status.hasResume ? <section className="prem-card state">
        <h2>Upload your resume first</h2>
        <p>Fixes are written from the text of your resume.</p>
        <Link to="/premium" className="btn blue pill">Upload resume</Link>
      </section>
        : busy ? <div className="rs-loading" aria-busy="true">
          <p className="msg" role="status">Rewriting your weak lines… (no made-up facts, promise)</p>
          <div className="skeleton" style={{ height: 230, borderRadius: 26 }} />
          {[0, 1].map((k) => <div key={k} className="skeleton" style={{ height: 260, borderRadius: 26 }} />)}
        </div>
          : loading && !data ? <div className="skeleton" style={{ height: 260 }} />
            : error ? <ErrorState error={error} onRetry={reload} />
              : !data ? <section className="prem-card prem-green state">
                <h2>No fixes yet</h2>
                <p>We’ll use your latest roast (or run one first) and rewrite each weak line — before → after.</p>
                <div className="fx-buttons" style={{ justifyContent: 'center', marginTop: 12 }}>
                  <label className="sr-only" htmlFor="fix-role">Role</label>
                  <select id="fix-role" className="prem-select" style={{ width: 'auto' }} value={role} onChange={(e) => setRole(e.target.value)}>
                    {ROLES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                  <button type="button" className="btn green pill" onClick={() => generate()}>Write my fixes →</button>
                </div>
              </section>
                : <FixView fix={data} setFix={setData} />}
    </div>
  </>;
}

export default function PremiumFix({ query }) {
  return <PremiumGate>{(status) => <FixPage status={status} query={query} />}</PremiumGate>;
}
