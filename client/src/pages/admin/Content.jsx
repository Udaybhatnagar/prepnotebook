import { useState } from 'react';
import { api, Link, navigate, notify, useApi } from '../../lib.jsx';
import { ErrorState, Loading } from '../../ui.jsx';
import { AdminLayout, OrderButtons } from './Shared.jsx';
import { ContentDialog, DeleteContent, Field, LEVELS, slugify, VideoEditor } from './ContentFields.jsx';
export { AdminLesson } from './LessonEditor.jsx';

const contentPath = '/admin/content';
const sectionUrl = (slug) => `${contentPath}/${encodeURIComponent(slug)}`;

function LoadError({ state }) {
  return state.error ? <ErrorState error={state.error} onRetry={state.reload} /> : <Loading rows={3} />;
}

function SectionForm({ section, close }) {
  const initial = section || { name: '', slug: '', code: '', bg: '#98a3ff', sub: '', description: '', videos: [] };
  return <ContentDialog title={section ? 'Edit section' : 'New section'} close={close}
    initial={{ ...initial, autoSlug: !section }}
    fields={(form, change, error) => {
      const field = (name, label, props = {}) => <Field name={name} label={label} error={error}
        value={form[name]} onChange={(value) => change({ ...form, [name]: value })} {...props} />;
      return <>
        <div className="admin-fields">
          {field('name', 'Name', { required: true, autoFocus: true, onChange: (name) =>
            change({ ...form, name, slug: form.autoSlug ? slugify(name) : form.slug }) })}
          {field('slug', 'Slug', { required: true, onChange: (slug) => change({ ...form, slug, autoSlug: false }) })}
          {field('code', 'Two-letter code', { required: true, maxLength: 2 })}
          {field('bg', 'Colour', { type: 'color' })}
        </div>
        {field('sub', 'Subtitle')}
        {field('description', 'Description', { multiline: true })}
        <VideoEditor title="Section Hindi videos" value={form.videos} onChange={(videos) => change({ ...form, videos })} error={error} />
      </>;
    }}
    save={async (form) => {
      const { slug } = await api.saveSection(section?.slug, { ...form, updatedAt: section?.updated_at });
      notify('Section saved');
      if (slug !== section?.slug) navigate(sectionUrl(slug), { replace: !!section });
    }} />;
}

function useMutation() {
  const [busy, setBusy] = useState(false);
  const run = async (work, after) => {
    setBusy(true);
    try {
      await work();
      after();
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      setBusy(false);
    }
  };
  return { busy, run };
}

export function AdminContent() {
  const sections = useApi(api.adminSections, []);
  const [create, setCreate] = useState(false);
  const [remove, setRemove] = useState(null);
  const { busy, run } = useMutation();
  return <AdminLayout title="admin / content">
    <div className="dash-head"><h1>Content</h1><button type="button" className="btn" onClick={() => setCreate(true)}>New section</button></div>
    {!sections.data ? <LoadError state={sections} /> : <section className="card">
      <div className="card-title"><h2>Sections</h2></div>
      {!sections.data.length && <p className="empty">No sections yet.</p>}
      <ul className="admin-list">
        {sections.data.map((section, i) => <li key={section.slug}>
          <div>
            <Link to={sectionUrl(section.slug)} className="bold">{section.name}</Link>
            <div className="small muted">{section.lessonCount} lessons · {section.questionCount} questions</div>
          </div>
          <div className="admin-buttons">
            <OrderButtons label={section.name} index={i} size={sections.data.length} disabled={busy}
              onMove={(direction) => run(() => api.reorderSection(section.slug, direction), sections.reload)} />
            <button type="button" className="btn ghost admin-danger" onClick={() => setRemove(section)}>Delete</button>
          </div>
        </li>)}
      </ul>
    </section>}
    {create && <SectionForm close={() => setCreate(false)} />}
    {remove && <DeleteContent close={() => setRemove(null)}
      item={{ ...remove, title: `Delete ${remove.name}`, success: 'Section deleted',
        description: `This permanently deletes the section, ${remove.lessonCount} lessons, ${remove.questionCount} questions and their progress records.` }}
      save={async (value) => { await api.deleteSection(remove.slug, value); sections.reload(); }} />}
  </AdminLayout>;
}

