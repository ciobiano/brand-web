"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { sharpenerCaseStudy as cs } from "@/data/sharpener";
import { usePageAnimationReady } from "@/soul/primitives/page-transition";
import { useHeadingCharAnimation } from "@/hooks/useHeadingCharAnimation";
import { usePageIntroAnimation } from "@/hooks/usePageIntroAnimation";
import Badge from "@/soul/primitives/Badge";

/*
 * Sharpener's colours (Sharpener Logo Studies, "Brand rules") on the
 * portfolio's own type: Athletics and the site's type scale stay.
 * - A light page, like the app's canvas: paper ground, ink type.
 * - Sharpener blue carries the colour: the demo stage, the stats and the one
 *   commit (Download for Mac).
 * - Pink only marks a cut or a guide: the guide line on the demo stage.
 */

const gutter = "px-4 sm:px-5 lg:px-6 xl:px-8";
const ink2 = "text-sharpener-ink/75";
const ink3 = "text-sharpener-ink/70";

// The app's canvas dots, as a background.
const dots =
	"bg-[radial-gradient(circle,theme(colors.sharpener.dots)_1.5px,transparent_2px)] [background-size:24px_24px]";
const dotsOnBlue =
	"bg-[radial-gradient(circle,rgba(255,255,255,0.18)_1.5px,transparent_2px)] [background-size:24px_24px]";

const focus =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sharpener-blue focus-visible:ring-offset-2 focus-visible:ring-offset-sharpener-paper";

function Eyebrow({ children }: { children: string }) {
	return (
		<div>
			<Badge variant="outline" size="sm">
				{children}
			</Badge>
		</div>
	);
}

