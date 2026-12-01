"use client";

import { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";
import ArrowIcon from "@/soul/primitives/icons/ArrowIcon";
import { useTransitionRouter } from "next-transition-router";

interface AnimatedLinkProps {
	children: ReactNode;
	className?: string;
	href: string;
	external?: boolean;
}

export default function AnimatedLink({
	children,
	className,
	href,
	external = false,
}: AnimatedLinkProps) {
	const transitionRouter = useTransitionRouter();

	const isModifiedEvent = (event: MouseEvent<HTMLAnchorElement>) =>
		event.metaKey ||
		event.ctrlKey ||
		event.shiftKey ||
		event.altKey ||
		(event.button !== undefined && event.button !== 0);

	const isExternalHref = (hrefValue: string) => {
		if (!hrefValue) return false;
		const protocolPrefixes = ["mailto:", "tel:"];
		if (protocolPrefixes.some((prefix) => hrefValue.startsWith(prefix))) {
			return true;
		}
		try {
			const url = new URL(hrefValue, window.location.href);
			return url.origin !== window.location.origin;
		} catch {
			return /^https?:\/\//.test(hrefValue);
		}
	};

	const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
		if (isModifiedEvent(event) || external || isExternalHref(href)) {
			return;
		}
		event.preventDefault();
		transitionRouter.push(href);
	};

	return (
		<a
			href={href}
			onClick={handleClick}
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
