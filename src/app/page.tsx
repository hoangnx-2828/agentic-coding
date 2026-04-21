import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { AwardsSection } from "@/components/awards-section";
import { KudosSection } from "@/components/kudos-section";
import { Footer } from "@/components/footer";
import { WidgetButton } from "@/components/widget-button";

export default function Home() {
	return (
		<div className="min-h-screen bg-bg">
			<Header />
			<main className="flex flex-col gap-[120px]">
				<HeroSection />
				<AwardsSection />
				<KudosSection />
			</main>
			<Footer />
			<WidgetButton />
		</div>
	);
}
