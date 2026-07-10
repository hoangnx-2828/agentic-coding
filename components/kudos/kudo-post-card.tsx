"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { KudoView, KudoProfile } from "@/lib/kudos/kudos-dal";
import type { Locale } from "@/lib/i18n/config";
import { Avatar, HeroBadge } from "@/components/profile/profile-bits";
import { renderKudoMessage } from "@/lib/kudos/render-kudo-message";
import LikeButton from "./like-button";
import CopyLinkButton from "./copy-link-button";

interface KudoPostCardProps {
  kudo: KudoView;
  labels: {
    copyLink: string;
    copied: string;
    spam: string;
    anonymous: string;
    editLabel: string;
    viewDetail: string;
    /** "Close" — shown in the footer when the card is rendered inside the popup. */
    close?: string;
  };
  locale?: Locale;
  /** "highlight" tightens the header for the carousel and shows "View detail". */
  variant?: "feed" | "highlight";
  /** Show the ✏️ edit button (own kudos only) → /kudos/write?edit={id}. */
  canEdit?: boolean;
  /** Deep link used by the highlight "View detail" affordance. */
  detailHref?: string;
  /**
   * List preview: truncate the message to this many characters (+ "…"). Omit for
   * the full view (popup / detail page). ~200 in the feed per the design.
   */
  previewChars?: number;
  /** List mode: clicking the card (outside links/buttons) opens the View-Kudo popup. */
  onCardClick?: () => void;
  /** Popup mode: renders a "Đóng"/Close button in the footer that calls this. */
  onClose?: () => void;
}

/** Sender / recipient column — avatar stacked above the name, per the new mock.
    The whole cell links to that Sunner's public profile (/profile/{id}). */
function PersonCell({ p, locale }: { p: KudoProfile; locale?: Locale }) {
  return (
    <Link
      href={`/profile/${p.id}`}
      // Stop the click bubbling to the card's open-popup handler — a name click
      // navigates to the profile, it does not open the kudo popup.
      onClick={(e) => e.stopPropagation()}
      className="flex flex-col items-center gap-1 rounded-xl text-center transition-opacity hover:opacity-80"
    >
      <Avatar name={p.name} size={64} src={p.avatarUrl} />
      <p className="mt-1 text-sm font-bold text-[#1a1a1a]">{p.name}</p>
      <p className="flex items-center gap-1.5 text-xs text-[#8a8272]">
        {p.code} <span aria-hidden>·</span> <HeroBadge tier={p.tier} locale={locale} />
      </p>
    </Link>
  );
}

/** Anonymous sender column — hat + round glasses, matching the design mock. */
function AnonymousCell({ nickname, anonymousLabel }: { nickname: string | null; anonymousLabel: string }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EDE3C8]" aria-hidden>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.6">
          <path d="M5 10h14M7 10V7.5A2.5 2.5 0 0 1 9.5 5h5A2.5 2.5 0 0 1 17 7.5V10" strokeLinecap="round" />
          <circle cx="8.5" cy="15" r="2.6" />
          <circle cx="15.5" cy="15" r="2.6" />
          <path d="M11.1 15h1.8" strokeLinecap="round" />
        </svg>
      </span>
      <p className="mt-1 text-sm font-bold text-[#1a1a1a]">{nickname || anonymousLabel}</p>
      <p className="text-xs text-[#8a8272]">{anonymousLabel}</p>
    </div>
  );
}

// UTC getters keep the output identical on the server and the client. This card
// is now a Client Component, so a locale/timezone-dependent time (getHours, …)
// would differ between SSR (UTC host) and hydration (viewer's zone) → React
// hydration error #418. UTC is deterministic everywhere.
function timestamp(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  const date = `${String(d.getUTCMonth() + 1).padStart(2, "0")}/${String(d.getUTCDate()).padStart(2, "0")}/${d.getUTCFullYear()}`;
  return `${hh}:${mm} - ${date}`;
}

