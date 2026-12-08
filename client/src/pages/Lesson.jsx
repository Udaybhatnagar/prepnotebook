import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, api, navigate, notify, saveProgress, useApi, useUnsavedChanges } from '../lib.jsx';
import { ErrorState, Icon, LevelChip, Loading } from '../ui.jsx';
import LessonResources from './LessonResources.jsx';

function CodeBlock({ code, lang }) {
  const copy = () => navigator.clipboard?.writeText(code).then(() => notify('Code copied')).catch(() => {});
  return (
    <div className="code-wrap">
      <div className="code-lang"><span>{lang || 'Code'}</span><button type="button" onClick={copy}>Copy code</button></div>
      <pre tabIndex={0}><code>{code}</code></pre>
    </div>
  );
}

function Question({ q, number, onChange, linked }) {
  const [open, setOpen] = useState(linked);
  const answerId = `${q.id}-answer`;
  useEffect(() => { if (linked) setOpen(true); }, [linked]);
  return (
    <div className="qa-item" id={q.id} tabIndex={-1}>
      <button type="button" className="qa-q" aria-expanded={open} aria-controls={answerId} onClick={() => setOpen(!open)}>
        <span className="qa-number" aria-label={`Question ${number}`}>Q{number}</span>
        <span className="qa-question">{q.question}</span>
        {q.done && <span className="chip ok qa-ready">Ready</span>}
        <Icon name="chevron" className="qa-chevron" size={18} />
      </button>
      <div className="qa-a" id={answerId} hidden={!open}>
        <p>{q.answer}</p>
        {onChange && (
          <div className="chips">
            <button type="button" className={`toggle ok ${q.done ? 'on' : ''}`} aria-pressed={!!q.done}
              onClick={() => onChange({ done: !q.done })}>✓ I can answer this</button>
            <button type="button" className={`toggle imp ${q.important ? 'on' : ''}`} aria-pressed={!!q.important}
              onClick={() => onChange({ important: !q.important })}>★ Important</button>
            <button type="button" className={`toggle rev ${q.revision ? 'on' : ''}`} aria-pressed={!!q.revision}
              onClick={() => onChange({ revision: !q.revision })}>↻ Need revision</button>
          </div>
        )}
      </div>
    </div>
  );
}

function LessonNavLink({ to, label, title, previous = false }) {
  return (
    <Link to={to} className={previous ? 'lesson-nav-link previous' : 'lesson-nav-link next'}>
      <span className="lesson-nav-copy">
        <span className="lesson-nav-label">{label}</span>
        <span className="lesson-nav-title">{title}</span>
      </span>
      <span className="lesson-nav-icon"><Icon name="arrow" size={18} /></span>
    </Link>
  );
}

function useReadProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(100, (100 * h.scrollTop) / max) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return p;
}

export default function Lesson({ params, hash }) {
  const { data: t, error, loading, setData, reload } = useApi(() => api.topic(params.topic), [params.topic]);
  const progress = useReadProgress();

  if (loading && !t) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const patchTopic = (patch) => {
    const before = Object.fromEntries(Object.keys(patch).map((key) => [key, t[key]]));
    const apply = (values) => setData((data) => ({
      ...data, ...values,
      siblings: 'done' in values
        ? data.siblings.map((sibling) => sibling.slug === data.slug ? { ...sibling, done: values.done } : sibling)
        : data.siblings,
    }));
    return saveProgress('topic', t.slug, patch, () => apply(patch), () => apply(before));
  };
  const patchQuestion = (question, patch) => {
    const before = Object.fromEntries(Object.keys(patch).map((key) => [key, question[key]]));
    const apply = (values) => setData((data) => ({
      ...data, questions: data.questions.map((item) => item.id === question.id ? { ...item, ...values } : item),
    }));
    return saveProgress('question', question.id, patch, () => apply(patch), () => apply(before));
  };
  const saveNote = async (note) => {
    const result = await api.setProgress('topic', t.slug, { note });
    setData((data) => ({ ...data, note: result.note }));
    return result.note;
  };

  return <>
    <div className="read-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
    <LessonView t={t} hash={hash} patchTopic={patchTopic} patchQuestion={patchQuestion} saveNote={saveNote} />
  </>;
}

