import { useState } from 'react';
import { Link, api, useApi } from '../lib.jsx';
import { Bar, CodeBadge, DiffChip, ErrorState, Icon, Loading, Ring } from '../ui.jsx';

const DIFFICULTIES = [
  ['Easy', 'var(--easy-bar)'],
  ['Medium', 'var(--med-bar)'],
  ['Hard', 'var(--hard-bar)'],
];
const ITEM_TYPE = { topic: 'Lesson', question: 'Question', problem: 'Problem' };
const WEEKDAYS = ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'];
const dateFormat = new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const monthFormat = new Intl.DateTimeFormat(undefined, { month: 'short', timeZone: 'UTC' });
const asDate = (day) => new Date(`${day}T00:00:00Z`);

function ContinueLearning({ topic, lessonTotal }) {
  const href = topic ? `/learn/${topic.sectionSlug}/${topic.slug}` : '/learn';
  return (
    <section className="card dash-resume" aria-labelledby="dashboard-continue">
      <div className="dash-resume-label"><Icon name="book" size={19} /><span>{topic ? 'Continue learning' : 'Learning library'}</span></div>
      <h2 id="dashboard-continue">{topic?.title || (lessonTotal ? 'All lessons complete' : 'Explore the library')}</h2>
      {topic ? (
        <div className="dash-resume-meta">
          <span>{topic.sectionName}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.level}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.mins} min read</span>
        </div>
      ) : (
        <p className="muted">{lessonTotal ? 'Revisit a subject whenever you need a refresher.' : 'Browse subjects and find your first lesson.'}</p>
      )}
      <Link to={href} className="btn">{topic ? 'Continue lesson' : 'Browse lessons'} <Icon name="arrow" /></Link>
    </section>
  );
}

function Readiness({ score }) {
  return (
    <section className="card dash-readiness" aria-labelledby="dashboard-readiness">
      <div>
        <h2 id="dashboard-readiness">Interview readiness</h2>
        <p className="muted">The percentages below show how each area contributes to your score.</p>
      </div>
      <Ring percent={score} size={128} label="ready" />
      <dl className="dash-weights">
        <div><dt>Lessons</dt><dd>40%</dd></div>
        <div><dt>DSA</dt><dd>40%</dd></div>
        <div><dt>Questions</dt><dd>20%</dd></div>
      </dl>
    </section>
  );
}

function ProgressMetric({ label, done, total, icon, color }) {
  return (
    <div className="dash-metric">
      <span className="dash-metric-icon"><Icon name={icon} size={19} /></span>
      <div className="dash-metric-data">
        <div className="dash-metric-value"><strong>{done}</strong><span className="muted"> / {total}</span></div>
        <div className="stat-label">{label}</div>
        <Bar value={done} total={total} color={color} />
      </div>
    </div>
  );
}

function activityLevel(count) {
  if (!count) return '';
  if (count <= 2) return 'l1';
  if (count <= 5) return 'l2';
  if (count <= 9) return 'l3';
  return 'l4';
}

function ActivityCalendar({ days }) {
  if (!days.length) return null;
  const pad = (asDate(days[0].day).getUTCDay() + 6) % 7;
  const columns = Math.ceil((pad + days.length) / 7);
  const months = new Map();
  days.forEach((day, i) => {
    if (i === 0 || day.day.slice(0, 7) !== days[i - 1].day.slice(0, 7)) {
      const column = Math.floor((i + pad) / 7);
      if (column === 1) months.delete(0);
      months.set(column, monthFormat.format(asDate(day.day)));
    }
  });
  const count = days.reduce((sum, day) => sum + day.count, 0);
  return (
    <div className="dash-calendar" style={{ '--weeks': columns }} role="img" aria-label={`${count} completions over ${days.length} days`}>
      <div className="dash-calendar-months" aria-hidden="true">
        {Array.from({ length: columns }, (_, column) => <span key={column}>{months.get(column)}</span>)}
      </div>
      <div className="dash-calendar-weekdays" aria-hidden="true">
        {WEEKDAYS.map((day, i) => <span key={i}>{day}</span>)}
      </div>
      <div className="dash-calendar-grid" aria-hidden="true">
        {Array.from({ length: pad }, (_, i) => <span key={i} className="is-padding" />)}
        {days.map(({ day, count }) => (
          <span key={day} className={activityLevel(count)} title={`${dateFormat.format(asDate(day))}: ${count} completed`} />
        ))}
      </div>
    </div>
  );
}

function Activity({ days, week, streak }) {
  const [weeks, setWeeks] = useState(12);
  const weekTotal = week.reduce((sum, day) => sum + day.count, 0);
  return (
    <section className="card dash-activity" aria-labelledby="dashboard-activity">
      <div className="card-title">
        <h2 id="dashboard-activity">Study activity</h2>
        <div className="dash-range" role="group" aria-label="Activity range">
          {[4, 12].map((range) => (
            <button type="button" key={range} aria-pressed={weeks === range} onClick={() => setWeeks(range)}>{range} weeks</button>
          ))}
        </div>
      </div>
      <div className="dash-activity-body">
        <div>
          <ActivityCalendar days={days.slice(-weeks * 7)} />
          <div className="dash-activity-legend" aria-hidden="true">
            <span>Less</span><i /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /><span>More</span>
          </div>
        </div>
        <dl className="dash-activity-totals">
          <div><dt>Current streak</dt><dd>{streak.current} {streak.current === 1 ? 'day' : 'days'}</dd></div>
          <div><dt>Longest streak</dt><dd>{streak.best} {streak.best === 1 ? 'day' : 'days'}</dd></div>
          <div><dt>Last 7 days</dt><dd>{weekTotal} completed</dd></div>
        </dl>
      </div>
    </section>
  );
}

