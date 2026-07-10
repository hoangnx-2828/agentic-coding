"use client";

import { useState } from "react";

/** Copies a deep link to this kudo (…/kudos#kudo-{id}) and confirms briefly. */
export default function CopyLinkButton({ kudoId, label, copiedLabel = "✓ Copied!" }: { kudoId: number; label: string; copiedLabel?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const url = `${window.location.origin}/kudos#kudo-${kudoId}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard API unavailable (e.g. permissions) — legacy fallback.
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="flex items-center gap-1 text-sm text-[#8a8272] transition-colors hover:text-[#1a1a1a]"
    >
      {copied ? copiedLabel : `${label} 🔗`}
    </button>
  );
}
