import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { LanguageDropdown } from "./language-dropdown";
import { NavLinks } from "./nav-links";
import { NotificationButton } from "./notification-button";
import { ProfileDropdown } from "./profile-dropdown";

export async function Header({ variant = "full" }: { variant?: "simple" | "full" }) {
	let isAdmin = false;

	if (variant === "full") {
		try {
			const supabase = await createClient();
			const { data: { user } } = await supabase.auth.getUser();
			isAdmin = user?.app_metadata?.role === "admin";
		} catch {
			// Auth not available, default to non-admin
		}
	}

	return (
		<header className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between h-20 px-6 md:px-12 xl:px-36 py-3 bg-[rgba(11,15,18,0.8)]">
			<div className="flex items-center gap-8">
				<Link href="/">
					<Image
						src="/images/saa-logo.png"
						alt="SAA 2025"
						width={52}
						height={48}
						className="w-10 h-9 md:w-[52px] md:h-12"
					/>
				</Link>
				{variant === "full" && <NavLinks />}
			</div>

			<div className="flex items-center gap-1">
				{variant === "full" && <NotificationButton />}
				<LanguageDropdown />
				{variant === "full" && <ProfileDropdown isAdmin={isAdmin} />}
			</div>
		</header>
	);
}
