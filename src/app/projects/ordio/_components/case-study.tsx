"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { ordioCaseStudy as cs } from "@/data/ordio";
import { usePageAnimationReady } from "@/soul/primitives/page-transition";
import { useHeadingCharAnimation } from "@/hooks/useHeadingCharAnimation";
import { usePageIntroAnimation } from "@/hooks/usePageIntroAnimation";
import Badge from "@/soul/primitives/Badge";

/*
 * Ordio's colours (ordio-v1 DESIGN.md) on the portfolio's own type: Athletics
 * and the site's type scale stay, so this page reads as part of the portfolio.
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
		<div>
			<Badge variant="outline" size="sm" className="!border-ordio-paper/40 !text-ordio-paper">
				{children}
			</Badge>
		</div>
	);
}

const focus =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ordio-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ordio-ink";

export default function OrdioCaseStudy() {
	const pageRef = useRef<HTMLDivElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const isPageReady = usePageAnimationReady();
	// The demo loops silently; with reduced motion it waits for a press instead.
	const [reduceMotion, setReduceMotion] = useState(false);
	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduceMotion(mq.matches);
		const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);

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
			className={`-mt-16 flex min-h-dvh flex-col bg-ordio-ink text-ordio-paper`}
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
						className="text-display font-medium"
					>
						{cs.title}
					</h1>
					<div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
						<p className="bg-[linear-gradient(90deg,#c6ff3d,#6be0ff)] bg-clip-text text-3xl md:text-4xl leading-tight tracking-tight text-balance text-transparent">
							{cs.tagline}
						</p>
						<div className="flex flex-col gap-8">
							<p data-body-text className={`text-lg lg:text-2xl ${ink2}`}>
								{cs.lead}
							</p>
							<div className="flex flex-wrap items-center gap-4">
								<a
									href={cs.primaryLink.href}
									target="_blank"
									rel="noreferrer"
									className={`inline-flex min-h-11 items-center rounded-full bg-ordio-lime px-5 py-2.5 text-base text-ordio-ink transition-transform duration-[90ms] active:scale-[0.97] ${focus}`}
								>
									{cs.primaryLink.label}
								</a>
								{cs.links.map((link) => (
									<a
										key={link.href}
										href={link.href}
										target="_blank"
										rel="noreferrer"
										className={`inline-flex min-h-11 items-center rounded-full bg-white/10 px-5 py-2.5 text-base text-ordio-paper transition-colors duration-[90ms] hover:bg-white/[0.18] ${focus}`}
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
								<dd className="mt-1 text-lg">{fact.value}</dd>
							</div>
						))}
					</dl>
				</section>

				{/* Demo clip slot: shows the video once demoVideoSrc is set, the cover until then. */}
				<section data-case-cover aria-label="Demo clip">
					<div className="relative mx-auto aspect-video w-full overflow-hidden rounded-3xl border border-white/[0.07] bg-ordio-ink">
						{cs.demoVideoSrc ? (
							<video
								className="absolute inset-0 h-full w-full object-contain"
								src={cs.demoVideoSrc}
								poster={cs.demoPoster}
								key={reduceMotion ? "still" : "loop"}
								autoPlay={!reduceMotion}
								controls={reduceMotion}
								muted
								loop
								playsInline
								preload="metadata"
								aria-label="Ordio demo: the Clip Finder picks a moment from a long episode, captions appear word by word, then the clip exports as an MP4"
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
								<span className={`absolute bottom-4 left-4 rounded-full bg-white/10 px-3 py-1 text-sm ${ink2}`}>
									Demo clip coming soon
								</span>
							</>
						)}
					</div>
					{cs.demoNote && cs.demoVideoSrc && (
						<p className={`mt-3 text-sm ${ink3}`}>{cs.demoNote}</p>
					)}
				</section>

				{/* Problem */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>The problem</Eyebrow>
					<div className="flex max-w-3xl flex-col gap-6 text-2xl md:text-3xl leading-tight tracking-tight">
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
								<span className={`text-lg tabular-nums ${ink3}`}>
									{String(i + 1).padStart(2, "0")}
								</span>
								<h2 className="text-2xl tracking-tight">
									{step.title}
								</h2>
								<p className={`text-lg leading-relaxed ${ink2}`}>{step.body}</p>
							</li>
						))}
					</ol>
				</section>

				{/* Accuracy */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>Accuracy, measured</Eyebrow>
					<div className="flex flex-col gap-8">
						<p className={`max-w-3xl text-lg lg:text-2xl ${ink2}`}>{cs.accuracy.intro}</p>
						<dl className="grid gap-3 sm:grid-cols-3">
							{cs.accuracy.stats.map((stat) => (
								// dt must come before dd; flex-col-reverse keeps the number on top.
								<div key={stat.label} className="flex flex-col-reverse gap-3 rounded-2xl bg-ordio-surface-1 p-6">
									<dt className={`text-lg ${ink2}`}>{stat.label}</dt>
									<dd className="text-5xl md:text-6xl font-medium leading-none tracking-tight">
										{stat.value}
									</dd>
								</div>
							))}
						</dl>
						<a
							href={cs.accuracy.link.href}
							target="_blank"
							rel="noreferrer"
							className={`self-start rounded text-lg underline decoration-white/[0.24] underline-offset-4 transition-colors duration-[90ms] hover:decoration-ordio-paper ${focus}`}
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
							<p key={p} className="text-2xl md:text-3xl leading-tight tracking-tight">
								{p}
							</p>
						))}
						<ul className="flex flex-wrap gap-2 pt-2">
							{cs.stack.map((tool) => (
								<li key={tool} className={`rounded-full bg-white/[0.07] px-3 py-1.5 text-sm ${ink2}`}>
									{tool}
								</li>
							))}
						</ul>
					</div>
				</section>

				{/* Back to the portfolio */}
				<div className="flex flex-col gap-6 border-t border-white/[0.07] pt-12 md:pt-16">
					<h2 className="max-w-lg text-2xl md:text-3xl leading-tight tracking-tight text-balance">
						Want something like this for your show, or your team?
					</h2>
					<div className="flex flex-col gap-3 sm:flex-row">
						<Link
							href="/contact"
							className={`inline-flex min-h-11 items-center justify-center rounded-full bg-ordio-paper px-5 py-2.5 text-ordio-ink transition-transform duration-[90ms] active:scale-[0.97] ${focus}`}
						>
							Get in touch
						</Link>
						<Link
							href="/projects"
							className={`inline-flex min-h-11 items-center justify-center rounded-full bg-white/10 px-5 py-2.5 transition-colors duration-[90ms] hover:bg-white/[0.18] ${focus}`}
						>
							All projects
						</Link>
					</div>
				</div>
			</div>
		</main>
	);
}
