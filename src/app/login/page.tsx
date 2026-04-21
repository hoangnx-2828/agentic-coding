import Image from "next/image";
import { useTranslations } from "next-intl";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LoginButton } from "@/components/login-button";

export default async function LoginPage({
	searchParams,
}: {
	searchParams: Promise<{ returnTo?: string }>;
}) {
	const params = await searchParams;

	return <LoginContent returnTo={params.returnTo} />;
}

function LoginContent({ returnTo }: { returnTo?: string }) {
	const t = useTranslations("login");

	return (
		<div className="relative min-h-screen bg-bg overflow-hidden">
			{/* C. Key Visual Background */}
			<Image
				src="/images/key-visual-bg.png"
				alt=""
				fill
				priority
				className="object-cover"
			/>

			{/* Gradient overlay */}
			<div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/100 via-25% to-transparent max-md:bg-gradient-to-b max-md:from-bg max-md:via-bg/90 max-md:to-bg/30" />

			{/* A. Header */}
			<Header variant="simple" />

			{/* B. Hero Area */}
			<main className="relative z-[1] flex flex-col justify-center min-h-screen px-6 md:px-12 xl:px-36 pt-20 pb-24">
				<div className="flex flex-col gap-10 md:gap-16 xl:gap-20">
					{/* B.1 Key Visual Logo */}
					<Image
						src="/images/root-further.png"
						alt="ROOT FURTHER"
						width={451}
						height={200}
						priority
						className="w-[280px] md:w-[360px] xl:w-[451px] h-auto"
					/>

					{/* B.2 Content text + B.3 Login Button */}
					<div className="flex flex-col gap-10 md:gap-12 pl-0 xl:pl-4">
						<div className="font-bold text-base md:text-lg xl:text-xl leading-8 md:leading-10 text-white tracking-[0.5px]">
							<p>{t("heroDescription1")}</p>
							<p>{t("heroDescription2")}</p>
						</div>

						<LoginButton returnTo={returnTo} />
					</div>
				</div>
			</main>

			{/* D. Footer */}
			<Footer variant="simple" />
		</div>
	);
}
