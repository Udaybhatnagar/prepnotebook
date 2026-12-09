import { useEffect, useState } from 'react';
import { adminCsvUrl, api, Link, navigate, pct, useApi } from '../lib.jsx';
import { Bar, ErrorState, Icon, Loading } from '../ui.jsx';
import { AdminLayout } from './admin/Shared.jsx';
import { UserActions } from './admin/UserActions.jsx';
import { PremiumRequests } from './admin/PremiumCard.jsx';
import { HardestTests, OaKpis, useOaOverview } from './admin/OaCards.jsx';

export function timeAgo(iso) {
  if (!iso) return '—';
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}
export const fmtDay = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
export const initial = (name) => (name || '?').trim()[0].toUpperCase();

const SORTS = [
  ['active', 'Last active'],
  ['newest', 'Newest'],
  ['oldest', 'Oldest'],
  ['readiness', 'Most ready'],
  ['problems', 'Most DSA solved'],
  ['premium', 'Premium first'],
  ['name', 'Name A–Z'],
];

function Kpi({ label, value, note, accent }) {
  return (
    <div className="card">
      <div className="stat-label">{label}</div>
      <div className="big-num" style={{ color: accent ? 'var(--accent)' : undefined }}>{value}</div>
      {note && <div className="stat-note">{note}</div>}
    </div>
  );
}

function useDebounced(value, ms) {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
}

