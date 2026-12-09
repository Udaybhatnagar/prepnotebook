// /premium/interview/:id — live mock interview (text or voice via the browser's Web Speech API).
import { useCallback, useEffect, useRef, useState } from 'react';
import { api, Link, navigate, notify, useApi } from '../../lib.jsx';
import { ErrorState, Loading } from '../../ui.jsx';
import { errorMessage, LEVEL_LABEL, PremiumGate, PremiumTop } from './Shared.jsx';

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
const TTS = typeof window !== 'undefined' && 'speechSynthesis' in window;
const MUTE_KEY = 'pn_interview_muted';
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function MicIcon({ size = 34 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>;
}

function speak(text) {
  if (!TTS || !text) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  u.voice = voices.find((v) => v.lang === 'en-IN') || voices.find((v) => v.lang?.startsWith('en')) || null;
  u.lang = u.voice?.lang || 'en-IN';
  u.rate = 1;
  window.speechSynthesis.speak(u);
}

function aiLabel(m, plan) {
  if (m.kind === 'followup') return 'Follow-up';
  const t = plan[m.topicIndex] || {};
  const src = String(t.source || '').trim();
  const from = /^your\b/i.test(src) ? `from ${src}` : src || t.title || '';
  return `Question ${m.topicIndex + 1}${from ? ` · ${from}` : ''}`;
}
function userLabel(m) {
  if (m.skipped) return 'Skipped';
  return m.spoken ? `Your answer · spoken${m.seconds ? ` · ${mmss(m.seconds)}` : ''}` : 'Your answer · typed';
}

function Live({ initial, reload }) {
  const id = initial.id;
  const plan = initial.plan;
  const total = plan.length;
  const [messages, setMessages] = useState(initial.messages);
  const [current, setCurrent] = useState(initial.currentIndex);
  const [text, setText] = useState('');
  const [thinking, setThinking] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [voice, setVoice] = useState(initial.mode === 'voice' && !!SR);
  const [muted, setMuted] = useState(() => { try { return localStorage.getItem(MUTE_KEY) === '1'; } catch { return false; } });
  const [recording, setRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [micError, setMicError] = useState('');
  const [now, setNow] = useState(Date.now());

  const recRef = useRef(null);
  const wantRef = useRef(false);
  const baseRef = useRef('');
  const textRef = useRef('');
  const spokenRef = useRef({ used: false, seconds: 0, startedAt: 0 });
  const endRef = useRef(null);
  const textareaRef = useRef(null);
  const spokenIdx = useRef(-1);

  textRef.current = text;
  const done = current >= total;
  const lastAi = [...messages].reverse().find((m) => m.from === 'ai');
  const tip = lastAi?.tip || plan[Math.min(current, total - 1)]?.tip;

  // Clock and recording timer.
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  useEffect(() => {
    if (!recording) return undefined;
    const t = setInterval(() => setRecSeconds(Math.round((Date.now() - spokenRef.current.startedAt) / 1000)), 250);
    return () => clearInterval(t);
  }, [recording]);

  // Read new questions aloud in voice mode.
  useEffect(() => {
    const idx = messages.length - 1;
    const m = messages[idx];
    if (!m || m.from !== 'ai' || idx === spokenIdx.current) return;
    spokenIdx.current = idx;
    if (voice && !muted) speak(m.text);
  }, [messages, voice, muted]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [messages.length, thinking]);

  // Stop the mic and speech when leaving the page.
  useEffect(() => () => {
    wantRef.current = false;
    try { recRef.current?.abort(); } catch { /* already stopped */ }
    if (TTS) window.speechSynthesis.cancel();
  }, []);

  const stopRec = useCallback(() => {
    if (!wantRef.current && !recRef.current) return;
    wantRef.current = false;
    try { recRef.current?.stop(); } catch { /* ignore */ }
    recRef.current = null;
    if (spokenRef.current.startedAt) {
      spokenRef.current.seconds += Math.round((Date.now() - spokenRef.current.startedAt) / 1000);
      spokenRef.current.startedAt = 0;
    }
    setRecording(false);
  }, []);

  const startRec = () => {
    if (!SR) return;
    setMicError('');
    if (TTS) window.speechSynthesis.cancel();
    const rec = new SR();
    rec.lang = 'en-IN';
    rec.interimResults = true;
    rec.continuous = true;
    baseRef.current = textRef.current.trim() ? textRef.current.trim() + ' ' : '';
    rec.onresult = (e) => {
      let said = '';
      for (let i = 0; i < e.results.length; i++) said += e.results[i][0].transcript;
      setText((baseRef.current + said).replace(/\s+/g, ' ').trimStart().slice(0, 2000));
    };
    rec.onerror = (e) => {
      if (e.error === 'no-speech' || e.error === 'aborted') return;
      wantRef.current = false;
      setMicError(e.error === 'not-allowed' || e.error === 'service-not-allowed'
        ? 'Microphone access is blocked. Allow the mic from the icon in your address bar, or type your answer instead.'
        : e.error === 'audio-capture' ? 'No microphone was found. Plug one in, or type your answer instead.'
          : e.error === 'network' ? 'Voice typing needs an internet connection. You can type your answer instead.'
            : 'Voice typing stopped. Tap the mic to try again, or type instead.');
    };
    rec.onend = () => {
      // Chrome ends recognition after a pause; keep listening until the user taps stop.
      if (wantRef.current && recRef.current === rec) {
        baseRef.current = textRef.current.trim() ? textRef.current.trim() + ' ' : '';
        try { rec.start(); return; } catch { /* fall through */ }
      }
      if (recRef.current === rec) stopRec();
    };
    try {
      rec.start();
    } catch {
      setMicError('Couldn’t start the microphone. Please try again.');
      return;
    }
    recRef.current = rec;
    wantRef.current = true;
    spokenRef.current.used = true;
    spokenRef.current.startedAt = Date.now();
    setRecSeconds(0);
    setRecording(true);
  };

  const applyTurn = (r) => {
    setMessages((m) => [...m, r.answer, ...(r.next ? [r.next] : [])]);
    setCurrent(r.done ? total : r.next.topicIndex);
    setText('');
    spokenRef.current = { used: false, seconds: 0, startedAt: 0 };
    setRecSeconds(0);
  };

  const finish = async (confirmFirst) => {
    if (confirmFirst && !done && !window.confirm('End the interview now? Questions you haven’t answered won’t be scored.')) return;
    stopRec();
    setFinishing(true);
    try {
      await api.finishInterview(id);
      navigate(`/premium/report/${id}`, { replace: true });
    } catch (err) {
      notify(errorMessage(err), 'error');
      setFinishing(false);
    }
  };

  const handle = async (call) => {
    stopRec();
    setThinking(true);
    try {
      const r = await call();
      applyTurn(r);
      if (r.done) await finish(false);
      else setTimeout(() => textareaRef.current?.focus({ preventScroll: true }), 50);
    } catch (err) {
      notify(errorMessage(err), 'error');
      if (err.status === 409) reload();
    } finally {
      setThinking(false);
    }
  };

  const send = () => {
    const answer = text.trim();
    if (!answer) return notify('Type or say an answer first.', 'error');
    const sp = spokenRef.current;
    const seconds = sp.seconds + (sp.startedAt ? Math.round((Date.now() - sp.startedAt) / 1000) : 0);
    handle(() => api.answerInterview(id, { text: answer, spoken: sp.used, seconds }));
  };
  const skip = () => handle(() => api.skipQuestion(id));
  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    try { localStorage.setItem(MUTE_KEY, next ? '1' : '0'); } catch { /* ignore */ }
    if (next && TTS) window.speechSynthesis.cancel();
  };
  const typeInstead = () => { stopRec(); setVoice(false); setTimeout(() => textareaRef.current?.focus(), 30); };

  const busy = thinking || finishing;
  const elapsed = Math.max(0, Math.round((now - new Date(initial.startedAt).getTime()) / 1000));
  const topicStatus = (i) => {
    if (i === current && !done) return 'current';
    const answers = messages.filter((m) => m.from === 'user' && m.topicIndex === i);
    if (!answers.length) return '';
    return answers.every((m) => m.skipped) ? 'skipped' : 'done';
  };

  return <>
    <PremiumTop title="AI interview" actions={<>
      <span className="prem-timer" aria-label={`Time ${mmss(elapsed)}`}>{mmss(elapsed)}</span>
      <button type="button" className="btn outline pill" onClick={() => finish(true)} disabled={busy}>
        {finishing ? 'Building your report…' : 'End & get report'}
      </button>
    </>}>
      <span className="pchip blue">{initial.role}</span>
      <span className="pchip yellow">{LEVEL_LABEL[initial.level]}</span>
      {TTS && <button type="button" className="pchip" style={{ border: 0 }} aria-pressed={!muted} onClick={toggleMute}
        title="Read questions aloud">{muted ? '🔇 Voice off' : '🔊 Voice on'}</button>}
    </PremiumTop>
    <div className="prem-top" style={{ borderTop: 0 }}>
      <div className="iv-progress" style={{ '--n': total }}>
        <b>Question {Math.min(current + 1, total)} of {total}</b>
        <div className="iv-segs" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(current, total)} aria-label="Interview progress">
          {plan.map((_, i) => <span key={i} className={i < current ? 'done' : i === current ? 'current' : ''} />)}
        </div>
      </div>
    </div>

    <div className="page prem">
      <div className="prem-split">
        <div className="prem-stack">
          <div className="iv-chat" aria-live="polite" aria-relevant="additions">
            {messages.map((m, i) => m.from === 'ai' ? (
              <div className="iv-msg" key={i}>
                <span className="iv-avatar" aria-hidden="true">AI</span>
                <div className="iv-bubble"><div className="prem-label">{aiLabel(m, plan)}</div><p>{m.text}</p></div>
              </div>
            ) : (
              <div className={`iv-msg me ${m.skipped ? 'skipped' : ''}`} key={i}>
                <span className="iv-avatar" aria-hidden="true">U</span>
                <div className="iv-bubble"><div className="prem-label">{userLabel(m)}</div>{!m.skipped && <p>{m.text}</p>}</div>
              </div>
            ))}
            {busy && <div className="iv-msg" role="status">
              <span className="iv-avatar" aria-hidden="true">AI</span>
              <div className="iv-bubble"><span className="sr-only">{finishing ? 'Building your report' : 'The interviewer is thinking'}</span>
                <span className="iv-dots" aria-hidden="true"><i /><i /><i /></span>
                {finishing && <span className="small muted" style={{ marginLeft: 10 }}>Building your report…</span>}
              </div>
            </div>}
            <div ref={endRef} />
          </div>

          {!done && <section className="prem-card iv-answer" aria-label="Your answer">
            {voice ? <div className="iv-rec">
              <button type="button" className={`iv-mic ${recording ? 'on' : ''}`} onClick={recording ? stopRec : startRec} disabled={busy}
                aria-label={recording ? 'Stop recording' : 'Start recording your answer'} aria-pressed={recording}><MicIcon /></button>
              <div className="iv-rec-info">
                <b aria-live="polite">{recording ? `Listening… ${mmss(recSeconds)}` : text ? 'Paused — tap the mic to add more' : 'Tap the mic and answer out loud'}</b>
                <div className={`iv-wave ${recording ? 'on' : ''}`} aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} />)}</div>
              </div>
              <p className="iv-hint">{recording ? 'Tap the button to stop. You can edit the text before sending.' : 'Speech turns into text in your browser. No audio is recorded.'}</p>
            </div> : initial.mode === 'voice' && !SR
              ? <p className="iv-notice">Voice works in Chrome and Edge — use text instead.</p> : null}
            {micError && <p className="iv-notice" role="alert">{micError}</p>}
            <label className="prem-field">
              <span>{voice ? 'What we heard (edit if needed)' : 'Your answer'}</span>
              <textarea ref={textareaRef} className="prem-textarea" rows={4} maxLength={2000} value={text} disabled={busy}
                placeholder={voice ? 'Your words will appear here…' : 'Type your answer like you would say it in the interview.'}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } }} />
              <span className="tiny muted" style={{ fontWeight: 500, textAlign: 'right' }}>{text.length}/2000 · Ctrl+Enter to send</span>
            </label>
            <div className="iv-buttons">
              <button type="button" className="btn blue pill" onClick={send} disabled={busy || !text.trim()}>Send answer →</button>
              {voice
                ? <button type="button" className="btn outline pill" onClick={typeInstead} disabled={busy}>Type instead</button>
                : SR && <button type="button" className="btn outline pill" onClick={() => setVoice(true)} disabled={busy}>Use voice</button>}
              <button type="button" className="btn soft pill" onClick={skip} disabled={busy}>Skip question</button>
              {TTS && <button type="button" className="link-strong" onClick={() => speak(lastAi?.text)} disabled={!lastAi}>Hear question again</button>}
            </div>
          </section>}
          {done && !finishing && <section className="prem-card" style={{ textAlign: 'center' }}>
            <h2>That’s all 8 questions.</h2>
            <p className="muted">Get your score and stronger sample answers.</p>
            <button type="button" className="btn blue pill lg" onClick={() => finish(false)}>Get my report →</button>
          </section>}
        </div>

        <aside className="prem-side" aria-label="Interview plan and tips">
          <section className="prem-card">
            <h2>Built from your resume</h2>
            <ol className="iv-plan">
              {plan.map((t, i) => {
                const s = topicStatus(i);
                return <li key={i} className={s}>
                  <span className={`iv-dot ${s}`} aria-hidden="true">{s === 'done' ? '✓' : s === 'current' ? '•' : s === 'skipped' ? '–' : ''}</span>
                  <span>{t.title}<span className="sr-only">{s ? ` (${s})` : ''}</span></span>
                </li>;
              })}
            </ol>
          </section>
          {tip && !done && <section className="prem-card prem-lemon iv-tip tilt-r">
            <h2>Tip for this answer</h2>
            <p>{tip}</p>
          </section>}
          <p className="iv-privacy">Voice uses your browser’s microphone. Nothing is recorded — only the text of your answer is saved for your report.</p>
        </aside>
      </div>
    </div>
  </>;
}

function InterviewPage({ id }) {
  const { data, error, reload } = useApi(() => api.interview(id), [id]);
  useEffect(() => {
    if (data?.status === 'finished') navigate(`/premium/report/${id}`, { replace: true });
  }, [data, id]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!data || data.status === 'finished') return <Loading rows={3} />;
  if (data.status === 'abandoned') {
    return <div className="page prem"><section className="prem-card state">
      <h2>This interview was not finished</h2>
      <p>Interviews left open for more than 2 hours are closed when you start a new one.</p>
      <Link to="/premium" className="btn blue pill">Back to Premium</Link>
    </section></div>;
  }
  return <Live key={data.messages.length} initial={data} reload={reload} />;
}

export default function PremiumInterview({ params }) {
  return <PremiumGate>{() => <InterviewPage id={params.id} />}</PremiumGate>;
}
