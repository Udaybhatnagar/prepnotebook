import { Link, api, useApi, pct } from '../lib.jsx';
import { Bar, ErrorState, Icon, Loading, Ring } from '../ui.jsx';

export default function DsaHome() {
  const { data: topics, error, loading, reload } = useApi(() => api.dsa(), []);
  if (loading && !topics) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const sum = (k) => topics.reduce((n, t) => n + t[k], 0);
  const total = sum('total');
  const solved = sum('solved');
  const current = topics.find((t) => t.solved < t.total) || topics[0];

  return (
    <div className="page">
      <div className="row">
        <section className="card grow hero dsa-hero" style={{ flexBasis: 600 }}>
          <Ring percent={pct(solved, total)} size={150} label="solved" color="var(--accent)" />
          <div style={{ flex: '1 1 320px' }}>
            <div className="crumbs">DSA roadmap</div>
            <h1 className="page-title" style={{ margin: '6px 0 10px' }}>Data Structures & Algorithms</h1>
            <p className="lead" style={{ marginTop: 0 }}>
              {topics.length} topics in learning order. For each topic: watch the Hindi video, read the key patterns, then solve
              Easy → Medium → Hard problems on LeetCode and tag them ★ Important or ↻ Need revision.
            </p>
            <div className="stat-grid" style={{ marginTop: 16 }}>
              <div className="stat" ><b style={{ color: 'var(--easy)' }}>{sum('easySolved')}<small>/{sum('easy')}</small></b><span>Easy</span></div>
              <div className="stat" ><b style={{ color: 'var(--med)' }}>{sum('mediumSolved')}<small>/{sum('medium')}</small></b><span>Medium</span></div>
              <div className="stat" ><b style={{ color: 'var(--hard)' }}>{sum('hardSolved')}<small>/{sum('hard')}</small></b><span>Hard</span></div>
            </div>
          </div>
        </section>
        <section className="card side dsa-continue" style={{ flexBasis: 320 }}>
          <div className="eyebrow" style={{ color: 'var(--muted)' }}>Continue</div>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>{current.name}</h2>
          <p className="small" style={{ color: 'var(--muted)', margin: 0 }}>{current.solved} of {current.total} solved</p>
          <Bar value={current.solved} total={current.total} color="var(--accent)" />
          <Link to={`/dsa/${current.slug}`} className="btn">Open topic <Icon name="arrow" /></Link>
        </section>
      </div>

      <section>
        <div className="section-title"><h2>Roadmap</h2><span className="small muted">Go top to bottom — each topic builds on the last</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 380px), 1fr))', gap: 14 }}>
          {topics.map((t, i) => {
            const complete = t.total > 0 && t.solved === t.total;
            return (
              <Link key={t.slug} to={`/dsa/${t.slug}`} className="card tight dsa-step">
                <span className={`step-num ${complete ? 'done' : ''}`}>{complete ? '✓' : String(i + 1).padStart(2, '0')}</span>
                <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <b style={{ fontSize: 16 }}>{t.name}</b>
                    <span className="small bold muted">{t.solved}/{t.total}</span>
                  </span>
                  <Bar value={t.solved} total={t.total} color="var(--accent)" />
                  <span className="chips">
                    <span className="chip easy">E {t.easySolved}/{t.easy}</span>
                    <span className="chip medium">M {t.mediumSolved}/{t.medium}</span>
                    {t.hard > 0 && <span className="chip hard">H {t.hardSolved}/{t.hard}</span>}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
