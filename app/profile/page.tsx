import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getProfileContent } from "@/lib/i18n/dictionaries/profile-content";
import { getMenuContent } from "@/lib/i18n/dictionaries/menu-content";
import { getKudosPageContent } from "@/lib/i18n/dictionaries/kudos-page-content";
import { getKudosBoard, getSecretBoxState } from "@/lib/kudos/kudos-dal";
import { openSecretBox } from "@/app/kudos/secret-box-actions";
import SiteHeader from "@/components/home/site-header";
import SiteFooter from "@/components/home/site-footer";
import ProfileHero from "@/components/profile/profile-hero";
import ProfileFeedFilter from "@/components/profile/profile-feed-filter";
import KudoFeedCard from "@/components/kudos/kudo-feed-card";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
});

interface ProfilePageProps {
  searchParams: Promise<{ view?: string }>;
}

/**
 * Profile — Figma "My Profile" (3FoIx6ALVb), DB-backed.
 * Current Sunner = auth user's profile, or the seeded demo profile until
 * Google OAuth creds exist (see getCurrentProfile).
 */
export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const { view } = await searchParams;
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = getProfileContent(locale);
  const menu = getMenuContent(locale);
  const kudosT = getKudosPageContent(locale);
  const board = await getKudosBoard();
  const me = board.me;

  // SENT keeps spam: the owner sees their own hidden kudos here (blurred +
  // editable) to fix them. RECEIVED excludes spam: a hidden kudo addressed to me
  // must stay invisible to me — only its sender may see/edit it.
  const sent = board.views.filter((v) => v.senderId === me.id);
  const received = board.views.filter((v) => v.recipient.id === me.id && !v.spam);
  const showing = view === "received" ? received : sent;

  // Hearts you earned on the kudos you SENT (rules: every 5 ♥ opens a Secret Box).
  const heartsOnSent = sent.reduce((sum, v) => sum + v.hearts, 0);
  const secretBox = await getSecretBoxState(me.id);
  const secretBoxOpened = secretBox.openedCount;
  const secretBoxUnopened = Math.max(0, Math.floor(heartsOnSent / 5) - secretBoxOpened);

  const heroData = {
    name: me.name,
    code: me.code,
    tier: me.tier,
    avatarUrl: me.avatarUrl ?? null,
    collectedIcons: secretBox.icons,
    stats: {
      kudosReceived: received.length,
      kudosSent: sent.length,
      heartsReceived: heartsOnSent,
      secretBoxOpened,
      secretBoxUnopened,
    },
  };

  const cardLabels = {
    copyLink: kudosT.copyLink,
    copied: kudosT.copied,
    spam: kudosT.spam,
    anonymous: kudosT.anonymous,
    editLabel: kudosT.editLabel,
    viewDetail: kudosT.viewDetail,
    close: kudosT.close,
  };
  const sentLabel = `${t.filterSent} (${sent.length})`;
  const receivedLabel = `${t.kudosReceived.replace(":", "")} (${received.length})`;

  return (
    <div className={`${montserrat.variable} flex min-h-screen flex-col bg-[#00101A] text-white`}>
      <SiteHeader locale={locale} t={dict.home} />

      <main className="flex-1">
        <ProfileHero
          t={t}
          locale={locale}
          sb={{ title: menu.secretBoxTitle, giftTitle: menu.btcGiftTitle, hint: menu.secretBoxHint, remaining: menu.secretBoxRemaining }}
          openBoxAction={openSecretBox}
          data={heroData}
        />

        <section className="px-6 pb-16 sm:px-10 lg:px-36" style={{ fontFamily: "var(--font-montserrat)" }}>
          <p className="text-sm text-white/50">{t.caption}</p>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-6">
            <h2 className="text-3xl font-extrabold text-[#FFD98A]">{t.kudosTitle}</h2>
            <ProfileFeedFilter sentLabel={sentLabel} receivedLabel={receivedLabel} />
          </div>

          <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-6">
            {showing.map((post) => (
              <KudoFeedCard
                key={post.id}
                kudo={post}
                labels={cardLabels}
                locale={locale}
                canEdit={me.userLinked && post.senderId === me.id}
              />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter t={dict.home} />
    </div>
  );
}
