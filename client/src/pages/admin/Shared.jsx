import { useEffect, useRef } from 'react';
import { Link } from '../../lib.jsx';

const areas = [
  ['/admin', 'Overview & Views'],
  ['/admin/users', 'Users'],
  ['/admin/content', 'Content'],
];

export function AdminLayout({ title, children }) {
  const path = window.location.pathname;
  return <>
    <div className="admin-bar">
      <div className="admin-bar-inner">
        <span className="chip admin">ADMIN</span>
        <span className="sr-only">{title}</span>
        <nav aria-label="Admin areas" className="admin-nav">
          {areas.map(([href, label]) => {
            const active = path === href || (href !== '/admin' && path.startsWith(href + '/'));
            return <Link key={href} to={href} className={`tab ${active ? 'on' : ''}`} aria-current={active ? 'page' : undefined}>{label}</Link>;
          })}
        </nav>
        <Link to="/dashboard" className="admin-back">← Back to app</Link>
      </div>
    </div>
    <div className="page admin-layout">
      <div className="admin-main">{children}</div>
    </div>
  </>;
}

export function Dialog({ title, onClose, children, wide = false, busy = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return <dialog ref={ref} className={`card admin-dialog ${wide ? 'wide' : ''}`} aria-label={title}
    onCancel={(event) => { event.preventDefault(); if (!busy) onClose(); }}>
    <div className="card-title">
      <h2>{title}</h2>
      <button className="btn ghost" type="button" onClick={onClose} disabled={busy}>Close</button>
    </div>
    {children}
  </dialog>;
}

export function OrderButtons({ label, index, size, onMove, disabled }) {
  return <div className="admin-buttons">
    <button type="button" className="btn ghost" aria-label={`Move ${label} up`}
      disabled={disabled || index === 0} onClick={() => onMove('up')}>↑</button>
    <button type="button" className="btn ghost" aria-label={`Move ${label} down`}
      disabled={disabled || index === size - 1} onClick={() => onMove('down')}>↓</button>
  </div>;
}
