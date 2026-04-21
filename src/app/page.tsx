import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { RootFurtherContent } from "@/components/root-further-content";
import { AwardsSection } from "@/components/awards-section";
import { KudosSection } from "@/components/kudos-section";
import { Footer } from "@/components/footer";
import { WidgetButton } from "@/components/widget-button";

export default function Home() {
	return (
		<div className="min-h-screen bg-bg">
			<Header />
			<main>
				<HeroSection />
				<RootFurtherContent />
				<AwardsSection />
				<KudosSection />
			</main>
			<Footer />
			<WidgetButton />
		</div>
	);
}
