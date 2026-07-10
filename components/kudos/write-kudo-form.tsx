"use client";

import Image from "next/image";
import { startTransition, useActionState, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { getWriteKudoContent } from "@/lib/i18n/dictionaries/write-kudo-content";
import { getMenuContent } from "@/lib/i18n/dictionaries/menu-content";
import { submitKudo, updateKudo, type SubmitKudoState } from "@/app/kudos/actions";
import { uploadKudoImages, KudoImageUploadError } from "@/lib/kudos/upload-kudo-images";
import type { EditableKudo } from "@/lib/kudos/kudos-page-dal";
import HashtagPicker from "./hashtag-picker";
import RecipientSearchDropdown from "./recipient-search-dropdown";
import AddLinkPopover from "./add-link-popover";

export interface DirectoryEntry {
  id: string;
  name: string;
  code: string;
  department: string;
}

const MAX_HASHTAGS = 5;
const MAX_IMAGES = 5;
/** Per-file ceiling — keeps the whole action body far under the transport limit. */
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const TOOLBAR = [
  { key: "b", label: "B", cls: "font-bold", wrap: "**" },
  { key: "i", label: "I", cls: "italic", wrap: "_" },
  { key: "s", label: "S", cls: "line-through", wrap: "~~" },
] as const;

interface WriteKudoFormProps {
  locale: Locale;
  /** Sunner directory for the recipient search (from public.profiles). */
  directory: DirectoryEntry[];
  /** Sender's profile id — images upload into this Storage folder. */
  uploaderId: string;
  /** When set, the form edits this kudo (recipient + images locked). */
  editKudo?: EditableKudo;
  /** Pre-selected recipient when deep-linked from a profile (?to={id}). */
  initialRecipient?: DirectoryEntry;
  /** Where to return on cancel / after an edit (the page the form was opened from). */
  backHref?: string;
}

export default function WriteKudoForm({ locale, directory, uploaderId, editKudo, initialRecipient, backHref = "/kudos" }: WriteKudoFormProps) {
  const t = getWriteKudoContent(locale);
  const m = getMenuContent(locale);
  const router = useRouter();
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const isEdit = !!editKudo;

  // In edit mode the recipient can't change — mark it satisfied so validation
  // passes. Otherwise seed from a ?to={id} deep link when present.
  const [recipientId, setRecipientId] = useState(isEdit ? "locked" : (initialRecipient?.id ?? ""));
  const [badge, setBadge] = useState(editKudo?.badge ?? "");
  const [nickname, setNickname] = useState(editKudo?.anonymousNickname ?? "");
  const [message, setMessage] = useState(editKudo?.message ?? "");
  const [hashtags, setHashtags] = useState<string[]>(editKudo?.hashtags ?? []);
  const [linkOpen, setLinkOpen] = useState(false);
  // Keep the real File next to its preview URL — files upload straight from
  // the browser to Supabase Storage on submit (the action only gets URLs).
  const [images, setImages] = useState<{ url: string; name: string; file: File }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [anonymous, setAnonymous] = useState(editKudo?.anonymous ?? false);
  const [error, setError] = useState("");
  const [state, formAction, pending] = useActionState<SubmitKudoState, FormData>(
    isEdit ? updateKudo : submitKudo,
    null,
  );
  // Standards-violation overlay (mock kuro_wrong_content): shown until the user
  // dismisses it to edit; re-armed on every submit. Hidden while a submit is
  // in-flight (!pending) so a stale violation result never flashes over a fresh,
  // now-valid resubmit — it only ever reflects the LATEST server verdict.
  const [violationDismissed, setViolationDismissed] = useState(false);
  const violation = state?.error === "standards-violation" && !violationDismissed && !pending;

  const done = state?.ok === true;

  const wrapSelection = (marker: string) => {
    const el = editorRef.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    const next = value.slice(0, s) + marker + value.slice(s, e) + marker + value.slice(e);
    setMessage(next);
    requestAnimationFrame(() => el.focus());
  };

  // Line-level marks ("- " bullet, "> " quote) prefix the START of the current
  // line — NOT a both-sides wrap (which produced a stray trailing marker).
  const insertPrefix = (prefix: string) => {
    const el = editorRef.current;
    if (!el) return;
    const { selectionStart: s, value } = el;
    const lineStart = value.lastIndexOf("\n", s - 1) + 1;
    const next = value.slice(0, lineStart) + prefix + value.slice(lineStart);
    setMessage(next);
    requestAnimationFrame(() => el.focus());
  };

  const insertLink = (text: string, url: string) => {
    setMessage((prev) => `${prev}${prev && !prev.endsWith(" ") ? " " : ""}[${text}](${url})`);
    setLinkOpen(false);
  };

  const onFiles = (files: FileList | null) => {
    if (!files) return;
    const picked = Array.from(files);
    // Friendly validation BEFORE anything goes near the server action.
    if (picked.some((f) => !f.type.startsWith("image/"))) {
      return setError(t.errImageType);
    }
    if (picked.some((f) => f.size > MAX_IMAGE_BYTES)) {
      return setError(t.errImageTooLarge);
    }
    setError("");
    const room = MAX_IMAGES - images.length;
    const next = picked
      .slice(0, room)
      .map((f) => ({ url: URL.createObjectURL(f), name: f.name, file: f }));
    setImages([...images, ...next]);
  };

  // Remembers the Storage URL already obtained for each File, so a resubmit
  // (e.g. after a server-side standards rejection) REUSES the uploaded object
  // instead of uploading the same image again — no orphan doubling.
  const uploadedByFile = useRef(new Map<File, string>());

  // Upload the picked files from the BROWSER to Supabase Storage, then hand
  // the action only their public URLs — Server Action bodies are capped at
  // ~4.5 MB on Vercel, far below 5 × 2 MB of images.
  const uploadThenSubmit = async (formData: FormData) => {
    let urls: string[] = [];
    if (!isEdit && images.length) {
      const cache = uploadedByFile.current;
      const pending = images.filter((i) => !cache.has(i.file));
      setUploading(true);
      try {
        if (pending.length) {
          const fresh = await uploadKudoImages(pending.map((i) => i.file), uploaderId);
          pending.forEach((i, idx) => cache.set(i.file, fresh[idx]));
        }
      } catch (e) {
        setUploading(false);
        const code = e instanceof KudoImageUploadError ? e.code : "upload-failed";
        return setError(
          { "image-type": t.errImageType, "image-too-large": t.errImageTooLarge }[
            code as "image-type" | "image-too-large"
          ] ?? t.errServer,
        );
      }
      setUploading(false);
      urls = images.map((i) => cache.get(i.file)!).filter(Boolean);
    }
    formData.set("imageUrls", JSON.stringify(urls));
    // Dispatch inside a transition — we left the original action scope while
    // awaiting the uploads.
    startTransition(() => formAction(formData));
  };

  // Client pre-validation; the server action re-validates.
  const onSubmit = (ev: React.FormEvent) => {
    setViolationDismissed(false);
    if ((!isEdit && !recipientId) || !message.trim() || hashtags.length === 0) {
      ev.preventDefault();
      return setError(t.errMissing);
    }
    if (!badge.trim()) {
      ev.preventDefault();
      return setError(t.errBadge);
    }
    if (anonymous && !nickname.trim()) {
      ev.preventDefault();
      return setError(t.errNickname);
    }
    setError("");
  };

  const inputCls =
    "w-full rounded-lg border border-[#D9CBA6] bg-white px-4 py-3 text-[#1a1a1a] placeholder:text-[#9b9384] focus:border-[#C8A64B] focus:outline-none";
  const labelCls = "text-lg font-bold text-[#1a1a1a]";

  if (done) {
    // Saved-but-hidden (violated standards) gets a distinct warning + a link to
    // the profile where the sender can edit it; a clean send shows the 🎉 notice.
    const hidden = state?.hidden === true;
    return (
      <div className="rounded-3xl bg-[#FCF5E0] p-12 text-center">
        {hidden ? (
          <>
            <svg className="mx-auto mb-3" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#C24A2B" strokeWidth="1.6" aria-hidden>
              <path d="M12 4 2.5 20h19z" strokeLinejoin="round" />
              <path d="M12 10v4.2M12 17v.2" strokeLinecap="round" />
            </svg>
            <p className="text-lg font-bold leading-snug text-[#C24A2B]">{t.successHidden}</p>
            <button onClick={() => router.push("/profile")} className="mt-6 block w-full rounded-lg bg-[#FCE38A] px-8 py-3 font-bold text-[#1a1a1a]">
              {t.viewProfile}
            </button>
          </>
        ) : (
          <>
            <p className="text-2xl font-bold text-[#1a1a1a]">🎉 {t.success}</p>
            {/* An edit returns to where it started (e.g. the profile); a fresh
                send goes to the Kudos list so the sender sees their new kudo. */}
            <button onClick={() => router.push(isEdit ? backHref : "/kudos")} className="mt-6 block w-full rounded-lg bg-[#FCE38A] px-8 py-3 font-bold text-[#1a1a1a]">
              OK
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    // h-full + flex-col: the card fills its design-sized slot (y10–1021) so it
    // fully covers the baked card twin; mt-auto keeps the buttons at the card
    // bottom like the design (submit row y922-981).
    <form
      action={uploadThenSubmit}
      onSubmit={onSubmit}
      className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#FCF5E0] p-6 sm:p-10"
      style={{ fontFamily: "var(--font-montserrat)" }}
    >
      {violation ? (
        // Community-standards warning — the composed card blurs behind a
        // white triangle + warning, exactly like the design mock.
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-black/45 px-8 text-center backdrop-blur-[7px]">
          <svg width="150" height="150" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.3" aria-hidden>
            <path d="M12 4 2.5 20h19z" strokeLinejoin="round" />
            <path d="M12 10v4.2M12 17v.2" strokeLinecap="round" />
          </svg>
          <p className="whitespace-pre-line text-2xl font-bold leading-snug text-white">{t.violationTitle}</p>
          <a href="/standards" className="text-sm font-bold text-white underline underline-offset-2 hover:text-[#FFD98A]">
            {t.communityStandards} ↗
          </a>
          <button
            type="button"
            onClick={() => setViolationDismissed(true)}
            className="mt-2 rounded-lg bg-[#FCE38A] px-6 py-2.5 font-bold text-[#1a1a1a] hover:brightness-95"
          >
            {t.violationEdit}
          </button>
        </div>
      ) : null}

      <h1 className="mb-8 text-center text-2xl font-bold text-[#1a1a1a] sm:text-3xl">{t.title}</h1>

      {/* Values the server action reads (recipient/hashtags/images are managed client-side). */}
      <input type="hidden" name="recipientId" value={recipientId} />
      <input type="hidden" name="hashtags" value={JSON.stringify(hashtags)} />
      <input type="hidden" name="imageCount" value={images.length} />
      {isEdit ? <input type="hidden" name="kudoId" value={editKudo.id} /> : null}

      <div className="grid gap-6 sm:grid-cols-[130px_1fr] sm:items-start">
        <label className={`${labelCls} sm:pt-3`}>{t.recipientLabel}<span className="text-red-500">*</span></label>
        {isEdit ? (
          // Recipient is fixed when editing — updateKudo only changes content.
          <p className="rounded-lg border border-[#D9CBA6] bg-[#F3EAD0] px-4 py-3 font-bold text-[#1a1a1a]">
            {editKudo.recipientName} <span className="font-medium text-[#8a8272]">· {editKudo.recipientCode}</span>
          </p>
        ) : (
          <RecipientSearchDropdown
            directory={directory}
            placeholder={t.recipientPlaceholder}
            initialSelected={initialRecipient}
            onSelect={(entry) => setRecipientId(entry?.id ?? "")}
          />
        )}

        <label className={`${labelCls} sm:pt-3`}>{t.badgeLabel}<span className="text-red-500">*</span></label>
        <div>
          <input name="badge" value={badge} onChange={(e) => setBadge(e.target.value)} placeholder={t.badgePlaceholder} className={inputCls} />
          <p className="mt-2 text-sm text-[#9b9384]">{t.badgeHint1}</p>
          <p className="text-sm text-[#9b9384]">{t.badgeHint2}</p>
        </div>

        <div className="sm:col-span-2">
          {/* relative → the Add-link popover anchors to the toolbar's right edge
              (below it), so it never spills past the card like it did when it was
              anchored to the tiny 🔗 button. */}
          <div className="relative flex items-center justify-between rounded-t-lg border border-b-0 border-[#D9CBA6] bg-white px-3 py-2">
            <div className="flex items-center gap-1">
              {TOOLBAR.map((b) => (
                <button key={b.key} type="button" onClick={() => wrapSelection(b.wrap)} className={`h-8 w-8 rounded text-[#1a1a1a] hover:bg-black/5 ${b.cls}`}>{b.label}</button>
              ))}
              <button type="button" aria-label="bullet-list" onClick={() => insertPrefix("- ")} className="h-8 w-8 rounded text-[#1a1a1a] hover:bg-black/5">☰</button>
              <button type="button" aria-label="add-link" onClick={() => setLinkOpen((v) => !v)} className="h-8 w-8 rounded text-[#1a1a1a] hover:bg-black/5">🔗</button>
              <button type="button" aria-label="quote" onClick={() => insertPrefix("> ")} className="h-8 w-8 rounded text-[#1a1a1a] hover:bg-black/5">❝</button>
            </div>
            <a href="/standards" className="text-sm font-bold text-red-500 underline">{t.communityStandards}</a>
            {linkOpen ? (
              <AddLinkPopover
                labels={{ title: m.addLinkTitle, text: m.addLinkText, url: m.addLinkUrl, cancel: m.cancel, save: m.save }}
                onSave={insertLink}
                onClose={() => setLinkOpen(false)}
              />
            ) : null}
          </div>
          <textarea ref={editorRef} name="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={7} maxLength={1000} placeholder={t.editorPlaceholder} className="w-full rounded-b-lg border border-[#D9CBA6] bg-white px-4 py-3 text-[#1a1a1a] placeholder:text-[#9b9384] focus:outline-none" />
          <div className="mt-2 flex items-center justify-between gap-4">
            <p className="text-sm font-bold text-[#1a1a1a]">{t.mentionHint}</p>
            <p className="text-xs text-[#9b9384]">{message.length.toLocaleString("vi-VN")}/1.000</p>
          </div>
        </div>

        <label className={labelCls}>{t.hashtagLabel}<span className="text-red-500">*</span></label>
        <HashtagPicker
          selected={hashtags}
          onChange={setHashtags}
          max={MAX_HASHTAGS}
          addLabel={t.hashtagAdd}
          maxLabel={t.hashtagMax}
        />

        <label className={`${labelCls} ${isEdit ? "hidden" : ""}`}>{t.imageLabel}</label>
        <div className={`flex-wrap items-center gap-3 ${isEdit ? "hidden" : "flex"}`}>
          {images.map((img, i) => (
            <span key={i} className="relative h-20 w-20 overflow-hidden rounded-lg">
              <Image src={img.url} alt={img.name} fill unoptimized className="object-cover" />
              <button type="button" onClick={() => setImages(images.filter((_, j) => j !== i))} className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">✕</button>
            </span>
          ))}
          {images.length < MAX_IMAGES && (
            <>
              <button type="button" onClick={() => fileRef.current?.click()} className="flex flex-col items-center rounded-lg border border-[#D9CBA6] bg-white px-4 py-3">
                <span className="text-sm font-bold text-[#1a1a1a]">+ {t.imageAdd}</span>
                <span className="text-xs text-[#9b9384]">{t.imageMax}</span>
              </button>
              <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e.target.files)} />
            </>
          )}
        </div>
      </div>

      <label className="mt-8 flex cursor-pointer items-center gap-3 text-lg font-bold text-[#8a8272]">
        <input type="checkbox" name="anonymous" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="h-5 w-5 accent-[#C8A64B]" />
        {t.anonymous}
      </label>

      {anonymous ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-[160px_1fr] sm:items-center">
          <label className={labelCls}>
            {t.nicknameLabel}<span className="text-red-500">*</span>
          </label>
          <input
            name="anonymousNickname"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder={t.nicknamePlaceholder}
            className={inputCls}
          />
        </div>
      ) : null}

      {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}
      {state?.error && !error && state.error !== "standards-violation" ? (
        <p className="mt-4 text-sm font-medium text-red-600">
          {{
            "missing-fields": t.errMissing,
            "auth-required": t.errAuth,
            "self-recipient": t.errSelf,
            "image-too-large": t.errImageTooLarge,
            "image-type": t.errImageType,
          }[state.error] ?? t.errServer}
        </p>
      ) : null}

      <div className="mt-auto grid grid-cols-1 gap-4 pt-6 sm:grid-cols-[1fr_2fr]">
        <button type="button" disabled={pending || uploading} onClick={() => router.push(backHref)} className="flex h-[60px] items-center justify-center gap-2 rounded-lg border border-[#1a1a1a] px-6 font-bold text-[#1a1a1a] disabled:opacity-60">{t.cancel} ✕</button>
        <button type="submit" disabled={pending || uploading} className="flex h-[60px] items-center justify-center gap-2 rounded-lg bg-[#FCE38A] px-6 font-bold text-[#1a1a1a] hover:brightness-95 disabled:opacity-60">
          {pending || uploading ? t.sending : t.submit} ➤
        </button>
      </div>
    </form>
  );
}
