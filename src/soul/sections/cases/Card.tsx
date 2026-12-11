"use client";

import Image from "next/image";
import Link from "next/link";
import Badge from "../../primitives/Badge";
import { Project } from "@/data/types";

interface CardProps {
	project: Project;
}

const accentBg = {
	// Ordio's own ground: its ink, with paper type (ordio-v1 DESIGN.md).
	ordio: "bg-ordio-ink text-ordio-paper",
	// Sharpener's own blue, with white type (Sharpener brand rules).
	sharpener: "bg-sharpener-blue text-white",
	"accent-1": "bg-case-coral text-kainé-black",
	"accent-2": "bg-case-blush text-kainé-black",
	"accent-3": "bg-case-butter text-kainé-black",
	"accent-4": "bg-case-teal text-kainé-black",
};

export default function Card({ project }: CardProps) {
	const { id, accentColor = "accent-1", title, imageSrc, imageAlt, tags, href } = project;
	const hasPage = Boolean(href) && href !== "#";
	const isDark = accentColor === "ordio" || accentColor === "sharpener";

	// Below 1024px the card is only as tall as its content (title + circle): a 5:7
	// card, capped at 85% of the screen. From 1024px it is 85% of the screen with
	// the circle running off the bottom.
	return (
		<div className="card w-full lg:h-[85svh] px-4 sm:px-5 lg:px-6 xl:px-8" id={id}>
			<div
				className={`relative w-full rounded-2xl aspect-[5/7] max-h-[85svh] lg:aspect-auto lg:h-full lg:max-h-none overflow-hidden [will-change:transform,opacity] ${accentBg[accentColor]}`}
				data-cursor="casestudy"
				data-cursor-text="CASE STUDY"
			>
				<div
					// Below 1024px the circle sits at the bottom of the compact card, clear of
					// the title; from 1024px it anchors near the top and runs off the bottom.
					className="absolute rounded-full bg-white overflow-hidden w-[90%] aspect-square left-[5%] bottom-[4%] lg:bottom-auto lg:top-[5%]"
				>
					<Image
						src={imageSrc}
						alt={imageAlt}
						fill
						className="object-cover"
						sizes="90vw"
						quality={90}
					/>
				</div>

				<div className="absolute top-4 left-4 right-4 md:top-5 md:left-5 md:right-5 z-10 flex flex-col gap-3">
					<h3 className="text-2xl md:text-[1.75rem] font-normal leading-tight tracking-tight text-balance">
						{title}
					</h3>
					<div className="flex flex-wrap gap-2">
						{tags.map((tag, i) => (
							<Badge
								key={i}
								variant="outline"
								size="sm"
								className={isDark ? "!border-ordio-paper/40 !text-ordio-paper" : undefined}
							>
								{tag}
							</Badge>
						))}
					</div>
				</div>
{/* 
				<div className="absolute left-1/2 z-20"
					style={{
						top: "10%",
						transform: "translate(-50%, -50%)",
					}}
				>
					<a
						href={project.href}
						className="flex items-center justify-center w-[7rem] h-[7rem] bg-black rounded-full hover:bg-gray-900 transition-colors"
					>
						<span className="text-white text-[0.8125rem] font-medium text-center leading-snug px-3">
							View case
						</span>
					</a>
				</div>  */}

				{hasPage && (
					// Whole card is the link; the title stays the accessible name.
					<Link
						href={href}
						aria-label={`${title} case study`}
						className="absolute inset-0 z-20 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-current"
					/>
				)}

				<div className="absolute inset-0 bg-kainé-black opacity-0 will-change-opacity pointer-events-none z-30" />
			</div>
		</div>
	);
}