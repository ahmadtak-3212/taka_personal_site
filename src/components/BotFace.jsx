// A drawn, animated cartoon of Ahmad for the chat assistant: it blinks, bobs a little, and its mouth moves while a reply is being written.
const CSS = `
@keyframes bf-blink { 0%, 92%, 100% { transform: scaleY(1); } 95%, 97% { transform: scaleY(0.08); } }
@keyframes bf-bob { 0%, 100% { transform: translateY(0) rotate(0deg); } 30% { transform: translateY(-1.2px) rotate(-1.6deg); } 70% { transform: translateY(0.6px) rotate(1.4deg); } }
@keyframes bf-talk { 0%, 100% { transform: scaleY(0.25); } 25% { transform: scaleY(1); } 50% { transform: scaleY(0.45); } 75% { transform: scaleY(0.9); } }
@keyframes bf-brow { 0%, 80%, 100% { transform: translateY(0); } 86%, 92% { transform: translateY(-1.3px); } }
.bf-head { transform-origin: 50px 78px; animation: bf-bob 5.5s ease-in-out infinite; }
.bf-eye { transform-box: fill-box; transform-origin: center; animation: bf-blink 4.6s infinite; }
.bf-brow { animation: bf-brow 7s ease-in-out infinite; }
.bf-mouth-open { transform-box: fill-box; transform-origin: center; animation: bf-talk 0.42s linear infinite; }
@media (prefers-reduced-motion: reduce) { .bf-head, .bf-eye, .bf-brow, .bf-mouth-open { animation: none; } }
`;

export default function BotFace({ size = 34, talking = false, ring = true }) {
  const HAIR = "#2a1d16", SKIN = "#f0c3a0", SHADE = "#dba583", BEARD = "#34241b";
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="Cartoon of Ahmad" style={{ display: "block", flexShrink: 0, borderRadius: "50%" }}>
      <style>{CSS}</style>
      <defs>
        <linearGradient id="bf-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#35b6f3" /><stop offset="1" stopColor="#0b5f96" /></linearGradient>
        <clipPath id="bf-clip"><circle cx="50" cy="50" r="50" /></clipPath>
      </defs>
      <g clipPath="url(#bf-clip)">
        <rect width="100" height="100" fill="url(#bf-bg)" />
        {/* shirt and neck */}
        <path d="M8 104 C10 84 28 78 40 76 L60 76 C72 78 90 84 92 104 Z" fill="#f3ecd6" />
        <path d="M40 76 L50 90 L60 76 L56 70 L44 70 Z" fill={SHADE} />
        <path d="M38 75 L50 91 L44 97 L33 80 Z M62 75 L50 91 L56 97 L67 80 Z" fill="#fffaf0" stroke="#d9cfb4" strokeWidth="0.8" />
        <g className="bf-head">
          {/* ears */}
          <ellipse cx="25.5" cy="50" rx="4.2" ry="6.5" fill={SKIN} /><ellipse cx="74.5" cy="50" rx="4.2" ry="6.5" fill={SKIN} />
          <ellipse cx="26" cy="50" rx="1.8" ry="3.4" fill={SHADE} /><ellipse cx="74" cy="50" rx="1.8" ry="3.4" fill={SHADE} />
          {/* face */}
          <path d="M28 44 C28 24 72 24 72 44 L72 56 C72 72 62 82 50 82 C38 82 28 72 28 56 Z" fill={SKIN} />
          {/* beard and moustache */}
          <path d="M28 50 C29 58 31 60 33 62 C36 66 41 63.5 50 63.5 C59 63.5 64 66 67 62 C69 60 71 58 72 50 L72 57 C72 73 62 83 50 83 C38 83 28 73 28 57 Z" fill={BEARD} />
          <path d="M37.5 65 C41 60.5 47 60.5 50 62.5 C53 60.5 59 60.5 62.5 65 C58 63.6 54 64 50 64.6 C46 64 42 63.6 37.5 65 Z" fill={BEARD} />
          {/* mouth */}
          {talking
            ? <ellipse className="bf-mouth-open" cx="50" cy="69.5" rx="5" ry="3.4" fill="#6b1f24" />
            : <path d="M43.5 68 C47 71.6 53 71.6 56.5 68" fill="none" stroke="#c9837a" strokeWidth="2.2" strokeLinecap="round" />}
          {/* nose */}
          <path d="M50 47 C49 53 47 56 46.5 57.5 C48 59.4 52 59.4 53.5 57.5" fill="none" stroke={SHADE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* eyes */}
          <g className="bf-eye"><ellipse cx="39.5" cy="47" rx="4.3" ry="3.1" fill="#fff" /><circle cx="40" cy="47" r="2.3" fill="#5a3a22" /><circle cx="40.7" cy="46.3" r="0.7" fill="#fff" /></g>
          <g className="bf-eye"><ellipse cx="60.5" cy="47" rx="4.3" ry="3.1" fill="#fff" /><circle cx="60" cy="47" r="2.3" fill="#5a3a22" /><circle cx="60.7" cy="46.3" r="0.7" fill="#fff" /></g>
          {/* brows */}
          <g className="bf-brow" fill="none" stroke={HAIR} strokeWidth="2.6" strokeLinecap="round">
            <path d="M33.5 41.6 C36.5 39.2 42 39.2 45 41" /><path d="M55 41 C58 39.2 63.5 39.2 66.5 41.6" />
          </g>
          {/* hair */}
          <path d="M27 47 C24 27 36 16 51 16 C66 16 76 27 73 47 C71.5 40 69 35 64 32.5 C56 36 42 35.5 35 32 C31 35 28.5 40 27 47 Z" fill={HAIR} />
        </g>
      </g>
      {ring && <circle cx="50" cy="50" r="48.5" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="3" />}
    </svg>
  );
}
