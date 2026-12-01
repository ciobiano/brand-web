"use client";

import { type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  DURATION,
  EASE,
  OFFSET,
  cappedStagger,
  withMotionPreference,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Unified scroll-triggered entrance animation.
 *
 * Fades in and slides up elements when they enter the viewport.
 * Supports stagger for animating multiple elements sequentially.
 * Plays once. Under prefers-reduced-motion it is a DURATION.hover fade only.
 *
 * @param selector - CSS selector string or element ref to animate
 * @param options - Configuration options
 * @param options.y - Initial y offset in pixels (default: OFFSET.y)
 * @param options.scale - Initial scale (default: 1, no scale; use OFFSET.scaleFrom for a scaled entrance)
 * @param options.opacity - Initial opacity (default: 0)
 * @param options.duration - Animation duration in seconds (default: DURATION.reveal)
 * @param options.stagger - Delay between animating multiple elements (default: 0), capped so the group stays under 0.5s
 * @param options.ease - GSAP easing function (default: EASE.out)
 * @param options.start - ScrollTrigger start position (default: "top 85%")
 * @param options.once - Play only once, never reverse (default: true)
 * @param options.isPageReady - Gate animation on page transition (default: true)
 * @param options.scope - Container ref for scoping selector queries
 *
 * @example
 * ```tsx
 * // Single element
 * useScrollEntrance("[data-team-badge]");
 *
 * // Multiple elements with stagger
 * useScrollEntrance("[data-team-card]", {
 *   scale: OFFSET.scaleFrom,
 *   stagger: STAGGER.items,
 *   isPageReady
 * });
 * ```
 */
export function useScrollEntrance(
  selector: string | RefObject<HTMLElement>,
  options?: {
    y?: number;
    scale?: number;
    opacity?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
    start?: string;
    once?: boolean;
    isPageReady?: boolean;
    scope?: RefObject<HTMLElement>;
  }
) {
  const {
    y = OFFSET.y,
    scale = 1,
    opacity = 0,
    duration = DURATION.reveal,
    stagger = 0,
    ease = EASE.out,
    start = "top 85%",
    once = true,
    isPageReady = true,
    scope,
  } = options ?? {};

  useGSAP(
    () => {
      if (!isPageReady) return;

      const root: ParentNode = scope?.current ?? document;
      const targets =
        typeof selector === "string"
          ? gsap.utils.toArray<HTMLElement>(root.querySelectorAll(selector))
          : selector.current
            ? [selector.current]
            : [];

      if (!targets.length) return;

      return withMotionPreference((reduce) => {
        const scrollTrigger = once
          ? { trigger: targets[0], start, once: true }
          : { trigger: targets[0], start, toggleActions: "play none none reverse" };

        // Hidden state lives in `from`, so content stays visible if JS fails.
        if (reduce) {
          gsap.from(targets, {
            autoAlpha: opacity,
            duration: DURATION.hover,
            scrollTrigger,
          });
          return;
        }

        gsap.from(targets, {
          autoAlpha: opacity,
          y,
          scale,
          duration,
          ease,
          stagger: stagger > 0 ? cappedStagger(targets.length, stagger) : undefined,
          scrollTrigger,
        });
      }, scope?.current);
    },
    {
      dependencies: [isPageReady, y, scale, opacity, duration, stagger, ease, start, once],
      scope,
    }
  );
}
