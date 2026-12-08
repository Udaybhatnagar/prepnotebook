import { ExternalLink, Link, leetcode } from '../../lib.jsx';
import { Icon } from '../../ui.jsx';
import { candidatePattern, campusTopicGuide, hiringNotice, mcqCount, tcsPath, tcsTracks } from '../../data/tcs/index.js';
import { reports } from '../../data/tcs/coding.js';
import Practice from './Practice.jsx';
import './tcs.css';

function Breadcrumbs({ track }) {
  return (
    <nav className="tcs-crumbs" aria-label="Practice breadcrumbs">
      <Link to="/learn">Learn</Link>
      <span aria-hidden="true">/</span>
      {track ? <><Link to={tcsPath}>TCS Prep</Link><span aria-hidden="true">/</span><span aria-current="page">{track.title}</span></>
        : <span aria-current="page">TCS Prep</span>}
    </nav>
  );
}

export default function TcsPrep() {
  return (
    <div className="page tcs-page">
      <Breadcrumbs />
      <header className="tcs-hero">
        <div>
          <h1>TCS Prep</h1>
          <p>Free practice for the TCS All India NQT hiring assessment. Work through {mcqCount} original multiple-choice questions, then tackle the coding problems recalled by candidates.</p>
        </div>
        <ExternalLink href={hiringNotice} className="btn ghost">Official hiring pattern <Icon name="ext" /></ExternalLink>
      </header>
      <div className="tcs-track-grid">
        {tcsTracks.map((track) => (
          <Link key={track.id} to={`${tcsPath}/${track.id}`} className="card tcs-track-card">
            <span className="tcs-track-icon"><Icon name={track.icon} size={20} /></span>
            <span className="tcs-track-copy">
              <strong>{track.title}</strong>
              <span>{track.description}</span>
              <small>{track.items.length} questions · {track.id === 'dsa' ? '90-min coding block' : '25-min Foundation section'}</small>
            </span>
            <Icon name="arrow" className="tcs-arrow" size={18} />
          </Link>
        ))}
      </div>
      <details className="card tcs-sources">
        <summary>Hiring format and sources</summary>
        <div>
          <p>The published 2026 hiring drive used 75 minutes for Foundation and 115 minutes for Advanced. The 25-minute Advanced quantitative and reasoning block is separate from the 90-minute coding block. Check the current drive before applying through NextStep.</p>
          <p>The question banks follow the ability areas in the TCS notice. The topic mix also draws on a campus placement guide and a candidate’s assessment notes. Coding entries link to the candidate reports they came from.</p>
          <ul>
            <li><ExternalLink href={hiringNotice}>TCS All India NQT hiring notice</ExternalLink></li>
            <li><ExternalLink href={campusTopicGuide}>GITA campus placement topic guide</ExternalLink></li>
            <li><ExternalLink href={candidatePattern}>Candidate’s Foundation and Advanced section notes</ExternalLink></li>
          </ul>
        </div>
      </details>
    </div>
  );
}

function TrackTabs({ current }) {
  return (
    <nav aria-label="TCS practice sections" className="tabs tcs-tabs">
      {tcsTracks.map((track) => (
        <Link key={track.id} to={`${tcsPath}/${track.id}`} aria-current={track.id === current ? 'page' : undefined}
          className={`tab ${track.id === current ? 'on' : ''}`}>{track.title}</Link>
      ))}
    </nav>
  );
}

function CodingBank({ items }) {
  return (
    <div className="tcs-coding">
      <p className="muted">Each problem cites a candidate report. A related LeetCode exercise may use different rules, so the in-page version includes the rules and an example. You can solve problems with no free match using the prompt on this page.</p>
      <ol className="tcs-coding-list">
        {items.map((problem) => (
          <li key={problem.id} id={problem.id} className="card tcs-coding-card">
            <div className="tcs-coding-heading">
              <h2>{problem.title}</h2>
              <span className="chip">{problem.topic}</span>
            </div>
            {problem.prompt && <p>{problem.prompt}</p>}
            {problem.example && <pre className="tcs-example">{problem.example}</pre>}
            <div className="tcs-coding-links">
              {problem.match && <ExternalLink href={leetcode(problem.match)} className="btn ghost">Open on LeetCode <Icon name="ext" /></ExternalLink>}
              {problem.related && <ExternalLink href={leetcode(problem.related.slug)} className="btn ghost">Related LeetCode exercise <Icon name="ext" /></ExternalLink>}
              <ExternalLink className="tcs-report" href={reports[problem.report][1]}>{reports[problem.report][0]} <Icon size={13} name="ext" /></ExternalLink>
            </div>
            {problem.related && <p className="small muted">{problem.related.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function TcsTrack({ params, user }) {
  const track = tcsTracks.find((entry) => entry.id === params.track);
  if (!track) return (
    <div className="page tcs-page">
      <Breadcrumbs />
      <section className="card state">
        <h1>Practice section unavailable</h1>
        <Link to={tcsPath} className="btn">Back to TCS Prep</Link>
      </section>
    </div>
  );
  return (
    <div className="page tcs-page">
      <Breadcrumbs track={track} />
      <header className="tcs-section-header">
        <h1>{track.title} <span>{track.label}</span></h1>
        <p>{track.description}</p>
      </header>
      <TrackTabs current={track.id} />
      {track.id === 'dsa' ? <CodingBank items={track.items} /> : <Practice track={track} userId={user.id} />}
    </div>
  );
}
