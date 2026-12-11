"use client";

import { useRef } from "react";
import Image from "next/image";

import { ordioCaseStudy as cs } from "@/data/ordio";
import { usePageAnimationReady } from "@/soul/primitives/page-transition";
import { useHeadingCharAnimation } from "@/hooks/useHeadingCharAnimation";
import { usePageIntroAnimation } from "@/hooks/usePageIntroAnimation";
import Badge from "@/soul/primitives/Badge";
import Button from "@/soul/primitives/Button";

const gutter = "px-4 sm:px-5 lg:px-6 xl:px-8";

function SectionLabel({ children }: { children: string }) {
	return (
		<div className="lg:col-span-1">
			<Badge variant="outline" size="sm" className="gap-2 inline-flex items-center">
				<span aria-hidden className="size-2 rounded-full bg-kainé-highlight" />
				{children}
			</Badge>
		</div>
	);
}

export default function OrdioCaseStudy() {
	const pageRef = useRef<HTMLDivElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const isPageReady = usePageAnimationReady();

	usePageIntroAnimation(pageRef, isPageReady, {
		bodyText: "[data-body-text]",
		filters: "[data-case-facts]",
		cards: "[data-case-cover]",
	});
	useHeadingCharAnimation(headingRef, isPageReady, { delay: 0.1 });

	return (
		<main className="flex min-h-dvh flex-col text-kainé-black">
			<div
				ref={pageRef}
				className={`flex w-full flex-col gap-16 md:gap-24 pt-16 md:pt-20 lg:pt-24 pb-12 md:pb-16 xl:pb-20 ${gutter}`}
			>
				{/* Intro */}
				<section className="grid gap-y-6 md:gap-y-8 lg:grid-cols-2">
					<h1 ref={headingRef} className="text-display font-medium lg:col-span-2">
						{cs.title}
					</h1>
					<dl data-case-facts className="flex flex-wrap gap-x-10 gap-y-4 self-start">
						{cs.facts.map((fact) => (
							<div key={fact.label}>
								<dt className="text-sm text-kainé-ink-subtle">{fact.label}</dt>
								<dd className="text-lg">{fact.value}</dd>
							</div>
						))}
					</dl>
					<p
						data-body-text
						className="max-w-prose text-lg lg:text-2xl text-kainé-ink-muted lg:max-w-2xl"
					>
						{cs.lead}
					</p>
				</section>

				{/* Demo clip slot: shows the video once demoVideoSrc is set, a cover frame until then. */}
				<section data-case-cover aria-label="Demo clip">
					<div className="relative mx-auto aspect-[9/16] max-h-[85svh] w-full max-w-md overflow-hidden rounded-2xl bg-kainé-black sm:aspect-[4/5] lg:aspect-video lg:max-w-none">
						{cs.demoVideoSrc ? (
							<video
								className="absolute inset-0 h-full w-full object-contain"
								src={cs.demoVideoSrc}
								poster={cs.demoPoster}
								controls
								playsInline
								preload="metadata"
							/>
						) : (
							<>
								{cs.demoPoster && (
									<Image
										src={cs.demoPoster}
										alt="Ordio cover: an audio waveform with one highlighted moment and a caption"
										fill
										priority
										className="object-contain"
										sizes="(max-width: 1024px) 100vw, 1200px"
										quality={90}
									/>
								)}
								<span className="absolute bottom-4 left-4 rounded-full bg-kainé-highlight px-3 py-1 text-sm text-kainé-black">
									Demo clip coming soon
								</span>
							</>
						)}
					</div>
				</section>

				{/* Problem */}
				<section className="grid gap-6 lg:grid-cols-2">
					<SectionLabel>The problem</SectionLabel>
					<div className="flex max-w-2xl flex-col gap-5 text-xl md:text-2xl leading-snug">
						{cs.problem.map((p) => (
							<p key={p}>{p}</p>
						))}
					</div>
				</section>

				{/* How it works */}
				<section className="grid gap-6 lg:grid-cols-2">
					<SectionLabel>How it works</SectionLabel>
					<ol className="flex max-w-2xl flex-col divide-y divide-kainé-line border-y border-kainé-line">
						{cs.steps.map((step, i) => (
							<li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-6">
								<span className="flex h-8 items-center gap-2 self-start text-lg text-kainé-ink-subtle tabular-nums">
									<span aria-hidden className="size-1.5 rounded-full bg-kainé-highlight" />
									{String(i + 1).padStart(2, "0")}
								</span>
								<div className="flex flex-col gap-2">
									<h2 className="text-2xl tracking-tight">{step.title}</h2>
									<p className="text-lg text-kainé-ink-muted leading-relaxed">{step.body}</p>
								</div>
							</li>
						))}
					</ol>
				</section>

				{/* Stack and lessons */}
				<section className="grid gap-6 lg:grid-cols-2">
					<SectionLabel>What I learned</SectionLabel>
					<div className="flex max-w-2xl flex-col gap-6">
						{cs.learned.map((p) => (
							<p key={p} className="text-xl md:text-2xl leading-snug">
								{p}
							</p>
						))}
						<div className="flex flex-wrap gap-2">
							{cs.stack.map((tool) => (
								<Badge key={tool} variant="secondary" size="md">
									{tool}
								</Badge>
							))}
						</div>
						{cs.links.length > 0 && (
							<div className="flex flex-wrap gap-4">
								{cs.links.map((link) => (
									<Button key={link.href} variant="outline-dark" size="md" href={link.href}>
										{link.label}
									</Button>
								))}
							</div>
						)}
					</div>
				</section>

				<div className="flex flex-col gap-6 md:gap-8 pt-4 max-w-2xl">
					<h2 className="max-w-lg text-2xl md:text-3xl leading-tight tracking-tight text-balance">
						Want something like this for your show, or your team?
					</h2>
					<div className="flex flex-col gap-4 sm:flex-row">
						<Button variant="primary" size="md" href="/contact">
							Get in touch
						</Button>
						<Button variant="secondary" size="md" href="/projects">
							All projects
						</Button>
					</div>
				</div>
			</div>
		</main>
	);
}
