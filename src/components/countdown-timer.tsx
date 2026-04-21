"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

function calculateTimeLeft(targetDate: string) {
	try {
		const target = new Date(targetDate).getTime();
		if (isNaN(target)) return { days: 0, hours: 0, minutes: 0 };
		const diff = target - Date.now();
		if (diff <= 0) return { days: 0, hours: 0, minutes: 0 };
		return {
			days: Math.floor(diff / (1000 * 60 * 60 * 24)),
			hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
			minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
		};
	} catch {
		return { days: 0, hours: 0, minutes: 0 };
	}
}

function DigitBox({ digit }: { digit: string }) {
	return (
		<div className="flex items-center justify-center w-[42px] h-[68px] md:w-[51px] md:h-[82px] rounded-lg border-[0.5px] border-text-primary-1/50 backdrop-blur-[16px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(255,255,255,0.1)_100%)] opacity-50">
			<span
				className="text-white font-normal text-[40px] md:text-[49px] leading-none tabular-nums"
				style={{ fontFamily: "'Digital Numbers', monospace" }}
				suppressHydrationWarning
			>
				{digit}
			</span>
		</div>
	);
}

export function CountdownTimer({ targetDate }: { targetDate: string }) {
	const t = useTranslations("homepage");
	const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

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
		<div className="flex items-start gap-6 md:gap-10" suppressHydrationWarning>
			{units.map(({ value, label }) => {
				const digits = String(value).padStart(2, "0");
				return (
					<div key={label} className="flex flex-col items-start gap-3">
						{/* Two separate digit boxes */}
						<div className="flex items-center gap-3">
							<DigitBox digit={digits[0]} />
							<DigitBox digit={digits[1]} />
						</div>
						{/* Label — left-aligned, 24px */}
						<span className="text-text-secondary-1 text-base md:text-2xl font-bold leading-8">
							{label}
						</span>
					</div>
				);
			})}
		</div>
	);
}
