/**
 * Desktop monitor with a locked-out user + padlock/warning badge — 403 illustration.
 * Purely decorative art on the access-denied page.
 */
export function AccessDeniedIllustration() {
  return (
    <svg
      viewBox="0 0 440 400"
      role="img"
      aria-hidden="true"
      className="h-auto w-full"
    >
      {/* Stand */}
      <polygon points="170,260 250,260 270,300 150,300" fill="#8E8E93" />
      <rect x="120" y="300" width="160" height="18" rx="6" fill="#8E8E93" />

      {/* Monitor body + screen */}
      <rect x="40" y="30" width="320" height="230" rx="20" fill="#8E8E93" />
      <rect x="65" y="55" width="270" height="175" rx="12" fill="#C06A31" />

      {/* Person bust inside the screen */}
      <ellipse cx="200" cy="100" rx="40" ry="28" fill="#6B4A2B" />
      <path d="M150 230 Q150 165 200 165 Q250 165 250 230 Z" fill="#7E3B47" />
      <path d="M182 172 L200 200 L218 172" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="200" cy="120" r="36" fill="#F5D7BD" />

      {/* Padlock badge, overlapping the screen's bottom-right corner */}
      <circle cx="330" cy="235" r="40" fill="#FFFFFF" />
      <path d="M316 224 a14 14 0 0 1 28 0" fill="none" stroke="#9A9AA0" strokeWidth="5" strokeLinecap="round" />
      <rect x="312" y="224" width="36" height="26" rx="6" fill="#E8A33D" />
      <circle cx="330" cy="234" r="3" fill="#4A3319" />
      <rect x="328" y="236" width="4" height="8" fill="#4A3319" />

      {/* Warning triangle */}
      <path d="M395 205 L432 272 Q436 280 427 280 L363 280 Q354 280 358 272 Z" fill="#E8542F" />
      <rect x="393" y="222" width="8" height="30" rx="4" fill="#FFFFFF" />
      <circle cx="397" cy="260" r="5" fill="#FFFFFF" />
    </svg>
  );
}
