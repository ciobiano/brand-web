"use client";

import { type RefObject } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
	DURATION,
	EASE,
	STAGGER,
	cappedStagger,
	withMotionPreference,
} from "@/lib/motion";

gsap.registerPlugin(SplitText, ScrollTrigger);

/**
 * Line-by-line masked text reveal (lines rise from yPercent 100 inside a mask).
 * Defaults: DURATION.reveal, EASE.out, STAGGER.items between lines, plays once
 * on scroll. Under prefers-reduced-motion the element fades in (DURATION.hover).
 */
export function useTextReveal(
	elementRef: RefObject<HTMLElement>,
	options?: {
		isReady?: boolean;
		animateOnScroll?: boolean;
		triggerKey?: number | string;
		delay?: number;
		stagger?: number;
		duration?: number;
		ease?: string;
		start?: string;
	}
) {
	const {
		isReady = true,
		animateOnScroll = false,
		triggerKey = 0,
		delay = 0,
		stagger = STAGGER.items,
		duration = DURATION.reveal,
		ease = EASE.out,
		start = "top 85%",
	} = options ?? {};

	useGSAP(
		() => {
			const element = elementRef.current;
			if (!isReady || !element) return;

			return withMotionPreference((reduce) => {
				const scrollTrigger = animateOnScroll
					? { trigger: element, start, once: true }
					: undefined;

				if (reduce) {
					gsap.fromTo(
						element,
						{ opacity: 0 },
						{ opacity: 1, duration: DURATION.hover, delay, scrollTrigger }
					);
					return;
				}

				// Some targets start at opacity 0 in CSS (the page-transition word);
				// the mask hides the lines from here on.
				gsap.set(element, { opacity: 1 });

				// autoSplit re-splits once the web font has loaded and whenever the width
				// changes, then rebuilds the reveal. Splitting once (before the font, or
				// at another width) froze old line breaks, so each line re-wrapped on its
				// own and paragraphs broke raggedly ("for your / customers…").
				const split = SplitText.create(element, {
					type: "lines",
					linesClass: "split-line",
					mask: "lines",
					autoSplit: true,
					onSplit: (self) =>
						gsap.from(self.lines, {
							yPercent: 100,
							duration,
							stagger: cappedStagger(self.lines.length, stagger),
							ease,
							delay,
							scrollTrigger,
						}),
				});

				return () => {
					split.revert();
				};
			});
		},
		{
			dependencies: [
				isReady,
				animateOnScroll,
				triggerKey,
				delay,
				stagger,
				duration,
				ease,
				start,
			],
			scope: elementRef,
		}
	);
}
