import { gsap } from "gsap";

/**
 * Motion vocabulary for the site (see the design system's Motion.md).
 * Every GSAP duration, ease, stagger and entrance offset comes from here.
 * CSS mirrors these values: Tailwind `ease-out`, `ease-in-out`, `ease-overlay`
 * and `ease-soft-overshoot` (tailwind.config.ts), `duration-[150ms]` / `duration-[250ms]`.
 */

/** Seconds, for GSAP. */
export const DURATION = { hover: 0.15, ui: 0.25, reveal: 0.6, page: 0.7, hero: 1 } as const;

export const EASE = {
	out: "power3.out",
	inOut: "power3.inOut",
	overlay: "circ.inOut",
	softOvershoot: "back.out(1.2)",
} as const;

/** Never more than 0.08; keep a group's total stagger under 0.5s. */
export const STAGGER = { chars: 0.025, words: 0.05, items: 0.08 } as const;

/** A group's whole stagger stays under 0.5s. */
export const STAGGER_MAX_TOTAL = 0.45;

/**
 * Per-item stagger for a group of `count` items: `each`, shrunk if needed so
 * the group's total stagger stays within STAGGER_MAX_TOTAL.
 */
export function cappedStagger(count: number, each: number = STAGGER.items): number {
	if (count <= 1) return 0;
	return Math.min(each, STAGGER_MAX_TOTAL / (count - 1));
}

/** Blocks enter from y: 24. Masked lines/chars use yPercent: 100. Scaled entrances start at 0.95. */
export const OFFSET = { y: 24, scaleFrom: 0.95 } as const;

/** CSS equivalents of EASE, for inline styles and CSS-in-JS. */
export const CSS_EASE = {
	out: "cubic-bezier(0.23, 1, 0.32, 1)",
	inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
	overlay: "cubic-bezier(0.85, 0, 0.15, 1)",
	softOvershoot: "cubic-bezier(0.34, 1.3, 0.64, 1)",
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Runs `build` inside `gsap.matchMedia()` so animations follow the visitor's
 * reduced-motion preference and are rebuilt if it changes. `build` receives
 * `reduce: true` when movement should be skipped (fade only, DURATION.hover,
 * no stagger). Return a cleanup (e.g. `split.revert()`) from `build`.
 * Call the returned function to revert everything.
 */
export function withMotionPreference(
	build: (reduce: boolean) => void | (() => void),
	/** Scope for selector strings used inside `build` (matchMedia does not inherit useGSAP's scope). */
	scope?: Element | null
): () => void {
	const mm = gsap.matchMedia(scope ?? undefined);
	mm.add(
		{
			reduce: REDUCED_MOTION_QUERY,
			motion: "(prefers-reduced-motion: no-preference)",
		},
		(context) => build(Boolean(context.conditions?.reduce))
	);
	return () => mm.revert();
}

/** Synchronous check, for code paths outside GSAP (Lenis, ScrollSmoother, canvas). */
export function prefersReducedMotion(): boolean {
	return typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
}
