"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export function WidgetButton() {
	const [open, setOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);

	// Close on click outside
	useEffect(() => {
		if (!open) return;

		function handleClickOutside(e: MouseEvent) {
			if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
				setOpen(false);
			}
		}

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [open]);

	// Close on Esc
	useEffect(() => {
		if (!open) return;

		function handleKeyDown(e: KeyboardEvent) {
			if (e.key === "Escape") setOpen(false);
		}

		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [open]);

	return (
		<div ref={containerRef} className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
			{/* Popover */}
			{open && (
				<div className="bg-text-primary-1 text-[#00101A] font-bold text-sm px-4 py-2 rounded-lg shadow-lg whitespace-nowrap">
					Coming soon
				</div>
			)}

			{/* Pill button */}
			<button
				type="button"
				onClick={() => setOpen((prev) => !prev)}
				aria-label="Widget menu"
				className="flex items-center justify-center gap-2 bg-text-primary-1 rounded-full w-[105px] h-16 shadow-lg hover:opacity-90 transition-opacity"
			>
				<Image
					src="/images/icon-pen.svg"
					alt=""
					width={24}
					height={24}
				/>
				<span className="text-[#00101A] font-bold text-base leading-none">/</span>
				<Image
					src="/images/icon-kudos-small.svg"
					alt=""
					width={24}
					height={24}
				/>
			</button>
		</div>
	);
}
