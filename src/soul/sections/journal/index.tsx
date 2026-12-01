"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/a11y";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { journalEntries, JournalEntry } from "@/data";
import Badge from "../../primitives/Badge";
import Button from "../../primitives/Button";
import AnimatedLink from "../../primitives/AnimatedLink";
import JournalCard from "@/app/journal/_components/entry-card";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePinDrift } from "@/hooks/usePinDrift";
import { useTextReveal } from "@/hooks/useTextReveal";


gsap.registerPlugin(ScrollTrigger);

const JournalSection = () => {

	const introRef = useRef<HTMLDivElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const whyKaineParaRef = useRef<HTMLParagraphElement>(null);
	const whyYouParaRef = useRef<HTMLParagraphElement>(null);

	usePinDrift(introRef, {
		yPercent: -15,
		start: "50% top",
		containerRef,
	});

	useTextReveal(whyKaineParaRef, {
		isReady: true,
		animateOnScroll: true,
	});

	useTextReveal(whyYouParaRef, {
		isReady: true,
		animateOnScroll: true,
	});
	return (

		<>

			<section ref={introRef} className="relative bg-kainé-black text-white z-10 " data-cursor-invert>
				<div className="absolute inset-0 rounded-t-2xl translate-y-[-97.5%] bg-kainé-black h-4" />
				<div className=" mx-auto py-12 md:py-16 xl:py-20 px-4 sm:px-5 lg:px-6 xl:px-8">
					<div className="mb-8 md:mb-12 flex flex-col items-start gap-6 md:gap-8">
						<Badge
							variant="outline"
							size="sm"
							className="text-white border-white"
						>
							Why kainé?
						</Badge>

						<div className="max-w-5xl">
							<p ref={whyKaineParaRef} data-body-text className="text-3xl md:text-5xl lg:text-6xl leading-[1.2] tracking-tight font-normal">
								We&apos;re interested in your idea, your brand, your thing. We connect your company with the people who identify with the values and attitude of your brand.
							</p>
						</div>

						<Button variant="secondary" size="lg" href="/team">
							meet the team
						</Button>
					</div>

					<div className="relative">
						<div className="rounded-3xl overflow-hidden aspect-[16/9]">
							<Image
								width={500}
								height={500}
								src="/images/www.kainé.ch_.png"
								alt="kainé team members sitting together"
								className="w-full h-full object-cover "
							/>
						</div>
					</div>
					<div className="mt-12 md:mt-16 flex w-full flex-col items-start gap-6 md:gap-8 md:ml-auto md:w-1/2">
						<Badge
							variant="outline"
							size="sm"
							className="text-white border-white"
						>
							Why you?
						</Badge>

						<div className="max-w-md">
							<p ref={whyYouParaRef} data-body-text className="text-lg md:text-xl leading-relaxed font-normal text-white/80">
								You do your thing. You love it and would like to tell the whole
								world about it. Great! Your passion is contagious. Tell us more
								about your passion project
							</p>
						</div>

						<Button variant="primary" size="md" href="/contact">
							Make Contact
						</Button>
					</div>
				</div>
			</section>
			<section ref={containerRef} className="relative bg-kainé-white z-20 md:mb-64">
				<div className="absolute inset-0 rounded-t-2xl translate-y-[-97.5%] bg-kainé-white h-4" />

				<div className="flex flex-col items-start gap-6 md:gap-8 mx-auto pt-12 pb-16 md:pt-16 md:pb-20 xl:pt-20 px-4 sm:px-5 lg:px-6 xl:px-8">
					<Badge variant="outline" size="sm">
						Journal
					</Badge>

					<div>
						<h2 className="text-2xl lg:text-3xl text-kainé-black leading-tight tracking-tight text-balance max-w-3xl">
							We go out so as not to stand still. Reports to share experiences and
							ideas. We portray, tell and show, let us look deeper and come
							closer.
						</h2>
					</div>
				</div>
				<div
					className="relative mx-auto w-full px-4 sm:px-5 lg:px-6 xl:px-8"
					role="region"
					aria-roledescription="carousel"
					aria-label="Journal entries"
				>
					<Swiper
						modules={[A11y, Keyboard, Navigation, Pagination]}
						// Screen readers hear "carousel" and "slide 1 of 8"; arrow keys move it.
						a11y={{
							containerRoleDescriptionMessage: "carousel",
							itemRoleDescriptionMessage: "slide",
							slideLabelMessage: "{{index}} of {{slidesLength}}",
							prevSlideMessage: "Previous journal entries",
							nextSlideMessage: "Next journal entries",
						}}
						keyboard={{ enabled: true, onlyInViewport: true }}
						// Phones swipe; the bar under the slider shows how far along you are.
						pagination={{ el: ".journal-swiper-progress", type: "progressbar" }}
						spaceBetween={12}
						slidesPerView="auto"
						breakpoints={{
							640: { slidesPerView: "auto", spaceBetween: 16 },
							1024: { slidesPerView: "auto", spaceBetween: 24 },
						}}
						navigation={{
							nextEl: ".journal-swiper-button-next",
							prevEl: ".journal-swiper-button-prev",
						}}
					>
						{journalEntries.map((entry) => (
							<SwiperSlide
								key={entry.id}
								// Phones: 82% wide, so the next card clearly peeks in from the right.
								className="!w-[82%] md:!w-[350px] lg:!w-[400px]"
							>
								<JournalCard entry={entry} />
							</SwiperSlide>
						))}
					</Swiper>

					{/* Arrow buttons from 768px up; phones swipe instead. */}
					<div className="absolute -top-16 right-0 hidden md:flex gap-2 z-10 px-4 sm:px-5 lg:px-6 xl:px-8">
						<button aria-label="Previous journal entries" className="journal-swiper-button-prev w-12 h-12 bg-kainé-charcoal text-white rounded-full flex items-center justify-center hover:bg-kainé-charcoal-hover transition-colors">
							<ChevronLeft size={20} />
						</button>
						<button aria-label="Next journal entries" className="journal-swiper-button-next w-12 h-12 bg-kainé-charcoal text-white rounded-full flex items-center justify-center hover:bg-kainé-charcoal-hover transition-colors">
							<ChevronRight size={20} />
						</button>
					</div>
					{/* Phones only: a progress bar and a hint that the row swipes. */}
					<div className="mt-6 flex items-center gap-4 md:hidden" aria-hidden="true">
						<div className="relative h-[3px] flex-1 overflow-hidden rounded-full [--swiper-pagination-progressbar-size:3px] [--swiper-pagination-color:#101114] [--swiper-pagination-progressbar-bg-color:#e5e5e5]">
							<div className="journal-swiper-progress" />
						</div>
						<span className="flex shrink-0 items-center gap-1.5 text-sm text-kainé-ink-subtle">
							Swipe for more
							<ArrowRight size={14} strokeWidth={1.5} />
						</span>
					</div>

					<div className="flex justify-center mt-8 lg:mt-12">
						<Button variant="primary" size="md">
							More Journal
						</Button>
					</div>

					<div className="flex flex-col gap-6 md:gap-8 max-w-2xl py-12 md:py-16 xl:py-20">
						<h2 className="text-2xl md:text-3xl max-w-lg text-kainé-black leading-tight tracking-tight text-balance">
							Scrolled all the way to the bottom? Then it really starts now. What
							do you want next?
						</h2>
						<div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
							<Button variant="primary" size="md">
								Make contact
							</Button>
							<Button variant="secondary" size="md">
								Discover projects
							</Button>
							<Button variant="secondary" size="md">
								Let&apos;s talk
							</Button>
						</div>
					</div>
				</div>
			</section>
		</>
	);
};

export default JournalSection;
