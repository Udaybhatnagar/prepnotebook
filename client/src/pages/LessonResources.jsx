import { useEffect, useId, useRef, useState } from 'react';
import { Link, ytSearch } from '../lib.jsx';
import { Icon, LevelChip, VideoCard, VideoSearch } from '../ui.jsx';

const tools = [
  ['outline', 'Outline', 'list', 'On this page'],
  ['videos', 'Hindi videos', 'play', 'Watch in Hindi'],
  ['lessons', 'Lessons', 'book', 'Course lessons'],
  ['notes', 'Notes', 'edit', 'My notes'],
];
const levels = ['Beginner', 'Intermediate', 'Advanced'];

function ResourcePanel({ title, children, onClose, id }) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog id={id} className="lesson-panel" ref={ref} aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className="lesson-panel-header">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="lesson-panel-close" aria-label="Close lesson resources" onClick={onClose}>
          <Icon name="close" size={19} />
        </button>
      </div>
      <div className="lesson-panel-body">{children}</div>
    </dialog>
  );
}

function OutlineLinks({ items, active, onJump }) {
  return (
    <nav aria-label="On this page" className="lesson-outline-links">
      <ul>
        {items.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={(event) => onJump(event, id)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function CourseLessons({ lesson, onNavigate }) {
  const base = `/learn/${lesson.sectionSlug}`;
  return (
    <div className="lesson-course">
      <p className="muted">{lesson.track ? `${lesson.sectionName} · ${lesson.track}` : lesson.sectionName}</p>
      {levels.map((level) => {
        const group = lesson.siblings.filter((item) => item.level === level);
        if (!group.length) return null;
        return (
          <section key={level}>
            <h3><LevelChip level={level} /></h3>
            <ul>
              {group.map((item) => (
                <li key={item.slug}>
                  <Link to={`${base}/${item.slug}`} onClick={onNavigate} aria-current={item.slug === lesson.slug ? 'page' : undefined}>
                    <span>{item.title}</span>
                    {item.done && <span className="lesson-course-done"><Icon name="check" /> <span className="sr-only">Read</span></span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <Link to={base} className="btn ghost" onClick={onNavigate}>View full section <Icon name="arrow" /></Link>
    </div>
  );
}

function HindiVideos({ lesson }) {
  const embeds = lesson.videos.filter((video) => video.type !== 'search').slice(0, 2);
  const searches = lesson.videos.filter((video) => video.type === 'search').slice(0, 3);
  return (
    <div className="lesson-videos">
      {embeds.map((video) => <VideoCard key={video.url} v={video} />)}
      {searches.length ? searches.map((video) => (
        <VideoSearch key={video.url} href={video.url} title={video.title.replace(/^Search: /, '').replace(/ Hindi$| in Hindi$/, '')} />
      )) : <VideoSearch href={ytSearch(`${lesson.title} in Hindi`)} title={lesson.title} />}
    </div>
  );
}

function LessonNotes({ notes }) {
  const id = useId();
  return (
    <form className="lesson-notes" onSubmit={notes.submit}>
      <label htmlFor={id}>Note for this lesson</label>
      <textarea id={id} value={notes.draft} maxLength={5000} rows={8}
        onChange={(event) => notes.edit(event.target.value)} disabled={notes.saving} />
      <div className="lesson-notes-footer">
        <button type="submit" className="btn" disabled={notes.saving || !notes.dirty}>
          {notes.saving ? 'Saving…' : 'Save note'}
        </button>
        {notes.error ? <span role="alert" className="lesson-note-error">{notes.error}</span>
          : <span role="status" className="small muted">{notes.saved ? 'Note saved' : notes.dirty ? 'Unsaved changes' : ''}</span>}
      </div>
    </form>
  );
}

export default function LessonResources({ lesson, outline, active, onJump, notes }) {
  const [panel, setPanel] = useState(null);
  const id = useId();
  const title = tools.find(([key]) => key === panel)?.[3];
  const openFromPanel = (event, section) => {
    if (onJump(event, section)) setPanel(null);
  };
  return (
    <aside className="lesson-resources" aria-label="Lesson resources">
      <div className="lesson-resource-tools">
        {tools.filter(([key]) => key !== 'notes' || notes).map(([key, label, icon]) => (
          <button key={key} type="button" data-resource={key} className={`lesson-resource-button ${key === 'outline' ? 'lesson-mobile-outline' : ''}`}
            aria-haspopup="dialog" aria-controls={panel === key ? id : undefined} onClick={() => setPanel(key)}>
            <Icon name={icon} size={17} /><span>{label}</span>
            {key === 'videos' && <span className="lesson-video-art" aria-hidden="true"><span><Icon name="play" size={21} /></span></span>}
          </button>
        ))}
      </div>
      <div className="lesson-desktop-outline">
        <h2>On this page</h2>
        <OutlineLinks items={outline} active={active} onJump={onJump} />
      </div>
      {panel && (
        <ResourcePanel id={id} title={title} onClose={() => setPanel(null)}>
          {panel === 'outline' && <OutlineLinks items={outline} active={active} onJump={openFromPanel} />}
          {panel === 'lessons' && <CourseLessons lesson={lesson} onNavigate={() => setPanel(null)} />}
          {panel === 'videos' && <HindiVideos lesson={lesson} />}
          {panel === 'notes' && notes && <LessonNotes notes={notes} />}
        </ResourcePanel>
      )}
    </aside>
  );
}
