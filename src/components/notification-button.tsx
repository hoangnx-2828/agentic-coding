"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

export function NotificationButton() {
	const t = useTranslations("homepage");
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

	return (
		<div ref={ref} className="relative">
			<button
				onClick={() => setIsOpen(!isOpen)}
				aria-expanded={isOpen}
				className="flex items-center justify-center w-10 h-10 rounded cursor-pointer hover:bg-white/10 transition-colors"
			>
				<Image
					src="/images/icon-notification.svg"
					alt="Notifications"
					width={24}
					height={24}
				/>
			</button>

			{isOpen && (
				<div className="absolute right-0 top-full mt-1 border border-border bg-container-2 rounded-lg p-4 min-w-[200px]">
					<p className="text-sm text-text-secondary-2 text-center">
						{t("notification.empty")}
					</p>
				</div>
			)}
		</div>
	);
}
