"use client";

import { useRef, type PropsWithChildren, type RefObject } from "react";
import { TransitionRouter } from "next-transition-router";
import { usePageTransition } from "./usePageTransition";
import { PageAnimationProvider } from "./PageAnimationContext";
import { useTextReveal } from "@/hooks/useTextReveal";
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
		isReady: true,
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
				className="pointer-events-none cursor-none fixed inset-0 z-[99] translate-y-0 bg-kainé-black text-white flex items-center px-6 sm:px-10"
			>
				<div className="w-full max-w-4xl mx-auto flex justify-start">
					<div
						ref={leaveTextRef}
						className="flex items-end gap-3 sm:gap-4 text-4xl sm:text-5xl font-normal leading-tight sm:leading-snug tracking-tight opacity-0"
					>
						<span className="text-balance">kainé</span>
						<span ref={wordRevealRef} className="inline-block opacity-0">
							{currentWord}
						</span>
					</div>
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
