import { useMemo, useState } from 'react';
import { Link, api, useApi, saveProgress, pct } from '../lib.jsx';
import { CodeBadge, ErrorState, Loading, VideoCard } from '../ui.jsx';

const LEVELS = [
  ['Beginner', 'Start here — the basics'],
  ['Intermediate', 'Build real understanding'],
  ['Advanced', 'What senior interviews dig into'],
];

export default function Section({ params }) {
  const { data: s, error, loading, setData, reload } = useApi(() => api.section(params.section), [params.section]);
  const [track, setTrack] = useState('All');
  const [level, setLevel] = useState('All');

  const visible = useMemo(() => (s?.topics || []).filter((t) =>
    (track === 'All' || t.track === track) && (level === 'All' || t.level === level)), [s, track, level]);

  if (loading && !s) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const done = s.topics.filter((t) => t.done).length;
  const qTotal = s.topics.reduce((n, t) => n + t.qCount, 0);
  const trackVideos = track === 'All' ? null : s.trackVideos?.[track];
  const videos = Array.isArray(trackVideos) ? trackVideos : s.videos;
  const topQs = visible.filter((t) => t.firstQuestion).slice(0, 6);

  const toggleDone = (t) => saveProgress('topic', t.slug, { done: !t.done },
    () => setData((d) => ({ ...d, topics: d.topics.map((x) => x.slug === t.slug ? { ...x, done: !t.done } : x) })),
    () => setData((d) => ({ ...d, topics: d.topics.map((x) => x.slug === t.slug ? { ...x, done: t.done } : x) })));

  return (
    <div className="page">
      <section className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 26, alignItems: 'center', justifyContent: 'space-between', padding: 28 }}>
        <div style={{ flex: '1 1 520px', minWidth: 0 }}>
          <div className="crumbs"><Link to="/learn">Learn</Link> › <span className="section-context" style={{ '--section-color': s.bg }}>{s.name}</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10 }}>
            <CodeBadge code={s.code} bg={s.bg} large />
            <h1 className="page-title">{s.name}</h1>
          </div>
          <p className="lead">{s.description}</p>
        </div>
        <div className="stat-grid three" style={{ flex: '0 1 380px' }}>
          <div className="stat"><b>{s.topics.length}</b><span>lessons</span></div>
          <div className="stat"><b>{qTotal}</b><span>interview Qs</span></div>
          <div className="stat" style={{ background: 'var(--accent-soft)' }}><b style={{ color: 'var(--accent-ink)' }}>{pct(done, s.topics.length)}%</b><span style={{ color: 'var(--accent-ink)' }}>complete</span></div>
        </div>
      </section>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        {s.tracks ? (
          <div className="tabs" role="tablist" aria-label="Tracks">
            {['All', ...s.tracks].map((t) => (
              <button key={t} type="button" role="tab" aria-selected={track === t} className={`tab ${track === t ? 'on' : ''}`} onClick={() => setTrack(t)}>
                {t}<span className="count">{t === 'All' ? s.topics.length : s.topics.filter((x) => x.track === t).length}</span>
              </button>
            ))}
          </div>
        ) : <span />}
        <div className="pills" aria-label="Level filter">
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((l) => (
            <button key={l} type="button" className={`pill ${level === l ? 'on' : ''}`} aria-pressed={level === l} onClick={() => setLevel(l)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="row" style={{ gap: 24 }}>
        <section className="grow" aria-label="Lessons" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {LEVELS.filter(([l]) => level === 'All' || level === l).map(([l, desc]) => {
            const list = visible.filter((t) => t.level === l);
            if (!list.length) return null;
            return (
              <div className="group" key={l}>
                <div className="group-head">
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className={`chip ${l.toLowerCase()}`}>{l}</span>
                    <span className="bold small">{desc}</span>
                  </span>
                  <span className="small bold muted">{list.filter((t) => t.done).length} / {list.length} read</span>
                </div>
                {list.map((t, i) => (
                  <div className="topic-row" key={t.slug}>
                    <button type="button" className={`dot-btn ${t.done ? 'done' : ''}`} onClick={() => toggleDone(t)}
                      aria-label={t.done ? `Mark ${t.title} as unread` : `Mark ${t.title} as read`} title={t.done ? 'Read ✓ (click to undo)' : 'Mark as read'}>
                      {t.done ? '✓' : i + 1}
                    </button>
                    <Link to={`/learn/${s.slug}/${t.slug}`} className="topic-main">
                      <span className="t-title">{t.title}</span>
                      <span className="t-sum">{t.track && track === 'All' ? `${t.track} · ` : ''}{t.summary}</span>
                    </Link>
                    <span className="meta-row">
                      {t.important && <span className="chip imp" title="Important">★</span>}
                      {t.revision && <span className="chip rev" title="Need revision">↻</span>}
                      <span className="tiny bold muted">{t.mins} min</span>
                      <span className="chip">{t.qDone}/{t.qCount} Qs</span>
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
          {!visible.length && <div className="empty">No lessons match this filter.</div>}
        </section>

        <aside className="side">
          <section className="card tight" aria-label="Hindi videos">
            <div className="card-title" style={{ marginBottom: 10 }}><h2 style={{ fontSize: 16 }}>Watch in Hindi</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {videos.map((v) => <VideoCard key={v.url} v={v} />)}
            </div>
          </section>
          <section className="card tight" aria-label="Most asked questions">
            <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Most asked in interviews</h2>
            <p className="small muted" style={{ margin: '0 0 12px' }}>Open the lesson for a simple answer</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {topQs.map((t) => (
                <Link key={t.slug} to={`/learn/${s.slug}/${t.slug}#${t.firstQuestionId}`} className="list-link" style={{ alignItems: 'flex-start', lineHeight: 1.4 }}>
                  <span><span style={{ color: 'var(--amber)', fontWeight: 800, marginRight: 8 }}>★</span>{t.firstQuestion}</span>
                </Link>
              ))}
            </div>
          </section>
          <section className="card dark tight" aria-label="How lessons work">
            <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12, color: 'var(--ink)' }}>Every lesson has</h2>
            {['The idea in one simple line', 'A real-life example to picture it', 'Code you can read and copy', 'Key points + common mistakes', 'Interview questions with answers'].map((x, i) => (
              <div key={x} style={{ display: 'flex', gap: 10, fontSize: 14, marginBottom: 9 }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--accent)', color: 'var(--accent-ink)', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 800, flexShrink: 0 }}>{i + 1}</span>{x}
              </div>
            ))}
          </section>
        </aside>
      </div>
    </div>
  );
}
