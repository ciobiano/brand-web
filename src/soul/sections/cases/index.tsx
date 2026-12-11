"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "./Card";
import { publishedProjects } from "@/data";
import { useGSAP } from "@gsap/react";
import { usePinDrift } from "@/hooks/usePinDrift";
import { useTextReveal } from "@/hooks/useTextReveal";
import Button from "../../primitives/Button";
import Badge from "../../primitives/Badge";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Cases() {
	const introRef = useRef<HTMLDivElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const introParaRef = useRef<HTMLParagraphElement>(null);

	usePinDrift(introRef, {
		yPercent: -15,
		start: "20% top",
		containerRef,
	});

	useTextReveal(introParaRef, {
		isReady: true,
		animateOnScroll: true,
	});

	useGSAP(
		() => {
			const container = containerRef.current;
			if (!container) return;

			const intro = introRef.current;
			if (!intro) return;

			const cards = gsap.utils.toArray(
				container.querySelectorAll(".card")
			) as HTMLElement[];

			// Cards stack just below the fixed header (64px) plus a 16px breath.
			const STACK_TOP = "top top+=80";

			cards.forEach((cardEl, i) => {
				const next = cards[i + 1] as HTMLElement | undefined;
				const isLastCard = i === cards.length - 1;

				const trigger = isLastCard ? container.nextElementSibling : next;

				if (!trigger) return;

				// Hold the card at the top of the screen until the next card (or, for
				// the last card, the next section) has slid fully over it.
				ScrollTrigger.create({
					trigger: cardEl,
					start: STACK_TOP,
					endTrigger: trigger,
					end: STACK_TOP,
					pin: true,
					pinSpacing: false,
					invalidateOnRefresh: true,
				});

				// While the next card slides up over it, this card shrinks and fades.
				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: trigger,
						start: "top bottom",
						end: STACK_TOP,
						scrub: true,
						invalidateOnRefresh: true,
					},
				});

				// Scale and fade the card itself, not the pinned wrapper: the pin moves
				// the wrapper with its own transform, and two animations writing one
				// element's transform is what made the cards jitter.
				// Scrubbed: durations are proportions of the scroll distance, not time.
				const face = cardEl.firstElementChild as HTMLElement | null;
				if (!face) return;
				tl.to(face, { scale: 0.7, duration: 1, ease: "none" }, 0);
				// Fade only in the second half, so the card stays visible until the next
				// card has nearly covered it.
				tl.to(face, { opacity: 0, duration: 0.5, ease: "none" }, 0.5);
			});

			// The dark panel is laid out full width and revealed from the gutter to
			// the screen edges with clip-path. Animating the section's padding instead
			// re-laid-out the pinned panel on every frame, right under the cards.
			const panel = intro.firstElementChild as HTMLElement | null;
			if (panel) {
				const inset = () =>
					parseFloat(getComputedStyle(panel).getPropertyValue("--panel-inset")) || 0;
				gsap.fromTo(
					panel,
					{ clipPath: () => `inset(0px ${inset()}px 0px ${inset()}px round 16px 16px 0px 0px)` },
					{
						clipPath: "inset(0px 0px 0px 0px round 16px 16px 0px 0px)",
						ease: "none",
						scrollTrigger: {
							trigger: intro,
							start: "top 100%",
							end: "+=80%",
							scrub: 1,
							invalidateOnRefresh: true,
						},
					}
				);
			}
		},
		{ scope: containerRef, dependencies: [publishedProjects.length] }
	);

	return (
		<>
			<section
				ref={introRef}
				className="relative text-white z-0"
			>
				{/* --panel-inset is the page gutter: the clip starts there and opens to full width. */}
				<div
					className="bg-kainé-black w-full flex flex-col pt-12 md:pt-16 xl:pt-20 pb-96 [--panel-inset:16px] sm:[--panel-inset:20px] lg:[--panel-inset:24px] xl:[--panel-inset:32px] [clip-path:inset(0px_var(--panel-inset)_0px_var(--panel-inset)_round_16px_16px_0px_0px)]"
					data-cursor-invert
				>
					<div className="flex flex-col w-full h-full mx-auto gap-12 md:gap-16 px-8 sm:px-10 lg:px-12 xl:px-16">
						<div className="max-w-4xl">
							<h2 className="text-4xl md:text-5xl font-normal leading-[1.15] md:leading-[1.3] tracking-tight text-balance">
								Hi, I’m Ralph. I’m a design engineer in Lagos, and I design interfaces and build them too, a lot of it with AI in the loop now.
							</h2>
						</div>
						<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
							<div className="hidden md:block" />
							<div className="flex max-w-md flex-col items-start gap-6 md:gap-8">
								<p ref={introParaRef} data-body-text className="text-lg md:text-xl text-white/80 leading-relaxed">
									Right now I’m building Ordio, and I make short videos about the engineering behind what I build. Design and code come from the same hands, so what you approve is what ships.
								</p>
								<div>
									<Button variant="primary" size="md" href="/agency">
									About me
									</Button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			<section
				className="relative bg-kainé-white text-kainé-black z-10"
				ref={containerRef}
			>
				<div className="z-10 absolute inset-0 rounded-t-2xl translate-y-[-97.5%] bg-white h-4" />
				<div className="mx-auto w-full py-12 md:py-16 xl:py-20 px-4 sm:px-5 lg:px-6 xl:px-8">
					<div className="max-w-xl w-full flex flex-col gap-6 md:gap-8 items-start">
						<Badge variant="outline" size="sm">
							Selected work
						</Badge>
						<h2 className="text-2xl md:text-3xl font-normal leading-tight tracking-tight text-balance">
							Things I’ve designed and built, starting with Ordio.
						</h2>
					</div>
				</div>

				{publishedProjects.slice(0, 4).map((project) => (
					<Card
						key={project.id}
						project={project}
					/>
				))}
			</section>


		</>
	);
}
