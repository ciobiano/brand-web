import Button from "@/soul/primitives/Button";
import {
	AgencyHero,
	AgencyTeam,
	AgencyExpertise,
	AgencyCaseStudies,
	AgencyClientRoster,
} from "./_components/sections";

export default function AgencyPage() {
	return (
		<main className="min-h-dvh">
			<AgencyHero />
			<AgencyTeam />
			<AgencyExpertise />
			<AgencyClientRoster />
			{/* The footer slides up over the bottom of the page as it reveals; the large
			    bottom padding keeps this call to action clear of it. */}
			<section className="pt-12 md:pt-16 xl:pt-20 pb-40 md:pb-48 xl:pb-56 text-kainé-black flex flex-col min-h-[50svh]">
				<div className="mx-auto w-full px-4 sm:px-5 lg:px-6 xl:px-8">
					<div className="flex max-w-lg flex-col items-start gap-6 md:gap-8">
						<p className="text-2xl sm:text-3xl lg:text-4xl leading-tight tracking-tight text-balance">
							Du möchtest uns auch mal sowas Nettes schreiben? Dann lass uns ein
							gemeinsames Projekt umsetzen.{" "}
						</p>
						<Button variant="primary" size="md" href="/contact">
							Contact us
						</Button>
					</div>
				</div>
			</section>
		</main>
	);
}
