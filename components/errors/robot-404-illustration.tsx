/**
 * Tired cartoon robot sitting against a large cream circle — 404 illustration.
 * Purely decorative art between the two giant "4" digits on the not-found page.
 */
export function Robot404Illustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-hidden="true"
      className="h-auto w-full"
    >
      {/* Backdrop circle */}
      <circle cx="200" cy="205" r="165" fill="#F1E4CE" />

      {/* Legs, splayed forward, drawn behind the body */}
      <g>
        <rect x="118" y="330" width="34" height="16" rx="8" fill="#7A5B33" transform="rotate(35 135 338)" />
        <rect x="100" y="352" width="34" height="16" rx="8" fill="#B5875A" transform="rotate(35 117 360)" />
        <rect x="82" y="374" width="34" height="16" rx="8" fill="#7A5B33" transform="rotate(35 99 382)" />

        <rect x="248" y="330" width="34" height="16" rx="8" fill="#7A5B33" transform="rotate(-35 265 338)" />
        <rect x="266" y="352" width="34" height="16" rx="8" fill="#B5875A" transform="rotate(-35 283 360)" />
        <rect x="284" y="374" width="34" height="16" rx="8" fill="#7A5B33" transform="rotate(-35 301 382)" />
      </g>

      {/* Arms, segmented tubes ending in C-shaped claws */}
      <g>
        <rect x="95" y="240" width="34" height="16" rx="8" fill="#B5875A" transform="rotate(60 112 248)" />
        <rect x="75" y="270" width="34" height="16" rx="8" fill="#7A5B33" transform="rotate(60 92 278)" />
        <rect x="55" y="300" width="34" height="16" rx="8" fill="#B5875A" transform="rotate(60 72 308)" />
        <path d="M60 320 a14 14 0 1 0 20 14" fill="none" stroke="#4A3319" strokeWidth="7" strokeLinecap="round" />

        <rect x="271" y="240" width="34" height="16" rx="8" fill="#B5875A" transform="rotate(-60 288 248)" />
        <rect x="291" y="270" width="34" height="16" rx="8" fill="#7A5B33" transform="rotate(-60 308 278)" />
        <rect x="311" y="300" width="34" height="16" rx="8" fill="#B5875A" transform="rotate(-60 328 308)" />
        <path d="M320 334 a14 14 0 1 1 -20 14" fill="none" stroke="#4A3319" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Body */}
      <rect x="130" y="215" width="140" height="120" rx="26" fill="#E8D0B3" />
      <rect x="178" y="248" width="44" height="44" rx="10" fill="#4A3319" />
      <text x="200" y="280" textAnchor="middle" fontSize="26" fontWeight="800" fill="#F1E4CE">
        E
      </text>

      {/* Head + antennae */}
      <rect x="155" y="140" width="90" height="70" rx="16" fill="#4A3319" />
      <line x1="175" y1="140" x2="168" y2="108" stroke="#B5875A" strokeWidth="8" strokeLinecap="round" />
      <circle cx="167" cy="104" r="8" fill="#B5875A" />
      <line x1="225" y1="140" x2="232" y2="108" stroke="#B5875A" strokeWidth="8" strokeLinecap="round" />
      <circle cx="233" cy="104" r="8" fill="#B5875A" />

      {/* Angry, tilted eyes */}
      <rect x="169" y="163" width="26" height="14" rx="6" fill="#FFFFFF" transform="rotate(-14 182 170)" />
      <rect x="205" y="163" width="26" height="14" rx="6" fill="#FFFFFF" transform="rotate(14 218 170)" />
    </svg>
  );
}
