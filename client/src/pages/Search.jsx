import { useEffect, useState } from 'react';
import { Link, ExternalLink, api, navigate, leetcode } from '../lib.jsx';
import { DiffChip, Icon, LevelChip } from '../ui.jsx';

export default function Search({ query }) {
  const [text, setText] = useState(query.q || '');
  const [res, setRes] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => { setText(query.q || ''); }, [query.q]);
  useEffect(() => {
    const q = text.trim();
    if (q.length < 2) { setRes(null); return; }
    const timer = setTimeout(() => {
      api.search(q).then((r) => { setRes(r); setError(null); }).catch(setError);
      navigate(`/search?q=${encodeURIComponent(q)}`, { replace: true });
    }, 250);
    return () => clearTimeout(timer);
  }, [text]);

  const total = res ? res.topics.length + res.questions.length + res.problems.length + res.dsaTopics.length + res.companies.length : 0;

  return (
    <div className="page">
      <h1 className="page-title">Search</h1>
      <label className="search-box" style={{ width: '100%', height: 50 }}>
        <Icon name="search"  />
        <span className="sr-only">Search everything</span>
        <input autoFocus type="search" value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Try: closures, joins, two sum, docker, amazon…" style={{ fontSize: 16 }} />
      </label>
      {error && <div className="empty">{error.message}</div>}
      {res && total === 0 && <div className="empty">No results for “{text}”.</div>}
      {res && (
        <>
          {(res.dsaTopics.length > 0 || res.companies.length > 0) && (
            <div className="chips">
              {res.dsaTopics.map((t) => <Link key={t.slug} to={`/dsa/${t.slug}`} className="company-chip">DSA · {t.name}</Link>)}
              {res.companies.map((c) => (
                <Link key={c.slug} to={`/companies/${c.slug}`} className="company-chip">
                  {c.locked && <Icon name="lock" size={14} className="lock-icon" />}{c.name} questions{c.locked && <span className="chip prem-chip">★ Premium</span>}
                </Link>
              ))}
            </div>
          )}
          {res.topics.length > 0 && (
            <section className="card">
              <div className="card-title"><h2>Lessons</h2><span className="small muted">{res.topics.length}</span></div>
              {res.topics.map((t) => (
                <Link key={t.slug} to={`/learn/${t.sectionSlug}/${t.slug}`} className="result-row">
                  <span><b>{t.title}</b><span className="small muted" style={{ display: 'block' }}>{t.sectionName} · {t.summary}</span></span>
                  <LevelChip level={t.level} />
                </Link>
              ))}
            </section>
          )}
          {res.questions.length > 0 && (
            <section className="card">
              <div className="card-title"><h2>Interview questions</h2><span className="small muted">{res.questions.length}</span></div>
              {res.questions.map((q) => (
                <Link key={q.id} to={`/learn/${q.sectionSlug}/${q.topicSlug}#${q.id}`} className="result-row">
                  <span><b>{q.question}</b><span className="small muted" style={{ display: 'block' }}>{q.topicTitle}</span></span>
                </Link>
              ))}
            </section>
          )}
          {res.problems.length > 0 && (
            <section className="card">
              <div className="card-title"><h2>Problems</h2><span className="small muted">{res.problems.length}</span></div>
              {res.problems.map((p) => (
                <div key={p.slug} className="result-row">
                  <span><b>{p.title}</b>{p.dsaTopic && <Link to={`/dsa/${p.dsaTopic}#${p.slug}`} className="small" style={{ display: 'block' }}>Open in DSA section →</Link>}</span>
                  <span className="chips"><DiffChip d={p.difficulty} /><ExternalLink href={leetcode(p.slug)} className="small bold">LeetCode ↗</ExternalLink></span>
                </div>
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
}
