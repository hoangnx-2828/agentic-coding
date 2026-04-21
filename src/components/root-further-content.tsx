import Image from "next/image";
import { useTranslations } from "next-intl";

export function RootFurtherContent() {
	const t = useTranslations("homepage");

	return (
		<section className="max-w-[1224px] mx-auto w-full px-6">
			<div className="flex flex-col items-center gap-8 rounded-lg px-0 md:px-[104px] py-[80px] md:py-[120px]">
				{/* Root / Further text images — stacked vertically, centered */}
				<div className="flex flex-col items-center">
					<Image
						src="/images/root-text.png"
						alt="Root"
						width={189}
						height={67}
						className="h-auto w-[140px] md:w-[189px]"
					/>
					<Image
						src="/images/further-text.png"
						alt="Further"
						width={290}
						height={67}
						className="h-auto w-[215px] md:w-[290px]"
					/>
				</div>

				{/* Content paragraphs — 24px, justified, bold */}
				<div className="flex flex-col gap-6 font-bold text-base md:text-2xl md:leading-8 text-text-secondary-1 text-justify">
					<p>{t("rootFurther.paragraph1")}</p>
					<p>{t("rootFurther.paragraph2")}</p>
					<p>{t("rootFurther.paragraph3")}</p>

					{/* Quote block — 20px, centered */}
					<blockquote className="text-center py-6">
						<p className="text-xl font-bold leading-8 text-text-secondary-1">
							{t("rootFurther.quote")}
						</p>
						<p className="text-xl font-bold leading-8 text-text-secondary-1 mt-1">
							{t("rootFurther.quoteVi")}
						</p>
					</blockquote>

					<p>{t("rootFurther.paragraph4")}</p>
					<p>{t("rootFurther.paragraph5")}</p>
				</div>
			</div>
		</section>
	);
}
