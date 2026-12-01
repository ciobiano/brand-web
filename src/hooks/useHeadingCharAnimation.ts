"use client";

import { type RefObject } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DURATION, EASE, STAGGER, cappedStagger, withMotionPreference } from "@/lib/motion";

gsap.registerPlugin(SplitText, ScrollTrigger);

/**
 * Unified heading character animation.
 * Uses GSAP SplitText with mask for clean clip reveal.
 * Defaults: duration-hero (first-load heading), power3.out, chars stagger.
 */
export function useHeadingCharAnimation(
  headingRef: RefObject<HTMLHeadingElement>,
  isReady: boolean,
  options?: {
    delay?: number;
    duration?: number;
    stagger?: number;
    animateOnScroll?: boolean;
  }
) {
  const {
    delay = 0,
    duration = DURATION.hero,
    stagger = STAGGER.chars,
    animateOnScroll = false
  } = options ?? {};

  useGSAP(
    () => {
      const heading = headingRef.current;
      if (!isReady || !heading) return;

      return withMotionPreference((reduce) => {
        const scrollTrigger = animateOnScroll
          ? { trigger: heading, start: "top 85%", once: true }
          : undefined;

        if (reduce) {
          gsap.from(heading, {
            opacity: 0,
            duration: DURATION.hover,
            delay,
            scrollTrigger,
          });
          return;
        }

        const split = SplitText.create(heading, {
          type: "chars",
          mask: "chars",
          charsClass: "char",
        });

        // Hidden state lives in `from`, so the heading is visible if JS fails.
        gsap.from(split.chars, {
          yPercent: 100,
          duration,
          stagger: cappedStagger(split.chars.length, stagger),
          ease: EASE.out,
          delay,
          scrollTrigger,
        });

        return () => {
          split.revert();
        };
      });
    },
    { dependencies: [isReady, delay, duration, stagger, animateOnScroll] }
  );
}
