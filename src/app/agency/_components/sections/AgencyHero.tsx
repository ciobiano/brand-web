"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePageAnimationReady } from "@/soul/primitives/page-transition";
import { useHeadingCharAnimation } from "@/hooks/useHeadingCharAnimation";
import { useTextReveal } from "@/hooks/useTextReveal";
import Button from "@/soul/primitives/Button";
import { DURATION, EASE, OFFSET, withMotionPreference } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function AgencyHero() {
	const rootRef = useRef<HTMLDivElement | null>(null);
	const heroTitleRef = useRef<HTMLHeadingElement | null>(null);
	const visualRef = useRef<HTMLDivElement | null>(null);
	const introPara1Ref = useRef<HTMLParagraphElement | null>(null);
	const introPara2Ref = useRef<HTMLParagraphElement | null>(null);
	const bannerParaRef = useRef<HTMLParagraphElement | null>(null);

	const isPageReady = usePageAnimationReady();

	useHeadingCharAnimation(heroTitleRef, isPageReady, { delay: 0.1 });

	// Line staggers use the default (STAGGER.items); the delays sequence the two paragraphs.
	useTextReveal(introPara1Ref, {
		isReady: isPageReady,
		delay: 0.3,
	});

	useTextReveal(introPara2Ref, {
		isReady: isPageReady,
		delay: 0.5,
	});

	useTextReveal(bannerParaRef, {
		isReady: isPageReady,
		animateOnScroll: true,
	});

	useGSAP(
		() => {
			if (!isPageReady) return;

			return withMotionPreference((reduce) => {
				// The visual starts at opacity-0 in CSS (kept to avoid a flash before
				// the page is ready); fromTo takes it from there.
				gsap.fromTo(
					visualRef.current,
					reduce
						? { opacity: 0 }
						: { opacity: 0, scale: OFFSET.scaleFrom, y: OFFSET.y },
					{
						opacity: 1,
						scale: 1,
						y: 0,
						duration: reduce ? DURATION.hover : DURATION.hero,
						ease: EASE.out,
					}
				);

				// Scroll-linked (scrub): no duration token applies.
				gsap.fromTo("[data-team-banner-wrapper]",
					{ clipPath: "inset(0% 5% 0% 5% round 2rem 2rem 0 0)" },
					{
						clipPath: "inset(0% 0% 0% 0% round 2rem 2rem 0 0)",
						ease: EASE.inOut,
						scrollTrigger: {
							trigger: "[data-team-banner-wrapper]",
							start: "top 90%",
							end: "top 50%",
							scrub: 1,
						}
					}
				);

				ScrollTrigger.create({
					trigger: "[data-team-banner-wrapper]",
					start: "center 20%",
					end: "+=100%",
					pin: true,
					pinSpacing: false,
				});

				// Constant motion is linear. An endless marquee is skipped under
				// reduced motion.
				if (!reduce) {
					gsap.to("[data-marquee-track]", {
						xPercent: -50,
						duration: 15,
						ease: "none",
						repeat: -1,
					});
				}
			}, rootRef.current);
		},
		{ scope: rootRef, dependencies: [isPageReady] }
	);

	return (
		<div ref={rootRef} className="flex flex-col gap-12 md:gap-16 xl:gap-20 bg-kainé-white pb-12 md:pb-16 xl:pb-20">
			<section className="mx-auto w-full pt-16 md:pt-20 lg:pt-24 mb-0 lg:mb-20 px-4 sm:px-5 lg:px-6 xl:px-8">
				{/* Title takes the remaining width and never wraps (its letters are split for
				    the reveal, so without nowrap it would break mid-word); the image column
				    is sized to the image. */}
				<div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-12 items-start">
					<div className="relative z-10 min-w-0">
						<h1
							ref={heroTitleRef}
							className="text-display font-medium text-kainé-black whitespace-nowrap"
							style={{ perspective: "1000px" }}
						>
							About
						</h1>
					</div>

					<div
						ref={visualRef}
						// Phones: centred. Medium: right of centre. Large: under the title's right
						// half, 28vw in from the right edge, so it keeps that spot at any width.
						className="relative w-full aspect-square max-w-[250px] mx-auto md:ml-auto md:mr-[15%] lg:mt-64 lg:w-[250px] lg:mr-[28vw] opacity-0"
					>
						{/* Rests slightly slanted; hover tilts it further. */}
						<div className="w-full h-[400px] shadow-2xl flex items-center justify-center transform rotate-[4deg] [@media(hover:hover)_and_(pointer:fine)]:hover:rotate-[8deg] transition-transform duration-[250ms] ease-out motion-reduce:transition-none">
							<Image
								src="/assets/agency-art.jpg"
								alt="Hand-printed artwork of a figure framed by leaves"
								fill
								className="object-cover w-full h-[400px]"
								priority
							/>
						</div>
					</div>
				</div>
			</section>

			<section className="mx-auto w-full mb-12 md:mb-16 xl:mb-20 gap-8 lg:gap-12 flex flex-col px-4 sm:px-5 lg:px-6 xl:px-8">
				<p
					ref={introPara1Ref}
					data-body-text
					className="text-lead font-normal max-w-4xl text-kainé-black text-center text-balance lg:text-left"
				>
					I&apos;m a software engineer. I design the interface and then write the code for it.
					Most of my time goes into the products I&apos;m shipping.
				</p>
				<p
					ref={introPara2Ref}
					data-body-text
					className="text-xl sm:text-2xl leading-snug text-kainé-black max-w-2xl mx-auto text-center text-balance lg:mr-0 lg:text-left"
				>
					I won&apos;t lie, the models do a good job on the boring parts when you feed them a
					proper design system. They still get things wrong, so I read everything before it ships.
				</p>
				<p className="text-base md:text-lg leading-relaxed text-kainé-ink-muted max-w-2xl mx-auto text-center text-balance lg:mr-0 lg:text-left">
					Frontend at Truce Marketplace (intern to part-time, <span className="whitespace-nowrap">2022–2024</span>). Contract frontend
					and AI coding at Mercor (Oct 2026). BSc Computer Science, Godfrey Okoye University, 2024.
				</p>
			</section>


			<section
				data-team-banner-wrapper
				data-cursor-invert
				className="relative w-full min-h-[60svh] sm:min-h-[80svh] overflow-hidden will-change-[clip-path] bg-kainé-black"
			>
				<div className="relative w-full h-full py-12 md:py-16 xl:py-20">
					<div className="flex flex-col w-full h-full gap-8 lg:gap-12">
						<div className="w-full overflow-hidden whitespace-nowrap">
							<div data-marquee-track className="inline-flex gap-8 will-change-transform text-kainé-white">
								<span className="text-[clamp(3rem,14vw,14rem)] md:max-lg:text-[calc(14vw+5px)] font-medium leading-[1.1] tracking-tight">
									Design it, then build it
								</span>
								<span className="text-[clamp(3rem,14vw,14rem)] md:max-lg:text-[calc(14vw+5px)] font-medium leading-[1.1] tracking-tight">
									Design it, then build it
								</span>
							</div>
						</div>
						<div className="mx-auto grid w-full grid-cols-1 gap-4 md:grid-cols-2 px-4 sm:px-5 lg:px-6 xl:px-8">
							<div className="hidden md:block" />
							<div className="flex max-w-md flex-col items-start gap-6 md:gap-8">
								<p ref={bannerParaRef} data-body-text className="text-lg md:text-2xl text-white/80 leading-relaxed text-pretty">
									On Ordio I built an accuracy check against 20 hand-reviewed transcripts. About 6% of longer transcripts were still missing after 700 automated tests passed. I fixed errors in the reference transcripts too.
								</p>
								<div>
									<Button variant="secondary" size="lg" href="/projects">
										See my work
									</Button>
								</div>
							</div>
						</div>
					</div>

					<div className="absolute inset-0 bg-black/10" />
				</div>
			</section>
		</div>
	);
}
