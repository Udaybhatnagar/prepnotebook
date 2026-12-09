import { Link, api, navigate, setAuth, useApi, pct } from '../lib.jsx';
import { Bar, DiffChip, ErrorState, Loading } from '../ui.jsx';
import { fmtDay, initial, timeAgo } from './Admin.jsx';

import { UserActions } from './admin/UserActions.jsx';
import { AdminLayout } from './admin/Shared.jsx';
import { PremiumCard } from './admin/PremiumCard.jsx';
import { OaAttemptsCard } from './admin/OaCards.jsx';

const DIFF_COLOR = { Easy: 'var(--easy-bar)', Medium: 'var(--med-bar)', Hard: 'var(--hard-bar)' };
const TYPE_LABEL = { topic: 'lesson', question: 'question', problem: 'problem' };

export default function AdminUser({ params, user }) {
  const { data: u, error, loading, reload } = useApi(() => api.adminUser(params.id), [params.id]);
  if (error || !u) return <AdminLayout title="admin / users">
    {error ? <ErrorState error={error} onRetry={reload} /> : loading && <Loading rows={3} />}
  </AdminLayout>;
  const max = Math.max(1, ...u.activity.map((d) => d.count));
  const active30 = u.activity.filter((d) => d.count > 0).length;

  return (
    <AdminLayout title={`admin / users / ${u.id}`}>
        <Link to="/admin/users" className="small bold">← All users</Link>
        <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center' }}>
          <span className="avatar lg">{initial(u.name)}</span>
          <div style={{ flex: '1 1 260px', minWidth: 0 }}>
            <h1 style={{ fontSize: 26, fontWeight: 800 }}>{u.name} {u.role === 'admin' && <span className="chip admin">ADMIN</span>} {u.premium && <span className="chip imp">★ PRO</span>} {u.status === 'suspended' && <span className="chip rev">Suspended</span>}</h1>
            <div className="small muted" style={{ wordBreak: 'break-all' }}>{u.email} · joined {fmtDay(u.createdAt)} · last active {timeAgo(u.lastActiveAt)}</div>
          </div>
        </div>

        <section className="card">
          <div className="card-title"><h2>Account actions</h2></div>
          <UserActions target={u} actor={user} onDone={(action) => {
            if (action === 'delete') navigate('/admin/users', { replace: true });
            else if (u.id === user.id && ['force-logout', 'temporary-password'].includes(action)) {
              setAuth({ user: null, ready: true });
              navigate('/login');
            }
            else reload();
          }} />
        </section>

        <PremiumCard key={`${u.premium}-${u.premiumUntil}`} u={u} onDone={reload} />

        <OaAttemptsCard userId={u.id} />

        <div className="bento">
          <div className="card"><div className="stat-label">Interview ready</div><div className="huge-num" style={{ fontSize: 48 }}>{u.readiness}%</div></div>
          <div className="card"><div className="stat-label">DSA solved</div><div className="big-num">{u.problems}</div></div>
          <div className="card"><div className="stat-label">Lessons read</div><div className="big-num">{u.lessons}</div><div className="stat-note">{u.questions} interview Qs ready</div></div>
          <div className="card"><div className="stat-label">Streak</div><div className="big-num">{u.streak.current}<small> days</small></div><div className="stat-note">best {u.streak.best} · {u.revision} to revise</div></div>
        </div>

        <div className="bento-2">
          <section className="card" aria-label="Progress by section">
            <div className="card-title"><h2>Lessons by section</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {u.sections.map((s) => (
                <div key={s.slug}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                    <span>{s.name}</span><span className="mono muted">{s.done}/{s.total} · {pct(s.done, s.total)}%</span>
                  </div>
                  <Bar value={s.done} total={s.total} color={s.bg} />
                </div>
              ))}
            </div>
          </section>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <section className="card" aria-label="DSA by difficulty">
              <div className="card-title"><h2>DSA by difficulty</h2></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {u.dsa.map((d) => (
                  <div key={d.difficulty} className="diff-row">
                    <span className="lbl" style={{ color: DIFF_COLOR[d.difficulty] }}>{d.difficulty}</span>
                    <Bar value={d.done} total={d.total} color={DIFF_COLOR[d.difficulty]} />
                    <span className="num">{d.done}/{d.total}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card" aria-label="Activity, last 30 days">
              <div className="card-title"><h2>Last 30 days</h2><span className="mono small muted">active {active30} days</span></div>
              <div className="signup-bars" style={{ height: 90, gap: 3 }}>
                {u.activity.map((d) => (
                  <div className="col" key={d.day} title={`${d.day}: ${d.count}`}>
                    <i className={d.count ? 'has' : ''} style={{ height: `${Math.max(3, (d.count / max) * 100)}%` }} />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <section className="card" aria-label="Recent activity">
          <div className="card-title"><h2>Recently tagged or completed</h2></div>
          {u.recent.length === 0 ? <div className="empty">No activity yet.</div> : (
            <div>
              {u.recent.map((r) => (
                <div key={r.type + r.key} className="recent-row">
                  <span className="mono tiny muted" style={{ width: 70 }}>{TYPE_LABEL[r.type]}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontWeight: 600 }}>{r.title}</b>
                    <span className="tiny muted" style={{ display: 'block' }}>{r.context}</span>
                  </span>
                  <span className="chips">
                    {r.difficulty && <DiffChip d={r.difficulty} />}
                    {r.done && <span className="chip ok">✓</span>}
                    {r.important && <span className="chip imp">★</span>}
                    {r.revision && <span className="chip rev">↻</span>}
                  </span>
                  <span className="mono tiny muted" style={{ width: 70, textAlign: 'right' }}>{timeAgo(r.updatedAt)}</span>
                </div>
              ))}
            </div>
          )}
        </section>
    </AdminLayout>
  );
}
