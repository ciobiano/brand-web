"use client";

import React, { useRef } from "react";
import { heroImages } from "@/data";
import EnhancedImageCard from "./enhanced-image-card";
import HandleMark from "@/soul/primitives/HandleMark";
import { useInteractiveCanvas } from "@/hooks/useInteractiveCanvas";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/all";
import { usePageAnimationReady } from "@/soul/primitives/page-transition";
import {
	DURATION,
	EASE,
	OFFSET,
	STAGGER,
	STAGGER_MAX_TOTAL,
	withMotionPreference,
} from "@/lib/motion";

type HeroProps = {
	title?: string;
	cta_text?: string;
};

gsap.registerPlugin(SplitText);

const Hero: React.FC<HeroProps> = ({
	title = "sirr.raph",
	cta_text = "Scroll",
}) => {
	const titleRef = useRef<HTMLHeadingElement>(null);
	const wordRef = useRef<HTMLSpanElement>(null);
	const heroRef = useRef<HTMLDivElement>(null);

	const isPageReady = usePageAnimationReady();

	useInteractiveCanvas(heroRef, {
		intensity: 500,
		maxDistance: 800,
		// Continuous pointer follow (quickTo), not a vocabulary duration.
		animationDuration: 0.4,
		ease: EASE.out,
	});

	useGSAP(
		() => {
			if (!isPageReady) return;
			if (!titleRef.current || !wordRef.current || !heroRef.current) return;

			const titleEl = titleRef.current;
			const word = wordRef.current;
			const cards = heroRef.current.querySelectorAll(".canvas-card");

			return withMotionPreference((reduce) => {
				if (reduce) {
					gsap.from([titleEl, ...Array.from(cards)], {
						autoAlpha: 0,
						duration: DURATION.hover,
					});
					return;
				}

				const tl = gsap.timeline();

				const typeSplit = SplitText.create(word, {
					type: "chars",
					tagName: "span",
				});

				tl.from(
					typeSplit.chars,
					{
						autoAlpha: 0,
						yPercent: 100,
						duration: DURATION.reveal,
						rotation: -30,
						ease: EASE.out,
						stagger: { each: STAGGER.chars },
					},
					0.2
				);

				tl.from(
					cards,
					{
						duration: DURATION.reveal,
						scale: OFFSET.scaleFrom,
						opacity: 0,
						ease: EASE.softOvershoot,
						stagger: {
							from: "random",
							amount: STAGGER_MAX_TOTAL,
						},
					},
					0.1
				);

				return () => {
					tl.kill();
					typeSplit.revert();
				};
			});
		},
		{ dependencies: [isPageReady] }
	);

	return (
		<main className="w-full min-h-svh">
			{/* overflow-hidden keeps the 250vw × 250vh canvas inside the hero, so its
			    cards neither spill into the sections below nor react to the pointer there. */}
			<div className="relative w-full h-svh overflow-hidden">

				<div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
					<h1
						ref={titleRef}
						aria-label={title}
						className="text-kainé-hero font-normal text-kainé-black select-none whitespace-nowrap"
					>
						<span ref={wordRef} aria-hidden="true" className="inline-block">
							<HandleMark handle={title} />
						</span>
					</h1>
				</div>

				{/* Touch: up/down swipes scroll the page, sideways ones drag the cards (useInteractiveCanvas). */}
				<div ref={heroRef} className="absolute inset-0 touch-pan-y touch-pinch-zoom [-webkit-touch-callout:none] select-none">
					<div className="canvas-hero">
						{heroImages.map((image, index) => (
							<div key={index} className="canvas-card">
								<EnhancedImageCard
									src={image.src}
									alt={image.alt}
									link={image.link}
									// Phones: square, 38% of the screen wide, so the scatter is spaced like desktop
									// (cards there are ~28% of the screen). From 640px: 4:3 at 400×300.
									className="w-[38vw] aspect-square sm:aspect-auto sm:w-[400px] sm:h-[300px]"
								/>
							</div>
						))}
					</div>
				</div>

				<div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex flex-col items-center gap-2">
					<span className="text-kainé-black text-base font-medium">
						{cta_text}
					</span>
					<div className="w-6 h-6 border-2 border-kainé-black border-t-transparent rounded-full motion-safe:animate-spin"></div>
				</div>
			</div>
		</main>
	);
};

export default Hero;
