import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { setLocale } from "@/app/actions/set-locale";
import { createClient } from "@/lib/supabase/server";
import { getMenuContent } from "@/lib/i18n/dictionaries/menu-content";
import LanguageSelector from "@/app/(auth)/login/language-selector";
import { getCurrentProfile } from "@/lib/kudos/kudos-dal";
import { getNotifications, getUnreadCount } from "@/lib/notifications/notifications-dal";
import { getNotificationStrings, renderNotificationMessage } from "@/lib/i18n/dictionaries/notification-content";
import { timeAgo } from "@/lib/notifications/time-ago";
import { markNotificationRead } from "@/app/notifications/actions";
import NotificationBell from "@/components/notifications/notification-bell";
import AccountMenu from "./account-menu";
import NavLinks from "./nav-links";

interface SiteHeaderProps {
  locale: Locale;
  t: Dictionary["home"];
}

const NAV = [
  { key: "about" as const, href: "/" },
  { key: "awards" as const, href: "/awards" },
  { key: "kudos" as const, href: "/kudos" },
];

/** Homepage top navigation — Figma "Homepage SAA" section A1. */
export default async function SiteHeader({ locale, t }: SiteHeaderProps) {
  const menu = getMenuContent(locale);
  // Signed-out visitors get a Login entry instead of the account menu.
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  const signedIn = Boolean(auth.user);

  // Bell data — ONLY for signed-in users (no demo-profile fallback, so a
  // signed-out visitor never sees a notification bell or list). Latest 10.
  const notifStrings = getNotificationStrings(locale);
  let bellItems: (Awaited<ReturnType<typeof getNotifications>>[number] & { message: string; timeLabel: string })[] = [];
  let unreadCount = 0;
  if (signedIn) {
    const me = await getCurrentProfile();
    const [notifications, unread] = await Promise.all([
      getNotifications(me.id, 10),
      getUnreadCount(me.id),
    ]);
    unreadCount = unread;
    // Relative "x minutes ago" labels — evaluated once per request in an RSC.
    // eslint-disable-next-line react-hooks/purity
    const now = Date.now();
    bellItems = notifications.map((n) => ({
      ...n,
      message: renderNotificationMessage(n, locale),
      timeLabel: timeAgo(n.createdAt, locale, now),
    }));
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between gap-6 border-b border-white/10 bg-gradient-to-r from-[#0A1520] via-[#0A1520]/75 to-[#050809]/60 px-6 backdrop-blur-sm sm:px-10 lg:px-36">
      <div className="flex items-center gap-8 lg:gap-12">
        <Link href="/" aria-label="Sun* Annual Awards 2025">
          <Image src="/login/logo.png" alt="Sun* Annual Awards 2025" width={56} height={52} priority unoptimized />
        </Link>
        <NavLinks items={NAV.map((item) => ({ ...item, label: t.nav[item.key] }))} />
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Bell only for signed-in users. */}
        {signedIn ? (
          <NotificationBell
            items={bellItems}
            unreadCount={unreadCount}
            labels={{ ...notifStrings, bell: t.a11y.notifications }}
            markReadAction={markNotificationRead}
          />
        ) : null}

        <LanguageSelector locale={locale} setLocaleAction={setLocale} />

        {/* TODO(role): pass isAdmin from the real session to show the Dashboard entry. */}
        {signedIn ? (
          <AccountMenu
            labels={{ profile: menu.profile, dashboard: menu.dashboard, logout: menu.logout, account: t.a11y.account }}
          />
        ) : (
          <Link
            href="/login"
            aria-label={menu.login}
            title={menu.login}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white ring-1 ring-white/20 transition-colors hover:bg-white/10"
          >
            {/* log-in icon: door + arrow in */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 17l5-5-5-5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15 12H3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        )}
      </div>
    </header>
  );
}
