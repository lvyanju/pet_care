export function PetIllustration() {
  return (
    <svg viewBox="0 0 520 520" role="img" aria-label="宠物泡泡浴插画">
      <defs>
        <linearGradient id="tub" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f7d7b0" />
          <stop offset="100%" stopColor="#ea6d52" />
        </linearGradient>
        <linearGradient id="fur" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f9b98a" />
          <stop offset="100%" stopColor="#d9764d" />
        </linearGradient>
        <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#21463f" />
          <stop offset="100%" stopColor="#5a978a" />
        </linearGradient>
      </defs>

      <circle cx="102" cy="92" r="18" fill="white" opacity="0.9" />
      <circle cx="140" cy="58" r="10" fill="white" opacity="0.84" />
      <circle cx="404" cy="72" r="16" fill="white" opacity="0.92" />
      <circle cx="450" cy="118" r="12" fill="white" opacity="0.86" />

      <ellipse cx="260" cy="390" rx="170" ry="98" fill="url(#tub)" />
      <rect x="128" y="290" width="264" height="118" rx="48" fill="url(#tub)" />
      <rect x="158" y="320" width="204" height="72" rx="36" fill="#fff7ef" opacity="0.4" />

      <circle cx="196" cy="268" r="78" fill="url(#fur)" />
      <circle cx="310" cy="252" r="86" fill="url(#fur)" />
      <circle cx="246" cy="232" r="78" fill="url(#fur)" />

      <ellipse
        cx="216"
        cy="176"
        rx="28"
        ry="42"
        fill="url(#fur)"
        transform="rotate(-26 216 176)"
      />
      <ellipse
        cx="320"
        cy="176"
        rx="28"
        ry="42"
        fill="url(#fur)"
        transform="rotate(24 320 176)"
      />

      <ellipse cx="266" cy="238" rx="92" ry="84" fill="url(#fur)" />
      <ellipse cx="266" cy="270" rx="106" ry="70" fill="#fff6ed" />

      <circle cx="226" cy="234" r="12" fill="#16302b" />
      <circle cx="308" cy="234" r="12" fill="#16302b" />
      <circle cx="226" cy="230" r="4" fill="white" opacity="0.7" />
      <circle cx="308" cy="230" r="4" fill="white" opacity="0.7" />
      <ellipse cx="266" cy="264" rx="16" ry="12" fill="#16302b" />
      <path
        d="M246 282c10 10 18 14 20 14s10-4 20-14"
        fill="none"
        stroke="#16302b"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <circle cx="194" cy="210" r="24" fill="white" opacity="0.82" />
      <circle cx="208" cy="188" r="20" fill="white" opacity="0.9" />
      <circle cx="236" cy="196" r="22" fill="white" opacity="0.9" />
      <circle cx="334" cy="200" r="22" fill="white" opacity="0.88" />
      <circle cx="352" cy="230" r="26" fill="white" opacity="0.84" />
      <circle cx="300" cy="178" r="18" fill="white" opacity="0.92" />

      <rect x="210" y="118" width="112" height="16" rx="8" fill="url(#accent)" />
      <rect x="244" y="94" width="44" height="38" rx="12" fill="url(#accent)" />
      <circle cx="258" cy="112" r="5" fill="#fff4e9" />
      <circle cx="274" cy="112" r="5" fill="#fff4e9" />

      <circle cx="118" cy="344" r="18" fill="white" opacity="0.92" />
      <circle cx="412" cy="334" r="15" fill="white" opacity="0.88" />
      <circle cx="382" cy="382" r="12" fill="white" opacity="0.8" />
    </svg>
  );
}
