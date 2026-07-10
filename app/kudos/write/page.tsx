import Image from "next/image";
import { redirect } from "next/navigation";
import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getProfilesDirectory, getCurrentProfile } from "@/lib/kudos/kudos-dal";
import { getKudoForEdit, type EditableKudo } from "@/lib/kudos/kudos-page-dal";
import { isSafeInternalPath } from "@/lib/http/safe-internal-path";
import WriteKudoForm from "@/components/kudos/write-kudo-form";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
});

interface WriteKudoPageProps {
  searchParams: Promise<{ edit?: string; to?: string; from?: string }>;
}

/**
 * Write Kudo — Figma "Write Kudo" (ihQ26W78P2). With ?edit={id} the form edits an
 * existing kudo the current Sunner owns (recipient + images locked).
 * TODO(modal): mount as a real modal/dialog triggered from the homepage/Kudos flow.
 */
export default async function WriteKudoPage({ searchParams }: WriteKudoPageProps) {
  const { edit, to, from } = await searchParams;
  const locale = await getLocale();

  // Where to return after save/cancel. Only accept an internal same-origin path
  // so `from` can't become an open redirect (protocol-relative or backslash).
  const backHref = isSafeInternalPath(from) ? from : "/kudos";

  const [directory, me] = await Promise.all([getProfilesDirectory(), getCurrentProfile()]);
  // You can't send a kudo to yourself → drop yourself from the recipient search.
  const recipients = directory.filter((d) => d.id !== me.id);

  // Deep-linked from a Sunner's profile ("send them a kudo") → pre-pick them.
  const initialRecipient = to ? recipients.find((r) => r.id === to) : undefined;

  // Edit flow: only the owner may reach it — anything else falls back to origin.
  let editKudo: EditableKudo | undefined;
  if (edit) {
    if (!me.userLinked) redirect("/login");
    const found = await getKudoForEdit(Number(edit), me.id);
    if (!found) redirect(backHref);
    editKudo = found;
  }

  return (
    // Modal-over-homepage look: clean key-visual art + dim overlay as the
    // backdrop (nothing baked), with the live cream card as pure DOM on top.
    <div className={`${montserrat.variable} relative min-h-screen overflow-hidden bg-[#00101A]`}>
      <Image
        src="/keyvisual/kv-hero.jpg"
        alt=""
        fill
        aria-hidden
        className="select-none object-cover object-top"
      />
      {/* Dimmed like the design's modal backdrop. */}
      <div className="absolute inset-0 bg-[#00101A]/60" aria-hidden />
      <main className="relative z-10 flex min-h-screen justify-center px-4 pb-[3px] pt-[10px]">
        <div className="grid min-h-[1011px] w-full max-w-[752px]">
          <WriteKudoForm locale={locale} directory={recipients} uploaderId={me.id} editKudo={editKudo} initialRecipient={initialRecipient} backHref={backHref} />
        </div>
      </main>
    </div>
  );
}
