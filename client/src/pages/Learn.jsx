import { Link, api, useApi } from '../lib.jsx';
import { DsaCard, ErrorState, Icon, Loading, SectionCard } from '../ui.jsx';
import { mcqCount, tcsPath } from '../data/tcs/index.js';

export default function Learn() {
  const { data, error, loading, reload } = useApi(
    () => Promise.all([api.sections(), api.dsa()]).then(([sections, dsa]) => ({ sections, dsa })), [],
  );
  if (loading && !data) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  const topics = data.sections.reduce((n, s) => n + s.topics, 0);
  const questions = data.sections.reduce((n, s) => n + s.questions, 0);
  return (
    <div className="page">
      <section className="dashboard-hero">
        <h1 className="page-title">Learn</h1>
        <p className="lead">{topics} lessons and {questions} interview questions across {data.sections.length} sections. Pick a section to start or continue.</p>
      </section>
      <Link to={tcsPath} className="card tcs-learn-entry">
        <span className="tcs-track-icon"><Icon name="cases" size={20} /></span>
        <span className="tcs-learn-entry-copy">
          <strong>TCS Prep</strong>
          <span className="muted">{mcqCount} questions in Aptitude, Reasoning and English, plus TCS NQT coding practice.</span>
        </span>
        <Icon name="arrow" className="tcs-arrow" size={18} />
      </Link>
      <div className="grid-cards">
        <DsaCard dsa={data.dsa} />
        {data.sections.map((s) => <SectionCard key={s.slug} s={s} />)}
      </div>
    </div>
  );
}
