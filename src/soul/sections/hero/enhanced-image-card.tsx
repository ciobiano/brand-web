"use client";

import Image from "next/image";
import React from "react";

type Props = {
	src: string;
	alt?: string;
	link?: string;
	priority?: boolean;
	className?: string;
};

const EnhancedImageCard: React.FC<Props> = ({
	src,
	alt = "",
	link,
	priority = false,
	className = "",
}) => {
	const Wrapper = link ? "a" : "div";
	const wrapperProps = link
		? { href: link, draggable: false, className: "block w-full h-full" }
		: { className: "block w-full h-full" };

	return (
		<div className={`group rounded-lg z-20 ${className}`}>
			{/* Only real pages get a link; the rest are imagery, not dead ends. */}
			<Wrapper {...wrapperProps}>
				{/* Hover scale: duration-ui, ease-out, pointer devices only (1.10 -> 1.08, Motion.md canvas hero) */}
				<div className="relative w-full h-full transition-transform duration-[250ms] ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.08] motion-reduce:transition-none">
					<Image
						src={src}
						alt={alt}
						fill
						draggable={false}
						sizes="(max-width: 639px) 40vw, 400px"
						quality={90}
						priority={priority}
						className="object-cover rounded-lg"
					/>
				</div>
			</Wrapper>
		</div>
	);
};

export default EnhancedImageCard;
