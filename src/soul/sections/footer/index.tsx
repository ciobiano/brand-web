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

	useGSAP(() => {
		if (!footerRef.current) return;
		if (!footerContainer.current) return;

		gsap.set(footerRef.current, {
			yPercent: -20,
		});
		const uncover = gsap.timeline({ paused: true });

		uncover.to(footerRef.current, { yPercent: 0, ease: "none" });

		ScrollTrigger.create({
			trigger: ".scroll-trigger",
			start: "bottom bottom",
			end: "+=50%",
			animation: uncover,
			scrub: true,
		});
		gsap.from(footerContainer.current, {
			yPercent: -50,
			ease: "none",
			scrollTrigger: {
				trigger: ".scroll-trigger",
				start: "bottom bottom",
				end: "+=70%",
				scrub: true,
			},
		});

		ScrollTrigger.refresh();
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
			className="bg-kainé-black text-white relative min-h-[60svh] flex flex-col"
			data-cursor-invert
		>
			<div className="scroll-trigger relative z-50 h-20 bg-kainé-black before:absolute before:z-10 before:w-full before:h-[calc(100%+0.5rem)] before:mb-[-5px] before:-translate-y-2 before:rounded-b-xl before:bg-kainé-white after:absolute after:top-[2px] after:left-0 after:right-0 after:h-8 after:bg-gradient-to-b after:from-kainé-black after:to-transparent after:opacity-20"/>

			<div
				ref={footerContainer}
				className="mx-auto flex w-full flex-col mt-10 flex-1 pt-12 md:pt-16 xl:pt-20 pb-[max(2rem,env(safe-area-inset-bottom))] px-4 sm:px-5 lg:px-6 xl:px-8"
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
							<p>{companyInfo.address.city}</p>
						</div>
						<div className="text-lg md:text-2xl font-normal break-words">
							<p><a href={`mailto:${companyInfo.contact.email}`} className="hover:text-kainé-highlight">{companyInfo.contact.email}</a></p>
							<p>{companyInfo.contact.phone}</p>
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
