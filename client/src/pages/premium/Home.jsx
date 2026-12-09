// /premium — page header, stats strip, then two columns: tools (left) and resume + recent activity (right).
import { useRef, useState } from 'react';
import { api, Link, navigate, notify, useApi } from '../../lib.jsx';
import { Icon } from '../../ui.jsx';
import { ago, DemoNote, errorMessage, LEVEL_LABEL, PremiumGate, ROLES, SPICE_LABEL } from './Shared.jsx';

const MAX_BYTES = 2 * 1024 * 1024;
const SKILLS_SHOWN = 10;
const speechSupported = () => typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
const fmtDate = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

function readAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).replace(/^data:[^,]*,/, ''));
    reader.onerror = () => reject(new Error('Couldn’t read that file.'));
    reader.readAsDataURL(file);
  });
}

/* ---------------------------------------------------------------- resume card (right column) */
function ResumeCard({ resume, onChange }) {
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [text, setText] = useState(null);
  const [allSkills, setAllSkills] = useState(false);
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
  const skills = p.skills || [];
  const facts = [
    p.projects?.length ? `${p.projects.length} project${p.projects.length === 1 ? '' : 's'}` : null,
    p.experience?.length ? `${p.experience.length} internship${p.experience.length === 1 ? '' : 's'} / job${p.experience.length === 1 ? '' : 's'}` : null,
    p.education?.[0] || null,
  ].filter(Boolean);

  return <section id="resume" className="prem-card ph-card ph-resume" aria-labelledby="resume-title" aria-busy={busy}>
    {!resume ? (
      <label className={`ph-drop ${over ? 'over' : ''} ${busy ? 'busy' : ''}`} htmlFor="resume-file"
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files?.[0]); }}>
        {fileInput(true)}
        <span className="ph-pdf-icon" aria-hidden="true">PDF</span>
        <b>{busy ? 'Reading your resume…' : 'Drop your resume here'}</b>
        <span className="muted small">{busy ? 'This takes a few seconds.' : 'or click to choose · PDF, max 2 MB, up to 3 pages'}</span>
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
        {skills.length > 0 && <div>
          <div className="prem-label">Skills we found</div>
          <div className="chips ph-skills">
            {(allSkills ? skills : skills.slice(0, SKILLS_SHOWN)).map((s) => <span key={s} className="pchip blue">{s}</span>)}
            {skills.length > SKILLS_SHOWN && <button type="button" className="pchip outline ph-more" onClick={() => setAllSkills(!allSkills)} aria-expanded={allSkills}>
              {allSkills ? 'Show less' : `+${skills.length - SKILLS_SHOWN} more`}
            </button>}
          </div>
        </div>}
        {facts.length > 0 && <p className="ph-facts">{facts.join(' · ')}</p>}
        <div className="ph-resume-actions">
          {fileInput(false)}
          <label htmlFor="resume-file" className="btn outline pill sm" style={{ cursor: busy ? 'progress' : 'pointer' }}
            tabIndex={0} role="button" onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current?.click(); } }}>
            {busy ? 'Uploading…' : 'Replace PDF'}
          </label>
          <button type="button" className="btn soft pill sm" onClick={toggleText} aria-expanded={text !== null}>
            {text !== null ? 'Hide text' : 'View text'}
          </button>
          <button type="button" className="link-strong ph-delete" onClick={remove}>Delete</button>
        </div>
        {text !== null && <pre className="ph-text">{text}</pre>}
      </>
    )}
    <p className="ph-private">Private: only used for your interviews and feedback. Delete it any time.</p>
  </section>;
}

/* ---------------------------------------------------------------- tools (left column) */
function ToolHead({ icon, color, ink = '#fff', title, id, children }) {
  return <div className="ph-tool-head">
    <span className="ph-tool-icon" style={{ background: color, color: ink }}><Icon name={icon} size={24} /></span>
    <div>
      <h3 id={id}>{title}</h3>
      <p>{children}</p>
    </div>
  </div>;
}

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
  const note = !hasResume ? 'Upload your resume first.'
    : left <= 0 ? 'You’ve used today’s interviews. Come back tomorrow!'
      : !voiceOk ? 'Voice works in Chrome and Edge — text mode is on.' : null;

  return <section className="prem-card prem-sky ph-tool ph-interview" aria-labelledby="tool-interview">
    <div className="ph-interview-info">
      <ToolHead icon="message" color="var(--blue)" title="AI interview" id="tool-interview">
        Questions about your projects and skills, with follow-ups — like a real interviewer.
      </ToolHead>
      <ul className="ph-points">
        <li>8 questions planned from your resume</li>
        <li>Answer by voice or by typing</li>
        <li>Scored report with better answers</li>
      </ul>
    </div>
    <div className="ph-interview-form">
      <label className="prem-field">
        <span>Role</span>
        <select className="prem-select" value={role} onChange={(e) => setRole(e.target.value)}>
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>
      <div className="ph-form-row">
        <div className="prem-field">
          <span id="lvl-label">Difficulty</span>
          <div className="prem-pills" role="group" aria-labelledby="lvl-label">
            {Object.entries(LEVEL_LABEL).map(([k, l]) => <button key={k} type="button" className="prem-pill" aria-pressed={level === k} onClick={() => setLevel(k)}>{l}</button>)}
          </div>
        </div>
        <div className="prem-field">
          <span id="mode-label">Answer by</span>
          <div className="prem-pills" role="group" aria-labelledby="mode-label">
            <button type="button" className="prem-pill alt" aria-pressed={mode === 'voice'} disabled={!voiceOk} onClick={() => setMode('voice')}
              title={voiceOk ? undefined : 'Voice works in Chrome and Edge'}>Voice</button>
            <button type="button" className="prem-pill alt" aria-pressed={mode === 'text'} onClick={() => setMode('text')}>Text</button>
          </div>
        </div>
      </div>
      <button type="button" className="btn blue pill ph-go" disabled={!hasResume || busy || left <= 0} onClick={start}>
        {busy ? 'Preparing your questions…' : 'Start interview →'}
      </button>
      {note && <span className="ph-note">{note}</span>}
    </div>
  </section>;
}

