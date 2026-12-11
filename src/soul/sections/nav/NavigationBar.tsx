"use client";

import type { RefObject } from "react";
import Logo from "./Logo";
import Button from "../../primitives/Button";

interface NavigationBarProps {
	isOpen: boolean;
	/** The menu toggle; focus returns here when Escape closes the menu. */
	toggleRef?: RefObject<HTMLButtonElement>;
	/** The section behind the bar is dark, so the bar turns white. */
	overDark: boolean;
	toggleMenu: () => void;
	navItems: Array<{
		name: string;
		href: string;
	}>;
}

export default function NavigationBar({ isOpen, overDark, toggleMenu, navItems, toggleRef }: NavigationBarProps) {
	return (
		<div
			className="relative z-50 mx-auto w-full px-4 sm:px-5 lg:px-6 xl:px-8"
			// White focus rings and cursor while the bar sits on black.
			data-cursor-invert={isOpen || overDark ? "" : undefined}
		>
			<div className="relative flex items-center h-16 pointer-events-none">
				<div className="flex flex-1 items-center pointer-events-auto">
					<Logo inverted={isOpen || overDark} />
				</div>

				<div className={`flex-shrink-0 transition-opacity duration-[250ms] ease-out ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
					<div className={`hidden md:flex p-1 rounded-3xl ${overDark ? "bg-white/10" : "bg-kainé-white/30"} backdrop-blur-sm items-center space-x-2 pointer-events-auto transition-colors duration-[250ms] ease-out`}>
						{navItems.map((item) => (
							<Button
								key={item.name}
								variant={overDark ? "nav-inverted" : "nav"}
								size="nav"
								href={item.href}
							>
								{item.name}
							</Button>
						))}
					</div>
				</div>

				<div className="flex flex-1 justify-end pointer-events-auto">
					<div className="flex-shrink-0">
						<button
							ref={toggleRef}
							type="button"
							onClick={toggleMenu}
							className={`${isOpen || overDark ? "bg-kainé-white text-kainé-black" : "bg-kainé-black text-kainé-white"} inline-flex items-center justify-center p-3 rounded-full transition-[transform,background-color,color] duration-[250ms] ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105 active:scale-[0.97] z-50 relative`}
							aria-controls="site-menu"
							aria-expanded={isOpen}
						>
							<span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
							{isOpen ? (
								<svg className="block h-6 w-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
								</svg>
							) : (
								<svg
									className="block h-6 w-6"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
									aria-hidden="true"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth="2"
										d="M4 6h16M4 12h16M4 18h16"
									/>
								</svg>
							)}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
