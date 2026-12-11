"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
	children: ReactNode;
	variant?: "default" | "outline" | "secondary" | "filter";
	size?: "sm" | "md" | "lg";
	className?: string;
	interactive?: boolean;
	active?: boolean;
	onClick?: () => void;
}

const badgeVariants = {
	default: "bg-kainé-black text-white",
	outline: "border border-kainé-black text-kainé-black",
	secondary: "bg-kainé-muted text-kainé-black",
	filter: "", // Filter styles are handled separately based on active state
};

const badgeSizes = {
	sm: "px-3 py-0.5 text-xs",
	md: "px-3 py-1.5 text-sm",
	lg: "px-4 py-2 text-base",
};

export default function Badge({
	children,
	variant = "default",
	size = "md",
	className,
	interactive = false,
	active = false,
	onClick,
}: BadgeProps) {
	const isFilter = variant === "filter";

	const filterStyles = isFilter
		? active
			? "border-transparent bg-kainé-black text-white shadow-[0_8px_24px_-12px_rgba(15,15,15,0.35)]"
			: "border-kainé-ink-subtle bg-white text-kainé-ink-muted hover:border-kainé-black hover:text-kainé-black"
		: "";

	const baseClasses = cn(
		"inline-flex items-center rounded-full relative overflow-hidden transition-[color,background-color,border-color,box-shadow,opacity] duration-[150ms]",
		badgeSizes[size],
		isFilter ? cn("border", filterStyles) : badgeVariants[variant],
		// Touch: extend the hit area to 44px with an invisible ::before; the chip keeps its size.
		interactive && "cursor-pointer before:absolute before:inset-x-0 before:top-1/2 before:h-full before:min-h-11 before:-translate-y-1/2 before:content-[''] [@media(pointer:coarse)]:overflow-visible",
		interactive && !isFilter && "hover:opacity-80 transition-opacity duration-[150ms]",
		className
	);

	if (interactive || onClick) {
		return (
			<button
				type="button"
				onClick={onClick}
				// Filter chips are toggles: say whether each one is on.
				aria-pressed={isFilter ? active : undefined}
				className={cn(
					baseClasses,
					"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kainé-black"
				)}
			>
				{children}
			</button>
		);
	}

	return (
		<span className={baseClasses}>
			{children}
		</span>
	);
}
