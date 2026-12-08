import { useId, useState } from 'react';
import { notify } from '../../lib.jsx';
import { Dialog, OrderButtons } from './Shared.jsx';

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
export const slugify = (value) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const videoRow = () => ({ url: '', title: '', channel: '', note: '' });

export function Field({ label, name, error, value, onChange, options, multiline, ...props }) {
  const id = useId();
  const message = error?.field === name ? error.message : null;
  const input = { id, ...props, value, onChange: (event) => onChange(event.target.value),
    'aria-invalid': !!message, 'aria-describedby': message ? id + '-error' : undefined };
  return <div className="field admin-field">
    <label htmlFor={id}>{label}</label>
    {options ? <select {...input}>{options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select>
      : multiline ? <textarea {...input} /> : <input {...input} />}
    {message && <span id={id + '-error'} className="form-error" role="alert">{message}</span>}
  </div>;
}

export function Repeatable({ title, addLabel, value, onChange, create, children, error, name }) {
  const move = (index, direction) => {
    const items = [...value];
    const target = index + (direction === 'up' ? -1 : 1);
    [items[index], items[target]] = [items[target], items[index]];
    onChange(items);
  };
  return <fieldset className="admin-repeat">
    <legend>{title}</legend>
    {error?.field === name && <p className="form-error" role="alert">{error.message}</p>}
    {value.map((row, i) => <div className="admin-repeat-row" key={row?.id || i}>
      {children(row, i, (next) => onChange(value.map((item, j) => j === i ? next : item)))}
      <div className="admin-buttons">
        <OrderButtons label={`${addLabel.toLowerCase()} ${i + 1}`} index={i} size={value.length} onMove={(direction) => move(i, direction)} />
        <button type="button" className="btn ghost admin-danger" onClick={() => onChange(value.filter((_, j) => i !== j))}
          aria-label={`Remove ${addLabel.toLowerCase()} ${i + 1}`}>Remove</button>
      </div>
    </div>)}
    <button type="button" className="btn ghost" onClick={() => onChange([...value, create()])}>Add {addLabel.toLowerCase()}</button>
  </fieldset>;
}

export function VideoEditor({ value, onChange, error, title = 'Hindi videos' }) {
  return <Repeatable {...{ title, value, onChange, error }} name="videos" addLabel="Video" create={videoRow}>
    {(video, i, change) => <div className="admin-fields">
      {[
        ['url', 'YouTube link or search text'], ['title', 'Video title'], ['channel', 'Channel'], ['note', 'Video note'],
      ].map(([key, label]) => <Field key={key} name={`videos.${i}.${key}`} label={label} error={error}
        value={video[key] || ''} onChange={(value) => change({ ...video, [key]: value })} />)}
    </div>}
  </Repeatable>;
}

export function ContentDialog({ title, close, initial, save, fields, submit = 'Save', description, canSubmit = () => true }) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const submitForm = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await save(value);
      close();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };
  return <Dialog title={title} onClose={close} busy={busy}>
    <form className="admin-form" onSubmit={submitForm}>
      {description && <p className="muted">{description}</p>}
      {fields?.(value, setValue, error)}
      {error && !error.field && <p className="form-error" role="alert">{error.message}</p>}
      <div className="admin-buttons">
        <button type="submit" className="btn" disabled={busy || !canSubmit(value)}>{busy ? 'Saving…' : submit}</button>
      </div>
    </form>
  </Dialog>;
}

export function DeleteContent({ item, close, save }) {
  return <ContentDialog title={item.title} close={close} initial="" submit="Delete"
    description={item.description} canSubmit={(value) => value === item.slug}
    fields={(value, change, error) => <Field name="confirmSlug" label={`Type ${item.slug} to confirm`} autoFocus
      value={value} onChange={change} error={error} />}
    save={async (value) => { await save(value); notify(item.success); }} />;
}
