// Shared bits for the Premium screens.
import { api, Link, notify, useApi } from '../../lib.jsx';
import { ErrorState, Loading } from '../../ui.jsx';
import { UpgradeContent } from './Upgrade.jsx';
import './premium.css';

export const ROLES = [
  'React / MERN developer', 'Frontend developer', 'Backend developer (Node.js)', 'Full-stack developer',
  'Python backend', 'Java developer', 'Data analyst', 'Software engineer (fresher)',
];
export const LEVEL_LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
export const SPICE_LABEL = { honest: 'Honest', spicy: 'Spicy', extra: 'Extra spicy' };

export function ago(iso) {
  if (!iso) return '';
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  const d = Math.floor(s / 86400);
  if (d === 1) return 'yesterday';
  if (d < 7) return `${d} days ago`;
  if (d < 14) return 'last week';
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

export const fmtDate = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

/** Colour for a score bar: green ≥ 8, yellow ≥ 6, red below (out of 10). */
export const scoreColor = (score, outOf = 10) => {
  const s = (score / outOf) * 10;
  return s >= 8 ? '#22c55e' : s >= 6 ? 'var(--yellow)' : '#ef4444';
};
export const scoreChip = (score, outOf = 10) => {
  const s = (score / outOf) * 10;
  return s >= 8 ? 'green' : s >= 6 ? 'yellow' : 'red';
};

export async function copyText(text, label = 'Copied') {
  try {
    await navigator.clipboard.writeText(text);
    notify(label);
  } catch {
    notify('Couldn’t copy — please select the text and copy it yourself.', 'error');
  }
}

export function ScoreBar({ value, outOf = 10, label }) {
  return <div className="sbar" role="img" aria-label={label ? `${label}: ${value} out of ${outOf}` : `${value} out of ${outOf}`}>
    <span style={{ width: `${Math.max(0, Math.min(100, (100 * value) / outOf))}%`, background: scoreColor(value, outOf) }} />
  </div>;
}

/** Top bar for the tool pages: ← Premium, title, extras and actions. */
export function PremiumTop({ title, children, actions }) {
  return <div className="prem-top">
    <div className="prem-top-inner">
      <Link to="/premium" className="prem-back no-print">← Premium</Link>
      <h1>{title}</h1>
      {children}
      {actions && <div className="prem-top-actions">{actions}</div>}
    </div>
  </div>;
}

export function DemoNote({ status }) {
  if (!status?.demo) return null;
  return <p className="prem-demo no-print" role="note">Demo mode: no AI key is set, so results are sample answers. See the README to add a free Gemini or Groq key.</p>;
}

/**
 * Loads /api/premium/status and renders children(status, reload) for premium users,
 * or the Upgrade page for everyone else.
 */
export function PremiumGate({ children }) {
  const status = useApi(api.premiumStatus, []);
  if (status.error) return <ErrorState error={status.error} onRetry={status.reload} />;
  if (!status.data) return <Loading rows={2} />;
  if (!status.data.premium) return <UpgradeContent status={status.data} onChange={status.reload} />;
  return children(status.data, status.reload);
}

export function errorMessage(err) {
  if (err?.code === 'PREMIUM_REQUIRED') return 'Your Premium access has ended. Reload the page to see your options.';
  return err?.message || 'Something went wrong.';
}
