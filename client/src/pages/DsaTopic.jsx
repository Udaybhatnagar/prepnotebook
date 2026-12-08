import { useEffect, useState } from 'react';
import { Link, ExternalLink, api, useApi, saveProgress, leetcode, ytSearch } from '../lib.jsx';
import { ErrorState, Loading, TagToggles, VideoCard } from '../ui.jsx';

const FILTERS = ['All', 'Unsolved', 'Solved', 'Important', 'Need revision'];
const DIFF = [
  ['Easy', 'var(--easy)', 'var(--easy-bar)', 'Start here — warm-up'],
  ['Medium', 'var(--med)', 'var(--med-bar)', 'Most interview questions live here'],
  ['Hard', 'var(--hard)', 'var(--hard-bar)', 'For top product companies'],
];

export function ProblemRow({ p, onChange, extra }) {
  return (
    <div className="prob-row" id={p.slug}>
      <label className="prob-main">
        <input type="checkbox" checked={p.done} onChange={() => onChange({ done: !p.done })} aria-label={`Solved ${p.title}`} />
        <span style={{ minWidth: 0 }}>
          <span className={`prob-title ${p.done ? 'done' : ''}`}>{p.title}</span>
          <span className="prob-sub" style={{ display: 'block' }}>{extra}</span>
        </span>
      </label>
      <TagToggles item={p} onChange={onChange} />
      <span className="prob-links">
        <ExternalLink href={ytSearch(`${p.title} leetcode solution in Hindi`)}>▶ Hindi solution</ExternalLink>
        <ExternalLink href={leetcode(p.slug)}>LeetCode ↗</ExternalLink>
      </span>
    </div>
  );
}

export default function DsaTopic({ params }) {
  const { data: t, error, loading, setData, reload } = useApi(() => api.dsaTopic(params.topic), [params.topic]);
  const [filter, setFilter] = useState('All');
  const [all, setAll] = useState(null);
  useEffect(() => { api.dsa().then(setAll).catch(() => setAll([])); }, []);

  if (loading && !t) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const change = (p, patch) => saveProgress('problem', p.slug, patch,
    () => setData((d) => ({ ...d, problems: d.problems.map((x) => x.slug === p.slug ? { ...x, ...patch } : x) })),
    () => setData((d) => ({ ...d, problems: d.problems.map((x) => x.slug === p.slug ? p : x) })))
    .then(() => patch.done !== undefined && api.dsa().then(setAll).catch(() => {}));

  const keep = (p) => filter === 'All' || (filter === 'Unsolved' && !p.done) || (filter === 'Solved' && p.done)
    || (filter === 'Important' && p.important) || (filter === 'Need revision' && p.revision);
  const count = (d) => t.problems.filter((p) => p.difficulty === d);

  return (
    <div className="page">
      <div className="row" style={{ gap: 24 }}>
        <nav className="card tight roadmap" style={{ flex: '1 1 250px', maxWidth: 300 }} aria-label="DSA topics">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <Link to="/dsa" className="bold" style={{ color: 'var(--ink)' }}>DSA roadmap</Link>
            {all && <span className="tiny bold muted">{all.reduce((n, x) => n + x.solved, 0)} / {all.reduce((n, x) => n + x.total, 0)}</span>}
          </div>
          {(all || []).map((x, i) => (
            <Link key={x.slug} to={`/dsa/${x.slug}`} className={x.slug === t.slug ? 'current' : ''}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span style={{ flex: 1, minWidth: 0 }}>{x.name}</span>
              <span className="tiny bold muted">{x.solved}/{x.total}</span>
            </Link>
          ))}
        </nav>

        <main className="grow" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <section className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'space-between', alignItems: 'center', padding: '26px 28px' }}>
            <div style={{ flex: '1 1 360px', minWidth: 0 }}>
              <div className="crumbs"><Link to="/dsa">DSA</Link> › Topic {t.sort + 1} of {all?.length || 18}</div>
              <h1 className="page-title" style={{ margin: '6px 0 8px' }}>{t.name}</h1>
              <p className="lead" style={{ marginTop: 0 }}>{t.intro}</p>
            </div>
            <div className="stat-grid three" style={{ flex: '0 1 330px' }}>
              {DIFF.map(([d, ink]) => (
                <div key={d} className="stat" >
                  <b style={{ color: ink }}>{count(d).filter((p) => p.done).length}<small>/{count(d).length}</small></b><span style={{ color: ink }}>{d}</span>
                </div>
              ))}
            </div>
          </section>

          <section aria-label="Watch and learn">
            <div className="section-title"><h2>Step 1 · Watch and learn (Hindi)</h2><span className="small muted">Basics first, then the patterns</span></div>
            <div className="video-grid">
              {t.videos.map((v) => <VideoCard key={v.url} v={v} />)}
            </div>
          </section>

          <section className="card dark" aria-label="Key ideas">
            <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6, color: 'var(--ink)' }}>Step 2 · Understand the idea</h2>
            <p style={{ margin: '0 0 14px', color: 'var(--muted)', fontSize: 14 }}>Real-life example: {t.analogy}</p>
            <div className="idea-grid">
              {t.points.map((x) => <div key={x} className="idea">{x}</div>)}
            </div>
            {t.tips?.length > 0 && (
              <>
                <div className="eyebrow" style={{ color: 'var(--muted)', margin: '16px 0 8px' }}>Interview tips</div>
                <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.7 }}>{t.tips.map((x) => <li key={x}>{x}</li>)}</ul>
              </>
            )}
          </section>

          <section className="card" aria-label="Practice">
            <div className="card-title" style={{ marginBottom: 4 }}>
              <h2>Step 3 · Practice on LeetCode</h2>
              <div className="pills">
                {FILTERS.map((f) => (
                  <button key={f} type="button" className={`pill ${filter === f ? 'on' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
                ))}
              </div>
            </div>
            <p className="small muted" style={{ margin: 0 }}>Tick a problem when you solve it on LeetCode. Solved status is shared with the company lists.</p>
            {DIFF.map(([d, ink, line, note]) => {
              const rows = count(d).filter(keep);
              if (!rows.length) return null;
              return (
                <div key={d}>
                  <div className="prob-group-head" style={{ borderColor: line }}>
                    <b style={{ color: ink }}>{d}</b><span className="small bold muted">{note}</span>
                  </div>
                  {rows.map((p) => (
                    <ProblemRow key={p.slug} p={p} onChange={(patch) => change(p, patch)}
                      extra={<>Pattern: {p.pattern}{p.companies ? ` · Asked at ${p.companies}` : ''}</>} />
                  ))}
                </div>
              );
            })}
            {!t.problems.some(keep) && <div className="empty" style={{ marginTop: 16 }}>No problems match “{filter}” yet.</div>}
          </section>

          <div className="prevnext">
            {t.prev ? <Link to={`/dsa/${t.prev.slug}`}><span>← Previous topic</span><b>{t.prev.name}</b></Link> : <span style={{ flex: '1 1 220px' }} />}
            {t.next ? <Link className="next" to={`/dsa/${t.next.slug}`}><span>Next topic →</span><b>{t.next.name}</b></Link> : <Link className="next" to="/companies"><span>Roadmap done</span><b>Practice company lists</b></Link>}
          </div>
        </main>
      </div>
    </div>
  );
}
