// /premium/interview/:id — live mock interview in "Focus mode" with Nova, the animated interviewer.
// Text or voice via the browser's Web Speech API. The site header and footer are hidden on this page.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { api, Link, navigate, notify, useApi } from '../../lib.jsx';
import { ErrorState } from '../../ui.jsx';
import { errorMessage, LEVEL_LABEL, PremiumGate } from './Shared.jsx';
import NovaAvatar from './NovaAvatar.jsx';

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
const TTS = typeof window !== 'undefined' && 'speechSynthesis' in window;
const MUTE_KEY = 'pn_interview_muted';
const MAX = 2000;
const ASK_FLASH_MS = 1500;
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** "ShopKart: MongoDB choice" → "MongoDB choice"; long names are cut to ~14 characters. */
function shortTopic(title = '') {
  const t = String(title).includes(': ') ? String(title).split(': ').pop() : String(title);
  return t.length > 14 ? `${t.slice(0, 13).trimEnd()}…` : t;
}

function MicIcon({ size = 38 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>;
}

// Nova is drawn as a man, so prefer a male voice. The Web Speech API has no gender field,
// so this matches well-known male voice names; otherwise it falls back to any English voice.
const MALE_VOICE = /(ravi|prabhat|madhur|kunal|hemant|david|mark|guy|george|ryan|james|daniel|alex|fred|rishi|aaron|arthur|male)/i;
function pickVoice(voices) {
  const en = voices.filter((v) => v.lang?.toLowerCase().startsWith('en'));
  const inMale = en.find((v) => v.lang === 'en-IN' && MALE_VOICE.test(v.name));
  return inMale || en.find((v) => MALE_VOICE.test(v.name)) || en.find((v) => v.lang === 'en-IN') || en[0] || null;
}

/** Speak text aloud; callbacks fire only for the latest utterance. */
function speak(text, { onStart, onEnd, onBoundary } = {}) {
  if (!TTS || !text) return null;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = pickVoice(window.speechSynthesis.getVoices());
  u.lang = u.voice?.lang || 'en-IN';
  u.rate = 1;
  u.onstart = () => onStart?.(u);
  u.onend = () => onEnd?.(u);
  u.onerror = () => onEnd?.(u); // also fires when cancel() interrupts it
  u.onboundary = () => onBoundary?.(u);
  window.speechSynthesis.speak(u);
  return u;
}

/** Nova's stage from the page's existing state. Order matters: thinking > listening > asking > idle. */
function useInterviewStage({ thinking, recording, speaking, askFlash }) {
  if (thinking) return 'thinking';
  if (recording) return 'listening';
  if (speaking || askFlash) return 'asking';
  return 'idle';
}

/**
 * Drive the meter bars from the real mic volume (desktop only; phones keep the CSS animation so a
 * second mic stream never competes with speech recognition). Returns true while the analyser runs.
 */
function useMicLevel(active, barsRef) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const AC = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;
    if (!active || !AC || !navigator.mediaDevices?.getUserMedia || !window.matchMedia?.('(pointer: fine)').matches) return undefined;
    let stopped = false;
    let raf = 0;
    let stream;
    let ctx;
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (stopped) { stream.getTracks().forEach((t) => t.stop()); return; }
        ctx = new AC();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        ctx.createMediaStreamSource(stream).connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        setLive(true);
        const tick = () => {
          analyser.getByteFrequencyData(data);
          const bars = barsRef.current?.children || [];
          for (let i = 0; i < bars.length; i++) bars[i].style.height = `${6 + Math.round((data[i + 1] / 255) * 34)}px`;
          raf = requestAnimationFrame(tick);
        };
        tick();
      } catch { /* no permission or no device: the CSS animation is used instead */ }
    })();
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
      ctx?.close().catch(() => {});
      for (const b of barsRef.current?.children || []) b.style.height = '';
      setLive(false);
    };
  }, [active, barsRef]);
  return live;
}

/** Native <dialog> as a modal: focus trap + Esc come from the browser; focus returns to the opener. */
function Modal({ open, onClose, className = '', labelledBy, returnTo, children }) {
  const ref = useRef(null);
  const opener = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      opener.current = returnTo?.current || document.activeElement;
      d.showModal();
      d.querySelector('[data-autofocus]')?.focus();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);
  const closed = () => {
    onClose();
    const el = opener.current;
    opener.current = null;
    if (el?.isConnected) setTimeout(() => el.focus(), 0);
  };
  return <dialog ref={ref} className={`fm-modal ${className}`} aria-labelledby={labelledBy} onClose={closed}
    onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
    <div className="fm-modal-inner">{children}</div>
  </dialog>;
}