/** One Kudos post (DB-backed) — profile feed, All Kudos list, Highlight carousel. */
export default function KudoPostCard({
  kudo,
  labels,
  locale,
  variant = "feed",
  canEdit = false,
  detailHref,
  previewChars,
  onCardClick,
  onClose,
}: KudoPostCardProps) {
  // List preview truncates long messages; the popup/detail view shows all of it.
  const displayMessage =
    typeof previewChars === "number" && kudo.message.length > previewChars
      ? kudo.message.slice(0, previewChars).trimEnd() + "…"
      : kudo.message;

  // Carry where the edit was launched from so the form can return there after
  // saving/cancelling (e.g. editing from a profile returns to that profile).
  const pathname = usePathname();
  const editHref = `/kudos/write?edit=${kudo.id}${pathname ? `&from=${encodeURIComponent(pathname)}` : ""}`;

  return (
    // id anchors the Copy Link deep link (…/kudos#kudo-{id}).
    <article
      id={`kudo-${kudo.id}`}
      // h-full ONLY in the highlight carousel (fills the equal-height slide). In
      // the feed the card must size to its content — otherwise a long kudo gets
      // clipped by overflow-hidden (image/tags/footer disappear).
      className={`relative flex scroll-mt-24 flex-col overflow-hidden rounded-2xl bg-[#FCF5E0] p-6 sm:p-7 ${variant === "highlight" ? "h-full" : ""} ${onCardClick ? "cursor-pointer transition-shadow hover:shadow-lg" : ""}`}
      style={{ fontFamily: "var(--font-montserrat)" }}
      {...(onCardClick
        ? {
            role: "button",
            tabIndex: 0,
            onClick: onCardClick,
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onCardClick();
              }
            },
          }
        : {})}
    >
      {kudo.spam ? (
        // Standards violation — content stays blurred behind a warning overlay.
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/45 px-6 text-center backdrop-blur-[6px]">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" aria-hidden>
            <path d="M12 4 2.5 20h19z" strokeLinejoin="round" />
            <path d="M12 10v4.2M12 17v.2" strokeLinecap="round" />
          </svg>
          <p className="whitespace-pre-line text-xl font-bold leading-snug text-white">{labels.spam}</p>
        </div>
      ) : null}

      {/* Sender ▷ recipient — avatars stacked above names, paper-plane between. */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        {kudo.sender ? (
          <PersonCell p={kudo.sender} locale={locale} />
        ) : (
          <AnonymousCell nickname={kudo.anonymousNickname} anonymousLabel={labels.anonymous} />
        )}
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.6" aria-hidden>
          <path d="M22 2 11 13" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 2 15 22l-4-9-9-4z" strokeLinejoin="round" />
        </svg>
        <PersonCell p={kudo.recipient} locale={locale} />
      </div>

      <div className="mt-4 border-t border-[#E4D8B4] pt-3">
        <p className="text-xs font-medium text-[#8a8272]">{timestamp(kudo.createdAt)}</p>
        <div className="relative mt-1 flex items-center justify-center">
          <p className="min-w-0 break-words px-6 text-center text-sm font-bold uppercase tracking-wide text-[#1a1a1a]">{kudo.badge}</p>
          {canEdit ? (
            <Link
              href={editHref}
              aria-label={labels.editLabel}
              title={labels.editLabel}
              onClick={(e) => e.stopPropagation()}
              // z-20 keeps the pencil clickable ABOVE the spam blur overlay (z-10).
              // For a hidden/spam kudo it turns into a bright gold pill so the owner
              // clearly sees the "edit me to fix" affordance over the dark blur.
              className={
                kudo.spam
                  ? "absolute right-0 z-20 rounded-full bg-black/50 p-1.5 text-[#FFEA9E] ring-1 ring-[#FFEA9E]/60 transition-colors hover:bg-black/70"
                  : "absolute right-0 z-20 text-[#1a1a1a] transition-colors hover:text-[#C8A64B]"
              }
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <path d="M12 20h9" strokeLinecap="round" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" strokeLinejoin="round" />
              </svg>
            </Link>
          ) : null}
        </div>
      </div>

      {/* Rich text: the Write-Kudo toolbar stores markdown; render it (bold/
          italic/strike/link + bullets/quotes) rather than showing raw markers. */}
      <div className="mt-3 break-words rounded-xl bg-[#FCEFC2] p-4 text-sm font-semibold leading-6 text-[#1a1a1a] ring-1 ring-[#EFE3BE]">
        {renderKudoMessage(displayMessage)}
      </div>

      {/* Real attachments from Supabase Storage. Hidden in the highlight
          carousel (design keeps those cards compact); legacy rows without real
          URLs render nothing rather than an empty placeholder. */}
      {variant !== "highlight" && kudo.imageUrls.length > 0 ? (
        <div className="mt-4 grid grid-cols-5 gap-2">
          {kudo.imageUrls.slice(0, 5).map((url) => (
            // eslint-disable-next-line @next/next/no-img-element -- external storage URL, fixed thumb size
            <img
              key={url}
              src={url}
              alt=""
              className="aspect-square w-full rounded-lg object-cover ring-1 ring-black/10"
              loading="lazy"
            />
          ))}
        </div>
      ) : null}

      {kudo.hashtags.length > 0 ? (
        <p className="mt-3 break-words text-sm font-bold text-[#C24A2B]">
          {kudo.hashtags.map((h) => `#${h}`).join(" ")}
        </p>
      ) : null}

      {/* Footer actions never open the popup — stop the click bubbling to the card. */}
      <div
        className="mt-auto flex items-center justify-between gap-4 border-t border-[#E4D8B4] pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <LikeButton kudoId={kudo.id} hearts={kudo.hearts} likedByMe={kudo.likedByMe} />
        <div className="flex items-center gap-5">
          <CopyLinkButton kudoId={kudo.id} label={labels.copyLink} copiedLabel={labels.copied} />
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1 text-sm font-bold text-[#1a1a1a] transition-colors hover:text-[#C8A64B]"
            >
              {labels.close ?? "Đóng"} ✕
            </button>
          ) : variant === "highlight" ? (
            <Link
              href={detailHref ?? `/kudos#kudo-${kudo.id}`}
              className="flex items-center gap-1 text-sm font-bold text-[#1a1a1a] transition-colors hover:text-[#C8A64B]"
            >
              {labels.viewDetail} ↗
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
