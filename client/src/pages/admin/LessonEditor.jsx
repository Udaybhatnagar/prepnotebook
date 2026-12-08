import { useState } from 'react';
import { api, Link, navigate, notify, useApi, useUnsavedChanges } from '../../lib.jsx';
import { ErrorState, Loading } from '../../ui.jsx';
import { LessonView } from '../Lesson.jsx';
import { AdminLayout, Dialog } from './Shared.jsx';
import { Field, LEVELS, Repeatable, slugify, VideoEditor } from './ContentFields.jsx';

const languages = ['js', 'python', 'sql', 'java', 'cpp', 'bash', 'text'];
const paragraphs = [
  ['oneLine', 'In one line'], ['why', 'Why should I care?'],
  ['analogy', 'Picture it'], ['hinglish', 'Samjho aise'],
];
const newQuestion = () => ({ question: '', answer: '' });

function makeForm(topic) {
  const c = topic?.content || {};
  return {
    title: topic?.title || '', slug: topic?.slug || '', track: topic?.track || '',
    level: topic?.level || 'Beginner', mins: topic?.mins ?? 5, status: topic?.status || 'draft',
    summary: topic?.summary || '', updatedAt: topic?.updated_at, questions: topic?.questions || [],
    content: {
      oneLine: c.oneLine || '', why: c.why || '', analogy: c.analogy || '', hinglish: c.hinglish || '',
      code: c.code || '', lang: c.lang || '', codeNote: c.codeNote || '', say: c.say || '',
      steps: c.steps || [], explain: c.explain || [], points: c.points || [], mistakes: c.mistakes || [],
      videos: c.videos || [],
    },
  };
}

function previewTopic(form, section, topics, original, ownVideos) {
  const topic = { ...form, track: form.track || null, slug: form.slug || 'preview' };
  const tracks = section.tracks || [];
  const byTrackLevel = (a, b) => tracks.indexOf(a.track) - tracks.indexOf(b.track)
    || LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.sort - b.sort || a.slug.localeCompare(b.slug);
  const sort = original?.sort ?? Math.max(-1, ...topics.map((t) => t.sort)) + 1;
  const ordered = [...topics.filter((t) => t.slug !== original?.slug), { ...topic, sort }].sort(byTrackLevel);
  const i = ordered.findIndex((t) => t.slug === topic.slug);
  const trackVideos = section.track_videos[topic.track];
  const inherited = Array.isArray(trackVideos) && trackVideos.length ? trackVideos : section.videos;
  return {
    ...topic, title: topic.title || 'Untitled lesson', sectionSlug: section.slug, sectionName: section.name,
    siblings: ordered.filter((t) => t.track === topic.track),
    position: i + 1, total: ordered.length, prev: ordered[i - 1], next: ordered[i + 1],
    questions: form.questions.map((q, index) => ({ ...q, id: q.id || `preview-question-${index}` })),
    videos: [...ownVideos, ...inherited].filter((v, index, all) => all.findIndex((w) => w.url === v.url) === index),
  };
}

