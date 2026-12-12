"use client";

import Badge from "@/soul/primitives/Badge";
import AnimatedLink from "@/soul/primitives/AnimatedLink";
import { ArrowUp } from "lucide-react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { companyInfo, footerLinks } from "@/data";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
	const footerRef = useRef<HTMLElement>(null);
	const footerContainer = useRef<HTMLDivElement>(null);

	// The footer box itself never moves, so it can't cover the page above it. On
	// mouse and trackpad its contents drift into place while it scrolls in, clipped
	// by the footer's own overflow. Touch screens scroll natively, and a JS drift
	// always trails the finger there (it read as jitter), so they get none.
	useGSAP(() => {
		const mm = gsap.matchMedia();
		mm.add(
			"(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
			() => {
				gsap.fromTo(
					footerContainer.current,
					{ yPercent: -30 },
					{
						yPercent: 0,
						ease: "none",
						scrollTrigger: {
							trigger: footerRef.current,
							start: "top bottom",
							end: "bottom bottom",
							scrub: true,
						},
					}
				);
			}
		);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	};

	return (
		<footer
			ref={footerRef}
			// z-30: above the pinned panels of the page, which can run past its end.
			// The first 24px are white (under the white strip): a black edge there shows
			// as a hairline against the page at fractional pixel positions.
			className="relative z-30 -mt-px flex min-h-[60svh] flex-col overflow-hidden bg-[linear-gradient(var(--page-ground,#ffffff)_24px,#101114_24px)] text-white"
			data-cursor-invert
		>
			{/* The page's rounded bottom edge. Above the contents, so they emerge from under it. */}
			<div aria-hidden data-nav-light className="relative z-10 h-12 shrink-0 rounded-b-xl bg-[var(--page-ground,#ffffff)] md:h-16" />

			<div
				ref={footerContainer}
				className="mx-auto flex w-full flex-col flex-1 pt-12 md:pt-16 xl:pt-20 pb-[max(2rem,env(safe-area-inset-bottom))] px-4 sm:px-5 lg:px-6 xl:px-8"
			>
				<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-6">
					<div className="min-w-0 sm:col-span-2">
						<h2 className="text-display font-medium relative">
							{companyInfo.name}
						</h2>
					</div>

					<div className="flex flex-col items-start gap-4">
						<Badge
							variant="outline"
							size="sm"
							className="text-kainé-white border-kainé-white"
						>
							Contact
						</Badge>
						<div className="text-lg md:text-2xl font-normal">
							<p>{companyInfo.name}</p>
							{companyInfo.address.city && <p>{companyInfo.address.city}</p>}
						</div>
						<div className="text-lg md:text-2xl font-normal break-words">
							<p><a href={`mailto:${companyInfo.contact.email}`} className="hover:text-kainé-highlight">{companyInfo.contact.email}</a></p>
							<p><a href={`tel:${companyInfo.contact.phone.replace(/\s/g, "")}`} className="hover:text-kainé-highlight">{companyInfo.contact.phone}</a></p>
						</div>
					</div>

					<div className="flex flex-col gap-4">
						{footerLinks.map((group, index) => (

							<div key={index}>
								{group.title && (


									<Badge
										variant="outline"
										size="sm"
										className="text-kainé-white border-kainé-white"
									>
										{group.title}
									</Badge>

								)}
								<div className="flex flex-col mt-2 gap-2">
									{group.items.map((link, linkIndex) => (
										<AnimatedLink
											key={linkIndex}
											href={link.href}
											external={/^https?:\/\//.test(link.href)}
											className={group.className ?? "hover:text-kainé-highlight"}
										>
											{link.text}
										</AnimatedLink>
									))}
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="mt-auto flex gap-6 pt-8 md:pt-12 justify-between items-end">
					<div className="text-lg md:text-2xl font-normal">
						<p>{companyInfo.tagline.split(' and ')[0]} and</p>
						<p>{companyInfo.tagline.split(' and ')[1]}</p>
					</div>
					<button
						onClick={scrollToTop}
						aria-label="Back to top"
						className="flex size-11 shrink-0 items-center justify-center border border-white rounded-full hover:bg-white hover:text-kainé-black transition-colors"
					>
						<ArrowUp size={20} strokeWidth={1.5} />
					</button>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
