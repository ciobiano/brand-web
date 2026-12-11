"use client";

import React from "react";
import { companyInfo } from "@/data";
import HandleMark from "@/soul/primitives/HandleMark";

type LogoProps = {
	className?: string; // Parent can pass absolute/fixed etc here if needed
	href?: string;
	inverted?: boolean; // white wordmark over kainé-black (open menu, dark pages)
};

// No click handler: TransitionRouter (auto) runs the page transition.
// Plain lowercase wordmark until the custom typeface logo lands.
const Logo: React.FC<LogoProps> = ({
	className = "",
	href = "/",
	inverted = false,
}) => {
	return (
		<div className={className}>
			<a
				href={href}
				aria-label={`${companyInfo.handle}, home`}
				className={`inline-flex min-h-11 items-center font-athletics text-2xl font-medium lowercase leading-none tracking-tight transition-colors duration-[250ms] ease-out ${
					inverted ? "text-kainé-white" : "text-kainé-black"
				}`}
			>
				<HandleMark handle={companyInfo.handle} short />
			</a>
		</div>
	);
};

export default Logo;
