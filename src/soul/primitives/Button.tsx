"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

/*
 * Motion (Motion.md, "Button bullet"):
 * - Root: colours at duration-hover (150ms), press feedback scale(0.97) at duration-ui (250ms) ease-out.
 * - Label: translate-x shift at duration-ui ease-out (no padding/margin animation).
 * - Bullet: opacity + scale from 0.95, duration-ui, soft overshoot on its transform only.
 * Hover movement is gated to fine pointers (written out in full so Tailwind
 * can see the classes); reduced motion drops the hover transitions.
 */

const buttonVariants = cva(
	// Compact pill on every variant/size. A transparent 1px border keeps filled and outlined
	// buttons the same height. On touch screens the ::before extends the hit area to 44px
	// without changing the visual size.
	"inline-flex items-center justify-center whitespace-nowrap rounded-full border border-transparent text-base disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden before:absolute before:inset-x-0 before:top-1/2 before:h-full before:min-h-11 before:-translate-y-1/2 before:content-[''] [@media(pointer:coarse)]:overflow-visible group [transition:transform_250ms_cubic-bezier(0.23,1,0.32,1),background-color_150ms_ease,color_150ms_ease,border-color_150ms_ease] active:scale-[0.97]",
	{
		variants: {
			variant: {
				primary: "bg-kainé-charcoal text-white hover:bg-kainé-charcoal-hover",
				secondary: "bg-kainé-muted text-kainé-black hover:bg-kainé-soft",
				outline:
					"border border-white text-white hover:bg-white hover:text-kainé-black",
				"outline-dark":
					"border border-kainé-charcoal text-kainé-charcoal hover:bg-kainé-charcoal hover:text-white",
				nav: "bg-transparent text-kainé-black hover:bg-kainé-soft",
				"nav-inverted": "bg-transparent text-white hover:bg-white/10",
			},
			size: {
				sm: "px-4 py-2 text-sm",
				md: "px-5 py-2.5 text-base",
				lg: "px-6 py-3 text-base",
				nav: "pl-4 pr-5 py-2 text-base",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "md",
		},
	}
);

interface ButtonProps extends VariantProps<typeof buttonVariants> {
	children: ReactNode;
	className?: string;
	onClick?: () => void;
	type?: "button" | "submit" | "reset";
	disabled?: boolean;
	href?: string;
}

export default function Button({
	children,
	variant = "primary",
	size = "md",
	className,
	onClick,
	type = "button",
	disabled = false,
	href,
}: ButtonProps) {
	const classes = cn(buttonVariants({ variant, size, className }));

	const bulletPoint = (
		<div
			aria-hidden="true"
			className={cn(
				"absolute left-2 top-1/2 -translate-y-1/2 size-4 bg-kainé-highlight rounded-full opacity-0 scale-95",
				"[transition:opacity_250ms_cubic-bezier(0.23,1,0.32,1),transform_250ms_cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none",
				"[@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-100"
			)}
		/>
	);

	const textShiftClasses = cn(
		"relative z-10 inline-flex items-center gap-2 transition-transform duration-[250ms] ease-out motion-reduce:transition-none",
		"[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-3"
	);

	const content = (
		<>
			{bulletPoint}
			<span className={textShiftClasses}>{children}</span>
		</>
	);

	if (href) {
		return (
			<Link
				href={href}
				className={classes}
			>
				{content}
			</Link>
		);
	}

	return (
		<button
			type={type}
			onClick={onClick}
			disabled={disabled}
			className={classes}
		>
			{content}
		</button>
	);
}
