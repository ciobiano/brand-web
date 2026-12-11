"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";

import { projectTags, publishedProjects as projectsData, ProjectTag } from "@/data";
import ProjectCard from "./_components/cards";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePageAnimationReady } from "@/soul/primitives/page-transition";
import { useHeadingCharAnimation } from "@/hooks/useHeadingCharAnimation";
import { usePageIntroAnimation } from "@/hooks/usePageIntroAnimation";
import Button from "@/soul/primitives/Button";
import Badge from "@/soul/primitives/Badge";

gsap.registerPlugin(ScrollTrigger);

type FilterTag = (typeof projectTags)[number];

const isProjectTag = (tag: FilterTag): tag is Exclude<FilterTag, "Show all"> => tag !== "Show all";

export default function ProjectsPage() {
	const [activeTag, setActiveTag] = useState<FilterTag>("Show all");
	const pageRef = useRef<HTMLDivElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const isPageReady = usePageAnimationReady();

	const tagsToRender = useMemo(() => {
		const available = new Set<ProjectTag>();
		projectsData.forEach((project) => {
			project.tags.forEach((tag) => available.add(tag));
		});
		return projectTags.filter((tag) => {
			if (tag === "Show all") return true;
			return available.has(tag);
		});
	}, []);

	const filteredProjects = useMemo(() => {
		if (!isProjectTag(activeTag)) return projectsData;
		return projectsData.filter((project) => project.tags.includes(activeTag));
	}, [activeTag]);

	const hasProjects = filteredProjects.length > 0;

	usePageIntroAnimation(pageRef, isPageReady, {
		bodyText: "[data-body-text]",
		filters: "[data-projects-filters]",
		cards: "[data-projects-cards] > *",
	});
	useHeadingCharAnimation(headingRef, isPageReady, { delay: 0.1 });

	useEffect(() => {
		ScrollTrigger.refresh();
	}, [filteredProjects.length]);

	return (
		<main className="flex min-h-dvh flex-col text-kainé-black">
			<div
				ref={pageRef}
				className="flex w-full flex-1 flex-col gap-12 md:gap-16 pt-16 md:pt-20 lg:pt-24 pb-12 md:pb-16 xl:pb-20 px-4 sm:px-5 lg:px-6 xl:px-8"
			>
				<section className="grid gap-y-6 md:gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
					<h1
						ref={headingRef}
						data-projects-hero-heading
						className="text-display font-medium lg:col-span-2"
					>
						Projects
					</h1>
					<span aria-hidden className="hidden lg:block" />
					<p
						data-body-text
						className="max-w-prose text-lg lg:text-2xl text-kainé-ink-muted lg:col-start-2 lg:max-w-2xl lg:justify-self-start"
					>
						Things I’ve designed and built. More case studies are on the way.
					</p>
				</section>

				{/* Filters only help once there's more than one kind of project. */}
				{tagsToRender.length > 2 && projectsData.length > 1 && (
				<section data-projects-filters className="max-w-5xl">
					<div className="text-2xl text-kainé-ink-subtle">
						Filter
					</div>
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
				)}

				<section
					data-projects-cards
					className={clsx(
						"-mx-2 grid grid-cols-1 gap-x-3 gap-y-8 overflow-hidden sm:gap-x-4 md:grid-cols-2 lg:gap-x-6 lg:gap-y-12 xl:grid-cols-3",
						hasProjects ? "" : "min-h-svh"
					)}
				>
					{hasProjects ? (
						filteredProjects.map((project) => (
							<ProjectCard key={project.id} project={project} />
						))
					) : (
						<div className="col-span-full mx-2 flex flex-col items-center justify-center rounded-xl border border-kainé-line bg-white p-8 text-center text-kainé-ink-muted">
							<p className="text-lg font-medium text-kainé-black">No projects in this category yet</p>
							<p className="mt-2 text-sm">Choose another filter, or select Show all.</p>
						</div>
					)}
				</section>
				<div className="flex flex-col gap-6 md:gap-8 pt-12 md:pt-16 xl:pt-20 max-w-2xl">
					<h2 className="max-w-lg text-2xl md:text-3xl leading-tight tracking-tight text-balance text-kainé-black">
						You made it to the end. Where to next?
					</h2>
					<div className="flex flex-col gap-4 sm:flex-row">
						<Button variant="primary" size="md" href="/contact">
						Get in touch
						</Button>
						<Button variant="secondary" size="md" href="/agency">
						What I do
						</Button>
					</div>
				</div>
			</div>
		</main>
	);
}
