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
/** Touch pushes a third as far as the mouse: a gentle drift, not a shove. */
const TOUCH_FORCE_SCALE = 0.35;
/** Touch follow in seconds: slower than the mouse so the drift feels soft. */
const TOUCH_FOLLOW_DURATION = 0.8;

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

		const cards = Array.from(container.querySelectorAll<HTMLElement>(".canvas-card"));
		const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

		// Mouse: the original follow. Touch: a third of the push and a slower,
		// softer follow, so the cards drift away from the finger instead of
		// jumping, and the page still scrolls normally underneath.
		const follow = finePointer
			? { duration: animationDuration, ease }
			: { duration: TOUCH_FOLLOW_DURATION, ease: EASE.out };
		const movers = cards.map((card) => ({
			x: gsap.quickTo(card, "x", follow),
			y: gsap.quickTo(card, "y", follow),
		}));

		const force = intensity * FORCE_MULTIPLIER * (finePointer ? 1 : TOUCH_FORCE_SCALE);

		const pushFrom = (clientX: number, clientY: number) => {
			const rect = container.getBoundingClientRect();
			const offsetX = clientX - rect.left - rect.width / CENTER_DIVISOR;
			const offsetY = clientY - rect.top - rect.height / CENTER_DIVISOR;
			const x = -(offsetX / rect.width) * force;
			const y = -(offsetY / rect.height) * force;

			movers.forEach((mover) => {
				mover.x(x);
				mover.y(y);
			});
		};

		const settle = () => {
			movers.forEach((mover) => {
				mover.x(0);
				mover.y(0);
			});
		};

		if (!finePointer) {
			// Touch screens. Listen to real touches only: taps also fire a
			// synthetic mousemove, which used to shove the cards. Passive
			// listeners never block scrolling.
			const handleTouch = (e: TouchEvent) => {
				const touch = e.touches[0];
				if (touch) pushFrom(touch.clientX, touch.clientY);
			};
			const handleTouchEnd = (e: TouchEvent) => {
				if (e.touches.length === 0) settle();
			};

			container.addEventListener("touchstart", handleTouch, { passive: true });
			container.addEventListener("touchmove", handleTouch, { passive: true });
			container.addEventListener("touchend", handleTouchEnd, { passive: true });
			container.addEventListener("touchcancel", handleTouchEnd, { passive: true });

			return () => {
				container.removeEventListener("touchstart", handleTouch);
				container.removeEventListener("touchmove", handleTouch);
				container.removeEventListener("touchend", handleTouchEnd);
				container.removeEventListener("touchcancel", handleTouchEnd);
				gsap.killTweensOf(cards, "x,y");
			};
		}

		const handleMouseMove = (e: MouseEvent) => pushFrom(e.clientX, e.clientY);

		const handleMouseEnter = () => {
			setIsActive(true);
		};

		// Leaving the hero (including scrolling it out from under the pointer)
		// eases the cards back to their resting layout, so nothing is left
		// displaced and re-entering never jumps.
		const handleMouseLeave = () => {
			setIsActive(false);
			settle();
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
