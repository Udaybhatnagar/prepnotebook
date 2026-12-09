// /premium — hero, resume card, the three tools and history.
import { useRef, useState } from 'react';
import { api, Link, navigate, notify, useApi } from '../../lib.jsx';
import { Icon } from '../../ui.jsx';
import { ago, DemoNote, errorMessage, LEVEL_LABEL, PremiumGate, ROLES, SPICE_LABEL } from './Shared.jsx';

const MAX_BYTES = 2 * 1024 * 1024;
const speechSupported = () => typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);

function readAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).replace(/^data:[^,]*,/, ''));
    reader.onerror = () => reject(new Error('Couldn’t read that file.'));
    reader.readAsDataURL(file);
  });
}

/* ---------------------------------------------------------------- resume card */
function ResumeCard({ resume, onChange }) {
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [text, setText] = useState(null);
  const inputRef = useRef(null);

  const upload = async (file) => {
    if (!file) return;
    if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') return notify('Please choose a PDF file.', 'error');
    if (file.size > MAX_BYTES) return notify('This PDF is bigger than 2 MB. Please upload a smaller file.', 'error');
    setBusy(true);
    try {
      await api.uploadResume(file.name, await readAsBase64(file));
      notify('Resume ready ✓');
      setText(null);
      onChange();
    } catch (err) {
      notify(errorMessage(err), 'error');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };
  const remove = async () => {
    if (!window.confirm('Delete your resume text? Your past interviews and reports stay in your history.')) return;
    try {
      await api.deleteResume();
      notify('Resume deleted');
      setText(null);
      onChange();
    } catch (err) {
      notify(errorMessage(err), 'error');
    }
  };
  const toggleText = async () => {
    if (text !== null) return setText(null);
    try {
      setText((await api.resume(true)).resume?.text || '');
    } catch (err) {
      notify(errorMessage(err), 'error');
    }
  };
  // In the drop zone the input itself takes focus; next to "Replace PDF" the label button does.
  const fileInput = (focusable) => <input ref={inputRef} id="resume-file" type="file" accept="application/pdf,.pdf" className="sr-only"
    tabIndex={focusable ? 0 : -1} disabled={busy} onChange={(e) => upload(e.target.files?.[0])} />;

  const p = resume?.profile || {};
  const facts = [
    p.projects?.length ? `${p.projects.length} project${p.projects.length === 1 ? '' : 's'}` : null,
    p.experience?.length ? `${p.experience.length} internship${p.experience.length === 1 ? '' : 's'} / job${p.experience.length === 1 ? '' : 's'}` : null,
    p.education?.[0] || null,
  ].filter(Boolean);

  return <section className="prem-card ph-resume" aria-labelledby="resume-title" aria-busy={busy}>
    <div className="ph-resume-head">
      <h2 id="resume-title">Your resume</h2>
      {resume && <span className="pchip green">✓ Ready</span>}
    </div>
    {!resume ? (
      <label className={`ph-drop ${over ? 'over' : ''} ${busy ? 'busy' : ''}`} htmlFor="resume-file"
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files?.[0]); }}>
        {fileInput(true)}
        <span className="ph-pdf-icon" aria-hidden="true">PDF</span>
        <b>{busy ? 'Reading your resume…' : 'Drop your resume here'}</b>
        <span className="muted small">{busy ? 'This takes a few seconds.' : 'or click to choose a file · PDF, max 2 MB, up to 3 pages'}</span>
        {!busy && <span className="btn blue pill sm" aria-hidden="true">Choose PDF</span>}
      </label>
    ) : (
      <>
        <div className="ph-pdf">
          <span className="ph-pdf-icon" aria-hidden="true">PDF</span>
          <div style={{ minWidth: 0 }}>
            <b>{resume.fileName}</b>
            <span className="small muted">{resume.pages} page{resume.pages === 1 ? '' : 's'} · uploaded {ago(resume.uploadedAt)}</span>
          </div>
        </div>
        {p.skills?.length > 0 && <div>
          <div className="prem-label">We found</div>
          <div className="chips" style={{ marginTop: 8 }}>{p.skills.slice(0, 14).map((s) => <span key={s} className="pchip blue">{s}</span>)}</div>
        </div>}
        {facts.length > 0 && <p className="muted" style={{ margin: 0 }}>{facts.join(' · ')}</p>}
        <div className="fx-buttons">
          {fileInput(false)}
          <label htmlFor="resume-file" className="btn outline pill sm" style={{ cursor: busy ? 'progress' : 'pointer' }}
            tabIndex={0} role="button" onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current?.click(); } }}>
            {busy ? 'Uploading…' : 'Replace PDF'}
          </label>
          <button type="button" className="btn soft pill sm" onClick={toggleText} aria-expanded={text !== null}>
            {text !== null ? 'Hide extracted text' : 'View extracted text'}
          </button>
          <button type="button" className="link-strong" style={{ color: 'var(--hard)' }} onClick={remove}>Delete</button>
        </div>
        {text !== null && <pre className="box" style={{ margin: 0, maxHeight: 260, overflow: 'auto', whiteSpace: 'pre-wrap', background: 'var(--card-2)', fontSize: 13 }}>{text}</pre>}
      </>
    )}
    <p className="ph-private">Private: only used to create your interview and feedback. Delete it any time.</p>
  </section>;
}

