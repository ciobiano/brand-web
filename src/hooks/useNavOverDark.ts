"use client";

import { useEffect, useState, type RefObject } from "react";

/** Where the nav is sampled: over the logo, at the bar's mid-height (px). */
const SAMPLE = { x: 48, y: 32 };
const CHECK_EVERY = 100;
/** Keep checking this long (ms) after the last scroll: ScrollSmoother glides on. */
const SETTLE_TIME = 1500;

/**
 * True while the section behind the fixed nav is dark. Dark sections are the
 * ones marked `data-cursor-invert`; a light part inside one is marked
 * `data-nav-light`. Hit-testing (rather than scroll positions)
 * stays right with pinned, overlapping and clip-path-revealed panels. It only
 * runs while the page moves.
 */
export function useNavOverDark(navRef: RefObject<HTMLElement>, pathname: string): boolean {
	const [overDark, setOverDark] = useState(false);

	useEffect(() => {
		let timer = 0;
		let until = 0;

		const check = () => {
			const behind = document
				.elementsFromPoint(SAMPLE.x, SAMPLE.y)
				.find((el) => !navRef.current?.contains(el));
			if (!behind) return;
			const ground = behind.closest("[data-nav-light], [data-cursor-invert]");
			setOverDark(Boolean(ground && !ground.hasAttribute("data-nav-light")));
		};

		const tick = () => {
			timer = 0;
			check();
			if (performance.now() < until) timer = window.setTimeout(tick, CHECK_EVERY);
		};

		const watch = () => {
			until = performance.now() + SETTLE_TIME;
			if (!timer) timer = window.setTimeout(tick, CHECK_EVERY);
		};

		check();
		watch();
		window.addEventListener("scroll", watch, { passive: true });
		window.addEventListener("resize", watch);
		return () => {
			window.clearTimeout(timer);
			window.removeEventListener("scroll", watch);
			window.removeEventListener("resize", watch);
		};
	}, [navRef, pathname]);

	return overDark;
}
