import Button from "@/soul/primitives/Button";
import { AgencyHero, AgencyExpertise } from "./_components/sections";

export default function AgencyPage() {
	return (
		<main className="min-h-dvh">
			<AgencyHero />
			<AgencyExpertise />
			<section className="py-12 md:py-16 xl:py-20 text-kainé-black">
				<div className="mx-auto w-full px-4 sm:px-5 lg:px-6 xl:px-8">
					<div className="flex max-w-lg flex-col items-start gap-6 md:gap-8">
						<p className="text-2xl sm:text-3xl lg:text-4xl leading-tight tracking-tight text-balance">
							Like what you see? Let&apos;s make something together.
						</p>
						<Button variant="primary" size="md" href="/contact">
							Get in touch
						</Button>
					</div>
				</div>
			</section>
		</main>
	);
}