function Live({ initial, reload }) {
  const id = initial.id;
  const plan = initial.plan;
  const total = plan.length;
  const [messages, setMessages] = useState(initial.messages);
  const [current, setCurrent] = useState(initial.currentIndex);
  const [text, setText] = useState('');
  const [thinking, setThinking] = useState(false);
  const [sendKind, setSendKind] = useState(null); // 'send' | 'skip' while a request is in flight
  const [finishing, setFinishing] = useState(false);
  const [micMode, setMicMode] = useState(initial.mode === 'voice' && !!SR);
  const [muted, setMuted] = useState(() => {
    try { const saved = localStorage.getItem(MUTE_KEY); if (saved !== null) return saved === '1'; } catch { /* ignore */ }
    return initial.mode !== 'voice';
  });
  const [recording, setRecording] = useState(false);
  const [micError, setMicError] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [askFlash, setAskFlash] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [confirm, setConfirm] = useState(null); // 'exit' | 'end' | null
  const [announce, setAnnounce] = useState('');
  const [now, setNow] = useState(Date.now());

  const recRef = useRef(null);
  const wantRef = useRef(false);
  const baseRef = useRef('');
  const textRef = useRef('');
  const spokenRef = useRef({ used: false, seconds: 0, startedAt: 0 });
  const textareaRef = useRef(null);
  const spokenIdx = useRef(-1);
  const ttsRef = useRef(null);
  const novaRef = useRef(null);
  const barsRef = useRef(null);
  const sendRef = useRef(() => {});
  const drawerBtnRef = useRef(null);
  const exitBtnRef = useRef(null);
  const endBtnRef = useRef(null);

  textRef.current = text;
  const done = current >= total;
  const lastAi = [...messages].reverse().find((m) => m.from === 'ai');
  const busy = thinking || finishing;
  const stage = useInterviewStage({ thinking: busy, recording, speaking, askFlash });
  const meterLive = useMicLevel(recording, barsRef);

  // Clock.
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);

  const say = useCallback((line) => {
    ttsRef.current = speak(line, {
      onStart: (u) => { if (ttsRef.current === u) setSpeaking(true); },
      onEnd: (u) => { if (ttsRef.current === u) { ttsRef.current = null; setSpeaking(false); } },
      onBoundary: (u) => {
        // Rough lip-sync: open the mouth wider on each word.
        const el = novaRef.current;
        if (ttsRef.current !== u || !el) return;
        el.classList.remove('nova-kick');
        void el.offsetWidth;
        el.classList.add('nova-kick');
      },
    });
  }, []);

  // New question: Nova "asks" for a moment, and reads it aloud when voice is on.
  useEffect(() => {
    const idx = messages.length - 1;
    const m = messages[idx];
    if (!m || m.from !== 'ai' || idx === spokenIdx.current) return;
    spokenIdx.current = idx;
    setAskFlash(true);
    if (!muted) say(m.text);
  }, [messages, muted, say]);
  useEffect(() => {
    if (!askFlash) return undefined;
    const t = setTimeout(() => setAskFlash(false), ASK_FLASH_MS);
    return () => clearTimeout(t);
  }, [askFlash]);

  // Screen-reader announcements for new questions and stage changes.
  useEffect(() => {
    if (stage === 'asking' && lastAi) setAnnounce(`Nova is asking: ${lastAi.text}`);
    else if (stage === 'listening') setAnnounce('Listening');
    else if (stage === 'thinking') setAnnounce(finishing ? 'Building your report' : 'Thinking');
  }, [stage, lastAi, finishing]);

  // Stop the mic and speech when leaving the page.
  useEffect(() => () => {
    wantRef.current = false;
    try { recRef.current?.abort(); } catch { /* already stopped */ }
    if (TTS) window.speechSynthesis.cancel();
  }, []);

  // Ctrl/Cmd+Enter sends from anywhere on the page (not while a dialog is open).
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey) || document.querySelector('dialog[open]')) return;
      e.preventDefault();
      sendRef.current();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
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
    // Tapping the mic while Nova is talking interrupts her and starts listening at once.
    if (TTS) window.speechSynthesis.cancel();
    setAskFlash(false);
    const rec = new SR();
    rec.lang = 'en-IN';
    rec.interimResults = true;
    rec.continuous = true;
    baseRef.current = textRef.current.trim() ? textRef.current.trim() + ' ' : '';
    rec.onresult = (e) => {
      let said = '';
      for (let i = 0; i < e.results.length; i++) said += e.results[i][0].transcript;
      setText((baseRef.current + said).replace(/\s+/g, ' ').trimStart().slice(0, MAX));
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
    setRecording(true);
  };

  const applyTurn = (r) => {
    setMessages((m) => [...m, r.answer, ...(r.next ? [r.next] : [])]);
    setCurrent(r.done ? total : r.next.topicIndex);
    setText('');
    spokenRef.current = { used: false, seconds: 0, startedAt: 0 };
  };

  const finish = async () => {
    setConfirm(null);
    stopRec();
    if (TTS) window.speechSynthesis.cancel();
    setFinishing(true);
    try {
      await api.finishInterview(id);
      navigate(`/premium/report/${id}`, { replace: true });
    } catch (err) {
      notify(errorMessage(err), 'error');
      setFinishing(false);
    }
  };

  const handle = async (kind, call) => {
    stopRec();
    if (TTS) window.speechSynthesis.cancel();
    setSendKind(kind);
    setThinking(true);
    try {
      const r = await call();
      applyTurn(r);
      if (r.done) await finish();
      else if (!micMode) setTimeout(() => textareaRef.current?.focus({ preventScroll: true }), 50);
    } catch (err) {
      notify(errorMessage(err), 'error');
      if (err.status === 409) reload();
    } finally {
      setThinking(false);
      setSendKind(null);
    }
  };

  const send = () => {
    const answer = text.trim();
    if (!answer || busy || done) return;
    const sp = spokenRef.current;
    const seconds = sp.seconds + (sp.startedAt ? Math.round((Date.now() - sp.startedAt) / 1000) : 0);
    handle('send', () => api.answerInterview(id, { text: answer, spoken: sp.used, seconds }));
  };
  sendRef.current = send;
  const skip = () => handle('skip', () => api.skipQuestion(id));

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    try { localStorage.setItem(MUTE_KEY, next ? '1' : '0'); } catch { /* ignore */ }
    if (next && TTS) window.speechSynthesis.cancel();
  };
  const typeInstead = () => { stopRec(); setMicMode(false); setTimeout(() => textareaRef.current?.focus(), 30); };
  const useVoice = () => setMicMode(true);

  const topicStatus = (i) => {
    if (i === current && !done) return 'current';
    const answers = messages.filter((m) => m.from === 'user' && m.topicIndex === i);
    if (!answers.length) return 'upcoming';
    return answers.every((m) => m.skipped) ? 'skipped' : 'done';
  };
  const answeredTopics = plan.filter((_, i) => topicStatus(i) === 'done').length;
  const askEnd = () => (answeredTopics < total / 2 && !done ? setConfirm('end') : finish());

  const elapsed = Math.max(0, Math.round((now - new Date(initial.startedAt).getTime()) / 1000));
  const topic = lastAi ? plan[lastAi.topicIndex] : null;
  const label = !lastAi ? '' : lastAi.kind === 'followup'
    ? `Follow-up · ${topic?.title || ''}`
    : `Question ${lastAi.topicIndex + 1} of ${total}${topic?.title ? ` · ${topic.title}` : ''}`;
  const hint = stage === 'asking' ? 'Wait for Nova, then tap to answer'
    : stage === 'listening' ? 'Listening… tap to stop'
      : stage === 'thinking' ? (finishing ? 'Building your report…' : 'Nova is thinking…')
        : 'Tap to answer';
  const canSend = !!text.trim() && !busy;

  // Past answers for the drawer: each user turn with the question it answered.
  const history = [];
  messages.forEach((m, i) => {
    if (m.from !== 'user') return;
    const q = [...messages.slice(0, i)].reverse().find((x) => x.from === 'ai');
    history.push({ i, q, a: m });
  });

  return <div className="fm">
    <div className="sr-only" aria-live="polite">{announce}</div>

    <header className="fm-top">
      <button type="button" className="fm-exit" ref={exitBtnRef} onClick={() => setConfirm('exit')}>← Exit</button>
      <h1 className="fm-title">AI interview <span>· {initial.role} · {LEVEL_LABEL[initial.level] || initial.level}</span></h1>
      <div className="fm-top-actions">
        {TTS && <button type="button" className="fm-pill" aria-pressed={!muted} onClick={toggleMute}
          title="Read questions aloud">{muted ? 'Voice off' : 'Voice on'}</button>}
        <button type="button" className="fm-pill" ref={drawerBtnRef} onClick={() => setDrawer(true)}>All questions ({total})</button>
        <span className="fm-timer" role="timer" aria-label={`Time ${mmss(elapsed)}`}>{mmss(elapsed)}</span>
        <button type="button" className="btn dark pill fm-end" ref={endBtnRef} onClick={askEnd} disabled={busy}>{finishing ? 'Building report…' : 'End'}</button>
      </div>
    </header>

    <ol className="fm-chips" aria-label="Interview topics">
      {plan.map((t, i) => {
        const s = topicStatus(i);
        return <li key={i} className={`fm-chip ${s}`} title={t.title} aria-current={s === 'current' ? 'step' : undefined}>
          {s === 'done' && <span aria-hidden="true">✓ </span>}{i + 1} · {shortTopic(t.title)}
          <span className="sr-only"> ({s})</span>
        </li>;
      })}
    </ol>

    <div className="fm-stage">
      <NovaAvatar state={stage} size={260} ref={novaRef} />

      <section className={`fm-bubble ${busy ? 'is-thinking' : ''}`} aria-label="Current question">
        {done && !finishing ? <>
          <p className="fm-label">All done</p>
          <p className="fm-question">That’s all {total} questions.</p>
          <button type="button" className="btn blue pill lg" onClick={finish}>Get my report →</button>
        </> : <>
          {label && <p className="fm-label">{label}</p>}
          {lastAi && <p className="fm-question">{lastAi.text}</p>}
          {busy && <span className="fm-dots" aria-hidden="true"><i /><i /><i /></span>}
          {TTS && lastAi && !busy && <button type="button" className="fm-pill fm-hear" onClick={() => say(lastAi.text)}>↻ Hear again</button>}
        </>}
      </section>

      {!done && <>
        {micMode && SR ? <div className="fm-mic-area">
          <button type="button" className={`fm-mic ${recording ? 'on' : ''}`} onClick={recording ? stopRec : startRec} disabled={busy}
            aria-label={recording ? 'Stop recording' : 'Start answering by voice'} aria-pressed={recording}><MicIcon /></button>
          <div ref={barsRef} className={`fm-meter ${recording ? 'on' : ''} ${meterLive ? 'live' : ''}`} aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => <i key={i} />)}
          </div>
          <p className="fm-hint">{hint}</p>
        </div> : !SR && <p className="fm-notice">Voice works in Chrome and Edge — type your answer below.</p>}
        {micError && <p className="fm-notice" role="alert">{micError}</p>}

        <label className="fm-answer">
          <span>{micMode ? 'What we heard (edit if needed)' : 'Your answer'}</span>
          <textarea ref={textareaRef} rows={3} maxLength={MAX} value={text} disabled={busy}
            placeholder={micMode ? 'Your words will appear here…' : 'Type your answer like you would say it in the interview.'}
            onChange={(e) => setText(e.target.value)} />
          <span className="fm-count">{text.length}/{MAX} · Ctrl+Enter to send</span>
        </label>

        <div className="fm-actions">
          <button type="button" className="fm-send" onClick={send} disabled={!canSend} aria-describedby={!text.trim() && !busy ? 'fm-send-hint' : undefined}>
            {sendKind === 'send' ? <><span className="fm-spin" aria-hidden="true" />Sending…</> : 'Send answer →'}
          </button>
          {SR && (micMode
            ? <button type="button" className="fm-btn" onClick={typeInstead} disabled={busy}>Type instead</button>
            : <button type="button" className="fm-btn" onClick={useVoice} disabled={busy}>Use voice</button>)}
          <button type="button" className="fm-btn fm-skip" onClick={skip} disabled={busy}>{sendKind === 'skip' ? 'Skipping…' : 'Skip'}</button>
        </div>
        {!text.trim() && !busy && <p id="fm-send-hint" className="fm-send-hint">Say or type your answer first</p>}
      </>}
    </div>

    <Modal open={drawer} onClose={() => setDrawer(false)} className="fm-drawer" labelledBy="fm-drawer-title" returnTo={drawerBtnRef}>
      <div className="fm-drawer-head">
        <h2 id="fm-drawer-title">All questions</h2>
        <button type="button" className="fm-pill" onClick={() => setDrawer(false)}>Close</button>
      </div>
      <ol className="fm-plan">
        {plan.map((t, i) => {
          const s = topicStatus(i);
          return <li key={i} className={s}>
            <span className={`fm-plan-dot ${s}`} aria-hidden="true">{s === 'done' ? '✓' : i + 1}</span>
            <span><b>{t.title}</b><span className="fm-plan-state">{{ current: 'Now', done: 'Answered', skipped: 'Skipped', upcoming: 'Coming up' }[s]}</span></span>
          </li>;
        })}
      </ol>
      <h3 className="fm-label" style={{ marginTop: 22 }}>Your answers</h3>
      {history.length ? <div className="fm-past">
        {history.map(({ i, q, a }) => <details key={i}>
          <summary>{q?.kind === 'followup' ? 'Follow-up' : `Q${(q?.topicIndex ?? 0) + 1}`} · {q?.text}</summary>
          <p>{a.skipped ? <em>Skipped</em> : a.text}</p>
        </details>)}
      </div> : <p className="muted small">Your answers will show here.</p>}
    </Modal>

    <Modal open={confirm === 'exit'} onClose={() => setConfirm(null)} className="fm-confirm" labelledBy="fm-exit-title" returnTo={exitBtnRef}>
      <h2 id="fm-exit-title">Leave the interview?</h2>
      <p>Your progress is saved — you can continue later from Premium.</p>
      <div className="fm-confirm-actions">
        <button type="button" className="btn dark pill" onClick={() => { setConfirm(null); navigate('/premium'); }}>Leave</button>
        <button type="button" className="btn outline pill" data-autofocus onClick={() => setConfirm(null)}>Stay</button>
      </div>
    </Modal>

    <Modal open={confirm === 'end'} onClose={() => setConfirm(null)} className="fm-confirm" labelledBy="fm-end-title" returnTo={endBtnRef}>
      <h2 id="fm-end-title">End the interview now?</h2>
      <p>You’ve answered {answeredTopics} of {total} questions. Questions you haven’t answered won’t be scored.</p>
      <div className="fm-confirm-actions">
        <button type="button" className="btn dark pill" onClick={finish}>End &amp; get report</button>
        <button type="button" className="btn outline pill" data-autofocus onClick={() => setConfirm(null)}>Keep going</button>
      </div>
    </Modal>
  </div>;
}