function RoastTool({ hasResume, lastRoast }) {
  return <section className="prem-card ph-tool ph-small-tool" aria-labelledby="tool-roast">
    <ToolHead icon="flame" color="#ef4444" title="Roast my resume" id="tool-roast">
      An honest list of what recruiters won’t like, ranked by how much it hurts.
    </ToolHead>
    <blockquote className="ph-quote">“{lastRoast?.headline || '‘Hardworking team player’ appears 3 times. We believe you.'}”</blockquote>
    <div className="ph-tool-foot">
      <span className="ph-meta">{lastRoast ? <>Last roast <b>{lastRoast.score}/100</b> · {lastRoast.issues} issues</> : 'No roast yet'}</span>
      {hasResume ? <Link to="/premium/roast" className="btn dark pill sm">Roast it →</Link>
        : <button type="button" className="btn dark pill sm" disabled>Roast it →</button>}
    </div>
  </section>;
}

function FixTool({ hasResume, lastFix }) {
  return <section className="prem-card ph-tool ph-small-tool" aria-labelledby="tool-fix">
    <ToolHead icon="edit" color="#22c55e" ink="var(--navy)" title="Fix my resume" id="tool-fix">
      Every weak line rewritten — before → after — plus the keywords your role needs.
    </ToolHead>
    <div className="ph-mini-fix" aria-label="Example fix">
      <s>Made an e-commerce website</s>
      <b>Built a MERN store used by [200+] users; cut load time [40%]</b>
    </div>
    <div className="ph-tool-foot">
      <span className="ph-meta">{lastFix ? <><b>{lastFix.accepted} of {lastFix.total}</b> fixes accepted</> : 'No fixes yet'}</span>
      {hasResume ? <Link to="/premium/fix" className="btn yellow pill sm">See fixes →</Link>
        : <button type="button" className="btn yellow pill sm" disabled>See fixes →</button>}
    </div>
  </section>;
}

/* ---------------------------------------------------------------- recent activity (right column) */
function Activity({ interviews, roasts, fixes }) {
  const [all, setAll] = useState(false);
  const rows = [
    ...interviews.map((i) => ({
      key: `i${i.id}`, at: i.startedAt, type: 'Interview', chip: 'blue', title: i.role,
      meta: i.status === 'active' ? `In progress · ${Math.min(i.currentIndex + 1, i.total)} of ${i.total}` : i.status === 'abandoned' ? 'Not finished' : `${LEVEL_LABEL[i.level]} · ${i.total} questions`,
      score: i.status === 'finished' ? `${i.score}/10` : i.status === 'active' ? 'Continue →' : '—',
      to: i.status === 'finished' ? `/premium/report/${i.id}` : i.status === 'active' ? `/premium/interview/${i.id}` : null,
    })),
    ...roasts.map((r) => ({ key: `r${r.id}`, at: r.createdAt, type: 'Roast', chip: 'red', title: r.role, meta: `${SPICE_LABEL[r.spice] || 'Roast'} · ${r.issues} issues`, score: `${r.score}/100`, to: `/premium/roast?id=${r.id}` })),
    ...fixes.map((f) => ({ key: `f${f.id}`, at: f.createdAt, type: 'Fix', chip: 'green', title: `${f.total} fixes suggested`, meta: `${f.accepted} accepted`, score: `${f.score}/100`, to: `/premium/fix?id=${f.id}` })),
  ].sort((a, b) => new Date(b.at) - new Date(a.at));
  const shown = all ? rows : rows.slice(0, 5);

  return <section className="prem-card ph-card" aria-labelledby="activity-title">
    {rows.length === 0 ? <p className="ph-empty">Your interviews, roasts and fixes will show up here.</p>
      : <ul className="ph-activity">
        {shown.map((r) => {
          const body = <>
            <span className={`pchip ${r.chip}`}>{r.type}</span>
            <span className="ph-act-main"><b>{r.title}</b><span>{r.meta} · {ago(r.at)}</span></span>
            <span className="ph-act-score">{r.score}</span>
          </>;
          return <li key={r.key}>{r.to ? <Link to={r.to}>{body}</Link> : <div className="ph-act-row">{body}</div>}</li>;
        })}
      </ul>}
    {rows.length > 5 && <button type="button" className="link-strong ph-see-all" onClick={() => setAll(!all)}>{all ? 'Show less' : `See all ${rows.length} →`}</button>}
  </section>;
}

