"use client";

import { useRef } from "react";
import Image from "next/image";
import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from "@/soul/primitives/Accordion";
import Button from "@/soul/primitives/Button";
import FloatingPreview from "../FloatingPreview";
import Badge from "@/soul/primitives/Badge";
import { services } from "@/data";


export default function AgencyExpertise() {
	const containerRef = useRef<HTMLDivElement>(null);
	const listRef = useRef<HTMLDivElement>(null);

	// No pin here: pinning this section without spacing left it on screen over
	// the closing call to action and the start of the footer.

	return (
		<>
			<section
				ref={containerRef}
				// Slides up over the pinned dark banner above, so it sits on top with the
				// same 2rem top corners as the banner.
				className="relative z-10 rounded-t-[2rem] bg-kainé-white text-kainé-black pt-12 md:pt-16"
			>
				<div className="w-full mx-auto h-full min-h-dvh px-4 sm:px-5 lg:px-6 xl:px-8">
					<h2 className="text-5xl lg:text-6xl tracking-tight mb-6 pb-6 md:mb-8 md:pb-8 border-b border-kainé-line">
						What I do
					</h2>

					<div ref={listRef} className="relative pb-12 md:pb-16">
						<Accordion>
							<FloatingPreview items={services} containerRef={listRef} />
							{services.map((item) => (
								<AccordionItem key={item.id} value={item.id}>
									<div data-expertise-row>
										<AccordionTrigger value={item.id}>
											<span className="text-2xl md:text-3xl tracking-tight">{item.title}</span>
										</AccordionTrigger>
									</div>

									<AccordionContent value={item.id}>
										<div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12 pb-8 md:pb-12 pt-4">
											<div className="flex min-w-0 flex-col items-start gap-6">
												<p className="max-w-prose text-kainé-ink-muted text-lg leading-relaxed">
													{item.description}
												</p>
												<Button
													variant="secondary"
													size="md"
													href="/projects"
													className="self-start"
												>
													View projects
												</Button>
											</div>

											<div className="space-y-2 md:ml-auto">
												{item.services.map((service) => (
													<div
														key={service}
														className="flex text-lg items-center gap-2 text-kainé-ink-muted"
													>
														<span className="text-kainé-ink-subtle">→</span>
														<span>{service}</span>
													</div>
												))}
											</div>

											<div className="bg-case-lavender rounded-lg w-full max-w-[25rem] overflow-hidden aspect-square md:ml-auto relative">
												<Image
													src={item.image}
													alt={item.title}
													fill
													className="object-cover "
												/>
											</div>
										</div>
									</AccordionContent>
								</AccordionItem>
							))}
						</Accordion>
					</div>
					<div className="w-full py-12">
						<div className="flex w-full flex-col gap-6 md:gap-8 md:ml-auto md:w-1/2">
							<h2 className="text-2xl sm:text-3xl lg:text-4xl tracking-tight">
								Have something in mind?
							</h2>

							<div className="max-w-lg">
								<p className="text-base md:text-lg leading-relaxed font-normal">
									Whether it&apos;s a full product or one tricky interaction,
									tell me what you&apos;re working on and I&apos;ll tell you how
									I can help.
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>
		
		</>
	);
}