/** Hides the site header and footer while the interview page is open. */
function useFocusMode() {
  useLayoutEffect(() => {
    document.body.classList.add('focus-mode');
    return () => document.body.classList.remove('focus-mode');
  }, []);
}

function FocusMessage({ children }) {
  return <div className="fm">
    <header className="fm-top"><Link to="/premium" className="fm-exit">← Exit</Link></header>
    <div className="fm-stage">{children}</div>
  </div>;
}

function InterviewPage({ id }) {
  useFocusMode();
  const { data, error, reload } = useApi(() => api.interview(id), [id]);
  useEffect(() => {
    if (data?.status === 'finished') navigate(`/premium/report/${id}`, { replace: true });
  }, [data, id]);
  if (error) return <FocusMessage><ErrorState error={error} onRetry={reload} /></FocusMessage>;
  if (!data || data.status === 'finished') {
    return <FocusMessage>
      <NovaAvatar state="thinking" size={260} />
      <p className="fm-hint" role="status">Getting your interview ready…</p>
    </FocusMessage>;
  }
  if (data.status === 'abandoned') {
    return <FocusMessage><section className="fm-bubble">
      <p className="fm-question">This interview was not finished</p>
      <p>Interviews left open for more than 2 hours are closed when you start a new one.</p>
      <Link to="/premium" className="btn blue pill">Back to Premium</Link>
    </section></FocusMessage>;
  }
  return <Live key={data.messages.length} initial={data} reload={reload} />;
}

export default function PremiumInterview({ params }) {
  return <PremiumGate>{() => <InterviewPage id={params.id} />}</PremiumGate>;
}