function Tracks({ section, reload }) {
  const tracks = section.tracks || [];
  const [dialog, setDialog] = useState(null);
  const { busy, run } = useMutation();
  const close = () => setDialog(null);
  const change = async (track, suffix, method, data) => {
    await api.adminTracks(section.slug, track, suffix, method, data);
    notify('Tracks updated');
    reload();
  };
  const track = dialog?.track;
  return <section className="card">
    <div className="card-title"><h2>Tracks</h2>
      <button type="button" className="btn ghost" onClick={() => setDialog({ type: 'add' })}>Add track</button>
    </div>
    {!tracks.length && <p className="empty">No tracks yet.</p>}
    <ul className="admin-list">{tracks.map((name, i) => <li key={name}>
      <b>{name}</b>
      <div className="admin-buttons">
        <OrderButtons label={name} index={i} size={tracks.length} disabled={busy}
          onMove={(direction) => run(() => api.adminTracks(section.slug, name, '/reorder', 'POST', { direction }), reload)} />
        <button type="button" className="btn ghost" onClick={() => setDialog({ type: 'rename', track: name })}>Rename</button>
        <button type="button" className="btn ghost" onClick={() => setDialog({ type: 'videos', track: name })}>Hindi videos</button>
        <button type="button" className="btn ghost admin-danger" onClick={() => setDialog({ type: 'delete', track: name })}>Delete</button>
      </div>
    </li>)}</ul>
    {['add', 'rename'].includes(dialog?.type) && <ContentDialog close={close} title={track ? 'Rename track' : 'Add track'} initial={track || ''}
      fields={(value, changeValue, error) => <Field label="Track name" name="name" autoFocus required
        value={value} onChange={changeValue} error={error} />}
      save={(name) => change(track, '', track ? 'PUT' : 'POST', { name })} />}
    {dialog?.type === 'videos' && <ContentDialog close={close} title={`Hindi videos · ${track}`} initial={Object.hasOwn(section.track_videos, track) ? section.track_videos[track] : []}
      fields={(value, changeValue, error) => <VideoEditor value={value} onChange={changeValue} error={error} />}
      save={(value) => change(track, '/videos', 'PUT', { videos: value })} />}
    {dialog?.type === 'delete' && <ContentDialog close={close} title={`Delete ${track}`} initial="" submit="Delete track"
      description="Lessons in this track will move to the destination you choose."
      fields={(value, changeValue, error) => <Field label="Move lessons to" name="moveTo" value={value} onChange={changeValue} error={error}
        options={[[ '', 'No track' ], ...tracks.filter((name) => name !== track).map((name) => [name, name])]} />}
      save={(value) => change(track, '', 'DELETE', { moveTo: value || null })} />}
  </section>;
}

function Lessons({ section, topics, reload }) {
  const [query, setQuery] = useState('');
  const [dialog, setDialog] = useState(null);
  const { busy, run } = useMutation();
  const search = query.trim().toLowerCase();
  const base = sectionUrl(section.slug) + '/lessons';
  const groups = [...(section.tracks || []), null].flatMap((track) => LEVELS.map((level) => ({
    track, level, topics: topics.filter((topic) => topic.track === track && topic.level === level),
  }))).filter((group) => group.topics.some((t) => `${t.title} ${t.slug}`.toLowerCase().includes(search)));
  const close = () => setDialog(null);
  const target = dialog?.topic;
  return <section className="card">
    <div className="card-title"><h2>Lessons</h2><Link className="btn" to={base + '/new'}>New lesson</Link></div>
    <Field label="Search lessons" name="query" type="search" value={query} onChange={setQuery} />
    {!groups.length && <p className="empty">{search ? 'No lessons match your search.' : 'No lessons yet.'}</p>}
    {groups.map((group) => <div className="admin-lesson-group" key={JSON.stringify([group.track, group.level])}>
      <h3>{group.track || 'No track'} · {group.level}</h3>
      <ul className="admin-list">
        {group.topics.map((topic, i) => `${topic.title} ${topic.slug}`.toLowerCase().includes(search) && <li key={topic.slug}>
          <div>
            <Link className="bold" to={`${base}/${topic.slug}/edit`}>{topic.title}</Link>
            <div className="chips"><span className={`chip ${topic.status === 'published' ? 'ok' : 'admin'}`}>
              {topic.status === 'published' ? 'Published' : 'Draft'}
            </span></div>
          </div>
          <div className="admin-buttons">
            <OrderButtons label={topic.title} index={i} size={group.topics.length} disabled={busy}
              onMove={(direction) => run(() => api.reorderTopic(topic.slug, direction), reload)} />
            <button type="button" className="btn ghost" onClick={() => setDialog({ type: 'duplicate', topic })}>Duplicate</button>
            <button type="button" className="btn ghost admin-danger" onClick={() => setDialog({ type: 'delete', topic })}>Delete</button>
          </div>
        </li>)}
      </ul>
    </div>)}
    {dialog?.type === 'duplicate' && <ContentDialog title="Duplicate as draft" close={close} initial={target.slug.slice(0, 95).replace(/-+$/, '') + '-copy'} submit="Duplicate"
      fields={(value, onChange, error) => <Field label="New lesson slug" name="slug" value={value} onChange={onChange} error={error} required />}
      save={async (value) => { const { slug } = await api.duplicateTopic(target.slug, value); navigate(`${base}/${slug}/edit`); }} />}
    {dialog?.type === 'delete' && <DeleteContent close={close} item={{ ...target, title: `Delete ${target.title}`,
      description: 'This permanently deletes the lesson, its questions and their progress records.', success: 'Lesson deleted' }}
      save={async (value) => { await api.deleteTopic(target.slug, value); reload(); }} />}
  </section>;
}

export function AdminSection({ params }) {
  const state = useApi(async () => {
    const [section, topics] = await Promise.all([api.adminSection(params.section), api.adminTopics(params.section)]);
    return { section, topics };
  }, [params.section]);
  const [edit, setEdit] = useState(false);
  const data = state.data;
  return <AdminLayout title="admin / content / section">
    <Link to={contentPath} className="small bold">← All sections</Link>
    {!data ? <LoadError state={state} /> : <>
      <div className="dash-head"><h1>{data.section.name}</h1>
        <button type="button" className="btn ghost" onClick={() => setEdit(true)}>Edit section</button>
      </div>
      <Tracks section={data.section} reload={state.reload} />
      <Lessons section={data.section} topics={data.topics} reload={state.reload} />
      {edit && <SectionForm section={data.section} close={() => { setEdit(false); state.reload(); }} />}
    </>}
  </AdminLayout>;
}
