"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { clients } from "@/data";
import {
	DURATION,
	EASE,
	OFFSET,
	STAGGER,
	cappedStagger,
	withMotionPreference,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText);

const PREVIEW_SIZE = 400;
const PREVIEW_CENTER_DIVISOR = 2;
const PREVIEW_ANIMATION_DURATION = DURATION.ui;
const PREVIEW_FADE_DURATION = DURATION.ui;

export default function AgencyClientRoster() {
	const sectionRef = useRef<HTMLElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const clientListRef = useRef<HTMLDivElement>(null);
	const previewRef = useRef<HTMLDivElement>(null);
	const clientRowRefs = useRef<(HTMLDivElement | null)[]>([]);

	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

	const handleClientHover = (index: number) => {
		setHoveredIndex(index);

		if (!previewRef.current || !clientListRef.current) return;
		const rowEl = clientRowRefs.current[index];
		if (!rowEl) return;

		const listRect = clientListRef.current.getBoundingClientRect();
		const rowRect = rowEl.getBoundingClientRect();
		const rowCenterY = rowRect.top - listRect.top + rowRect.height / PREVIEW_CENTER_DIVISOR;
		const targetY = rowCenterY - PREVIEW_SIZE / PREVIEW_CENTER_DIVISOR;

		gsap.to(previewRef.current, {
			y: targetY,
			duration: PREVIEW_ANIMATION_DURATION,
			ease: EASE.out,
			overwrite: "auto",
		});
	};

	const handleListEnter = () => {
		gsap.to(previewRef.current, {
			opacity: 1,
			duration: PREVIEW_FADE_DURATION,
			ease: EASE.out,
			overwrite: "auto",
		});
	};

	const handleListLeave = () => {
		gsap.to(previewRef.current, {
			opacity: 0,
			duration: PREVIEW_FADE_DURATION,
			ease: EASE.out,
			overwrite: "auto",
		});
		setHoveredIndex(null);
	};

	useGSAP(
		() => {
			return withMotionPreference((reduce) => {
				const heading = headingRef.current;
				const clientNames = gsap.utils.toArray<HTMLElement>(
					sectionRef.current?.querySelectorAll("[data-client-name]") ?? []
				);

				if (reduce) {
					gsap.from(heading, {
						opacity: 0,
						duration: DURATION.hover,
						scrollTrigger: { trigger: heading, start: "top 85%", once: true },
					});
					gsap.from(clientNames, {
						opacity: 0,
						duration: DURATION.hover,
						scrollTrigger: { trigger: clientListRef.current, start: "top 85%", once: true },
					});
					return;
				}

				// Words split with SplitText (inline-block, so `y` applies) and
				// reverted on cleanup. Hidden state lives in `from`.
				let split: SplitText | null = null;
				if (heading) {
					split = SplitText.create(heading, { type: "words" });
					gsap.from(split.words, {
						y: OFFSET.y,
						opacity: 0,
						duration: DURATION.reveal,
						ease: EASE.out,
						stagger: cappedStagger(split.words.length, STAGGER.words),
						scrollTrigger: {
							trigger: heading,
							start: "top 85%",
							once: true,
						},
					});
				}

				gsap.from(clientNames, {
					y: OFFSET.y,
					opacity: 0,
					duration: DURATION.reveal,
					ease: EASE.out,
					stagger: cappedStagger(clientNames.length, STAGGER.items),
					scrollTrigger: {
						trigger: clientListRef.current,
						start: "top 85%",
						once: true,
					},
				});

				// Scroll-linked (scrub): no duration token applies.
				gsap.fromTo(
					sectionRef.current,
					{ clipPath: "inset(0% 5% 0% 5% round 2rem 2rem 0 0)" },
					{
						clipPath: "inset(0% 0% 0% 0% round 2rem 2rem 0 0)",
						ease: EASE.inOut,
						scrollTrigger: {
							trigger: sectionRef.current,
							start: "top 90%",
							end: "top 50%",
							scrub: 1,
						},
					}
				);

				return () => {
					split?.revert();
				};
			}, sectionRef.current);
		},
		{ scope: sectionRef }
	);

	return (
		<section
			ref={sectionRef}
			className="relative bg-kainé-black py-12 md:py-16 xl:py-20 text-kainé-gray z-10 overflow-hidden"
			data-cursor-invert
			data-client-roster-wrapper
		>
			<div className="absolute inset-0 rounded-t-2xl translate-y-[-97.5%] bg-kainé-black h-4 z-10" />

			<div className="mx-auto w-full px-4 sm:px-5 lg:px-6 xl:px-8">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-2 pb-6 md:pb-8">
					<div className="lg:col-start-2">
						<span className="inline-flex items-center rounded-full border border-white/40 text-white px-3 py-0.5 text-xs">
							Kundʼinnen
						</span>

						<div
							ref={headingRef}
							className="mt-6 text-2xl md:text-3xl tracking-tight text-kainé-white max-w-sm"
						>
							People, brands, and companies we work with
						</div>
					</div>
				</div>
				<div className="grid grid-cols-1 lg:grid-cols-[minmax(500px,2fr)_minmax(0,2fr)] gap-8">
					<div className="hidden lg:block relative min-h-[400px]">
						<div
							ref={previewRef}
							className="absolute left-[25%] top-20  pointer-events-none  justify-center  items-center z-10"
							style={{ opacity: 0, willChange: "transform" }}
						>
							<div
								className="rounded-2xl overflow-hidden "
								style={{ width: PREVIEW_SIZE, height: PREVIEW_SIZE }}
							>
								{clients.map((client, i) => (
									<div
										key={client.name}
										className={`absolute inset-0 transition-opacity duration-[150ms] ease-out  ${
											hoveredIndex === i ? "opacity-100" : "opacity-0"
										}`}
									>
										<Image
											src={client.image}
											alt={client.name}
											width={PREVIEW_SIZE}
											height={PREVIEW_SIZE}
											className="object-cover w-full h-full rounded-2xl "
										/>
									</div>
								))}
							</div>
						</div>
					</div>

					<div className="min-w-0">
						<div
							ref={clientListRef}
							className="relative -ml-4 lg:mt-8"
							onMouseEnter={handleListEnter}
							onMouseLeave={handleListLeave}
						>
							{/* Column-major flow: 2 columns on phones, 3 from md */}
							<div className="columns-2 gap-x-6 md:columns-3 lg:gap-x-12">
								{clients.map((client, i) => (
									<div
										key={client.name}
										ref={(el) => {
											clientRowRefs.current[i] = el;
										}}
										data-client-name
										data-cursor="link"
										onMouseEnter={() => handleClientHover(i)}
										className="flex min-w-0 break-inside-avoid items-center gap-2 py-0.5 cursor-default select-none group"
									>
										<span
											className={`shrink-0 text-2xl text-kainé-highlight transition-opacity duration-[150ms] ease-out ${
												hoveredIndex === i ? "opacity-100" : "opacity-0"
											}`}
										>
											●
										</span>
										<span className="min-w-0 text-base md:text-lg transition-colors duration-[150ms] text-kainé-white">
											{client.name}
										</span>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
