"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { journalEntries, journalTags, JournalTag } from "@/data";
import JournalEntryCard from "./_components/entry-card";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePageAnimationReady } from "@/soul/primitives/page-transition";
import { useHeadingCharAnimation } from "@/hooks/useHeadingCharAnimation";
import { usePageIntroAnimation } from "@/hooks/usePageIntroAnimation";
import Button from "@/soul/primitives/Button";
import Badge from "@/soul/primitives/Badge";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

type FilterTag = (typeof journalTags)[number];

const isJournalTag = (tag: FilterTag): tag is JournalTag => tag !== "Show all";

export default function JournalPage() {
	const [activeTag, setActiveTag] = useState<FilterTag>("Show all");
	const pageRef = useRef<HTMLDivElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const isPageReady = usePageAnimationReady();

	const tagsToRender = useMemo(() => {
		const available = new Set<JournalTag>();
		journalEntries.forEach((entry) => {
			entry.tags.forEach((tag) => available.add(tag));
		});
		return journalTags.filter((tag) => {
			if (tag === "Show all") return true;
			return available.has(tag);
		});
	}, []);

	const filteredEntries = useMemo(() => {
		if (!isJournalTag(activeTag)) return journalEntries;
		return journalEntries.filter((entry) => entry.tags.includes(activeTag));
	}, [activeTag]);

	const hasEntries = filteredEntries.length > 0;

	usePageIntroAnimation(pageRef, isPageReady, {
		bodyText: "[data-body-text]",
		filters: "[data-journal-filters]",
		cards: "[data-journal-cards] > *",
	});
	useHeadingCharAnimation(headingRef, isPageReady, { delay: 0.1 });

	useEffect(() => {
		ScrollTrigger.refresh();
	}, [filteredEntries.length]);

	return (
		<main className="flex min-h-dvh flex-col text-kainé-black">
			<div
				ref={pageRef}
				className="mb-80 flex w-full flex-1 flex-col gap-12 md:gap-16 pt-16 md:pt-20 lg:pt-24 px-4 sm:px-5 lg:px-6 xl:px-8"
			>
				<section className="grid gap-y-6 md:gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
					<h1
						ref={headingRef}
						data-journal-hero-heading
						className="text-display font-medium lg:col-span-2"
						style={{ perspective: "1000px" }}
					>
						Journal
					</h1>
					<span aria-hidden className="hidden lg:block" />
					<div className="flex flex-col items-start gap-6 md:gap-8">
						<p
							data-body-text
							className="max-w-prose text-lg text-kainé-ink-muted lg:max-w-2xl lg:text-2xl"
						>
							Stories and field notes from the studio. Strategy sprints,
							time-out journals, and the experiments moving our practice
							forward.
						</p>
						<div>
							<Button variant="secondary" size="md">
								Newsletter  sign up
							</Button>
						</div>
					</div>
				</section>

				<section data-journal-filters className="max-w-5xl">
					<div className="text-2xl text-kainé-ink-subtle">Filter</div>
					<div className="mt-4 flex flex-wrap gap-3">
						{tagsToRender.map((tag) => (
							<Badge
								key={tag}
								variant="filter"
								size="sm"
								interactive
								active={activeTag === tag}
								onClick={() => setActiveTag(tag)}
							>
								{tag}
							</Badge>
						))}
					</div>
				</section>

				<section
					data-journal-cards
					className={clsx(
						"grid grid-cols-1 gap-x-3 gap-y-8 overflow-hidden sm:gap-x-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12 xl:grid-cols-4",
						hasEntries ? "" : "min-h-[200px]"
					)}
				>
					{hasEntries ? (
						filteredEntries.map((entry) => (
							<JournalEntryCard key={entry.href} entry={entry} />
						))
					) : (
						<div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-kainé-line bg-white p-8 text-center text-kainé-ink-muted">
							<p className="text-lg font-medium text-kainé-black">
								No entries found
							</p>
							<p className="mt-2 text-sm">
								Choose another filter or reset the selection.
							</p>
						</div>
					)}
				</section>

				<div className="flex max-w-2xl flex-col gap-6 md:gap-8 pt-12 md:pt-16 xl:pt-20">
					<h2 className="max-w-lg text-2xl md:text-3xl leading-tight tracking-tight text-balance text-kainé-black">
						Scrolled all the way to the bottom? Then it really starts now. What
						do you want next?
					</h2>
					<div className="flex flex-col gap-4 sm:flex-row">
						<Button variant="primary" size="md">
							Make contact
						</Button>
						<Button variant="secondary" size="md">
							See our services
						</Button>
					</div>
				</div>
			</div>
		</main>
	);
}
