"use client";

import Link from "next/link";

interface NavItem {
	name: string;
	href: string;
}

interface MobileNavMenuProps {
	navItems: NavItem[];
}

export default function MobileNavMenu({ navItems }: MobileNavMenuProps) {
	return (
		<div className="md:hidden flex flex-col items-center gap-8 w-full px-4 sm:px-5">
			{navItems.map((item) => (
				<Link
					key={item.href}
					href={item.href}
					className="nav-item text-4xl font-normal tracking-tight text-white/80"
				>
					{item.name}
				</Link>
			))}
		</div>
	);
}
