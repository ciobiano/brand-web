"use client";

import React, { useRef } from "react";
import { heroImages } from "@/data";
import EnhancedImageCard from "./enhanced-image-card";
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
	/** Optional second word: after the intro, the title's letters shuffle into it. */
	morphTo?: string;
	cta_text?: string;
};

const SCRAMBLE_CHARS = "abcdefghijklmnopqrstuvwxyz.";
// The morph waits this long after the title lands, so "Ralph" reads first.
const MORPH_HOLD = 1.1;

/**
 * Text at `progress` (0..1) of a scramble from `from` to `to`: letters settle
 * left to right, the ones still unsettled show a random letter, and the length
 * grows (or shrinks) along the way. `tick` picks the random letters, so they
 * only change when it does, not on every frame.
 */
function scrambleText(from: string, to: string, progress: number, tick: number): string {
	const length = Math.round(from.length + (to.length - from.length) * Math.min(1, progress * 1.6));
	let out = "";
	for (let i = 0; i < length; i += 1) {
		const settleAt = 0.35 + (0.6 * i) / Math.max(1, to.length - 1);
		if (progress >= settleAt) {
			out += to[i] ?? "";
		} else {
			const seed = Math.sin((i + 1) * 12.9898 + tick * 78.233) * 43758.5453;
			out += SCRAMBLE_CHARS[Math.floor((seed - Math.floor(seed)) * SCRAMBLE_CHARS.length)];
		}
	}
	return out;
}
gsap.registerPlugin(SplitText);

const Hero: React.FC<HeroProps> = ({
	title = "Ralph",
	morphTo,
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
					// No shuffle: show where the morph ends up.
					if (morphTo) word.textContent = morphTo;
					gsap.from([titleEl, ...Array.from(cards)], {
						autoAlpha: 0,
						duration: DURATION.hover,
					});
					return () => {
						word.textContent = title;
					};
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

				if (morphTo && morphTo !== title) {
					const morph = { progress: 0 };
					// Back to plain text first, so the scramble can rewrite it freely.
					tl.call(() => typeSplit.revert(), undefined, `+=${MORPH_HOLD}`);
					tl.to(morph, {
						progress: 1,
						duration: DURATION.hero,
						ease: "none",
						onUpdate: () => {
							// New random letters about 20 times a second.
							const tick = Math.floor(morph.progress * DURATION.hero * 20);
							word.textContent = scrambleText(title, morphTo, morph.progress, tick);
						},
						onComplete: () => {
							word.textContent = morphTo;
						},
					});
				}

				return () => {
					tl.kill();
					typeSplit.revert();
					word.textContent = title;
				};
			});
		},
		{ dependencies: [isPageReady, title, morphTo] }
	);

	return (
		<main className="w-full min-h-svh">
			{/* overflow-hidden keeps the 250vw × 250vh canvas inside the hero, so its
			    cards neither spill into the sections below nor react to the pointer there. */}
			<div className="relative w-full h-svh overflow-hidden">

				<div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
					{/* Screen readers get both names once; the animated word is decoration.
					    GSAP owns the word's text (split, then scrambled), so React renders it as a plain string. */}
					<h1
						ref={titleRef}
						aria-label={morphTo ? `${title}, ${morphTo}` : title}
						className="text-kainé-hero font-normal text-kainé-black select-none whitespace-nowrap"
					>
						<span ref={wordRef} aria-hidden="true" className="inline-block">
							{title}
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
