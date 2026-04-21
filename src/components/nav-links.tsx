"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

const NAV_ITEMS = [
	{ key: "aboutSaa", href: "/" },
	{ key: "awardsInfo", href: "/awards" },
	{ key: "kudos", href: "/kudos" },
] as const;

export function NavLinks() {
	const pathname = usePathname();
	const t = useTranslations("homepage");

	return (
		<nav className="hidden md:flex items-center gap-2">
			{NAV_ITEMS.map(({ key, href }) => {
				const isActive = pathname === href;
				return (
					<Link
						key={key}
						href={href}
						className={`px-4 py-2 font-bold text-sm tracking-[0.1px] transition-colors rounded ${
							isActive
								? "text-text-primary-1 [text-shadow:0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287] underline underline-offset-8 decoration-text-primary-1"
								: "text-text-secondary-1 hover:bg-white/10"
						}`}
					>
						{t(`nav.${key}`)}
					</Link>
				);
			})}
		</nav>
	);
}
