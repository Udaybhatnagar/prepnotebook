import { useState } from 'react';
import { api, notify } from '../../lib.jsx';
import { Dialog } from './Shared.jsx';

const actions = [
  ['make-admin', 'Make admin', 'This user will be able to manage accounts and content.'],
  ['remove-admin', 'Remove admin', 'This user will lose access to the admin panel.'],
  ['suspend', 'Suspend', 'This account will be signed out everywhere and blocked from signing in.'],
  ['unsuspend', 'Unsuspend', 'This account will be able to sign in again.'],
  ['force-logout', 'Force log out', 'End all current sessions for this account.'],
  ['reset-progress', 'Reset progress', 'Permanently clear this user’s progress, notes, tags and activity.'],
  ['temporary-password', 'Set a temporary password', 'Set a new password and end all current sessions.'],
  ['delete', 'Delete user', 'Permanently delete this account, its progress and activity.'],
];

export function UserActions({ target, actor, onDone, menu = false }) {
  const [selected, setSelected] = useState(null);
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const ownAccount = target.id === actor.id;
  const available = actions.filter(([action]) => {
    switch (action) {
      case 'make-admin': return target.role !== 'admin';
      case 'remove-admin': return target.role === 'admin' && !target.envAdmin && !ownAccount;
      case 'suspend': return target.status !== 'suspended' && !ownAccount;
      case 'unsuspend': return target.status === 'suspended';
      case 'delete': return !ownAccount;
      default: return true;
    }
  });
  const buttons = available.map(([action, label, description]) =>
    <button key={action} className={`btn ghost ${action === 'delete' ? 'admin-danger' : ''}`} type="button" onClick={(event) => {
      event.currentTarget.closest('details')?.removeAttribute('open');
      setValue('');
      setError(null);
      setSelected({ action, label, description });
    }}>{label}</button>);
  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const { action } = selected;
    try {
      await api.adminUserAction(target.id, action, action === 'delete' ? { email: value }
        : action === 'temporary-password' ? { password: value } : { confirm: true });
      setValue('');
      setSelected(null);
      notify('Account updated');
      onDone(action);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return <>
    {menu ? <details className="admin-row-menu">
      <summary className="btn ghost" aria-label={`Actions for ${target.name}`}>⋯</summary>
      <div className="admin-row-options">{buttons}</div>
    </details> : <div className="admin-buttons">{buttons}</div>}
    {selected && <Dialog title={selected.label} busy={busy} onClose={() => setSelected(null)}>
      <form className="admin-form" onSubmit={submit}>
        <p className="muted">{selected.description}</p>
        <p>{target.name} <span className="muted">({target.email})</span></p>
        {selected.action === 'delete' && <label className="field">
          <span>Type {target.email} to confirm</span>
          <input autoFocus value={value} onChange={(event) => setValue(event.target.value)} required />
        </label>}
        {selected.action === 'temporary-password' && <label className="field">
          <span>Temporary password</span>
          <input autoFocus type="password" autoComplete="new-password" value={value} minLength={8} maxLength={256}
            onChange={(event) => setValue(event.target.value)} required />
        </label>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn" type="submit" disabled={busy || (selected.action === 'delete' && value !== target.email)}>
          {busy ? 'Saving…' : selected.label}
        </button>
      </form>
    </Dialog>}
  </>;
}
