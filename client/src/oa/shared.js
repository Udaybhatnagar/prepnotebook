// Small helpers shared by the OA pages.

// The Start button already has the exam payload; hand it to the exam page so it doesn't refetch.
const started = new Map();
export function stashStart(payload) { started.set(String(payload.attemptId), { payload, at: Date.now() }); }
export function takeStart(id) {
  const hit = started.get(String(id));
  return hit && Date.now() - hit.at < 10_000 ? hit.payload : null; // only fresh, so a later remount refetches
}

export const testPath = (testId) => {
  const i = testId.lastIndexOf('-');
  return `/oa/${testId.slice(0, i)}/${testId.slice(i + 1)}`;
};

export function clock(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${String(m).padStart(2, '0')}:${sec}`;
}

export function duration(sec) {
  if (sec === null || sec === undefined) return '—';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m ? `${m} min ${s ? `${s} s` : ''}`.trim() : `${s} s`;
}

export const STATUS_LABEL = {
  in_progress: 'In progress',
  submitted: 'Submitted',
  auto_submitted_violations: 'Auto-submitted: 5 violations',
  auto_submitted_time: 'Auto-submitted: time up',
};

export const REASON_LABEL = { manual: 'Submitted', time: 'Time up', violations: '5 violations', navigation: 'Left the test' };

export const fmtDateTime = (iso) => new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
export const pctText = (p) => (p === null || p === undefined ? '—' : `${Math.round(p)}%`);
