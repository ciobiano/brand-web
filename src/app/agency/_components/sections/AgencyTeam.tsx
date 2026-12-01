"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useScrollEntrance } from "@/hooks/useScrollEntrance";
import Badge from "@/soul/primitives/Badge";
import { teamMembers, type TeamMember } from "@/data";
import { cn } from "@/lib/utils";
import { OFFSET, STAGGER } from "@/lib/motion";

function TeamCard({ member }: { member: TeamMember }) {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<div
			data-team-card
			className="group flex min-w-0 flex-col"
			// Hover motion only for mouse pointers; touch taps don't trigger it.
			onPointerEnter={(event) => setIsHovered(event.pointerType === "mouse")}
			onPointerLeave={() => setIsHovered(false)}
		>
			<div className="relative mb-3 w-full aspect-[5/5.5] rounded-lg">
				<Image
					data-team-image
					src={member.image}
					alt={member.name}
					fill
					className={cn(
						"object-cover transition-[transform,border-radius] duration-[250ms] ease-out motion-reduce:transition-none",
						isHovered ? "scale-105 rounded-full" : "rounded-lg"
					)}
					sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
				/>

				{member.email && (
					<div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
						<div
							className={cn(
								"max-w-[calc(100%-2rem)] bg-kainé-black/95 rounded-full px-6 py-3 transition-[transform,opacity] duration-[250ms] ease-out motion-reduce:transition-none",
								isHovered ? "scale-100 opacity-100" : "scale-95 opacity-0"
							)}
						>
							<span className="block truncate text-white text-base md:text-lg">
								{member.email}
							</span>
						</div>
					</div>
				)}
			</div>

			<h3 className="text-2xl leading-8 tracking-tight text-kainé-black mb-1">{member.name}</h3>

			<p className="text-lg text-kainé-ink-subtle mb-3">{member.role}</p>

			<div className="flex flex-wrap gap-1.5 mb-3">
				{member.skills.map((skill) => (
					<Badge
						key={skill}
						variant="outline"
						size="sm"
						className="border-kainé-ink-subtle text-kainé-ink-muted"
					>
						{skill}
					</Badge>
				))}
			</div>

			<p className="max-w-prose leading-relaxed text-kainé-ink-muted">{member.bio}</p>
		</div>
	);
}

export default function AgencyTeam() {
	const sectionRef = useRef<HTMLElement | null>(null);

	// Defaults: y OFFSET.y, DURATION.reveal, EASE.out, start "top 85%", once.
	useScrollEntrance("[data-team-badge]", {
		scope: sectionRef,
	});

	useScrollEntrance("[data-team-title]", {
		scope: sectionRef,
	});

	useScrollEntrance("[data-team-card]", {
		scale: OFFSET.scaleFrom,
		stagger: STAGGER.items,
		scope: sectionRef,
	});

	return (
		<section
			ref={sectionRef}
			className="relative z-10 py-12 md:py-16 xl:py-20 bg-kainé-white"
		>
			<div className="z-10 absolute inset-0 rounded-t-2xl translate-y-[-97.5%] bg-kainé-white h-4" />

			<div className="w-full mx-auto h-full min-h-dvh pb-12 px-4 sm:px-5 lg:px-6 xl:px-8">
				<div className="mb-6 md:mb-8">
					<Badge data-team-badge variant="outline" size="sm" className="mb-4">
						Team
					</Badge>
					<h2
						data-team-title
						className="text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.1] tracking-tight text-balance text-kainé-black"
					>
						The people
						<br />
						behind Kainé
					</h2>
				</div>

				<div
					data-team-grid
					className="grid grid-cols-1 gap-x-3 gap-y-8 sm:grid-cols-2 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12"
				>
					{teamMembers.map((member) => (
						<TeamCard key={member.name} member={member} />
					))}
				</div>
			</div>
		</section>
	);
}
