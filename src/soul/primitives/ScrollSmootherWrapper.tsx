"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap/all";
import { ScrollTrigger, ScrollSmoother } from "gsap/all";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

interface ScrollSmootherWrapperProps {
	children: React.ReactNode;
	contentClassName?: string;
}

export default function ScrollSmootherWrapper({
	children,
	contentClassName,
}: ScrollSmootherWrapperProps) {
	const smoother = useRef<ScrollSmoother | null>(null);
	const pathname = usePathname();

	useGSAP(
		() => {
			const initializeSmoother = () => {
				if (smoother.current) {
					smoother.current.kill();
				}

				// Touch screens get native scrolling, no ScrollSmoother at all. Even
				// with smoothTouch: 0 it moves the whole page with a JS transform
				// every frame and pins by transform too, which lags behind the
				// browser's own touch scrolling and reads as jitter. Without it,
				// ScrollTrigger pins use position: fixed, which the browser keeps steady.
				const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
				if (!finePointer) {
					smoother.current = null;
					// Don't recalculate every pin when the address bar shows or hides.
					ScrollTrigger.config({ ignoreMobileResize: true });
					ScrollTrigger.refresh();
					return;
				}

				// The site's one smooth-scroll engine on mouse and trackpad. Reduced
				// motion turns the smoothing off (native scroll).
				const reduce = prefersReducedMotion();
				smoother.current = ScrollSmoother.create({
					wrapper: "#smooth-wrapper",
					content: "#smooth-content",
					// 0.8s: smooth on wheel and trackpad without trailing the input; a
					// longer glide felt laggy, with pins drifting behind the scroll.
					smooth: reduce ? 0 : 0.8,
					// No data-speed / data-lag elements remain, so skip the per-frame
					// effects scan.
					effects: false,
					normalizeScroll: false,
					ignoreMobileResize: true,
					// Touch screens keep native momentum scrolling: smoothing a finger
					// drag makes the page keep moving after the finger stops.
					smoothTouch: 0,
				});

				ScrollTrigger.refresh();
			};

			// Defer initialization until after load and two RAFs to avoid initial hitch
			if (typeof window !== "undefined") {
				const run = () =>
					requestAnimationFrame(() =>
						requestAnimationFrame(initializeSmoother)
					);
				if (document.readyState === "complete") {
					run();
				} else {
					const onLoad = () => {
						run();
						window.removeEventListener("load", onLoad);
					};
					window.addEventListener("load", onLoad);
				}
			}
		},
		{
			dependencies: [pathname],
		}
	);

	return (
		<div id="smooth-wrapper">
			<div id="smooth-content" className={contentClassName}>
				{children}
			</div>
		</div>
	);
}
