/** Illustrations for the "How it works" cards, drawn to match the approved design. */

export function OpenAccountArt() {
  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="A phone showing a verified profile, with a bank card in front" className="h-auto w-full">
      <defs>
        <linearGradient id="oa-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E4ECFF" />
          <stop offset="1" stopColor="#CFDDFF" />
        </linearGradient>
        <linearGradient id="oa-btn" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#20DFA8" />
          <stop offset="1" stopColor="#12C48F" />
        </linearGradient>
      </defs>
      <rect width="320" height="190" fill="url(#oa-bg)" />
      <circle cx="292" cy="30" r="70" fill="#FFFFFF" opacity="0.35" />
      <rect x="128" y="20" width="96" height="176" rx="18" fill="#FFFFFF" stroke="#0B0F1F" strokeWidth="4" />
      <rect x="162" y="28" width="28" height="6" rx="3" fill="#0B0F1F" />
      <circle cx="176" cy="68" r="18" fill="#A7F3DC" />
      <circle cx="176" cy="63" r="7" fill="#087F65" />
      <path d="M164 80 q12 -12 24 0" fill="#087F65" />
      <rect x="148" y="98" width="56" height="7" rx="3.5" fill="#CBD5E1" />
      <rect x="154" y="112" width="44" height="7" rx="3.5" fill="#E2E8F0" />
      <rect x="146" y="146" width="62" height="18" rx="9" fill="url(#oa-btn)" />
      <g transform="rotate(-10 96 150)">
        <rect x="40" y="118" width="116" height="70" rx="12" fill="#0B0F1F" />
        <rect x="54" y="134" width="20" height="16" rx="3" fill="#E2E8F0" />
        <path d="M60 134 v16 M54 142 h20" stroke="#94A3B8" strokeWidth="1.2" />
        <rect x="54" y="166" width="58" height="5" rx="2.5" fill="#475569" />
        <path d="M136 132 q4 5 0 10 M141 129 q7 8 0 16" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <circle cx="226" cy="30" r="20" fill="#20DFA8" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M217 30 l7 7 l11 -13" stroke="#FFFFFF" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ShareDetailsArt() {
  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="An account details window with a paper plane flying away" className="h-auto w-full">
      <defs>
        <linearGradient id="sd-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E6FBF3" />
          <stop offset="1" stopColor="#C9F3E3" />
        </linearGradient>
        <linearGradient id="sd-plane" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6D97FF" />
          <stop offset="1" stopColor="#2C5BD9" />
        </linearGradient>
      </defs>
      <rect width="320" height="190" fill="url(#sd-bg)" />
      <circle cx="300" cy="190" r="70" fill="#FFFFFF" opacity="0.4" />
      <rect x="36" y="56" width="180" height="112" rx="14" fill="#FFFFFF" />
      <rect x="36" y="56" width="180" height="112" rx="14" fill="none" stroke="#E2E8F0" />
      <circle cx="52" cy="70" r="3.5" fill="#F0506E" />
      <circle cx="63" cy="70" r="3.5" fill="#F5A524" />
      <circle cx="74" cy="70" r="3.5" fill="#20DFA8" />
      <rect x="52" y="88" width="110" height="7" rx="3.5" fill="#CBD5E1" />
      <rect x="52" y="102" width="96" height="7" rx="3.5" fill="#CBD5E1" />
      <rect x="52" y="116" width="74" height="7" rx="3.5" fill="#E2E8F0" />
      <rect x="52" y="140" width="62" height="18" rx="9" fill="#477BFF" />
      <path d="M122 150 C 170 150, 180 110, 210 96 S 250 64, 262 58" stroke="#0B0F1F" strokeWidth="2" fill="none" strokeDasharray="4 6" />
      <circle cx="207" cy="98" r="3" fill="#0B0F1F" />
      <path d="M252 46 L300 22 L282 76 L270 58 Z" fill="url(#sd-plane)" />
      <path d="M270 58 L300 22 L262 50 Z" fill="#9CB8FF" />
    </svg>
  );
}

export function ConvertArt() {
  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="A dollar coin and a pound coin swapping, next to a bank" className="h-auto w-full">
      <defs>
        <radialGradient id="cv-bg" cx="0.7" cy="0.2" r="1">
          <stop offset="0" stopColor="#1B3A6B" />
          <stop offset="0.6" stopColor="#0B0F1F" />
        </radialGradient>
        <radialGradient id="cv-mint" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#7CF7D1" />
          <stop offset="1" stopColor="#0FAE80" />
        </radialGradient>
        <radialGradient id="cv-blue" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#8FB0FF" />
          <stop offset="1" stopColor="#2C5BD9" />
        </radialGradient>
      </defs>
      <rect width="320" height="190" fill="url(#cv-bg)" />
      <path d="M92 52 C 118 24, 168 22, 190 46" stroke="#20DFA8" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
      <path d="M182 34 l9 13 l-15 3" stroke="#20DFA8" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      <path d="M190 150 C 164 176, 110 176, 92 150" stroke="#20DFA8" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
      <path d="M100 166 l-9 -15 l15 -3" stroke="#20DFA8" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      <circle cx="112" cy="90" r="36" fill="url(#cv-mint)" />
      <text x="112" y="104" textAnchor="middle" fontFamily="Sora, sans-serif" fontSize="38" fontWeight="700" fill="#0B0F1F">$</text>
      <circle cx="168" cy="110" r="36" fill="url(#cv-blue)" stroke="#0B0F1F" strokeWidth="3" />
      <text x="168" y="124" textAnchor="middle" fontFamily="Sora, sans-serif" fontSize="36" fontWeight="700" fill="#FFFFFF">£</text>
      <path d="M232 92 l30 -16 l30 16 z" fill="#FFFFFF" />
      <rect x="234" y="94" width="56" height="5" fill="#FFFFFF" />
      <path d="M241 102 v28 M255 102 v28 M269 102 v28 M283 102 v28" stroke="#FFFFFF" strokeWidth="6" />
      <rect x="230" y="132" width="64" height="7" rx="2" fill="#FFFFFF" />
    </svg>
  );
}
