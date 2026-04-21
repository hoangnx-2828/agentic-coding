"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { createBrowserClient } from "@supabase/ssr";

export function ProfileDropdown({ isAdmin }: { isAdmin: boolean }) {
	const t = useTranslations("homepage");
	const router = useRouter();
	const [isOpen, setIsOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		}
		function handleEsc(e: KeyboardEvent) {
			if (e.key === "Escape") setIsOpen(false);
		}
		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleEsc);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("keydown", handleEsc);
		};
	}, []);

	async function handleLogout() {
		try {
			const supabase = createBrowserClient(
				process.env.NEXT_PUBLIC_SUPABASE_URL!,
				process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
			);
			await supabase.auth.signOut();
		} catch {
			// Sign out failed, redirect to login anyway
		}
		router.push("/login");
	}

	return (
		<div ref={ref} className="relative">
			<button
				onClick={() => setIsOpen(!isOpen)}
				aria-expanded={isOpen}
				aria-haspopup="menu"
				className="flex items-center justify-center w-10 h-10 rounded cursor-pointer hover:bg-white/10 transition-colors"
			>
				<Image
					src="/images/icon-user-profile.svg"
					alt="Account"
					width={24}
					height={24}
				/>
			</button>

			{isOpen && (
				<div
					role="menu"
					className="absolute right-0 top-full mt-1 border border-border bg-container-2 rounded-lg p-1.5 min-w-[133px]"
				>
					<Link
						href="/profile"
						role="menuitem"
						onClick={() => setIsOpen(false)}
						className="flex items-center gap-1 w-full px-4 py-4 rounded-sm bg-[rgba(255,234,158,0.1)] hover:bg-[rgba(255,234,158,0.2)] transition-colors"
					>
						<span className="font-bold text-base text-text-secondary-1 [text-shadow:0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287]">
							{t("profile.profile")}
						</span>
					</Link>

					{isAdmin && (
						<Link
							href="/admin"
							role="menuitem"
							onClick={() => setIsOpen(false)}
							className="flex items-center gap-1 w-full px-4 py-4 rounded-sm hover:bg-white/10 transition-colors"
						>
							<span className="font-bold text-base text-text-secondary-1">
								{t("profile.dashboard")}
							</span>
						</Link>
					)}

					<button
						role="menuitem"
						onClick={handleLogout}
						className="flex items-center gap-1 w-full px-4 py-4 rounded-sm cursor-pointer hover:bg-white/10 transition-colors"
					>
						<span className="font-bold text-base text-text-secondary-1">
							{t("profile.logout")}
						</span>
					</button>
				</div>
			)}
		</div>
	);
}