function LessonEditor({ section, topics, topic }) {
  const [form, setForm] = useState(() => makeForm(topic));
  const [original] = useState(() => JSON.stringify(form));
  const [autoSlug, setAutoSlug] = useState(!topic);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(null);
  const dirty = JSON.stringify(form) !== original;
  useUnsavedChanges(dirty);
  const goBack = `/admin/content/${section.slug}`;
  const update = (key, value) => setForm((before) => ({ ...before, [key]: value }));
  const updateContent = (key, value) => setForm((before) => ({ ...before, content: { ...before.content, [key]: value } }));

  const save = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api.saveTopic(section.slug, topic?.slug, form);
      notify(form.status === 'draft' ? 'Draft saved' : 'Lesson published');
      navigate(goBack, { ignoreGuard: true });
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  const showPreview = async () => {
    setBusy(true);
    setError(null);
    try {
      const videos = form.content.videos.filter((v) => v.url?.trim()).map((v) => ({
        ...v, title: v.title?.trim() || v.url, channel: v.channel?.trim() || 'YouTube',
      }));
      const normalized = videos.length ? await api.previewVideos(videos) : [];
      setPreview(previewTopic(form, section, topics, topic, normalized));
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  const field = (key, label, props = {}) => <Field name={key} label={label} error={error}
    value={form[key]} onChange={(value) => update(key, value)} {...props} />;
  const contentField = (key, label, props = {}) => <Field key={key} name={key} label={label} error={error}
    value={form.content[key]} onChange={(value) => updateContent(key, value)} {...props} />;
  const langOptions = form.content.lang && !languages.includes(form.content.lang) ? [...languages, form.content.lang] : languages;
  const listField = (key, title, addLabel, multiline = false) => <Repeatable name={key} title={title} addLabel={addLabel} error={error}
    value={form.content[key]} onChange={(value) => updateContent(key, value)} create={() => ''}>
    {(value, i, onChange) => <Field label={`${addLabel} ${i + 1}`} name={`${key}.${i}`} {...{ value, onChange, error, multiline }} />}
  </Repeatable>;

  const updateTitle = (title) => setForm((before) => ({ ...before, title, slug: autoSlug ? slugify(title) : before.slug }));
  const nestedError = error?.field?.endsWith('.id');
  return <>
    <Link to={goBack} className="small bold">← {section.name}</Link>
    <div className="dash-head">
      <h1>{topic ? 'Edit lesson' : 'New lesson'}</h1>
      <div className="admin-buttons">
        {dirty && <span className="small muted" role="status">Unsaved changes</span>}
        <button type="button" className="btn ghost" disabled={busy} onClick={showPreview}>Preview</button>
      </div>
    </div>
    <form className="admin-form" onSubmit={save} noValidate>
      <section className="card admin-form">
        <div className="card-title"><h2>Lesson details</h2></div>
        <div className="admin-fields">
          {field('title', 'Title', { required: true, onChange: updateTitle })}
          {field('slug', 'Slug', { required: true, onChange: (value) => { setAutoSlug(false); update('slug', value); } })}
          {field('track', 'Track', { options: [['', 'No track'], ...(section.tracks || []).map((t) => [t, t])] })}
          {field('level', 'Level', { options: LEVELS.map((level) => [level, level]) })}
          {field('mins', 'Minutes', { type: 'number', min: 1, max: 600 })}
          {field('status', 'Status', { options: [['draft', 'Draft'], ['published', 'Published']] })}
        </div>
        {field('summary', 'Summary', { multiline: true })}
      </section>
      <section className="card admin-form">
        <div className="card-title"><h2>Lesson content</h2></div>
        {paragraphs.slice(0, 2).map(([key, label]) => contentField(key, label, { multiline: true, required: key === 'oneLine' }))}
        <Repeatable name="steps" title="Step by step" addLabel="Step" value={form.content.steps} error={error}
          onChange={(value) => updateContent('steps', value)} create={() => ['', '']}>
          {([title, text], i, change) => <div className="admin-form">
            <Field label="Step title" name={`steps.${i}.title`} value={title} onChange={(value) => change([value, text])} error={error} />
            <Field label="Step text" name={`steps.${i}.text`} value={text} onChange={(value) => change([title, value])} error={error} multiline />
          </div>}
        </Repeatable>
        {paragraphs.slice(2).map(([key, label]) => contentField(key, label, { multiline: true }))}
        {contentField('code', 'Code', { multiline: true, className: 'mono admin-code', spellCheck: false })}
        {contentField('lang', 'Code language', { options: [['', 'None'], ...langOptions.map((lang) => [lang, lang])] })}
        {contentField('codeNote', 'Read it like this', { multiline: true })}
        {listField('points', 'Key points', 'Point')}
        {listField('mistakes', 'Common mistakes', 'Mistake')}
        {contentField('say', 'Say this in the interview', { multiline: true })}
        {listField('explain', 'Extra explanation', 'Paragraph', true)}
        <VideoEditor value={form.content.videos} onChange={(value) => updateContent('videos', value)} error={error} />
      </section>
      <section className="card">
        <Repeatable name="questions" title="Interview questions" addLabel="Question" value={form.questions} error={error}
          onChange={(value) => update('questions', value)} create={newQuestion}>
          {(question, i, change) => <div className="admin-form">
            <Field label="Question" name={`questions.${i}.question`} value={question.question}
              onChange={(value) => change({ ...question, question: value })} error={error} />
            <Field label="Answer" name={`questions.${i}.answer`} value={question.answer}
              onChange={(value) => change({ ...question, answer: value })} error={error} multiline />
          </div>}
        </Repeatable>
      </section>
      {error && <p className="form-error" role="alert">{error.field && !nestedError
        ? 'Check the highlighted field before continuing.' : error.message}</p>}
      <div className="admin-buttons">
        <button type="submit" className="btn" disabled={busy}>{busy ? 'Working…' : 'Save lesson'}</button>
        <Link to={goBack} className="btn ghost">Cancel</Link>
      </div>
    </form>
    {preview && <Dialog wide title="Lesson preview" onClose={() => setPreview(null)}>
      <LessonView t={preview} />
    </Dialog>}
  </>;
}

export function AdminLesson({ params }) {
  const state = useApi(async () => {
    const [section, topics, topic] = await Promise.all([
      api.adminSection(params.section), api.adminTopics(params.section),
      params.topic ? api.adminTopic(params.topic) : null,
    ]);
    if (topic && topic.section_slug !== section.slug) throw new Error('This lesson belongs to a different section.');
    return { section, topics, topic };
  }, [params.section, params.topic]);
  return <AdminLayout title="admin / content / lesson">
    {state.error ? <ErrorState error={state.error} onRetry={state.reload} /> : state.data
      ? <LessonEditor {...state.data} /> : <Loading rows={3} />}
  </AdminLayout>;
}
