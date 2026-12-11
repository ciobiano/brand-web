"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { ordioCaseStudy as cs } from "@/data/ordio";
import { usePageAnimationReady } from "@/soul/primitives/page-transition";
import { useHeadingCharAnimation } from "@/hooks/useHeadingCharAnimation";
import { usePageIntroAnimation } from "@/hooks/usePageIntroAnimation";

/*
 * Styled in Ordio's own system (ordio-v1 DESIGN.md), not the portfolio's:
 * - Ink ground, paper type, hierarchy from paper at four opacities.
 * - Lime only for the one commit (Try Ordio) and the chosen clip in the cover.
 * - The signal gradient only on the hero headline.
 * Keep it to one to three lime objects per viewport.
 */

const gutter = "px-4 sm:px-5 lg:px-6 xl:px-8";

// Ink ladder, as text opacities on paper.
const ink2 = "text-ordio-paper/[0.64]";
const ink3 = "text-ordio-paper/[0.42]";

function Eyebrow({ children }: { children: string }) {
	return (
		<p className={`text-sm font-semibold uppercase tracking-[0.14em] ${ink3}`}>{children}</p>
	);
}

const focus =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ordio-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ordio-ink";

export default function OrdioCaseStudy({ fontClassName }: { fontClassName: string }) {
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
		<main
			// -mt-16 pulls the ink ground up under the fixed nav, so the nav inverts
			// instead of sitting on a white strip.
			className={`-mt-16 flex min-h-dvh flex-col bg-ordio-ink text-ordio-paper ${fontClassName}`}
			data-cursor-invert
			data-page-ground="ordio"
		>
			<div
				ref={pageRef}
				className={`mx-auto flex w-full max-w-7xl flex-col gap-20 md:gap-28 pt-32 md:pt-36 lg:pt-40 pb-20 md:pb-28 ${gutter}`}
			>
				{/* Intro */}
				<section className="flex flex-col gap-8 md:gap-10">
					<Eyebrow>Case study</Eyebrow>
					<h1
						ref={headingRef}
						className="text-[clamp(4rem,14vw,11rem)] font-black leading-none tracking-[-0.035em]"
					>
						{cs.title}
					</h1>
					<div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
						<p className="bg-[linear-gradient(90deg,#c6ff3d,#6be0ff)] bg-clip-text text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-transparent">
							{cs.tagline}
						</p>
						<div className="flex flex-col gap-8">
							<p data-body-text className={`text-lg md:text-xl leading-[1.55] ${ink2}`}>
								{cs.lead}
							</p>
							<div className="flex flex-wrap items-center gap-4">
								<a
									href={cs.primaryLink.href}
									target="_blank"
									rel="noreferrer"
									className={`inline-flex min-h-11 items-center rounded-full bg-ordio-lime px-6 py-3 text-base font-extrabold text-ordio-ink transition-transform duration-[90ms] active:scale-[0.97] ${focus}`}
								>
									{cs.primaryLink.label}
								</a>
								{cs.links.map((link) => (
									<a
										key={link.href}
										href={link.href}
										target="_blank"
										rel="noreferrer"
										className={`inline-flex min-h-11 items-center rounded-full bg-white/10 px-6 py-3 text-base font-semibold text-ordio-paper transition-colors duration-[90ms] hover:bg-white/[0.18] ${focus}`}
									>
										{link.label}
									</a>
								))}
							</div>
						</div>
					</div>
					<dl
						data-case-facts
						className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-3"
					>
						{cs.facts.map((fact) => (
							<div key={fact.label} className="bg-ordio-ink p-5">
								<dt className={`text-sm ${ink3}`}>{fact.label}</dt>
								<dd className="mt-1 text-lg font-semibold">{fact.value}</dd>
							</div>
						))}
					</dl>
				</section>

				{/* Demo clip slot: shows the video once demoVideoSrc is set, the cover until then. */}
				<section data-case-cover aria-label="Demo clip">
					<div className="relative mx-auto aspect-[4/5] max-h-[85svh] w-full overflow-hidden rounded-3xl border border-white/[0.07] bg-ordio-ink lg:aspect-video">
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
										alt="Ordio cover: an audio waveform with one chosen clip highlighted and a caption under it"
										fill
										className="object-contain"
										sizes="(max-width: 1280px) 100vw, 1280px"
										quality={90}
									/>
								)}
								<span className={`absolute bottom-4 left-4 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold ${ink2}`}>
									Demo clip coming soon
								</span>
							</>
						)}
					</div>
				</section>

				{/* Problem */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>The problem</Eyebrow>
					<div className="flex max-w-3xl flex-col gap-6 text-[clamp(1.375rem,2.4vw,1.75rem)] font-semibold leading-[1.25] tracking-[-0.015em]">
						{cs.problem.map((p, i) => (
							<p key={p} className={i === 0 ? "" : ink2}>
								{p}
							</p>
						))}
					</div>
				</section>

				{/* How it works */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>How it works</Eyebrow>
					<ol className="grid gap-3 sm:grid-cols-2">
						{cs.steps.map((step, i) => (
							<li
								key={step.title}
								className={`flex flex-col gap-3 rounded-2xl bg-ordio-surface-1 p-6 ${
									i === cs.steps.length - 1 ? "sm:col-span-2" : ""
								}`}
							>
								<span className={`text-sm font-semibold tabular-nums ${ink3}`}>
									{String(i + 1).padStart(2, "0")}
								</span>
								<h2 className="text-[clamp(1.375rem,2vw,1.625rem)] font-extrabold leading-[1.25] tracking-[-0.015em]">
									{step.title}
								</h2>
								<p className={`text-base md:text-[1.0625rem] leading-[1.55] ${ink2}`}>{step.body}</p>
							</li>
						))}
					</ol>
				</section>

				{/* Accuracy */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>Accuracy, measured</Eyebrow>
					<div className="flex flex-col gap-8">
						<p className={`max-w-3xl text-lg md:text-xl leading-[1.55] ${ink2}`}>{cs.accuracy.intro}</p>
						<dl className="grid gap-3 sm:grid-cols-3">
							{cs.accuracy.stats.map((stat) => (
								<div key={stat.label} className="rounded-2xl bg-ordio-surface-1 p-6">
									<dd className="text-[clamp(2.5rem,5vw,4rem)] font-black leading-none tracking-[-0.035em]">
										{stat.value}
									</dd>
									<dt className={`mt-3 text-base leading-[1.4] ${ink2}`}>{stat.label}</dt>
								</div>
							))}
						</dl>
						<a
							href={cs.accuracy.link.href}
							target="_blank"
							rel="noreferrer"
							className={`self-start rounded text-lg font-semibold underline decoration-white/[0.24] underline-offset-4 transition-colors duration-[90ms] hover:decoration-ordio-paper ${focus}`}
						>
							{cs.accuracy.link.label}
						</a>
					</div>
				</section>

				{/* What I learned */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>What I learned</Eyebrow>
					<div className="flex max-w-3xl flex-col gap-6">
						{cs.learned.map((p) => (
							<p key={p} className="text-[clamp(1.25rem,2vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.015em]">
								{p}
							</p>
						))}
						<ul className="flex flex-wrap gap-2 pt-2">
							{cs.stack.map((tool) => (
								<li key={tool} className={`rounded-full bg-white/[0.07] px-3 py-1.5 text-sm font-semibold ${ink2}`}>
									{tool}
								</li>
							))}
						</ul>
					</div>
				</section>

				{/* Back to the portfolio */}
				<div className="flex flex-col gap-6 border-t border-white/[0.07] pt-12 md:pt-16">
					<h2 className="max-w-lg text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-[1.15] tracking-[-0.025em]">
						Want something like this for your show, or your team?
					</h2>
					<div className="flex flex-col gap-3 sm:flex-row">
						<Link
							href="/contact"
							className={`inline-flex min-h-11 items-center justify-center rounded-full bg-ordio-paper px-6 py-3 font-extrabold text-ordio-ink transition-transform duration-[90ms] active:scale-[0.97] ${focus}`}
						>
							Get in touch
						</Link>
						<Link
							href="/projects"
							className={`inline-flex min-h-11 items-center justify-center rounded-full bg-white/10 px-6 py-3 font-semibold transition-colors duration-[90ms] hover:bg-white/[0.18] ${focus}`}
						>
							All projects
						</Link>
					</div>
				</div>
			</div>
		</main>
	);
}
