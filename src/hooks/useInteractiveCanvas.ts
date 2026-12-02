import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { EASE, prefersReducedMotion } from "@/lib/motion";

interface UseInteractiveCanvasOptions {
	intensity?: number;
	maxDistance?: number;
	animationDuration?: number;
	ease?: string;
}

const FORCE_MULTIPLIER = 4;
const CENTER_DIVISOR = 2;

/**
 * Pointer-follow drift for the canvas hero. Not a vocabulary duration: it is a
 * continuous follow, retargeted on every pointer move via `gsap.quickTo`, so
 * React never re-renders per frame. Off under prefers-reduced-motion.
 */
const DEFAULT_OPTIONS: Required<UseInteractiveCanvasOptions> = {
	intensity: 300,
	maxDistance: 800,
	animationDuration: 0.4,
	ease: EASE.out,
};

export const useInteractiveCanvas = (
	containerRef: React.RefObject<HTMLElement | null>,
	options: UseInteractiveCanvasOptions = {}
) => {
	const { intensity, animationDuration, ease } = { ...DEFAULT_OPTIONS, ...options };
	const [isActive, setIsActive] = useState(false);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;
		if (prefersReducedMotion()) return;
		// Mouse and trackpad only. On touch screens a tap fires a synthetic
		// mousemove, which shoved the cards around under the finger.
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

		const cards = Array.from(container.querySelectorAll<HTMLElement>(".canvas-card"));
		const movers = cards.map((card) => ({
			x: gsap.quickTo(card, "x", { duration: animationDuration, ease }),
			y: gsap.quickTo(card, "y", { duration: animationDuration, ease }),
		}));

		const force = intensity * FORCE_MULTIPLIER;

		const handleMouseMove = (e: MouseEvent) => {
			const rect = container.getBoundingClientRect();
			const offsetX = e.clientX - rect.left - rect.width / CENTER_DIVISOR;
			const offsetY = e.clientY - rect.top - rect.height / CENTER_DIVISOR;
			const x = -(offsetX / rect.width) * force;
			const y = -(offsetY / rect.height) * force;

			movers.forEach((mover) => {
				mover.x(x);
				mover.y(y);
			});
		};

		const handleMouseEnter = () => {
			setIsActive(true);
		};

		// Leaving the hero (including scrolling it out from under the pointer)
		// eases the cards back to their resting layout, so nothing is left
		// displaced and re-entering never jumps.
		const handleMouseLeave = () => {
			setIsActive(false);
			movers.forEach((mover) => {
				mover.x(0);
				mover.y(0);
			});
		};

		container.addEventListener("mousemove", handleMouseMove);
		container.addEventListener("mouseenter", handleMouseEnter);
		container.addEventListener("mouseleave", handleMouseLeave);

		return () => {
			container.removeEventListener("mousemove", handleMouseMove);
			container.removeEventListener("mouseenter", handleMouseEnter);
			container.removeEventListener("mouseleave", handleMouseLeave);
			gsap.killTweensOf(cards, "x,y");
		};
	}, [containerRef, intensity, animationDuration, ease]);

	return {
		isActive,
	};
};
