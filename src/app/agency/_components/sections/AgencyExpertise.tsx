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
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data";
import { DURATION, EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function AgencyExpertise() {
	const containerRef = useRef<HTMLDivElement>(null);
	const listRef = useRef<HTMLDivElement>(null);

	useGSAP(() => {
		const pinTl = gsap.timeline({
			scrollTrigger: {
				trigger: containerRef.current,
				start: "center top",
				end: "+=100%",
				pin: true,
				pinSpacing: false,
			},
		});

		pinTl.to(containerRef.current, {
			y: "10%",
			duration: DURATION.reveal,
			ease: EASE.out,
		});
	});

	return (
		<>
			<section
				ref={containerRef}
				className="bg-kainé-white text-kainé-black"
			>
				<div className="w-full mx-auto h-full min-h-dvh px-4 sm:px-5 lg:px-6 xl:px-8">
					<h2 className="text-5xl lg:text-6xl tracking-tight mb-6 pb-6 md:mb-8 md:pb-8 border-b border-kainé-line">
						Expertise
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
								Full Service ?
							</h2>

							<div className="max-w-lg">
								<p className="text-base md:text-lg leading-relaxed font-normal">
									You do your thing. You love it and would like to tell the
									whole world about it. Great! Your passion is contagious. Tell
									us more about your passion project
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>
		
		</>
	);
}
