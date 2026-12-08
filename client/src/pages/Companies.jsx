import { Link, api, useApi, pct } from '../lib.jsx';
import { Bar, ErrorState, Loading } from '../ui.jsx';

export default function Companies() {
  const { data: list, error, loading, reload } = useApi(() => api.companies(), []);
  if (loading && !list) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  return (
    <div className="page">
      <div>
        <h1 className="page-title">Company-wise questions</h1>
        <p className="lead">
          The most frequently asked LeetCode problems for each company, ranked by how often they’re tagged, plus how the interview loop usually works.
          Problems you solve here also count in the DSA section.
        </p>
      </div>
      <div className="grid-cards">
        {list.map((c) => (
          <Link key={c.slug} to={`/companies/${c.slug}`} className="card sec-card">
            <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="code-badge" style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)', fontFamily: 'Manrope', fontWeight: 800 }}>
                  {c.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                </span>
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 17, fontWeight: 800 }}>{c.name}</span>
                  <span className="tiny muted">Top {c.listed} of {c.totalTagged} tagged problems</span>
                </span>
              </span>
              <span className="small bold">{pct(c.solved, c.listed)}%</span>
            </span>
            <Bar value={c.solved} total={c.listed} color="var(--amber)" />
            <span className="chips">
              <span className="chip easy">Easy {c.easy}</span>
              <span className="chip medium">Medium {c.medium}</span>
              <span className="chip hard">Hard {c.hard}</span>
            </span>
            <span className="small muted">Top: {c.top}</span>
          </Link>
        ))}
      </div>
      <p className="tiny muted" style={{ margin: 0 }}>
        Source: LeetCode company tags compiled in the open-source repo liquidslr/interview-company-wise-problems (snapshot June 2025).
        Frequency is relative within each company. Some problems may need LeetCode Premium.
      </p>
    </div>
  );
}
