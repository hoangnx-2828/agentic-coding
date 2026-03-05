"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const LANGUAGES = [
	{ code: "VN", label: "Tiếng Việt", flag: "/icons/flag-vn.svg" },
	{ code: "EN", label: "English", flag: "/icons/flag-vn.svg" },
];

export function LanguageSelector() {
	const [isOpen, setIsOpen] = useState(false);
	const [selected, setSelected] = useState(LANGUAGES[0]);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isOpen) return;

		function handleClickOutside(e: MouseEvent) {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		}

		function handleEscape(e: KeyboardEvent) {
			if (e.key === "Escape") {
				setIsOpen(false);
			}
		}

		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleEscape);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("keydown", handleEscape);
		};
	}, [isOpen]);

	function handleSelect(lang: (typeof LANGUAGES)[number]) {
		setSelected(lang);
		setIsOpen(false);
	}

	return (
		<div ref={ref} className="relative">
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				aria-expanded={isOpen}
				aria-haspopup="listbox"
				className="flex items-center gap-0.5 p-2 lg:p-4 rounded cursor-pointer hover:bg-white/10 focus:outline-2 focus:outline-white/50 focus:outline-offset-2 transition-colors duration-150"
			>
				<Image src={selected.flag} alt="" width={24} height={24} className="w-6 h-6" />
				<span className="font-montserrat text-base font-bold leading-6 tracking-[0.15px] text-white">
					{selected.code}
				</span>
				<Image
					src="/icons/chevron-down.svg"
					alt=""
					width={24}
					height={24}
					className={`w-6 h-6 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
				/>
			</button>

			{isOpen && (
				<ul role="listbox" className="absolute right-0 top-full mt-1 bg-[#0B0F12] border border-[#2E3940] rounded-lg overflow-hidden min-w-[160px] z-50">
					{LANGUAGES.map((lang) => (
						<li
							key={lang.code}
							role="option"
							aria-selected={lang.code === selected.code}
							onClick={() => handleSelect(lang)}
							className="flex items-center gap-2 px-4 py-3 cursor-pointer hover:bg-white/10 text-white font-montserrat text-sm font-bold"
						>
							<Image src={lang.flag} alt="" width={20} height={20} className="w-5 h-5" />
							{lang.label}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
