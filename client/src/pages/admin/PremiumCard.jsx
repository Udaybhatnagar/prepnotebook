// Admin: Premium controls for one user, and the list of pending premium requests.
import { useState } from 'react';
import { api, Link, notify, useApi } from '../../lib.jsx';

const pad = (n) => String(n).padStart(2, '0');
const isoDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const inMonths = (n) => { const d = new Date(); d.setMonth(d.getMonth() + n); return isoDay(d); };
const longDay = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export function premiumLabel(u) {
  if (u.alwaysPremium) return 'Always premium (admin)';
  if (u.premium) return u.premiumUntil ? `Premium until ${longDay(u.premiumUntil)}` : 'Premium · no end date';
  return 'Free plan';
}

function UntilPicker({ value, onChange, idPrefix }) {
  return <div className="admin-buttons" style={{ alignItems: 'flex-end' }}>
    <label className="field" style={{ gap: 4 }}>
      <span className="small bold">Until <span className="muted">(empty = no end date)</span></span>
      <input id={`${idPrefix}-until`} type="date" min={isoDay(new Date())} value={value} onChange={(e) => onChange(e.target.value)}
        style={{ height: 38, borderRadius: 10, border: '1px solid var(--line)', background: 'var(--card-2)', padding: '0 10px' }} />
    </label>
    <button type="button" className="btn ghost" onClick={() => onChange(inMonths(1))}>1 month</button>
    <button type="button" className="btn ghost" onClick={() => onChange(inMonths(3))}>3 months</button>
    <button type="button" className="btn ghost" onClick={() => onChange('')}>No end date</button>
  </div>;
}

export function PremiumCard({ u, onDone }) {
  const [until, setUntil] = useState(u.premium && u.premiumUntil ? isoDay(new Date(u.premiumUntil)) : '');
  const [busy, setBusy] = useState(false);
  const info = u.premiumInfo || {};

  const save = async (premium) => {
    const what = premium
      ? `${u.premium ? 'Update' : 'Give'} Premium for ${u.name} ${until ? `until ${longDay(until + 'T12:00:00')}` : 'with no end date'}?`
      : `Remove Premium from ${u.name}? They will lose access to the AI tools straight away.`;
    if (!window.confirm(what)) return;
    setBusy(true);
    try {
      await api.adminSetPremium(u.id, { premium, until: premium ? until || null : null });
      notify(premium ? 'Premium saved' : 'Premium removed');
      onDone();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return <section className="card" aria-labelledby="premium-card-title">
    <div className="card-title">
      <h2 id="premium-card-title">Premium</h2>
      <span className={`chip ${u.premium ? 'admin' : ''}`}>{u.premium ? '★ ' : ''}{premiumLabel(u)}</span>
    </div>
    {!u.alwaysPremium && <div style={{ display: 'grid', gap: 12 }}>
      <UntilPicker value={until} onChange={setUntil} idPrefix="user" />
      <div className="admin-buttons">
        <button type="button" className="btn" disabled={busy} onClick={() => save(true)}>{u.premium ? 'Save end date' : 'Make premium'}</button>
        {u.premium && <button type="button" className="btn ghost admin-danger" disabled={busy} onClick={() => save(false)}>Remove premium</button>}
      </div>
    </div>}
    {u.alwaysPremium && <p className="muted small" style={{ margin: 0 }}>Admins and ADMIN_EMAIL accounts always have Premium.</p>}
    <ul className="admin-list" style={{ marginTop: 12 }}>
      <li><span>Interviews done</span><span className="mono">{info.interviewsDone ?? 0}</span></li>
      <li><span>Last interview score</span><span className="mono">{info.lastInterviewScore != null ? `${info.lastInterviewScore}/10` : '—'}</span></li>
      <li><span>Last roast score</span><span className="mono">{info.lastRoastScore != null ? `${info.lastRoastScore}/100` : '—'}</span></li>
      <li><span>Resume uploaded</span><span className="mono">{info.hasResume ? 'yes' : 'no'}</span></li>
      {info.grantedAt && <li><span>Last granted</span><span className="small muted">{longDay(info.grantedAt)}{info.grantedBy ? ` by ${info.grantedBy}` : ''}</span></li>}
    </ul>
  </section>;
}

function RequestRow({ r, onDone }) {
  const [until, setUntil] = useState('');
  const [busy, setBusy] = useState(false);
  const decide = async (approve) => {
    if (!approve && !window.confirm(`Decline ${r.name}’s request?`)) return;
    setBusy(true);
    try {
      await api.adminDecidePremium(r.id, approve, approve ? { until: until || null } : {});
      notify(approve ? `${r.name} is now Premium` : 'Request declined');
      onDone();
    } catch (err) {
      notify(err.message, 'error');
      setBusy(false);
    }
  };
  return <li style={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
    <span style={{ flex: '1 1 260px' }}>
      <Link to={`/admin/users/${r.userId}`}><b>{r.name}</b></Link> <span className="small muted">{r.email} · {longDay(r.createdAt)}</span>
      {r.message && <span style={{ display: 'block', marginTop: 4 }}>“{r.message}”</span>}
    </span>
    <span style={{ display: 'grid', gap: 8, justifyItems: 'end' }}>
      <UntilPicker value={until} onChange={setUntil} idPrefix={`req-${r.id}`} />
      <span className="admin-buttons">
        <button type="button" className="btn" disabled={busy} onClick={() => decide(true)}>Approve</button>
        <button type="button" className="btn ghost admin-danger" disabled={busy} onClick={() => decide(false)}>Decline</button>
      </span>
    </span>
  </li>;
}

export function PremiumRequests({ onChange }) {
  const { data, error, reload } = useApi(() => api.adminPremiumRequests('pending'), []);
  const done = () => { reload(); onChange?.(); };
  return <section className="card" id="premium-requests" aria-labelledby="premium-requests-title">
    <div className="card-title">
      <h2 id="premium-requests-title">Premium requests {data?.length > 0 && <span className="mono small muted">({data.length} waiting)</span>}</h2>
      <button type="button" className="btn ghost" onClick={reload}>Refresh</button>
    </div>
    {error ? <p className="muted">{error.message}</p>
      : !data ? <div className="skeleton" style={{ height: 80 }} />
        : data.length === 0 ? <div className="empty">No requests waiting.</div>
          : <ul className="admin-list">{data.map((r) => <RequestRow key={r.id} r={r} onDone={done} />)}</ul>}
  </section>;
}
