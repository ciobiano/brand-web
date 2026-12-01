/**
 * Page Transition Animation Constants
 * Drawn from the motion vocabulary in src/lib/motion.ts.
 */

import { DURATION, EASE, STAGGER } from "@/lib/motion";

export const TRANSITION_DURATION = {
	/** Main overlay slide duration (duration-page) */
	OVERLAY: DURATION.page,
	/** Text fade-out as the overlay leaves (duration-ui: exits are no slower than entrances) */
	TEXT_FADE: DURATION.ui,
	/** Character stagger animation duration */
	CHAR_ANIMATION: DURATION.ui,
	/** Initial page load text animation */
	INITIAL_LOAD: DURATION.reveal,
	/** Word reveal on the overlay */
	WORD_REVEAL: DURATION.reveal,
	/**
	 * Hold before the first-load overlay lifts. A pause for reading the
	 * wordmark, not an animation duration, so it stays off the vocabulary.
	 */
	INITIAL_DELAY: 0.5,
} as const;

export const TRANSITION_EASE = {
	/** Overlay slide easing */
	OVERLAY: EASE.overlay,
	/** Text fade easing */
	TEXT: EASE.inOut,
	/** Character stagger easing */
	CHARS: EASE.out,
	/** Reduced-motion crossfade of the overlay */
	CROSSFADE: EASE.inOut,
} as const;

export const TRANSITION_STAGGER = {
	/** Stagger timing between characters (was 0.08; keep the total under 0.5s) */
	CHARS: STAGGER.words,
} as const;

export const TRANSITION_TIMING = {
	/** Character animation starts this much before overlay finishes */
	CHAR_OVERLAP: -0.45,
	/** Text fade starts this much before overlay ends */
	TEXT_FADE_OVERLAP: -0.2,
	/** Word reveal starts this long after the overlay starts to cover */
	WORD_REVEAL_DELAY: 0.3,
} as const;
