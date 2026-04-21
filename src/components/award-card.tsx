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
			className="group flex flex-col gap-6 w-full md:w-[336px] transition-transform duration-300 hover:scale-[1.02]"
		>
			{/* Image area — 336x336, 24px radius, gold border, glow shadow, name overlaid */}
			<div className="relative aspect-square rounded-3xl border border-text-primary-1 overflow-hidden shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287] group-hover:shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_16px_#FAE287] transition-shadow duration-300">
				<Image
					src="/images/award-bg.png"
					alt={title}
					width={336}
					height={336}
					className="object-cover w-full h-full"
				/>
				{/* Award name image — centered inside the photo */}
				<div className="absolute inset-0 flex items-center justify-center p-12">
					<Image
						src={`/images/${nameImage}`}
						alt={title}
						width={221}
						height={35}
						className="object-contain max-w-full"
					/>
				</div>
			</div>

			{/* Text content below — gap 4px */}
			<div className="flex flex-col gap-1">
				{/* Title — 24px, normal weight, gold */}
				<h3 className="text-2xl font-normal text-text-primary-1 leading-8">
					{title}
				</h3>

				{/* Description — 16px, normal weight, white, 2 lines max */}
				<p className="text-base font-normal text-text-secondary-1 leading-6 tracking-[0.5px] line-clamp-2">
					{description}
				</p>

				{/* Detail link — 16px, medium weight, white + arrow */}
				<div className="flex items-center gap-1 py-4">
					<span className="text-base font-medium text-text-secondary-1 tracking-[0.15px]">
						{detailLabel}
					</span>
					<Image
						src="/images/icon-arrow-up.svg"
						alt=""
						width={24}
						height={24}
						aria-hidden
					/>
				</div>
			</div>
		</Link>
	);
}
