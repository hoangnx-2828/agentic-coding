"use client";

import Image from "next/image";
import { useActionState } from "react";

export type GoogleLoginActionState = { error?: string } | null;

export type GoogleLoginAction = (
  prevState: GoogleLoginActionState,
  formData: FormData,
) => Promise<GoogleLoginActionState>;

/**
 * Default no-op action used when the caller doesn't pass one (e.g. isolated
 * rendering/tests). The Login screen always supplies the real
 * `signInWithGoogle` server action via the `action` prop.
 */
const noopAction: GoogleLoginAction = async () => null;

export interface GoogleLoginButtonProps {
  /** Server-rendered error (e.g. forwarded from a redirect `?error=` query param). */
  error?: string;
  /** Label shown on the button while the action is pending. */
  pendingLabel?: string;
  /** Server action invoked on submit. Defaults to a no-op until wired by the orchestrator. */
  action?: GoogleLoginAction;
}

/** Primary "LOGIN With Google" CTA — per Figma "mms_B.3_Login" / "Button-IC About". */
export default function GoogleLoginButton({
  error,
  pendingLabel = "Đang chuyển tới Google…",
  action = noopAction,
}: GoogleLoginButtonProps) {
  const [state, formAction, pending] = useActionState(action, null);
  const displayError = error ?? state?.error;

  return (
    <div className="flex flex-col items-start gap-3">
      <form action={formAction}>
        <button
          type="submit"
          disabled={pending}
          className="flex h-[60px] items-center gap-2 rounded-lg bg-[#FFEA9E] px-6 text-[22px] font-bold text-[#00101A] transition-shadow hover:shadow-[0_8px_24px_rgba(255,234,158,0.35)] disabled:cursor-not-allowed disabled:opacity-70"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <span>{pending ? pendingLabel : "LOGIN With Google"}</span>
          {pending ? (
            <span
              aria-hidden
              className="h-6 w-6 shrink-0 animate-spin rounded-full border-2 border-[#00101A]/30 border-t-[#00101A]"
            />
          ) : (
            <Image src="/login/google-icon.png" alt="" width={24} height={24} className="shrink-0" />
          )}
        </button>
      </form>

      {displayError ? (
        <p role="alert" className="text-sm font-medium text-red-400">
          {displayError}
        </p>
      ) : null}
    </div>
  );
}