/* ---------------------------------------------------------------- page */
function Stat({ label, value, sub, tone }) {
  return <div className={`ph-stat ${tone || ''}`}>
    <span className="ph-stat-label">{label}</span>
    <b>{value}</b>
    {sub && <span className="ph-stat-sub">{sub}</span>}
  </div>;
}

function Home({ status, reloadStatus }) {
  const data = useApi(() => Promise.all([api.resume(), api.interviews(), api.roasts(), api.fixes()]), []);
  const [resumeRes, interviews = [], roasts = [], fixes = []] = data.data || [];
  const resume = resumeRes?.resume || null;
  const finished = interviews.filter((i) => i.status === 'finished');
  const lastInterview = finished[0];
  const lastFix = fixes[0];
  const lastRoast = roasts[0];
  const reloadAll = () => { data.reload(); reloadStatus(); };
  const lim = status.limits.interviews;
  const left = lim === null ? null : Math.max(0, lim - status.usedToday.interviews);
  const plan = status.isAdmin ? 'Always premium (admin)' : status.until ? `Premium until ${fmtDate(status.until)}` : 'Premium · no end date';
  const ready = !!data.data;

  return <div className="page prem ph">
    <DemoNote status={status} />

    <header className="ph-header">
      <div>
        <span className="prem-tag">★ Premium</span>
        <h1>Practise with your own resume.</h1>
        <p>Upload once. Get a mock interview about your real projects, an honest roast of what’s weak, and ready-to-paste fixes.</p>
      </div>
      <span className="pchip outline ph-plan">{plan}</span>
    </header>

    <div className="ph-stats" aria-label="Your numbers">
      <Stat label="Interviews left today" value={left === null ? '∞' : <>{left}<small> of {lim}</small></>} />
      <Stat label="Last interview" value={lastInterview ? <>{lastInterview.score}<small>/10</small></> : '—'} sub={lastInterview ? ago(lastInterview.startedAt) : 'None yet'} />
      <Stat label="Resume score" tone="yellow"
        value={lastFix ? <>{lastFix.scoreBefore} → {lastFix.score}</> : lastRoast ? <>{lastRoast.score}<small>/100</small></> : '—'}
        sub={lastFix ? 'after fixes' : lastRoast ? 'from your last roast' : 'Roast your resume to see it'} />
      <Stat label="Practice done" value={finished.length} sub={`interview${finished.length === 1 ? '' : 's'} · ${roasts.length} roast${roasts.length === 1 ? '' : 's'}`} />
    </div>

    <div className="ph-layout">
      <div className="ph-main">
        <h2 className="ph-section">Practice tools</h2>
        {ready && !resume && <div className="ph-callout" role="note">
          <span><b>Start here:</b> upload your resume — it unlocks all three tools.</span>
          <label htmlFor="resume-file" className="btn blue pill sm">Upload PDF</label>
        </div>}
        <InterviewTool status={status} hasResume={!!resume} />
        <div className="ph-pair">
          <RoastTool hasResume={!!resume} lastRoast={lastRoast} />
          <FixTool hasResume={!!resume} lastFix={lastFix} />
        </div>
      </div>

      <aside className="ph-side" aria-label="Your resume and activity">
        <div className="ph-group ph-resume-group">
          <div className="ph-section-head">
            <h2 className="ph-section" id="resume-title">Your resume</h2>
            {resume && <span className="pchip green">✓ Ready</span>}
          </div>
          {ready ? <ResumeCard resume={resume} onChange={reloadAll} />
            : data.error ? <section className="prem-card ph-card"><p className="muted">{data.error.message}</p><button className="btn ghost" onClick={data.reload}>Try again</button></section>
              : <div className="skeleton" style={{ minHeight: 300 }} />}
        </div>
        <div className="ph-group">
          <h2 className="ph-section" id="activity-title">Recent activity</h2>
          {ready ? <Activity interviews={interviews} roasts={roasts} fixes={fixes} /> : <div className="skeleton" style={{ minHeight: 200 }} />}
        </div>
      </aside>
    </div>
  </div>;
}

export default function PremiumHome() {
  return <PremiumGate>{(status, reload) => <Home status={status} reloadStatus={reload} />}</PremiumGate>;
}
