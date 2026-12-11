"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import ArrowIcon from "@/soul/primitives/icons/ArrowIcon";

interface AnimatedLinkProps {
	children: ReactNode;
	className?: string;
	href: string;
	external?: boolean;
}

// No click handler: TransitionRouter (auto) already runs the page transition for
// every same-origin link. A second push here cancelled it mid-way.
export default function AnimatedLink({
	children,
	className,
	href,
	external = false,
}: AnimatedLinkProps) {
	return (
		<a
			href={href}
			target={external ? "_blank" : undefined}
			rel={external ? "external noopener noreferrer" : undefined}
			className={cn("group hover:transform-none", className)}
		>
			{/* Arrow slides in and the label shifts with transforms only (duration-ui, ease-out), pointer devices from md up */}
			<div className="relative flex items-center overflow-hidden">
				<ArrowIcon
					className="pointer-events-none w-4 h-4 absolute left-0 -translate-x-full transition-transform duration-[250ms] ease-out motion-reduce:transition-none md:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0"
					direction="right"
				/>
				<div className="leading-tight transition-transform duration-[250ms] ease-out motion-reduce:transition-none md:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-6">
					{children}
				</div>
			</div>
		</a>
	);
}
