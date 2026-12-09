import { useEffect, useState } from 'react';
import { Link, api, useApi, saveProgress, pct } from '../lib.jsx';
import { Bar, DiffChip, ErrorState, Loading, LockedRows } from '../ui.jsx';
import { ProblemRow } from './DsaTopic.jsx';

const FILTERS = ['All', 'Unsolved', 'Recent', 'Easy', 'Medium', 'Hard', 'Important', 'Need revision'];

export default function Company({ params }) {
  const { data: c, error, loading, setData, reload } = useApi(() => api.company(params.company), [params.company]);
  const [names, setNames] = useState([]);
  const [filter, setFilter] = useState('All');
  useEffect(() => { api.companies().then(setNames).catch(() => {}); }, []);

  if (loading && !c) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const change = (p, patch) => saveProgress('problem', p.slug, patch,
    () => setData((d) => ({ ...d, problems: d.problems.map((x) => x.slug === p.slug ? { ...x, ...patch } : x) })),
    () => setData((d) => ({ ...d, problems: d.problems.map((x) => x.slug === p.slug ? p : x) })));

  const keep = (p) => ({
    All: true, Unsolved: !p.done, Recent: p.recent, Easy: p.difficulty === 'Easy', Medium: p.difficulty === 'Medium',
    Hard: p.difficulty === 'Hard', Important: p.important, 'Need revision': p.revision,
  })[filter];
  const rows = c.problems.filter(keep);
  const solved = c.problems.filter((p) => p.done).length;
  // Free users get a short preview: c.locked, c.totalProblems and only the first few problems.
  const total = c.locked ? c.totalProblems : c.problems.length;
  const hidden = Math.max(0, total - c.problems.length);

  return (
    <div className="page">
      <div className="pills" role="tablist" aria-label="Companies">
        {names.map((n) => (
          <Link key={n.slug} to={`/companies/${n.slug}`} className={`pill ${n.slug === c.slug ? 'on' : ''}`}>{n.name}</Link>
        ))}
      </div>

      <div className="row" style={{ gap: 22 }}>
        <section className="card grow" aria-label="Questions">
          <div className="crumbs"><Link to="/companies">Company wise</Link> › {c.name}</div>
          <div className="card-title" style={{ marginTop: 6 }}>
            <h1 className="page-title" style={{ fontSize: 28 }}>{c.name} · most asked</h1>
            <span className="small bold muted">{c.locked ? `Free preview · ${c.problems.length} of ${total}` : `${solved} of ${c.problems.length} solved`}</span>
          </div>
          {!c.locked && <div className="pills" style={{ marginBottom: 6 }}>
            {FILTERS.map((f) => (
              <button key={f} type="button" className={`pill ${filter === f ? 'on' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>}
          {rows.map((p) => (
            <ProblemRow key={p.slug} p={p} onChange={(patch) => change(p, patch)}
              extra={
                <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  <DiffChip d={p.difficulty} />
                  <span title={`Frequency ${p.frequency}`} className="freq"><span style={{ width: `${p.frequency}%` }} /></span>
                  {p.recent && <span className="chip new">Asked recently</span>}
                  <span>{p.topics.split(',').slice(0, 3).join(' ·')}</span>
                  {p.dsaTopic && <Link to={`/dsa/${p.dsaTopic}`} onClick={(e) => e.stopPropagation()}>Learn topic →</Link>}
                </span>
              } />
          ))}
          {!rows.length && !c.locked && <div className="empty" style={{ marginTop: 16 }}>No problems match “{filter}”.</div>}
          {c.locked && hidden > 0 && (
            <LockedRows title={`${hidden} more ${c.name} problems are in Premium`}
              text="See the full list, ranked by how often each problem comes up." />
          )}
        </section>

        <aside className="side">
          {!c.locked && <section className="card tight" aria-label="Readiness">
            <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>Your {c.name} readiness</h2>
            <Bar value={solved} total={c.problems.length} color="var(--accent)" thick />
            <div className="small bold muted" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <span>{solved} solved</span><span>{pct(solved, c.problems.length)}%</span>
            </div>
          </section>}
          <section className="card dark tight" aria-label="Interview loop">
            <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12, color: 'var(--ink)' }}>How the loop usually goes</h2>
            {c.rounds.map((r, i) => (
              <div key={r} style={{ display: 'flex', gap: 10, fontSize: 14, lineHeight: 1.45, marginBottom: 10 }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--accent)', color: 'var(--accent-ink)', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 800, flexShrink: 0 }}>{i + 1}</span>{r}
              </div>
            ))}
            <p className="tiny" style={{ color: 'var(--muted)', margin: 0 }}>Typical pattern — varies by role, level and year.</p>
          </section>
          <section className="card tight" aria-label="Also prepare">
            <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>Also prepare</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {c.also.map((a) => <div key={a} className="list-link">{a}</div>)}
            </div>
          </section>
          <p className="tiny muted" style={{ margin: 0 }}>
            Top {total} of {c.totalTagged} problems LeetCode tags for {c.name}, ranked by frequency. “Asked recently” = tagged in the last 6 months of the data snapshot (June 2025).
          </p>
        </aside>
      </div>
    </div>
  );
}