/* ---------------------------------------------------------------- tools */
function InterviewTool({ status, hasResume }) {
  const [role, setRole] = useState(ROLES[0]);
  const [level, setLevel] = useState('medium');
  const voiceOk = speechSupported();
  const [mode, setMode] = useState(voiceOk ? 'voice' : 'text');
  const [busy, setBusy] = useState(false);
  const left = status.limits.interviews === null ? Infinity : status.limits.interviews - status.usedToday.interviews;

  const start = async () => {
    setBusy(true);
    try {
      const { id } = await api.startInterview({ role, level, mode });
      navigate(`/premium/interview/${id}`);
    } catch (err) {
      notify(errorMessage(err), 'error');
      setBusy(false);
    }
  };
  return <section className="prem-card prem-sky ph-tool" aria-labelledby="tool-interview">
    <span className="ph-tool-icon" style={{ background: 'var(--blue)' }}><Icon name="message" size={26} /></span>
    <h3 id="tool-interview">AI interview</h3>
    <p>Questions about your projects and skills, with follow-ups — like a real interviewer.</p>
    <label className="prem-field">
      <span>Role</span>
      <select className="prem-select" value={role} onChange={(e) => setRole(e.target.value)}>
        {ROLES.map((r) => <option key={r}>{r}</option>)}
      </select>
    </label>
    <div className="prem-pills" role="group" aria-label="Difficulty and answer mode">
      {Object.entries(LEVEL_LABEL).map(([k, l]) => <button key={k} type="button" className="prem-pill" aria-pressed={level === k} onClick={() => setLevel(k)}>{l}</button>)}
      <span style={{ width: 8 }} aria-hidden="true" />
      <button type="button" className="prem-pill alt" aria-pressed={mode === 'voice'} disabled={!voiceOk} onClick={() => setMode('voice')}
        title={voiceOk ? undefined : 'Voice works in Chrome and Edge'}>Voice</button>
      <button type="button" className="prem-pill alt" aria-pressed={mode === 'text'} onClick={() => setMode('text')}>Text</button>
    </div>
    {!voiceOk && <span className="ph-locked">Voice works in Chrome and Edge — use text instead.</span>}
    {!hasResume ? <span className="ph-locked">Upload your resume first.</span>
      : left <= 0 && <span className="ph-locked">You’ve used today’s interviews. Come back tomorrow!</span>}
    <button type="button" className="btn blue pill" disabled={!hasResume || busy || left <= 0} onClick={start}>
      {busy ? 'Preparing your questions…' : 'Start interview · 8 questions →'}
    </button>
  </section>;
}

function RoastTool({ hasResume, lastRoast }) {
  return <section className="prem-card prem-red ph-tool" aria-labelledby="tool-roast">
    <span className="ph-tool-icon" style={{ background: '#ef4444' }}><Icon name="flame" size={26} /></span>
    <h3 id="tool-roast">Roast my resume</h3>
    <p>An honest (and a little spicy) list of what recruiters will not like — ranked by how much it hurts.</p>
    <blockquote className="ph-quote">“{lastRoast?.headline || '‘Hardworking team player’ appears 3 times. We believe you.'}”</blockquote>
    <span className="small bold">{lastRoast ? `Last roast: ${lastRoast.score}/100 · ${lastRoast.issues} issues` : 'No roast yet'}</span>
    {hasResume ? <Link to="/premium/roast" className="btn dark pill">Roast it →</Link>
      : <><span className="ph-locked">Upload your resume first.</span><button type="button" className="btn dark pill" disabled>Roast it →</button></>}
  </section>;
}

function FixTool({ hasResume, lastFix }) {
  return <section className="prem-card prem-green ph-tool" aria-labelledby="tool-fix">
    <span className="ph-tool-icon" style={{ background: '#22c55e', color: 'var(--navy)' }}><Icon name="edit" size={26} /></span>
    <h3 id="tool-fix">Fix my resume</h3>
    <p>Every weak line rewritten — before → after — plus the keywords your target role needs.</p>
    <div className="ph-mini-fix" aria-label="Example fix">
      <s>Made an e-commerce website</s>
      <b>Built a MERN store used by [200+] users; cut load time [40%]</b>
    </div>
    <span className="small bold">{lastFix ? `${lastFix.accepted} of ${lastFix.total} fixes accepted` : 'No fixes yet'}</span>
    {hasResume ? <Link to="/premium/fix" className="btn yellow pill">See fixes →</Link>
      : <><span className="ph-locked">Upload your resume first.</span><button type="button" className="btn yellow pill" disabled>See fixes →</button></>}
  </section>;
}