function useLessonNotes(savedNote, saveNote) {
  const [draft, setDraft] = useState(savedNote);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const dirty = !!saveNote && draft !== savedNote;
  useUnsavedChanges(dirty);

  if (!saveNote) return null;
  return {
    draft, dirty, saving, saved, error,
    edit(value) { setDraft(value); setError(''); setSaved(false); },
    async submit(event) {
      event.preventDefault();
      if (!dirty || saving) return;
      setSaving(true);
      setError('');
      try {
        setDraft(await saveNote(draft));
        setSaved(true);
      } catch (err) {
        setError(err.message);
      } finally {
        setSaving(false);
      }
    },
  };
}

function fragmentId(hash) {
  try { return decodeURIComponent(hash?.slice(1) || ''); } catch { return ''; }
}

function LessonHeader({ lesson, patch }) {
  return (
    <header className="lesson-header">
      <div className="lesson-context">
        <nav aria-label="Lesson breadcrumbs">
          <Link to="/learn">Learn</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/learn/${lesson.sectionSlug}`}>{lesson.sectionName}</Link>
          {lesson.track && <><span aria-hidden="true">/</span><span>{lesson.track}</span></>}
        </nav>
        <span className="lesson-position">Lesson {lesson.position} of {lesson.total}</span>
      </div>
      <h1 className="lesson-title">{lesson.title}</h1>
      <div className="lesson-meta">
        <LevelChip level={lesson.level} />
        <span className="chip">{lesson.mins} min read</span>
        {lesson.questions.length > 0 && <span className="chip">{lesson.questions.length} interview {lesson.questions.length === 1 ? 'question' : 'questions'}</span>}
      </div>
      <div className="lesson-actions" role="group" aria-label="Lesson progress">
        <button type="button" className={`btn lesson-read ${lesson.done ? 'is-read' : ''}`} disabled={!patch}
          aria-pressed={!!lesson.done} onClick={() => patch({ done: !lesson.done })}>
          <Icon name="check" />{lesson.done ? 'Marked as read' : 'Mark as read'}
        </button>
        <button type="button" className={`btn ghost lesson-tag important ${lesson.important ? 'on' : ''}`} disabled={!patch}
          aria-pressed={!!lesson.important} onClick={() => patch({ important: !lesson.important })}>
          <Icon name="star" />Important
        </button>
        <button type="button" className={`btn ghost lesson-tag revision ${lesson.revision ? 'on' : ''}`} disabled={!patch}
          aria-pressed={!!lesson.revision} onClick={() => patch({ revision: !lesson.revision })}>
          <Icon name="refresh" />Need revision
        </button>
      </div>
    </header>
  );
}

export function LessonView({ t, hash, patchTopic, patchQuestion, saveNote }) {
  const c = t.content;
  const steps = c.steps || [];
  const explain = c.explain || [];
  const article = useRef(null);
  const focusOnJump = useRef(false);
  const [previewAnchor, setPreviewAnchor] = useState('');
  const notes = useLessonNotes(t.note || '', saveNote);
  const openId = patchTopic ? fragmentId(hash) : previewAnchor;
  const qDone = t.questions.filter((question) => question.done).length;
  const outline = [
    ['one-line', 'In one line', true],
    ['why', 'Why should I care?', c.why],
    ['steps', steps.length ? 'Step by step' : 'Explained simply', steps.length || explain.length],
    ['picture', 'Picture it', c.analogy],
    ['hinglish', 'Samjho aise', c.hinglish],
    ['code', 'See it in code', c.code],
    ['remember', 'Remember this', c.points?.length || c.mistakes?.length],
    ['deeper', 'A little deeper', steps.length && explain.length],
    ['say', 'Say this in the interview', c.say],
    ['questions', 'Interview questions', t.questions.length],
  ].filter(([, , visible]) => visible);
  const activeOutline = t.questions.some((question) => question.id === openId) ? 'questions' : openId;
  const scrollTo = useCallback((id, focus) => {
    const target = article.current?.querySelector(`#${CSS.escape(id)}`);
    target?.scrollIntoView({ block: 'start' });
    if (focus) target?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (!openId) return undefined;
    const frame = requestAnimationFrame(() => {
      scrollTo(openId, focusOnJump.current);
      focusOnJump.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [openId, scrollTo]);

  const jump = (event, id) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
    event.preventDefault();
    if (openId === id) requestAnimationFrame(() => scrollTo(id, true));
    else {
      focusOnJump.current = true;
      if (patchTopic) navigate(`#${id}`);
      else setPreviewAnchor(id);
    }
    return true;
  };

  return (
    <div className="page lesson-page">
      <div className="lesson-layout">
        <LessonResources lesson={t} outline={outline} active={activeOutline} onJump={jump} notes={notes} />
        <article className="lesson-article" ref={article}>
          <LessonHeader lesson={t} patch={patchTopic} />
          <section id="one-line" className="box oneline" tabIndex={-1}>
            <h2>In one line</h2>
            <p>{c.oneLine}</p>
          </section>

          {c.why && (
            <section id="why" tabIndex={-1}>
              <h2>Why should I care?</h2>
              <p>{c.why}</p>
            </section>
          )}

          {(steps.length > 0 || explain.length > 0) && (
            <section id="steps" tabIndex={-1}>
              <h2>{steps.length ? 'Step by step' : 'Explained simply'}</h2>
              {steps.length ? <ol className="lesson-steps">
                {steps.map(([title, text], i) => (
                  <li key={i}>
                    <span className="lesson-step-number" aria-hidden="true">{i + 1}</span>
                    <div><h3>{title}</h3><p>{text}</p></div>
                  </li>
                ))}
              </ol> : explain.map((p, i) => <p key={i}>{p}</p>)}
            </section>
          )}

          {c.analogy && (
            <section id="picture" className="lesson-analogy" tabIndex={-1}>
              <h2>Picture it</h2>
              <p>{c.analogy}</p>
            </section>
          )}

          {c.hinglish && (
            <section id="hinglish" className="box hinglish" tabIndex={-1}>
              <h2>Samjho aise</h2>
              <p lang="hi-Latn">{c.hinglish}</p>
            </section>
          )}

          {c.code && (
            <section id="code" tabIndex={-1}>
              <h2>See it in code</h2>
              <CodeBlock code={c.code} lang={c.lang} />
              {c.codeNote && <p className="lesson-code-note"><b>Read it like this:</b> {c.codeNote}</p>}
            </section>
          )}

          {(c.points?.length > 0 || c.mistakes?.length > 0) && (
            <section id="remember" tabIndex={-1}>
              <h2>Remember this</h2>
              <div className="fix-grid">
                {c.points?.length > 0 && (
                  <div className="card">
                    <h3>Key points</h3>
                    <ul className="points">{c.points.map((point, i) => <li key={i}>{point}</li>)}</ul>
                  </div>
                )}
                {c.mistakes?.length > 0 && (
                  <div className="card">
                    <h3>Common mistakes</h3>
                    <ul className="points mistakes">{c.mistakes.map((mistake, i) => <li key={i}>{mistake}</li>)}</ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {steps.length > 0 && explain.length > 0 && (
            <section id="deeper" tabIndex={-1}>
              <h2>A little deeper</h2>
              {explain.map((p, i) => <p key={i}>{p}</p>)}
            </section>
          )}

          {c.say && (
            <section id="say" className="box say" tabIndex={-1}>
              <h2>Say this in the interview</h2>
              <p>{c.say}</p>
            </section>
          )}

          {t.questions.length > 0 && (
            <section id="questions" tabIndex={-1}>
              <div className="lesson-question-heading">
                <h2>Interview questions</h2>
                <span className="chip" aria-live="polite">{qDone} of {t.questions.length} ready</span>
              </div>
              <div className="qa">
                {t.questions.map((question, i) => (
                  <Question key={question.id} q={question} number={i + 1} linked={openId === question.id}
                    onChange={patchQuestion ? (patch) => patchQuestion(question, patch) : undefined} />
                ))}
              </div>
            </section>
          )}

          <nav className="lesson-nav" aria-label="Lesson navigation">
            {t.prev && <LessonNavLink previous to={`/learn/${t.sectionSlug}/${t.prev.slug}`}
              label="Previous lesson" title={t.prev.title} />}
            {t.next ? <LessonNavLink to={`/learn/${t.sectionSlug}/${t.next.slug}`}
              label="Next lesson" title={t.next.title} />
              : <LessonNavLink to={`/learn/${t.sectionSlug}`}
                label="Section complete" title={`Back to ${t.sectionName}`} />}
          </nav>
        </article>
      </div>
    </div>
  );
}