export default function SharpenerCaseStudy() {
	const pageRef = useRef<HTMLDivElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const isPageReady = usePageAnimationReady();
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
			className={`-mt-16 flex min-h-dvh flex-col bg-sharpener-paper text-sharpener-ink ${dots}`}
			data-page-ground="sharpener"
		>
			<div
				ref={pageRef}
				className={`mx-auto flex w-full max-w-7xl flex-col gap-20 md:gap-28 pt-32 md:pt-36 lg:pt-40 pb-20 md:pb-28 ${gutter}`}
			>
				{/* Intro */}
				<section className="flex flex-col gap-8 md:gap-10">
					<Eyebrow>Case study</Eyebrow>
					<div className="flex items-end gap-5 md:gap-8">
						<Image
							src={cs.iconSrc}
							alt=""
							width={128}
							height={128}
							className="size-16 shrink-0 md:size-24 lg:size-32"
							priority
						/>
						<h1 ref={headingRef} className="text-display font-medium">
							{cs.title}
						</h1>
					</div>
					<div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
						<p className="text-3xl md:text-4xl leading-tight tracking-tight text-balance text-sharpener-blue">
							{cs.tagline}
						</p>
						<div className="flex flex-col gap-8">
							<p data-body-text className={`text-lg lg:text-2xl ${ink2}`}>
								{cs.lead}
							</p>
							<div className="flex flex-wrap items-center gap-4">
								<a
									href={cs.primaryLink.href}
									className={`inline-flex min-h-11 items-center rounded-full bg-sharpener-blue px-5 py-2.5 text-base text-white transition-transform duration-[90ms] active:scale-[0.97] ${focus}`}
								>
									{cs.primaryLink.label}
								</a>
								{cs.links.map((link) => (
									<a
										key={link.href}
										href={link.href}
										target="_blank"
										rel="noreferrer"
										className={`inline-flex min-h-11 items-center rounded-full bg-sharpener-ink/[0.06] px-5 py-2.5 text-base transition-colors duration-[90ms] hover:bg-sharpener-ink/[0.12] ${focus}`}
									>
										{link.label}
									</a>
								))}
							</div>
						</div>
					</div>
					<dl
						data-case-facts
						className="grid gap-px overflow-hidden rounded-2xl border border-sharpener-ink/[0.08] bg-sharpener-ink/[0.08] sm:grid-cols-3"
					>
						{cs.facts.map((fact) => (
							<div key={fact.label} className="bg-white p-5">
								<dt className={`text-sm ${ink3}`}>{fact.label}</dt>
								<dd className="mt-1 text-lg">{fact.value}</dd>
							</div>
						))}
					</dl>
				</section>

				{/* Demo: a real recording, on a blue stage with the pink guide. */}
				<section data-case-cover aria-label="Demo recording">
					<div className={`relative overflow-hidden rounded-3xl bg-sharpener-blue p-3 sm:p-6 md:p-10 lg:p-14 ${dotsOnBlue}`}>
						<span
							aria-hidden
							className="pointer-events-none absolute -top-10 left-[62%] h-[140%] w-1 origin-top rotate-[20.56deg] bg-sharpener-pink"
						/>
						<div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.35),0_30px_80px_rgba(6,20,80,0.45)] md:rounded-2xl">
							<video
								className="absolute inset-0 h-full w-full object-cover"
								src={cs.demoVideoSrc}
								poster={cs.demoPoster}
								key={reduceMotion ? "still" : "loop"}
								autoPlay={!reduceMotion}
								controls={reduceMotion}
								muted
								loop
								playsInline
								preload="metadata"
								aria-label="Sharpener demo: sketching a wireframe on the canvas, then asking Claude Code to build a page in the same style"
							/>
						</div>
					</div>
					<p className={`mt-3 text-sm ${ink3}`}>
						A screen recording of Sharpener 1.0. The project open in it is this site, before it had my name on it.
					</p>
				</section>

				{/* Where it came from */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>Where it came from</Eyebrow>
					<div className="flex max-w-3xl flex-col gap-6 text-2xl md:text-3xl leading-tight tracking-tight">
						{cs.origin.map((p, i) => (
							<p key={p} className={i === 0 ? "" : ink2}>
								{p}
							</p>
						))}
					</div>
				</section>

				{/* What I added */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>What I added</Eyebrow>
					<ol className="grid gap-3 sm:grid-cols-2">
						{cs.added.map((step, i) => (
							<li
								key={step.title}
								className={`flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-[0_0_0_1px_rgba(29,29,31,0.08)] ${
									i === cs.added.length - 1 ? "sm:col-span-2" : ""
								}`}
							>
								<span className="text-lg tabular-nums text-sharpener-blue">
									{String(i + 1).padStart(2, "0")}
								</span>
								<h2 className="text-2xl tracking-tight">{step.title}</h2>
								<p className={`text-lg leading-relaxed ${ink2}`}>{step.body}</p>
							</li>
						))}
					</ol>
				</section>

				{/* Agents */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>Built for agents</Eyebrow>
					<div className="flex max-w-3xl flex-col gap-6">
						{cs.agents.map((p, i) => (
							<p
								key={p}
								className={`text-2xl md:text-3xl leading-tight tracking-tight ${i === 0 ? "" : ink2}`}
							>
								{p}
							</p>
						))}
					</div>
				</section>

				{/* Numbers */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>In numbers</Eyebrow>
					<dl className="grid gap-3 sm:grid-cols-3">
						{cs.stats.map((stat) => (
							<div
								key={stat.label}
								className={`flex flex-col-reverse gap-3 rounded-2xl bg-sharpener-blue p-6 text-white ${dotsOnBlue}`}
							>
								<dt className="text-lg text-white/80">{stat.label}</dt>
								<dd className="text-5xl md:text-6xl font-medium leading-none tracking-tight">
									{stat.value}
								</dd>
							</div>
						))}
					</dl>
				</section>

				{/* Brand */}
				<section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
					<Eyebrow>The mark</Eyebrow>
					<div className="flex flex-col gap-8 sm:flex-row sm:items-start">
						<div className="flex shrink-0 gap-3">
							<div className="flex size-28 items-center justify-center rounded-3xl bg-sharpener-canvas md:size-36">
								<Image src={cs.iconSrc} alt="Sharpener app icon: a block cut in two, ink and blue" width={128} height={128} className="size-24 md:size-32" />
							</div>
						</div>
						<div className="flex max-w-2xl flex-col gap-6">
							{cs.brand.map((p, i) => (
								<p key={p} className={`text-2xl md:text-3xl leading-tight tracking-tight ${i === 0 ? "" : ink2}`}>
									{p}
								</p>
							))}
							<ul className="flex flex-wrap gap-2 pt-2" aria-label="Stack">
								{cs.stack.map((tool) => (
									<li key={tool} className={`rounded-full bg-sharpener-ink/[0.06] px-3 py-1.5 text-sm ${ink2}`}>
										{tool}
									</li>
								))}
							</ul>
						</div>
					</div>
				</section>

				{/* Back to the portfolio */}
				<div className="flex flex-col gap-6 border-t border-sharpener-ink/[0.08] pt-12 md:pt-16">
					<h2 className="max-w-lg text-2xl md:text-3xl leading-tight tracking-tight text-balance">
						Need design and code from the same person?
					</h2>
					<div className="flex flex-col gap-3 sm:flex-row">
						<Link
							href="/contact"
							className={`inline-flex min-h-11 items-center justify-center rounded-full bg-sharpener-ink px-5 py-2.5 text-white transition-transform duration-[90ms] active:scale-[0.97] ${focus}`}
						>
							Get in touch
						</Link>
						<Link
							href="/projects"
							className={`inline-flex min-h-11 items-center justify-center rounded-full bg-sharpener-ink/[0.06] px-5 py-2.5 transition-colors duration-[90ms] hover:bg-sharpener-ink/[0.12] ${focus}`}
						>
							All projects
						</Link>
					</div>
				</div>
			</div>
		</main>
	);
}
