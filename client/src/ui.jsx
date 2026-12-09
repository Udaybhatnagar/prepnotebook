import { useState } from 'react';
import { Link, ExternalLink, pct } from './lib.jsx';

/* ------------------------------------------------------------------ icons */
const paths = {
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
  moon: <path d="M20.5 15A8.5 8.5 0 0 1 9 3.5 8.5 8.5 0 1 0 20.5 15Z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m5 12 4 4L19 6" />,
  list: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></>,
  edit: <path d="M13.5 5.5l5 5M4 20l4.8-1 11-11a2.5 2.5 0 0 0-3.5-3.5l-11 11L4 20z" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  message: <path d="M20 5H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3v4l5-4h8a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2" /></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2" /></>,
  cases: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V4h8v3M3 12a20 20 0 0 0 18 0" /></>,
  activity: <path d="M3 19h18M6 15v-4m6 4V5m6 10V8" />,

  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>,
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /></>,
  code: <><path d="M8 8l-4 4 4 4" /><path d="M16 8l4 4-4 4" /></>,
  refresh: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></>,
  star: <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z" />,
  ext: <><path d="M14 4h6v6" /><path d="M20 4l-9 9" /><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></>,
  flame: <path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5" />,
};

export function Icon({ name, size = 16, className = '', ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...rest}>
      {paths[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ basics */
export function BrandMark() {
  return <img className="brand-mark" src="/favicon.svg" alt="" width="48" height="48" />;
}

export function Brand({ to = '/', className = '' }) {
  return <Link to={to} className={`brand ${className}`}><BrandMark /> <span>PrepNotebook</span></Link>;
}

export function Bar({ value, total, color, thick }) {
  const w = total ? Math.min(100, (100 * value) / total) : 0;
  return <div className={`bar ${thick ? 'thick' : ''}`}><span style={{ width: `${w}%`, background: color }} /></div>;
}

export function Ring({ percent, size = 150, label = 'done', color = 'var(--accent)' }) {
  const inner = size - 32;
  return (
    <div className="ring" style={{ width: size, height: size, background: `conic-gradient(${color} 0 ${percent}%, var(--line) ${percent}% 100%)` }}
      role="img" aria-label={`${percent}% ${label}`}>
      <div className="ring-inner" style={{ width: inner, height: inner }}>
        <span style={{ fontSize: size > 120 ? 32 : 18, fontWeight: 800, letterSpacing: '-0.02em' }}>{percent}%</span>
        <span className="tiny muted bold">{label}</span>
      </div>
    </div>
  );
}

export function CodeBadge({ code, bg, large }) {
  return <span className={`code-badge ${large ? 'lg' : ''}`} style={{ '--section-color': bg }}>{code}</span>;
}

export const LevelChip = ({ level }) => <span className={`chip ${String(level).toLowerCase()}`}>{level}</span>;
export const DiffChip = ({ d }) => <span className={`chip ${String(d).toLowerCase()}`}>{d}</span>;

export function Loading({ rows = 3 }) {
  return (
    <div className="page" aria-busy="true">
      <div className="skeleton" style={{ height: 150 }} />
      {Array.from({ length: rows }).map((_, i) => <div key={i} className="skeleton" style={{ height: 90 }} />)}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="page">
      <div className="card state">
        <h2>Couldn’t load this page</h2>
        <p>{error?.message || 'Something went wrong.'}</p>
        {onRetry && <button className="btn" onClick={onRetry}>Try again</button>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ tag toggles */
export function TagToggles({ item, onChange, showDone, doneLabel = 'Solved' }) {
  return (
    <span className="chips">
      {showDone && (
        <button type="button" className={`toggle ok ${item.done ? 'on' : ''}`} aria-pressed={item.done}
          onClick={() => onChange({ done: !item.done })}>✓ {doneLabel}</button>
      )}
      <button type="button" className={`toggle imp ${item.important ? 'on' : ''}`} aria-pressed={item.important}
        onClick={() => onChange({ important: !item.important })}>★ Important</button>
      <button type="button" className={`toggle rev ${item.revision ? 'on' : ''}`} aria-pressed={item.revision}
        onClick={() => onChange({ revision: !item.revision })}>↻ Need revision</button>
    </span>
  );
}

/* ------------------------------------------------------------------ videos */
export function VideoCard({ v }) {
  const [playing, setPlaying] = useState(false);
  if (v.type === 'search') return <VideoSearch href={v.url} title={v.title.replace(/^Search: /, '')} />;
  const base = v.type === 'playlist'
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${v.id}`
    : `https://www.youtube-nocookie.com/embed/${v.id}`;
  const src = base + (base.includes('?') ? '&' : '?') + 'autoplay=1&rel=0';
  const thumb = v.type === 'video' ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : null;
  return (
    <div className="video-card">
      <div className="video-frame">
        {playing ? (
          <iframe src={src} title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" className="video-thumb" onClick={() => setPlaying(true)}
            style={thumb ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.35)), url(${thumb})` } : undefined}
            aria-label={`Play ${v.title}`}>
            <span className="label">{v.type === 'playlist' ? 'PLAYLIST · HINDI' : 'VIDEO · HINDI'}</span>
            <span className="play"><Icon name="play" size={20} style={{ color: '#DC2626' }} /></span>
          </button>
        )}
      </div>
      <div className="video-meta">
        <b>{v.title}</b>
        <span>{v.channel}</span>
        {v.note && <span>{v.note}</span>}
        <ExternalLink href={v.url} className="small bold" style={{ marginTop: 4 }}>Open on YouTube ↗</ExternalLink>
      </div>
    </div>
  );
}

export function VideoSearch({ href, title }) {
  return (
    <ExternalLink href={href} className="video-search">
      <span className="yt"><Icon name="play" size={12} style={{ color: '#fff' }} /></span>
      <span style={{ flex: 1 }}>{title}<span className="tiny muted" style={{ display: 'block', fontWeight: 600 }}>YouTube search ↗</span></span>
    </ExternalLink>
  );
}

/* ------------------------------------------------------------------ cards */
export function SectionCard({ s }) {
  return (
    <Link to={`/learn/${s.slug}`} className="card sec-card" style={{ '--section-color': s.bg }}>
      <span className="sec-card-head">
        <CodeBadge code={s.code} bg={s.bg} />
        <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <span style={{ fontSize: 16, fontWeight: 800 }}>{s.name}</span>
          <span className="small muted">{s.sub}</span>
        </span>
        <Icon name="arrow" className="sec-card-arrow" />
      </span>
      <span className="chips">
        <span className="chip beginner">Beginner {s.beginner}</span>
        <span className="chip intermediate">Inter {s.intermediate}</span>
        <span className="chip advanced">Adv {s.advanced}</span>
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span className="tiny bold muted" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>{s.done}/{s.topics} lessons · {s.questions} interview Qs</span>
          <span className="mono" style={{ color: 'var(--ink)' }}>{pct(s.done, s.topics)}%</span>
        </span>
        <Bar value={s.done} total={s.topics} color="var(--ink)" />
      </span>
    </Link>
  );
}

export function DsaCard({ dsa }) {
  const total = dsa.reduce((n, t) => n + t.total, 0);
  const solved = dsa.reduce((n, t) => n + t.solved, 0);
  const sum = (k) => dsa.reduce((n, t) => n + t[k], 0);
  return (
    <Link to="/dsa" className="card sec-card" style={{ '--tile-color': 'var(--peach)' }}>
      <span className="sec-card-head">
        <CodeBadge code="DS" bg="#FDBA74" />
        <span style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 16, fontWeight: 800 }}>DSA</span>
          <span className="small muted">{dsa.length} topics · Hindi videos · LeetCode practice</span>
        </span>
        <Icon name="arrow" className="sec-card-arrow" />
      </span>
      <span className="chips">
        <span className="chip easy">Easy {sum('easy')}</span>
        <span className="chip medium">Medium {sum('medium')}</span>
        <span className="chip hard">Hard {sum('hard')}</span>
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span className="tiny bold muted" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>{solved}/{total} problems solved</span>
          <span style={{ color: 'var(--ink)' }}>{pct(solved, total)}%</span>
        </span>
        <Bar value={solved} total={total} color="var(--ink)" />
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ premium locks */
export const UPGRADE_PATH = '/premium/upgrade';
export const COMPANY_PITCH = 'Company-wise practice is a Premium feature — see the most-asked problems for 18 companies, ranked by how often they come up.';

export function PremiumChip({ className = '' }) {
  return <span className={`chip prem-chip ${className}`}>★ Premium</span>;
}

/** Yellow banner with a "Get Premium" button (links to the existing upgrade page). */
export function PremiumBanner({ children, cta = 'Get Premium' }) {
  return (
    <div className="lock-banner" role="note">
      <span className="lock-banner-icon"><Icon name="lock" size={20} /></span>
      <p>{children}</p>
      <Link to={UPGRADE_PATH} className="btn dark pill">{cta}</Link>
    </div>
  );
}

/** Blurred fake rows (never real data) under a centred "more in Premium" card. */
export function LockedRows({ title, text, rows = 4 }) {
  return (
    <div className="locked-block">
      <div className="locked-rows" aria-hidden="true">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="locked-row">
            <span className="locked-box" />
            <span className="locked-lines"><i style={{ width: `${62 - i * 9}%` }} /><i style={{ width: `${34 + i * 6}%` }} /></span>
            <span className="locked-pill" />
          </div>
        ))}
      </div>
      <div className="locked-card">
        <span className="lock-badge"><Icon name="lock" size={22} /></span>
        <h3>{title}</h3>
        {text && <p>{text}</p>}
        <Link to={UPGRADE_PATH} className="btn yellow pill">Get Premium</Link>
      </div>
    </div>
  );
}

export function EmptyState({ children }) {
  return <div className="empty">{children}</div>;
}
