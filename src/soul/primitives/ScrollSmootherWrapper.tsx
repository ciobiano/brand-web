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

				// The site's one smooth-scroll engine. Reduced motion turns the
				// smoothing off (native scroll); data-speed effects stay in place.
				const reduce = prefersReducedMotion();
				smoother.current = ScrollSmoother.create({
					wrapper: "#smooth-wrapper",
					content: "#smooth-content",
					// 1.2s of smoothing: a soft glide that stays close to the scroll, so pinned
					// sections don't drift behind it.
					smooth: reduce ? 0 : 1.2,
					effects: true,
					normalizeScroll: false,
					ignoreMobileResize: true,
					smoothTouch: reduce ? 0 : 0.1,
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
