// Nova — the AI interviewer avatar (original male character, inline SVG; no images or emoji).
// state: 'asking' | 'listening' | 'thinking' | 'idle'. Animations live in premium.css (nova-*)
// and switch off under prefers-reduced-motion; the status pill always shows the state in text.

const STATUS = { asking: 'Nova · asking', listening: 'Nova · listening', thinking: 'Nova · thinking…', idle: 'Nova · ready' };

export default function NovaAvatar({ state = 'idle', size = 260, ref }) {
  return <div className={`nova nova-${state}`} style={{ '--nova-size': `${size}px` }} ref={ref}>
    <div className="nova-rings" aria-hidden="true"><i /><i /><i /></div>
    <div className="nova-circle">
      <svg role="img" aria-label="Nova, your AI interviewer" viewBox="0 0 200 200" width="100%" height="100%">
        <path d="M34 204c4-38 32-58 66-58s62 20 66 58z" fill="#2563EB" stroke="#0F172A" strokeWidth="4" />
        <path d="M82 148l18 20 18-20" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinejoin="round" />
        <path d="M95 160h10l-2 6h-6zM97 166h6l3 20-6 8-6-8z" fill="#0F172A" />
        <g className="nova-head">
          <rect x="88" y="118" width="24" height="30" rx="6" fill="#E8B48A" stroke="#0F172A" strokeWidth="4" />
          <circle cx="100" cy="86" r="44" fill="#F2C9A0" stroke="#0F172A" strokeWidth="4" />
          {/* short, side-parted hair with sideburns */}
          <path d="M56 88C52 56 72 35 100 35s48 19 44 53h-4c-1-11-4-19-10-24-15 5-34 4-49-6-9 6-17 15-20 30z" fill="#0F172A" />
          <path d="M56 90a44 44 0 0 1 88 0" fill="none" stroke="#2563EB" strokeWidth="7" strokeLinecap="round" />
          <rect x="49" y="82" width="13" height="24" rx="6" fill="#2563EB" stroke="#0F172A" strokeWidth="3" />
          <path d="M56 106c2 12 14 20 30 20" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="88" cy="126" r="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <g className="nova-eyes"><circle cx="84" cy="88" r="5" fill="#0F172A" /><circle cx="116" cy="88" r="5" fill="#0F172A" /></g>
          <path d="M74 77l15-3M111 74l15 3" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          {/* mouth: talking ellipse while asking, smile otherwise */}
          <g className="nova-mouth"><ellipse className="nova-talk" cx="100" cy="109" rx="9" ry="7" fill="#7F1D1D" stroke="#0F172A" strokeWidth="2.5" /></g>
          <path className="nova-smile" d="M89 106q11 9 22 0" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    </div>
    {state === 'thinking' && <span className="nova-think" aria-hidden="true"><i /><i /><i /></span>}
    <span className="nova-status"><span className="nova-dot" aria-hidden="true" />{STATUS[state] || STATUS.idle}</span>
  </div>;
}
