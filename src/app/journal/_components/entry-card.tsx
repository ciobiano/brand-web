"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { JournalEntry } from "@/data";
import { cn } from "@/lib/utils";
import ArrowIcon from "@/soul/primitives/icons/ArrowIcon";

export default function JournalCard({ entry }: { entry: JournalEntry }) {
	const [isHovered, setIsHovered] = useState(false);
	const primaryTag = entry.tags?.[0];

	return (
		<Link
			href={entry.href}
			// The hover morph (round image, arrow) is for mouse and trackpad only, plus
			// keyboard focus. Touch taps and holds never trigger it: tapping a link
			// focuses it, so focus only counts when it is keyboard focus.
			onPointerEnter={(event) => setIsHovered(event.pointerType === "mouse")}
			onPointerLeave={() => setIsHovered(false)}
			onFocus={(event) => setIsHovered(event.currentTarget.matches(":focus-visible"))}
			onBlur={() => setIsHovered(false)}
			// Touch screens: a long-press neither selects text nor opens the image menu,
			// so holding a card while swiping leaves it exactly as it is.
			className="group flex w-full flex-col gap-4 [@media(pointer:coarse)]:select-none [@media(pointer:coarse)]:[-webkit-touch-callout:none] text-kainé-black transition-colors duration-[150ms] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kainé-black"
		>
			<div className="relative flex aspect-square w-full items-center justify-center">
				<Image
					src={entry.imageSrc}
					alt={entry.imageAlt}
					width={600}
					height={600}
					draggable={false}
					priority
					className={cn(
						"h-full w-full object-cover transition-[transform,border-radius] duration-[250ms] ease-out motion-reduce:transition-none",
						isHovered
							? "scale-[1.02] rounded-full"
							: "rounded-lg"
					)}
				/>
				{primaryTag && (
					<span
						className={cn(
							"absolute left-4 top-4 inline-flex items-center rounded-full bg-white px-3 py-1.5 text-sm font-medium text-kainé-black transition-opacity duration-[150ms] ease-out",
							isHovered ? "opacity-0" : "opacity-100"
						)}
					>
						{primaryTag}
					</span>
				)}
			</div>
			<div className="flex min-w-0 flex-col gap-2">
				<h3 className="text-xl leading-7 tracking-tight text-balance">
					{entry.title}
				</h3>
				<p className="text-lg leading-7 text-kainé-ink-muted">
					{entry.summary}
				</p>
			</div>
			{/*
			  "read on": the arrow slides in and the label shifts 32px with transforms
			  only (was an animated padding-left). The underline is split so it still
			  runs under the arrow: the arrow's 32px slot carries its own segment.
			*/}
			<div className="relative inline-flex items-center self-start text-lg font-normal leading-tight">
				<span className="pointer-events-none absolute inset-y-0 left-0 flex w-8 overflow-hidden">
					<span
						className={cn(
							"flex h-full w-full items-center border-b border-current transition-transform duration-[250ms] ease-out motion-reduce:transition-none",
							isHovered ? "translate-x-0" : "-translate-x-full"
						)}
					>
						<ArrowIcon className="inline-block h-4 w-4" direction="right" />
					</span>
				</span>
				<span
					className={cn(
						"border-b border-current transition-transform duration-[250ms] ease-out motion-reduce:transition-none",
						isHovered && "translate-x-8"
					)}
				>
					read on
				</span>
			</div>
		</Link>
	);
}
