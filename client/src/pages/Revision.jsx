import { useState } from 'react';
import { Link, ExternalLink, api, useApi, saveProgress, leetcode } from '../lib.jsx';
import { DiffChip, ErrorState, Loading } from '../ui.jsx';
import { revisionLink } from './Dashboard.jsx';

const TABS = [['revision', '↻ Need revision'], ['important', '★ Important'], ['all', 'All tagged']];
const TYPES = [['topic', 'Lessons'], ['question', 'Interview questions'], ['problem', 'Problems']];

export default function Revision() {
  const { data: items, error, loading, setData, reload } = useApi(() => api.revision(), []);
  const [tab, setTab] = useState('revision');
  if (loading && !items) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const shown = items.filter((i) => tab === 'all' || i[tab]);
  const update = (item, patch) => saveProgress(item.type, item.key, patch,
    () => setData((d) => d.map((x) => x.type === item.type && x.key === item.key ? { ...x, ...patch } : x)),
    () => setData((d) => d.map((x) => x.type === item.type && x.key === item.key ? item : x)));

  return (
    <div className="page">
      <div className="dashboard-hero">
        <h1 className="page-title">Revision</h1>
        <p className="lead">Everything you tagged, in one place. Revise it, then clear the tag when you’re confident.</p>
      </div>
      <div className="tabs" role="tablist">
        {TABS.map(([k, label]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={`tab ${tab === k ? 'on' : ''}`} onClick={() => setTab(k)}>
            {label}<span className="count">{items.filter((i) => k === 'all' || i[k]).length}</span>
          </button>
        ))}
      </div>
      {!shown.length && (
        <div className="empty">
          Nothing here yet. Tap <b>↻ Need revision</b> or <b>★ Important</b> on any lesson, interview question or DSA problem.
        </div>
      )}
      {TYPES.map(([type, label]) => {
        const list = shown.filter((i) => i.type === type);
        if (!list.length) return null;
        return (
          <section key={type} className="card">
            <div className="card-title"><h2>{label}</h2><span className="small bold muted">{list.length}</span></div>
            {list.map((i) => (
              <div key={i.key} className="prob-row">
                <Link to={revisionLink(i)} style={{ flex: '1 1 320px', minWidth: 0, color: 'var(--ink)' }}>
                  <span className="prob-title" style={{ display: 'block' }}>{i.title}</span>
                  <span className="prob-sub">{i.context}{i.note ? ` · Note: ${i.note}` : ''}</span>
                </Link>
                {i.difficulty && <DiffChip d={i.difficulty} />}
                {i.done && <span className="chip ok">✓ {type === 'problem' ? 'Solved' : type === 'topic' ? 'Read' : 'Ready'}</span>}
                <span className="chips">
                  <button type="button" className={`toggle imp ${i.important ? 'on' : ''}`} onClick={() => update(i, { important: !i.important })}>★ Important</button>
                  <button type="button" className={`toggle rev ${i.revision ? 'on' : ''}`} onClick={() => update(i, { revision: !i.revision })}>↻ Need revision</button>
                </span>
                {type === 'problem' && <ExternalLink href={leetcode(i.key)} className="small bold">LeetCode ↗</ExternalLink>}
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}
