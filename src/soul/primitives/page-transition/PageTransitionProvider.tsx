"use client";

import { useRef, type PropsWithChildren, type RefObject } from "react";
import { TransitionRouter } from "next-transition-router";
import { usePageTransition } from "./usePageTransition";
import { PageAnimationProvider } from "./PageAnimationContext";
import { useTextReveal } from "@/hooks/useTextReveal";
import { companyInfo } from "@/data";
import {
	TRANSITION_DURATION,
	TRANSITION_STAGGER,
	TRANSITION_TIMING,
} from "./constants";

function PageTransitionInner({ children }: PropsWithChildren) {
	const {
		firstLayerRef,
		leaveTextRef,
		currentWord,
		wordRevealKey,
		transitionRouterProps,
	} = usePageTransition();
	const wordRevealRef = useRef<HTMLSpanElement | null>(null);


	useTextReveal(wordRevealRef as RefObject<HTMLElement>, {
		// 0 is the server-rendered placeholder word, never shown.
		isReady: wordRevealKey > 0,
		animateOnScroll: false,
		triggerKey: wordRevealKey,
		delay: TRANSITION_TIMING.WORD_REVEAL_DELAY,
		stagger: TRANSITION_STAGGER.CHARS,
		duration: TRANSITION_DURATION.WORD_REVEAL,
	});

	return (
		<TransitionRouter {...transitionRouterProps}>
			<main>{children}</main>

			<div
				ref={firstLayerRef}
				className="pointer-events-none cursor-none fixed inset-0 z-[99] translate-y-0 bg-kainé-black text-white flex items-center justify-center px-6 sm:px-10"
			>
				{/* One centred line at every width: 7vw fits the longest phrase on a 320px phone. */}
				<div
					ref={leaveTextRef}
					className="flex items-baseline gap-[0.3em] whitespace-nowrap text-[min(7vw,3rem)] font-normal leading-snug tracking-tight opacity-0"
				>
					<span className="lowercase">{companyInfo.shortName}</span>
					{/* A new element per word, so an earlier word's SplitText can't re-split
					    (on font load or resize) and put its own text back. */}
					<span key={wordRevealKey} ref={wordRevealRef} className="inline-block opacity-0">
						{currentWord}
					</span>
				</div>
			</div>
		</TransitionRouter>
	);
}

export function PageTransitionProvider({ children }: PropsWithChildren) {
	return (
		<PageAnimationProvider>
			<PageTransitionInner>{children}</PageTransitionInner>
		</PageAnimationProvider>
	);
}
