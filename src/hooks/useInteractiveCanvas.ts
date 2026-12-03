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
/** Finger travel in px before a touch counts as a drag (or as a page scroll). */
const DRAG_THRESHOLD = 8;
/** Past the last card the field moves at this fraction of the finger. */
const EDGE_RESISTANCE = 0.35;
/** Glide after release, in seconds. */
const GLIDE_DURATION = 1.2;
/** Slope of power3.out at its start: distance = velocity * duration / slope
    makes the glide begin at exactly the finger's speed. */
const GLIDE_EASE_SLOPE = 4;
/** A finger held still this long (ms) before lifting means no glide. */
const REST_BEFORE_RELEASE = 80;

/**
 * Touch: drag the whole field of cards freely. It tracks the finger 1:1, glides
 * on release and stays where it is left. A swipe that starts up or down is the
 * page scrolling (the hero sets touch-action: pan-y); one that starts sideways
 * belongs to the cards, and can then go in any direction.
 */
function dragField(container: HTMLElement, cards: HTMLElement[]): () => void {
	const pos = { x: 0, y: 0 };
	const setX = gsap.quickSetter(cards, "x", "px");
	const setY = gsap.quickSetter(cards, "y", "px");
	const apply = () => {
		setX(pos.x);
		setY(pos.y);
	};

	let pointerId: number | null = null;
	let dragging = false;
	let suppressClick = false;
	let start = { x: 0, y: 0 };
	let origin = { x: 0, y: 0 };
	let last = { x: 0, y: 0, t: 0 };
	let velocity = { x: 0, y: 0 };
	let bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 };

	// Far enough that any card can be brought to the middle of the screen.
	const measure = () => {
		const box = container.getBoundingClientRect();
		const midX = box.left + box.width / 2;
		const midY = box.top + box.height / 2;
		const xs: number[] = [];
		const ys: number[] = [];
		cards.forEach((card) => {
			const r = card.getBoundingClientRect();
			xs.push(midX - (r.left + r.width / 2 - pos.x));
			ys.push(midY - (r.top + r.height / 2 - pos.y));
		});
		bounds = {
			minX: Math.min(0, ...xs),
			maxX: Math.max(0, ...xs),
			minY: Math.min(0, ...ys),
			maxY: Math.max(0, ...ys),
		};
	};

	const resist = (value: number, min: number, max: number) => {
		if (value < min) return min + (value - min) * EDGE_RESISTANCE;
		if (value > max) return max + (value - max) * EDGE_RESISTANCE;
		return value;
	};

	const onDown = (e: PointerEvent) => {
		if (e.pointerType === "mouse" || pointerId !== null) return;
		// Touching a moving field catches it; that touch shouldn't open a link.
		suppressClick = gsap.isTweening(pos);
		gsap.killTweensOf(pos);
		pointerId = e.pointerId;
		dragging = false;
		start = { x: e.clientX, y: e.clientY };
	};

	const onMove = (e: PointerEvent) => {
		if (e.pointerId !== pointerId) return;

		if (!dragging) {
			if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < DRAG_THRESHOLD) return;
			dragging = true;
			suppressClick = true;
			measure();
			// Start from here, so crossing the threshold doesn't jump.
			start = { x: e.clientX, y: e.clientY };
			origin = { ...pos };
			last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
			velocity = { x: 0, y: 0 };
			container.setPointerCapture(e.pointerId);
			return;
		}

		const dt = e.timeStamp - last.t;
		if (dt > 0) {
			velocity.x = velocity.x * 0.4 + ((e.clientX - last.x) / dt) * 0.6;
			velocity.y = velocity.y * 0.4 + ((e.clientY - last.y) / dt) * 0.6;
			last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
		}
		pos.x = resist(origin.x + e.clientX - start.x, bounds.minX, bounds.maxX);
		pos.y = resist(origin.y + e.clientY - start.y, bounds.minY, bounds.maxY);
		apply();
	};

	const onEnd = (e: PointerEvent) => {
		if (e.pointerId !== pointerId) return;
		pointerId = null;
		if (!dragging) return;
		dragging = false;

		const rested = e.timeStamp - last.t > REST_BEFORE_RELEASE;
		const glide =
			rested || prefersReducedMotion() ? 0 : (GLIDE_DURATION * 1000) / GLIDE_EASE_SLOPE;
		gsap.to(pos, {
			x: gsap.utils.clamp(bounds.minX, bounds.maxX, pos.x + velocity.x * glide),
			y: gsap.utils.clamp(bounds.minY, bounds.maxY, pos.y + velocity.y * glide),
			duration: prefersReducedMotion() ? 0 : GLIDE_DURATION,
			ease: EASE.out,
			onUpdate: apply,
		});
	};

	const onClick = (e: MouseEvent) => {
		if (!suppressClick) return;
		suppressClick = false;
		e.preventDefault();
		e.stopPropagation();
	};

	container.addEventListener("pointerdown", onDown);
	container.addEventListener("pointermove", onMove);
	container.addEventListener("pointerup", onEnd);
	container.addEventListener("pointercancel", onEnd);
	container.addEventListener("click", onClick, true);

	return () => {
		container.removeEventListener("pointerdown", onDown);
		container.removeEventListener("pointermove", onMove);
		container.removeEventListener("pointerup", onEnd);
		container.removeEventListener("pointercancel", onEnd);
		container.removeEventListener("click", onClick, true);
		gsap.killTweensOf(pos);
	};
}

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

		const cards = Array.from(container.querySelectorAll<HTMLElement>(".canvas-card"));
		const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

		// Dragging is the visitor's own movement, so it stays under reduced motion
		// (without the glide); the mouse drift does not.
		if (!finePointer) return dragField(container, cards);
		if (prefersReducedMotion()) return;

		const follow = { duration: animationDuration, ease };
		const movers = cards.map((card) => ({
			x: gsap.quickTo(card, "x", follow),
			y: gsap.quickTo(card, "y", follow),
		}));

		const force = intensity * FORCE_MULTIPLIER;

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
