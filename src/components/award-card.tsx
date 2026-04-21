import Image from "next/image";
import Link from "next/link";

interface AwardCardProps {
	slug: string;
	title: string;
	description: string;
	nameImage: string;
	detailLabel: string;
}

export function AwardCard({
	slug,
	title,
	description,
	nameImage,
	detailLabel,
}: AwardCardProps) {
	return (
		<Link
			href={`/awards#${slug}`}
			className="group flex flex-col gap-4 transition-transform duration-300 hover:scale-[1.02]"
		>
			{/* Thumbnail */}
			<div className="relative aspect-square rounded-lg border border-border overflow-hidden shadow-[0_0_16px_rgba(153,140,95,0.3)] group-hover:shadow-[0_0_28px_rgba(153,140,95,0.6)] transition-shadow duration-300">
				<Image
					src="/images/award-bg.png"
					alt={title}
					width={336}
					height={336}
					className="object-cover w-full h-full"
				/>
			</div>

			{/* Award name image */}
			<div className="relative h-10">
				<Image
					src={`/images/${nameImage}`}
					alt={title}
					fill
					className="object-contain object-left"
				/>
			</div>

			{/* Description */}
			<p className="text-text-secondary-2 text-base line-clamp-2">
				{description}
			</p>

			{/* Detail link */}
			<div className="flex items-center gap-1 text-text-secondary-1 text-sm">
				<span>{detailLabel}</span>
				<Image
					src="/images/icon-arrow-up.svg"
					alt=""
					width={16}
					height={16}
					aria-hidden
				/>
			</div>
		</Link>
	);
}
