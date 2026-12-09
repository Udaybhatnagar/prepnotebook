// Admin: OA attempts for one user (with reset) and OA numbers for the overview.
import { useState } from 'react';
import { api, notify, useApi } from '../../lib.jsx';
import { Dialog } from './Shared.jsx';
import { fmtDay } from '../Admin.jsx';

const ENDED = {
  in_progress: 'In progress', submitted: 'Submitted', auto_submitted_violations: '5 violations', auto_submitted_time: 'Time up',
};

export function OaAttemptsCard({ userId }) {
  const { data, error, loading, reload } = useApi(() => api.adminOaAttempts(userId), [userId]);
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const reset = async () => {
    setBusy(true);
    try {
      await api.adminOaReset(target.id);
      notify('Attempt reset');
      setTarget(null);
      reload();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="card" aria-label="OA attempts">
      <div className="card-title"><h2>OA attempts</h2>{data && <span className="mono small muted">{data.length}</span>}</div>
      {error ? <p className="muted">{error.message}</p> : loading && !data ? <div className="skeleton" style={{ height: 80 }} />
        : !data.length ? <div className="empty">No OA attempts yet.</div> : (
          <div className="table-scroll">
            <table className="utable" style={{ minWidth: 680 }}>
              <thead><tr><th>TEST</th><th>DATE</th><th>SCORE</th><th>VIOLATIONS</th><th>REASON</th><th /></tr></thead>
              <tbody>
                {data.map((a) => (
                  <tr key={a.id}>
                    <td><b>{a.subjectName} · {a.title}</b></td>
                    <td className="small muted">{fmtDay(a.startedAt)}</td>
                    <td className="num">{a.status === 'in_progress' ? '—' : `${a.score}/${a.maxScore} · ${Math.round(a.percent)}%`} {a.passed && <span className="chip ok">pass</span>}</td>
                    <td className="num">{a.violations}</td>
                    <td className="small">{a.status === 'submitted' && a.reason === 'navigation' ? 'Left the page' : ENDED[a.status]}</td>
                    <td><button type="button" className="btn ghost admin-danger" onClick={() => setTarget(a)}>Reset attempt</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      {target && (
        <Dialog title="Reset this OA attempt?" onClose={() => setTarget(null)} busy={busy}>
          <p>This deletes the attempt for <b>{target.subjectName} · {target.title}</b> ({fmtDay(target.startedAt)}), including its answers and violation log. The action is recorded in the activity log.</p>
          <div className="admin-buttons">
            <button type="button" className="btn ghost" onClick={() => setTarget(null)} disabled={busy}>Cancel</button>
            <button type="button" className="btn admin-danger" onClick={reset} disabled={busy}>{busy ? 'Resetting…' : 'Reset attempt'}</button>
          </div>
        </Dialog>
      )}
    </section>
  );
}

export function useOaOverview() {
  return useApi(api.adminOaOverview, []);
}

export function OaKpis({ data }) {
  if (!data) return null;
  return <>
    <div className="card"><div className="stat-label">OA attempts this week</div><div className="big-num">{data.attemptsWeek}</div>
      <div className="stat-note">{data.inProgress} in progress now</div></div>
    <div className="card"><div className="stat-label">Auto-submitted for violations</div><div className="big-num">{data.violationsWeek}</div>
      <div className="stat-note">this week · {data.violationsTotal} all time</div></div>
  </>;
}

export function HardestTests({ data }) {
  if (!data) return null;
  return (
    <section className="card" aria-label="Hardest OA tests">
      <div className="card-title"><h2>Hardest OA tests</h2><span className="small muted">lowest average score</span></div>
      {!data.hardest.length ? <div className="empty">No finished OA attempts yet.</div> : (
        <ul className="admin-list">
          {data.hardest.map((t) => (
            <li key={t.id}>
              <span>{t.subjectName} · Test {t.number}: {t.title} <span className="small muted">({t.attempts} attempt{t.attempts === 1 ? '' : 's'}, {t.passRate}% passed)</span></span>
              <span className="mono">{t.avgPercent}%</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
