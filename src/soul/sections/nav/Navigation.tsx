"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { navigationItems } from "@/data";
import NavigationBar from "./NavigationBar";
import { useNavOverDark } from "@/hooks/useNavOverDark";
import DesktopNavMenu from "./DesktopNavMenu";
import MobileNavMenu from "./MobileNavMenu";
import NavigationFooter from "./NavigationFooter";
import {
	DURATION,
	EASE,
	OFFSET,
	STAGGER,
	cappedStagger,
	prefersReducedMotion,
} from "@/lib/motion";

export default function Navigation() {
	const [isOpen, setIsOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const menuRef = useRef<HTMLDivElement>(null);
	const pathname = usePathname();
	const overDark = useNavOverDark(containerRef, pathname);

	useEffect(() => {
		setIsOpen(false);
	}, [pathname]);

	useGSAP(
		() => {
			if (!menuRef.current) return;

			gsap.killTweensOf([menuRef.current, ".nav-item"]);

			const navItems = gsap.utils.toArray<HTMLElement>(
				containerRef.current?.querySelectorAll(".nav-item") ?? []
			);

			// Reduced motion: the panel and its items crossfade in place.
			if (prefersReducedMotion()) {
				if (isOpen) {
					gsap.set(menuRef.current, { y: "0%", opacity: 0 });
					gsap.set(navItems, { y: 0, opacity: 1 });
					gsap.to(menuRef.current, { opacity: 1, duration: DURATION.hover, overwrite: true });
				} else {
					gsap.to(menuRef.current, {
						opacity: 0,
						duration: DURATION.hover,
						overwrite: true,
						onComplete: () => {
							gsap.set(menuRef.current, { y: "-100%", opacity: 1 });
						},
					});
				}
				return;
			}

			if (isOpen) {
				gsap.set(navItems, { y: OFFSET.y, opacity: 0 });

				const openTl = gsap.timeline();

				openTl.to(menuRef.current, {
					y: "0%",
					duration: DURATION.reveal,
					ease: EASE.out,
					overwrite: true,
				});

				// Desktop and mobile menus both render .nav-item; only the visible
				// list is staggered, so hidden items don't delay the visible ones.
				const visibleItems = navItems.filter((el) => el.getClientRects().length > 0);
				gsap.set(
					navItems.filter((el) => !visibleItems.includes(el)),
					{ y: 0, opacity: 1 }
				);

				// Items start halfway through the panel's slide (same proportion as before).
				openTl.to(visibleItems, {
					y: 0,
					opacity: 1,
					duration: DURATION.reveal,
					stagger: cappedStagger(visibleItems.length, STAGGER.items),
					ease: EASE.out,
					overwrite: true,
				}, `-=${DURATION.reveal / 2}`);
			} else {
				// Exit is faster than the entrance and uses no `in` curve.
				const closeTl = gsap.timeline();

				const visibleItems = navItems.filter((el) => el.getClientRects().length > 0);

				closeTl.to(visibleItems, {
					y: -OFFSET.y,
					opacity: 0,
					duration: DURATION.ui,
					stagger: cappedStagger(visibleItems.length, STAGGER.chars),
					ease: EASE.out,
					overwrite: true,
				});

				closeTl.to(menuRef.current, {
					y: "-100%",
					duration: DURATION.ui,
					ease: EASE.inOut,
					overwrite: true,
				}, `-=${DURATION.ui * 0.8}`);

				closeTl.set(navItems, { y: OFFSET.y, opacity: 0, delay: DURATION.reveal });
			}
		},
		{ scope: containerRef, dependencies: [isOpen] }
	);

	const toggleMenu = () => setIsOpen(!isOpen);

	return (
		<nav ref={containerRef} data-scroll-nav className="fixed top-0 left-0 right-0 z-50 w-full">
			<NavigationBar isOpen={isOpen} overDark={overDark} toggleMenu={toggleMenu} navItems={navigationItems} />

			<div
				ref={menuRef}
				className="fixed inset-0 bg-kainé-black text-kainé-white z-40 flex flex-col justify-center items-center -translate-y-full"
			>
				<DesktopNavMenu navItems={navigationItems} />
				<MobileNavMenu navItems={navigationItems} />
				<NavigationFooter />
			</div>
		</nav>
	);
}
