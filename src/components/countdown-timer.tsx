"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

interface CountdownTimerProps {
	targetDate: string;
}

interface TimeLeft {
	days: number;
	hours: number;
	minutes: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
	try {
		const target = new Date(targetDate).getTime();
		if (isNaN(target)) return { days: 0, hours: 0, minutes: 0 };

		const now = Date.now();
		const diff = target - now;

		if (diff <= 0) return { days: 0, hours: 0, minutes: 0 };

		const days = Math.floor(diff / (1000 * 60 * 60 * 24));
		const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
		const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

		return { days, hours, minutes };
	} catch {
		return { days: 0, hours: 0, minutes: 0 };
	}
}

function pad(n: number): string {
	return String(n).padStart(2, "0");
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
	const t = useTranslations("homepage");
	const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0 });

	useEffect(() => {
		setTimeLeft(calculateTimeLeft(targetDate));

		const interval = setInterval(() => {
			setTimeLeft(calculateTimeLeft(targetDate));
		}, 60_000);

		return () => clearInterval(interval);
	}, [targetDate]);

	const units = [
		{ value: timeLeft.days, label: t("countdown.days") },
		{ value: timeLeft.hours, label: t("countdown.hours") },
		{ value: timeLeft.minutes, label: t("countdown.minutes") },
	];

	return (
		<div className="flex items-end gap-4 md:gap-6">
			{units.map(({ value, label }, idx) => (
				<div key={label} className="flex items-end gap-4 md:gap-6">
					<div className="flex flex-col items-center gap-2">
						<div
							className="flex items-center justify-center border border-border px-3 py-2 min-w-[72px] md:min-w-[88px]"
							suppressHydrationWarning
						>
							<span
								className="text-text-primary-1 font-bold text-[48px] md:text-[56px] leading-none tabular-nums"
								suppressHydrationWarning
							>
								{pad(value)}
							</span>
						</div>
						<span className="text-text-secondary-1 text-[14px] font-semibold tracking-widest">
							{label}
						</span>
					</div>
					{idx < units.length - 1 && (
						<span className="text-text-primary-1 font-bold text-[48px] md:text-[56px] leading-none pb-8">
							:
						</span>
					)}
				</div>
			))}
		</div>
	);
}
