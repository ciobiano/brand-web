"use client";

import React, { MouseEvent } from "react";
import { useTransitionRouter } from "next-transition-router";

type LogoProps = {
	className?: string; // Parent can pass absolute/fixed etc here if needed
	href?: string;
	inverted?: boolean; // white wordmark over kainé-black (open menu, dark pages)
};

// Plain lowercase wordmark until the custom typeface logo lands.
const Logo: React.FC<LogoProps> = ({
	className = "",
	href = "/",
	inverted = false,
}) => {
	const router = useTransitionRouter();

	const isModifiedEvent = (event: MouseEvent<HTMLAnchorElement>) =>
		event.metaKey ||
		event.ctrlKey ||
		event.shiftKey ||
		event.altKey ||
		(event.button !== undefined && event.button !== 0);

	const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
		if (isModifiedEvent(event)) {
			return;
		}
		event.preventDefault();
		router.push(href);
	};

	return (
		<div className={className}>
			<a
				href={href}
				onClick={handleClick}
				aria-label="kainé, home"
				className={`inline-flex min-h-11 items-center font-athletics text-2xl font-medium lowercase leading-none tracking-tight transition-colors duration-[250ms] ease-out ${
					inverted ? "text-kainé-white" : "text-kainé-black"
				}`}
			>
				kainé
			</a>
		</div>
	);
};

export default Logo;
