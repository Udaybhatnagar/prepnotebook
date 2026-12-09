// Upgrade / request Premium. The price is display text only — there is no online payment; the admin turns Premium on.
import { useState } from 'react';
import { api, Link, notify, useApi } from '../../lib.jsx';
import { ErrorState, Loading } from '../../ui.jsx';
import './premium.css';

const FREE = ['All lessons + Hinglish summaries', 'DSA roadmap + LeetCode problems', ['Company-wise lists — a short free preview', true], 'Progress, tags and revision'];
// [text, showPremiumChip]
const item = (f) => (Array.isArray(f) ? f : [f, false]);

const FAQ = [
  ['Is my resume safe?', 'Only the text of your PDF is saved — never the file. It is used to create your interview and feedback, and you can delete it any time from the Premium page.'],
  ['Does the AI make up experience?', 'No. Fixes only reword what you wrote. Numbers in [brackets] are placeholders for you to fill in truthfully.'],
  ['Can I use voice?', 'Yes, in Chrome and Edge. Your browser turns speech into text — no audio is uploaded or stored.'],
  ['How do I get Premium?', 'Premium is ₹199 per month. Press Request Premium and the admin will contact you and turn it on for your account.'],
];

function premiumList(limits) {
  const n = (v, word) => (v === null || v === undefined ? `Unlimited ${word}` : `${v} ${word} a day`);
  return [
    'Everything in Free',
    `${n(limits?.interviews, 'AI interviews')} (text or voice)`,
    `Roast my resume — ${limits?.roasts ? `${limits.roasts} a day` : 'unlimited'}`,
    `Fix my resume — ${limits?.fixes ? `${limits.fixes} a day` : 'unlimited'}`,
    ['Company-wise DSA practice — full lists for 18 companies', true],
    ['OA tests — 30 timed, proctored online assessments', true],
    'Detailed reports with better answers',
    'Interview history and progress',
  ];
}

export function UpgradeContent({ status, onChange }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const pending = status.pendingRequest;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api.premiumRequest(message.trim());
      notify('Request sent — the admin will review it');
      setOpen(false);
      onChange?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return <div className="page prem up">
    <section className="up-hero" aria-labelledby="upgrade-title">
      <span className="prem-tag">★ Premium</span>
      <h1 id="upgrade-title">Practise the interview <em>before</em> the interview.</h1>
      <p>Everything to learn stays free. Premium adds company-wise practice, timed OA tests, AI mock interviews from your resume, an honest roast, and ready-made fixes.</p>
    </section>

    <div className="up-plans">
      <section className="prem-card up-plan" aria-labelledby="plan-free">
        <h2 id="plan-free">Free</h2>
        <div className="big">₹0</div>
        <p className="muted" style={{ margin: 0 }}>Forever</p>
        <ul>{FREE.map(item).map(([f, chip]) => <li key={f}><span className="up-check" aria-hidden="true">✓</span>{f}{chip && <> <span className="chip prem-chip">★ Premium</span></>}</li>)}</ul>
        <button type="button" className="btn soft pill" disabled>Your current plan</button>
      </section>

      <section className="prem-card prem-blue up-plan" aria-labelledby="plan-premium">
        <span className="prem-tag up-badge">Ask the admin</span>
        <h2 id="plan-premium">Premium</h2>
        <div className="big">₹199<span className="up-per">/month</span></div>
        <p style={{ margin: 0 }}>Want Premium? Ask the admin — they’ll turn it on for your account.</p>
        <ul>{premiumList(status.limits).map(item).map(([f, chip]) => <li key={f}><span className="up-check" aria-hidden="true">✓</span>{f}{chip && <> <span className="chip prem-chip">★ Premium</span></>}</li>)}</ul>
        {pending ? (
          <div className="up-sent" role="status">Request sent — the admin will review it
            <span>We’ll switch your account to Premium once it’s approved. Check back here later.</span>
          </div>
        ) : open ? (
          <form className="up-form" onSubmit={submit}>
            <label className="prem-field">
              <span style={{ color: '#fff' }}>Message for the admin (optional)</span>
              <textarea className="prem-textarea" maxLength={500} value={message} autoFocus
                placeholder="e.g. My campus placements start next month." onChange={(e) => setMessage(e.target.value)} />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="fx-buttons">
              <button type="submit" className="btn yellow pill" disabled={busy} style={{ flex: 1 }}>{busy ? 'Sending…' : 'Send request →'}</button>
              <button type="button" className="btn outline pill" onClick={() => setOpen(false)} disabled={busy}>Cancel</button>
            </div>
          </form>
        ) : (
          <button type="button" className="btn yellow pill" onClick={() => setOpen(true)}>Request Premium →</button>
        )}
      </section>
    </div>

    <div className="up-trust"><span>₹199 per month</span><span>Ask the admin to turn it on</span><span>Your resume stays private</span></div>

    <div className="up-faq">
      {FAQ.map(([q, a]) => <section key={q} className="prem-card tight"><h3>{q}</h3><p>{a}</p></section>)}
    </div>
  </div>;
}

export default function Upgrade() {
  const { data, error, reload } = useApi(api.premiumStatus, []);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!data) return <Loading rows={2} />;
  if (data.premium) {
    return <div className="page prem up">
      <section className="prem-card prem-blue up-hero" style={{ padding: 40 }}>
        <span className="prem-tag">★ Premium</span>
        <h1 style={{ color: '#fff' }}>You have Premium.</h1>
        <p style={{ color: 'var(--blue-muted)' }}>
          {data.isAdmin ? 'Always premium (admin).' : data.until ? `Active until ${new Date(data.until).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}.` : 'No end date.'}
        </p>
        <Link to="/premium" className="btn yellow pill lg">Open Premium →</Link>
      </section>
    </div>;
  }
  return <UpgradeContent status={data} onChange={reload} />;
}