function RevisionQueue({ items, total }) {
  return (
    <section className="card dash-revision" aria-labelledby="dashboard-revision">
      <div className="card-title">
        <h2 id="dashboard-revision">Revision queue</h2>
        {total > 0 && <span className="chip rev">{total} pending</span>}
      </div>
      {items.length ? (
        <ul className="dash-revision-items">
          {items.slice(0, 3).map((item) => (
            <li key={item.type + item.key}>
              <Link to={revisionLink(item)}>
                <span className="dash-revision-item-text">
                  <span className="small muted">{ITEM_TYPE[item.type]}</span>
                  <b>{item.title}</b>
                </span>
                <Icon name="arrow" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="dash-revision-empty muted">Your queue is clear. Mark a lesson, question or problem as <b>Need revision</b> to see it here.</p>
      )}
      <Link to="/revision" className="dash-inline-link">Open revision <Icon name="arrow" /></Link>
    </section>
  );
}

function SubjectProgress({ sections, currentSection }) {
  const [expanded, setExpanded] = useState(false);
  const sorted = [...sections].sort((a, b) => {
    const rank = (section) => section.slug === currentSection ? 0 : section.done > 0 && section.done < section.topics ? 1 : 2;
    return rank(a) - rank(b);
  });
  const limit = 4;
  const shown = expanded ? sorted : sorted.slice(0, limit);
  return (
    <section className="card dash-subjects" aria-labelledby="dashboard-subjects">
      <div className="card-title">
        <h2 id="dashboard-subjects">Subject progress</h2>
        <Link to="/learn" className="dash-inline-link">Learning library <Icon name="arrow" /></Link>
      </div>
      {shown.length ? (
        <ul className="dash-subject-list" id="dashboard-subject-list">
          {shown.map((section) => (
            <li key={section.slug}>
              <Link to={`/learn/${section.slug}`}>
                <CodeBadge code={section.code} bg={section.bg} />
                <span className="dash-subject-main">
                  <b>{section.name}</b>
                  <span className="small muted">{section.done} of {section.topics} lessons</span>
                  <Bar value={section.done} total={section.topics} />
                </span>
                <Icon name="arrow" />
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className="muted">Subjects will appear here when they’re available.</p>}
      {sorted.length > limit && (
        <button type="button" className="btn ghost dash-subject-toggle" aria-controls="dashboard-subject-list"
          aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer subjects' : `Show all ${sorted.length} subjects`}
        </button>
      )}
    </section>
  );
}

function DsaProgress({ byDifficulty, topic, total }) {
  return (
    <section className="card dash-dsa" aria-labelledby="dashboard-dsa">
      <div className="card-title">
        <h2 id="dashboard-dsa">DSA breakdown</h2>
        <Link to="/dsa" className="dash-inline-link">Roadmap <Icon name="arrow" /></Link>
      </div>
      {total > 0 ? (
        <ul className="dash-difficulty-list">
          {DIFFICULTIES.map(([difficulty, color]) => {
            const { done, total: count } = byDifficulty[difficulty];
            return (
              <li key={difficulty}>
                <div><DiffChip d={difficulty} /><span className="small muted">{done} / {count}</span></div>
                <Bar value={done} total={count} color={color} />
              </li>
            );
          })}
        </ul>
      ) : <p className="muted">Problem counts will appear here when they’re available.</p>}
      {topic && topic.solved < topic.total && (
        <Link to={`/dsa/${topic.slug}`} className="dash-current-topic">
          <span><span className="small muted">Current topic</span><b>{topic.name}</b></span>
          <Icon name="arrow" />
        </Link>
      )}
    </section>
  );
}

export default function Dashboard({ user }) {
  const { data, error, loading, reload } = useApi(
    () => Promise.all([api.dashboard(), api.sections()]).then(([dash, sections]) => ({ dash, sections })),
    [],
  );
  if (loading && !data) return <Loading rows={3} />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const { dash, sections } = data;
  const { totals } = dash;
  const firstName = (dash.user?.name || user?.name || '').trim().split(/\s+/)[0];
  return (
    <div className="page dashboard">
      <header className="dash-heading">
        <h1>{firstName ? `Welcome back, ${firstName}.` : 'Your dashboard'}</h1>
        <time dateTime={dash.today}>{dateFormat.format(asDate(dash.today))}</time>
      </header>

      <div className="dash-overview">
        <ContinueLearning topic={dash.nextTopic} lessonTotal={totals.topicsTotal} />
        <Readiness score={dash.readiness} />
      </div>

      <section className="card dash-metrics" aria-label="Overall progress">
        <ProgressMetric icon="book" label="Lessons read" done={totals.topicsDone} total={totals.topicsTotal} />
        <ProgressMetric icon="code" label="DSA problems solved" done={totals.dsaDone} total={totals.dsaTotal} />
        <ProgressMetric icon="message" label="Questions ready" done={totals.questionsDone} total={totals.questionsTotal} />
      </section>

      <div className="dash-columns">
        <Activity days={dash.heatmap} week={dash.week} streak={dash.streak} />
        <RevisionQueue items={dash.revise} total={totals.revision} />
        <SubjectProgress sections={sections} currentSection={dash.nextTopic?.sectionSlug} />
        <DsaProgress byDifficulty={dash.dsaByDifficulty} topic={dash.dsa} total={totals.dsaTotal} />
      </div>
    </div>
  );
}

export function revisionLink(r) {
  if (r.type === 'topic') return `/learn/${r.sectionSlug}/${r.key}`;
  if (r.type === 'question') return `/learn/${r.sectionSlug}/${r.topicSlug}#${r.key}`;
  if (r.dsaTopic) return `/dsa/${r.dsaTopic}#${r.key}`;
  return '/companies';
}