/* ---------------------------------------------------------------- history */
function History({ interviews, roasts, fixes }) {
  const [all, setAll] = useState(false);
  const rows = [
    ...interviews.map((i) => ({
      key: `i${i.id}`, at: i.startedAt, type: 'Interview', chip: 'blue',
      title: `${i.role} · ${LEVEL_LABEL[i.level]} · ${i.total} questions${i.status === 'active' ? ` · Continue (${Math.min(i.currentIndex + 1, i.total)} of ${i.total})` : i.status === 'abandoned' ? ' · not finished' : ''}`,
      score: i.status === 'finished' ? `${i.score}/10` : i.status === 'active' ? 'Continue →' : '—',
      to: i.status === 'finished' ? `/premium/report/${i.id}` : i.status === 'active' ? `/premium/interview/${i.id}` : null,
    })),
    ...roasts.map((r) => ({ key: `r${r.id}`, at: r.createdAt, type: 'Roast', chip: 'red', title: `${r.role} · ${SPICE_LABEL[r.spice] || ''} · ${r.issues} issues`, score: `${r.score}/100`, to: `/premium/roast?id=${r.id}` })),
    ...fixes.map((f) => ({ key: `f${f.id}`, at: f.createdAt, type: 'Fix', chip: 'green', title: `${f.total} fixes suggested · ${f.accepted} accepted`, score: `${f.score}/100`, to: `/premium/fix?id=${f.id}` })),
  ].sort((a, b) => new Date(b.at) - new Date(a.at));
  const shown = all ? rows : rows.slice(0, 6);
  return <section className="prem-card" aria-labelledby="history-title">
    <div className="card-title">
      <h2 id="history-title">Your history</h2>
      {rows.length > 6 && <button type="button" className="link-strong" onClick={() => setAll(!all)}>{all ? 'Show less' : 'See all →'}</button>}
    </div>
    {rows.length === 0 ? <div className="empty">Nothing yet. Upload your resume and try a tool — your interviews, roasts and fixes will show up here.</div>
      : <ul className="ph-history">
        {shown.map((r) => {
          const body = <>
            <span className={`pchip ${r.chip}`}>{r.type}</span>
            <span className="title">{r.title}</span>
            <span className="score">{r.score}</span>
            <span className="when">{ago(r.at)}</span>
          </>;
          return <li key={r.key}>{r.to ? <Link to={r.to}>{body}</Link> : <div className="row">{body}</div>}</li>;
        })}
      </ul>}
  </section>;
}

/* ---------------------------------------------------------------- page */
function Home({ status, reloadStatus }) {
  const data = useApi(() => Promise.all([api.resume(), api.interviews(), api.roasts(), api.fixes()]), []);
  const [resumeRes, interviews = [], roasts = [], fixes = []] = data.data || [];
  const resume = resumeRes?.resume || null;
  const lastInterview = interviews.find((i) => i.status === 'finished');
  const lastFix = fixes[0];
  const lastRoast = roasts[0];
  const reloadAll = () => { data.reload(); reloadStatus(); };
  const lim = status.limits.interviews;
  const left = lim === null ? null : Math.max(0, lim - status.usedToday.interviews);

  return <div className="page prem">
    <DemoNote status={status} />
    <div className="prem-split">
      <section className="prem-card prem-blue ph-hero" aria-labelledby="premium-title">
        <span className="prem-tag">★ Premium</span>
        <h1 id="premium-title">Practise with your own resume.</h1>
        <p>Upload once. Get a mock interview about your real projects, an honest roast of what’s weak, and ready-to-paste fixes.</p>
        <div className="ph-stats">
          <div className="ph-stat"><b>{left === null ? '∞' : <>{left} <small>of {lim}</small></>}</b><span>interviews left today</span></div>
          <div className="ph-stat"><b>{lastInterview ? <>{lastInterview.score}<small>/10</small></> : '—'}</b><span>last interview score</span></div>
          <div className="ph-stat yellow"><b>{lastFix ? `${lastFix.scoreBefore} → ${lastFix.score}` : lastRoast ? <>{lastRoast.score}<small>/100</small></> : '—'}</b>
            <span>{lastFix ? 'resume score after fixes' : 'resume score'}</span></div>
        </div>
      </section>
      {data.data ? <ResumeCard resume={resume} onChange={reloadAll} />
        : data.error ? <section className="prem-card"><p className="muted">{data.error.message}</p><button className="btn ghost" onClick={data.reload}>Try again</button></section>
          : <div className="skeleton" style={{ minHeight: 320 }} />}
    </div>

    <h2 className="prem-h2">Pick a tool</h2>
    <div className="ph-tools">
      <InterviewTool status={status} hasResume={!!resume} />
      <RoastTool hasResume={!!resume} lastRoast={lastRoast} />
      <FixTool hasResume={!!resume} lastFix={lastFix} />
    </div>

    {data.data ? <History interviews={interviews} roasts={roasts} fixes={fixes} /> : <div className="skeleton" style={{ height: 220 }} />}
  </div>;
}

export default function PremiumHome() {
  return <PremiumGate>{(status, reload) => <Home status={status} reloadStatus={reload} />}</PremiumGate>;
}
