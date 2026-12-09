import { Link, api, useApi, pct } from '../lib.jsx';
import { Bar, COMPANY_PITCH, ErrorState, Icon, Loading, PremiumBanner } from '../ui.jsx';

const monogram = (name) => name.split(' ').map((w) => w[0]).join('').slice(0, 2);

// Free users get { slug, name, listed, locked } only — the server never sends their problem lists.
function LockedCard({ c }) {
  return (
    <Link to={`/companies/${c.slug}`} className="card sec-card is-locked" aria-label={`${c.name} (Premium)`}>
      <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="code-badge company-monogram">{monogram(c.name)}</span>
          <span style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 17, fontWeight: 800 }}>{c.name}</span>
            <span className="tiny muted">{c.listed} most-asked problems</span>
          </span>
        </span>
        <Icon name="lock" size={18} className="lock-icon" />
      </span>
      <span className="small muted">Preview a few problems free · full list in Premium</span>
    </Link>
  );
}

export default function Companies() {
  const { data: list, error, loading, reload } = useApi(() => api.companies(), []);
  if (loading && !list) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  const locked = list.some((c) => c.locked);
  return (
    <div className="page">
      <div className="dashboard-hero">
        <h1 className="page-title">Company-wise questions</h1>
        <p className="lead">
          The most frequently asked LeetCode problems for each company, ranked by how often they’re tagged, plus how the interview loop usually works.
          Problems you solve here also count in the DSA section.
        </p>
      </div>
      {locked && <PremiumBanner>{COMPANY_PITCH}</PremiumBanner>}
      <div className="grid-cards company-grid">
        {list.map((c) => c.locked ? <LockedCard key={c.slug} c={c} /> : (
          <Link key={c.slug} to={`/companies/${c.slug}`} className="card sec-card">
            <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="code-badge company-monogram">{monogram(c.name)}</span>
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
