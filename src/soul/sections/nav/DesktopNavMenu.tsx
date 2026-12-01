"use client";

import { MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";

interface NavItem {
	name: string;
	href: string;
	image: string;
}

interface DesktopNavMenuProps {
	navItems: NavItem[];
	handleNavClick: (href: string) => (event: MouseEvent<HTMLAnchorElement>) => void;
}

export default function DesktopNavMenu({ navItems, handleNavClick }: DesktopNavMenuProps) {
	return (
		<div className="hidden md:flex w-full h-full flex-col justify-center items-center px-5 lg:px-6 xl:px-8" data-cursor-invert>
			<div className="flex flex-col w-full">
				{navItems.map((item, index) => {
					const imageOnRight = index % 2 !== 0;

					return (
						<div key={item.href} className="nav-item relative">
							<Link
								href={item.href}
								onClick={handleNavClick(item.href)}
								className={`group flex items-center justify-center gap-6 py-8 transition-transform duration-[250ms] ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105 ${
									imageOnRight ? 'mr-40' : 'ml-40'
								}`}
							>
								{!imageOnRight && (
									<div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden flex-shrink-0 transition-transform duration-[250ms] ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-110">
										<Image
											src={item.image}
											alt={item.name}
											fill
											className="object-cover"
										/>
									</div>
								)}

								<span className="text-6xl md:text-7xl lg:text-[7.5vw] font-normal tracking-tight text-white/80 group-hover:text-white transition-colors duration-[150ms]">
									{item.name}
								</span>

								{imageOnRight && (
									<div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden flex-shrink-0 transition-transform duration-[250ms] ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-110">
										<Image
											src={item.image}
											alt={item.name}
											fill
											className="object-cover"
										/>
									</div>
								)}
							</Link>

							<div className="absolute bottom-0 left-0 right-0 h-px bg-white/10"></div>
						</div>
					);
				})}
			</div>
		</div>
	);
}
