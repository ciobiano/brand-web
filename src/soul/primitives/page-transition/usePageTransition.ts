"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { usePageAnimationContext } from "./PageAnimationContext";
import { transitionWords } from "@/data";
import { nextTransitionWord } from "./shuffledWords";
import {
	TRANSITION_DURATION,
	TRANSITION_EASE,
	TRANSITION_STAGGER,
	TRANSITION_TIMING,
} from "./constants";
import { OFFSET, prefersReducedMotion } from "@/lib/motion";

export type TransitionCallback = (
	next: () => void,
	from?: string,
	to?: string
) => Promise<void>;

const MAX_INIT_ATTEMPTS = 60; // 1 second at 60fps

/** Seconds from dealing a word until it has been revealed and read. */
const WORD_ON_SCREEN =
	TRANSITION_TIMING.WORD_REVEAL_DELAY +
	TRANSITION_DURATION.WORD_REVEAL +
	TRANSITION_TIMING.READING_TIME;

/** Seconds into the overlay lift at which the page is told to start its intro. */
const READY_LEAD = 0.1;

export function usePageTransition() {
	const firstLayerRef = useRef<HTMLDivElement | null>(null);
	const leaveTextRef = useRef<HTMLDivElement | null>(null);
	const hasRunInitialEnterRef = useRef(false);
	const wordDealtAtRef = useRef(0);
	const hasDealtFirstWordRef = useRef(false);
	const timelineRef = useRef<gsap.core.Timeline | null>(null);

	// The server and first client render must match, so they share the first word;
	// it is hidden, and swapped for a shuffled one before the overlay text shows.
	const [currentWord, setCurrentWord] = useState<string>(transitionWords[0]);
	const [wordRevealKey, setWordRevealKey] = useState(0);

	const { signalReady, reset } = usePageAnimationContext();

	const cycleWord = useCallback(() => {
		wordDealtAtRef.current = performance.now();
		setCurrentWord(nextTransitionWord());
		setWordRevealKey((key) => key + 1);
	}, []);

	const runTimeline = useCallback(
		(setup: (timeline: gsap.core.Timeline) => void) => {
			timelineRef.current?.kill();

			return new Promise<void>((resolve) => {
				const timeline = gsap.timeline({
					onComplete: () => {
						if (timelineRef.current === timeline) {
							timelineRef.current = null;
						}
						resolve();
					},
					onInterrupt: () => {
						if (timelineRef.current === timeline) {
							timelineRef.current = null;
						}
						resolve();
					},
				});

				timelineRef.current = timeline;
				setup(timeline);
			});
		},
		[]
	);

	const handleLeave: TransitionCallback = useCallback(
		async (next) => {
			reset();

			const layer = firstLayerRef.current;
			if (!layer) {
				next();
				return;
			}

			const textEl = leaveTextRef.current;

			cycleWord();

			if (textEl) {
				gsap.set(textEl, { opacity: 1 });
			}

			const reduce = prefersReducedMotion();

			await runTimeline((timeline) => {
				if (reduce) {
					// Reduced motion: the overlay crossfades in instead of sweeping up.
					timeline.set(layer, { y: 0, opacity: 0 });
					timeline.to(layer, {
						opacity: 1,
						duration: TRANSITION_DURATION.OVERLAY,
						ease: TRANSITION_EASE.CROSSFADE,
					});
					return;
				}

				timeline.to(layer, {
					y: 0,
					duration: TRANSITION_DURATION.OVERLAY,
					ease: TRANSITION_EASE.OVERLAY,
				});
			});

			next();
		},
		[runTimeline, reset, cycleWord]
	);

	const handleEnter: TransitionCallback = useCallback(
		async (next) => {
			const layer = firstLayerRef.current;
			if (!layer) {
				next();
				return;
			}

			const textEl = leaveTextRef.current;
			const reduce = prefersReducedMotion();
			// Only what is left of the reading time: a slow page has used it up already.
			const elapsed = (performance.now() - wordDealtAtRef.current) / 1000;
			const hold = Math.max(0, WORD_ON_SCREEN - elapsed);

			await runTimeline((timeline) => {
				timeline.set(layer, { y: 0 });

				if (textEl) {
					timeline.to(
						textEl,
						{
							opacity: 0,
							duration: TRANSITION_DURATION.TEXT_FADE,
							ease: TRANSITION_EASE.TEXT,
						},
						hold
					);
				}

				if (reduce) {
					// Reduced motion: crossfade out, then park the overlay below the fold.
					timeline.to(layer, {
						opacity: 0,
						duration: TRANSITION_DURATION.OVERLAY,
						ease: TRANSITION_EASE.CROSSFADE,
					});
					timeline.call(signalReady, undefined, `<${READY_LEAD}`);
					timeline.set(layer, { y: "100%", opacity: 1 });
					return;
				}

				timeline.to(layer, {
					y: "-100%",
					duration: TRANSITION_DURATION.OVERLAY,
					ease: TRANSITION_EASE.OVERLAY,
				});
				// Let the page start its intro animations just after the overlay begins
				// to lift, so they play as the loader exits instead of after it is gone.
				timeline.call(signalReady, undefined, `<${READY_LEAD}`);
				timeline.set(layer, { y: "100%" });
			});

			next();

			// Fallback in case the timeline was cut short (signalReady is idempotent).
			signalReady();
		},
		[runTimeline, signalReady]
	);

	useEffect(() => {
		if (hasRunInitialEnterRef.current) {
			return;
		}

		// Deal once per load (React's dev mode runs effects twice).
		if (!hasDealtFirstWordRef.current) {
			hasDealtFirstWordRef.current = true;
			cycleWord();
		}

		let rafId = 0;
		let attempts = 0;

		const initialise = () => {
			// Safety: Bail out after max attempts
			if (attempts++ > MAX_INIT_ATTEMPTS) {
				console.warn(
					"Page transition overlay not found after 1s, skipping initial animation"
				);
				signalReady(); // Gracefully continue
				return;
			}

			const layer = firstLayerRef.current;
			if (!layer) {
				rafId = requestAnimationFrame(initialise);
				return;
			}

			hasRunInitialEnterRef.current = true;

			if (leaveTextRef.current) {
				const tl = gsap.timeline();

				tl.fromTo(
					leaveTextRef.current,
					{ opacity: 0, y: prefersReducedMotion() ? 0 : OFFSET.y },
					{
						opacity: 1,
						y: 0,
						duration: TRANSITION_DURATION.INITIAL_LOAD,
						ease: TRANSITION_EASE.CHARS,
					}
				);

				tl.add(() => {
					handleEnter(() => {}).catch((err) => {
						console.error("Initial enter animation failed:", err);
					});
				}, `+=${TRANSITION_DURATION.INITIAL_DELAY}`);

				return;
			}

			handleEnter(() => {}).catch((err) => {
				console.error("Initial enter animation failed:", err);
			});
		};

		rafId = requestAnimationFrame(initialise);

		return () => {
			cancelAnimationFrame(rafId);
		};
	}, [handleEnter, signalReady, cycleWord]);

	return {
		firstLayerRef,
		leaveTextRef,
		currentWord,
		wordRevealKey,
		transitionRouterProps: {
			auto: true,
			leave: handleLeave,
			enter: handleEnter,
		},
	};
}