function UsersTable({ actor, onChange }) {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('active');
  const [premiumOnly, setPremiumOnly] = useState(false);
  const dq = useDebounced(q, 250);
  const { data: users, error, loading, reload } = useApi(() => api.adminUsers(dq, sort, premiumOnly), [dq, sort, premiumOnly]);
  const header = (key, label) => (
    <th scope="col">
      {key ? <button type="button" className={sort === key ? 'on' : ''} onClick={() => setSort(key)}>{label}{sort === key ? ' ↓' : ''}</button> : label}
    </th>
  );
  return (
    <section className="card" style={{ padding: 0 }} aria-label="Registered users">
      <div className="toolbar">
        <h2 style={{ fontSize: 17, fontWeight: 800 }}>Registered users {users && <span className="mono small muted">({users.length})</span>}</h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div className="search-box" style={{ width: 260 }}>
            <Icon name="search" />
            <label htmlFor="user-search" className="sr-only">Search users</label>
            <input id="user-search" type="search" placeholder="Search name or email" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <button type="button" className={`toggle imp ${premiumOnly ? 'on' : ''}`} aria-pressed={premiumOnly} onClick={() => setPremiumOnly(!premiumOnly)}>★ Premium only</button>
          <a href={adminCsvUrl} className="btn ghost">Export CSV</a>
          <label className="sr-only" htmlFor="user-sort">Sort users</label>
          <select id="user-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORTS.map(([k, l]) => <option key={k} value={k}>Sort: {l}</option>)}
          </select>
        </div>
      </div>
      {error ? <div style={{ padding: 18 }}><p className="muted">{error.message}</p><button className="btn ghost" onClick={reload}>Try again</button></div>
        : loading && !users ? <div style={{ padding: 18 }}><div className="skeleton" style={{ height: 200 }} /></div>
          : users.length === 0 ? <div style={{ padding: 18 }}><div className="empty">{q ? 'No users match that search.' : 'No one has registered yet. Share the site link!'}</div></div>
            : (
              <div className="table-scroll">
                <table className="utable">
                  <thead>
                    <tr>
                      {header('name', 'USER')}
                      {header('newest', 'JOINED')}
                      {header('active', 'LAST ACTIVE')}
                      {header('readiness', 'READY')}
                      {header('problems', 'DSA')}
                      {header(null, 'LESSONS')}
                      {header(null, 'QS')}
                      {header(null, 'STREAK')}
                      {header(null, 'ACTIONS')}
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="click" tabIndex={0} onClick={() => navigate(`/admin/users/${u.id}`)}
                        onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/admin/users/${u.id}`); }}>
                        <td>
                          <span className="uname">
                            <span className="avatar">{initial(u.name)}</span>
                            <span><b>{u.name} {u.role === 'admin' && <span className="chip admin" style={{ marginLeft: 4, padding: '1px 6px', fontSize: 10 }}>ADMIN</span>}{u.premium && <span className="chip imp" title={u.alwaysPremium ? 'Always premium (admin)' : u.premiumUntil ? `Premium until ${fmtDay(u.premiumUntil)}` : 'Premium · no end date'} style={{ marginLeft: 4, padding: '1px 6px', fontSize: 10 }}>★ PRO</span>}</b><span>{u.email} {u.status === 'suspended' && <span className="chip rev">Suspended</span>}</span></span>
                          </span>
                        </td>
                        <td className="muted small">{fmtDay(u.createdAt)}</td>
                        <td className="muted small">{timeAgo(u.lastActiveAt)}</td>
                        <td><span className="ready-cell"><Bar value={u.readiness} total={100} /><span className="num">{u.readiness}%</span></span></td>
                        <td className="num">{u.problems}</td>
                        <td className="num">{u.lessons}</td>
                        <td className="num">{u.questions}</td>
                        <td className="num">{u.streak ? `${u.streak}🔥` : '0'}</td>
                        <td onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                          <UserActions target={u} actor={actor} menu onDone={() => { reload(); onChange(); }} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
    </section>
  );
}

function ActivityLog({ state }) {
  const { data, error, loading, reload } = state;
  return <section className="card">
    <div className="card-title"><h2>Activity log</h2><button type="button" className="btn ghost" onClick={reload}>Refresh</button></div>
    {error ? <ErrorState error={error} onRetry={reload} /> : loading && !data ? <Loading rows={2} />
      : !data.length ? <div className="empty">No admin actions yet.</div>
        : <ul className="admin-list">
          {data.map((entry) => <li key={entry.id}>
            <span><b>{entry.action.replaceAll('-', ' ')}</b> · {entry.targetType} · {entry.details.email || entry.targetId}
              <span className="small muted"> by {entry.details.actorEmail || 'an administrator'}</span>
            </span>
            <time className="small muted" dateTime={entry.createdAt} title={new Date(entry.createdAt).toLocaleString()}>{timeAgo(entry.createdAt)}</time>
          </li>)}
        </ul>}
  </section>;
}

export function AdminUsers({ user }) {
  const activity = useApi(api.adminActivity, []);
  return <AdminLayout title="admin / users">
    <h1>Users</h1>
    <UsersTable actor={user} onChange={activity.reload} />
    <ActivityLog state={activity} />
  </AdminLayout>;
}

function DaysChart({ title, values, compact }) {
  const max = Math.max(1, ...values.map((value) => value.count));
  return <section className="card" aria-label={title}>
    <div className="card-title"><h2>{title}</h2><span className="mono small muted">{values.reduce((total, day) => total + day.count, 0)} total</span></div>
    <div className={`signup-bars ${compact ? 'admin-views-bars' : ''}`}>
      {values.map((value, i) => <div className="col" key={value.day} title={`${value.label}: ${value.count}`}>
        {(!compact || i % 5 === 0) && <b>{value.count || ''}</b>}
        <i className={value.count ? 'has' : ''} style={{ height: `${Math.max(3, (value.count / max) * 87)}%` }} />
        <span>{!compact || i % 5 === 0 ? value.label.split(' ')[0] : '\u00a0'}</span>
      </div>)}
    </div>
  </section>;
}

function Ranking({ title, rows, item }) {
  return <section className="card">
    <div className="card-title"><h2>{title}</h2></div>
    {rows.length ? <ul className="admin-list">{rows.map((row) => <li key={row.slug || row.path}>
      <span>{item(row)}</span><span className="mono">{row.count}</span>
    </li>)}</ul> : <div className="empty">No activity in this range.</div>}
  </section>;
}

export default function Admin() {
  const [days, setDays] = useState(30);
  const { data: o, error, loading, reload } = useApi(() => api.adminOverview(days), [days]);
  const oa = useOaOverview();
  const a = o?.analytics;
  const devices = Object.fromEntries((a?.devices || []).map(({ device, count }) => [device, count]));
  const totalDevices = (devices.mobile || 0) + (devices.desktop || 0);
  return <AdminLayout title="admin / overview">
    <div className="dash-head">
      <h1>Overview &amp; Views</h1>
      <div className="admin-buttons">
        <div className="field">
          <label className="sr-only" htmlFor="analytics-range">Analytics date range</label>
          <select id="analytics-range" value={days} onChange={(event) => setDays(Number(event.target.value))}>
            {[7, 30, 90].map((n) => <option key={n} value={n}>Last {n} days</option>)}
          </select>
        </div>
        <button type="button" className="btn ghost" onClick={() => { reload(); oa.reload(); }}>↻ Refresh</button>
      </div>
    </div>
    {error ? <ErrorState error={error} onRetry={reload} /> : (loading && a?.days !== days) || !o ? <Loading rows={3} /> : <>
      <div className="bento admin-kpis">
        <Kpi label="Views today" value={a.viewsToday} accent />
        <Kpi label="Views · last 7 days" value={a.viewsWeek} />
        <Kpi label="Unique visitors · last 7 days" value={a.uniqueWeek} />
        <Kpi label="Sign-ups · last 7 days" value={a.signupsWeek} />
        <Kpi label="Sign-up conversion" value={a.conversion === null ? '—' : `${a.conversion}%`}
          note={`${a.signupsRange} sign-ups / ${a.landingVisitors} landing visitors · ${a.days} days`} />
        <Kpi label="Active users today" value={o.activeToday} />
        <Kpi label="Active users · last 7 days" value={o.activeThisWeek} />
        <Kpi label="Registered users" value={o.users} note={`+${o.newThisWeek} this week`} />
        <Kpi label="Average readiness" value={`${o.averageReadiness}%`} />
        <Kpi label="Work done" value={o.problemsSolved + o.lessonsRead} note={`${o.problemsSolved} problems · ${o.lessonsRead} lessons`} />
        <div className="card">
          <div className="stat-label">Premium users</div>
          <div className="big-num">{o.premiumUsers}</div>
          {o.pendingPremiumRequests > 0
            ? <a href="#premium-requests" className="stat-note" style={{ color: 'var(--link)', display: 'block' }}>{o.pendingPremiumRequests} request{o.pendingPremiumRequests === 1 ? '' : 's'} waiting →</a>
            : <div className="stat-note">no requests waiting</div>}
        </div>
        <OaKpis data={oa.data} />
      </div>
      <PremiumRequests onChange={reload} />
      <HardestTests data={oa.data} />
      <DaysChart title="Views per day, last 30 days" values={a.dailyViews} compact />
      <div className="bento-2">
        <Ranking title="Top pages" rows={a.topPages} item={(r) => <span className="mono">{r.path}</span>} />
        <section className="card">
          <div className="card-title"><h2>Mobile vs desktop</h2></div>
          <ul className="admin-list">{['mobile', 'desktop'].map((device) => <li key={device}>
            <span>{device === 'mobile' ? 'Mobile' : 'Desktop'}</span>
            <span className="mono">{devices[device] || 0} · {pct(devices[device] || 0, totalDevices)}%</span>
          </li>)}</ul>
        </section>
        <Ranking title="Most-read lessons" rows={a.mostRead}
          item={(r) => <Link to={`/learn/${r.sectionSlug}/${r.slug}`}>{r.title}</Link>} />
        <Ranking title="Most-solved DSA problems" rows={a.mostSolved} item={(r) => r.title} />
      </div>
      <DaysChart title="Sign-ups, last 14 days" values={o.signups} />
    </>}
  </AdminLayout>;
}
