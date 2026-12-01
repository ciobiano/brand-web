"use client";

import { type RefObject } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import {
  DURATION,
  EASE,
  OFFSET,
  STAGGER,
  cappedStagger,
  withMotionPreference,
} from "@/lib/motion";

gsap.registerPlugin(SplitText);

/**
 * Unified page intro animation for filterable content pages.
 *
 * Animates three key sections with staggered timing using reveal-style animations:
 * 1. Body text - Line-by-line masked reveal using SplitText
 * 2. Filter buttons - Staggered reveal animation
 * 3. Content cards - Staggered reveal animation
 *
 * Cards and filters rise from OFFSET.y; body lines slide up from behind a mask.
 * Under prefers-reduced-motion everything fades in together (DURATION.hover).
 *
 * @param scope - Container ref for scoping animations
 * @param isPageReady - Gate animations until page transition completes
 * @param selectors - CSS selectors for the three animated sections
 * @param selectors.bodyText - Paragraph/body text to reveal line-by-line
 * @param selectors.filters - Filter buttons container
 * @param selectors.cards - Card elements (use child selector like "> *")
 *
 * @example
 * ```tsx
 * usePageIntroAnimation(pageRef, isPageReady, {
 *   bodyText: "[data-body-text]",
 *   filters: "[data-filters]",
 *   cards: "[data-cards] > *"
 * });
 * ```
 */
export function usePageIntroAnimation(
  scope: RefObject<HTMLElement>,
  isPageReady: boolean,
  selectors: {
    bodyText: string;
    filters: string;
    cards: string;
  }
) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!isPageReady || !root) return;

      const bodyTextElement = root.querySelector<HTMLElement>(selectors.bodyText);
      const filterItems = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll(`${selectors.filters} > *`)
      );
      const cardItems = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll(selectors.cards)
      );

      return withMotionPreference((reduce) => {
        if (reduce) {
          const targets = [bodyTextElement, ...filterItems, ...cardItems].filter(
            Boolean
          ) as HTMLElement[];
          gsap.from(targets, { autoAlpha: 0, duration: DURATION.hover });
          return;
        }

        // Hidden states live in `from`, so content stays visible if JS fails.
        // Cards carry CSS hover transitions on `transform`; a CSS transition on a
        // property GSAP is tweening makes every frame lag, so it is switched off
        // for the entrance, and the inline transform is cleared afterwards so the
        // CSS hover lift works again.
        const blocks = [...cardItems, ...filterItems];
        gsap.set(blocks, { transition: "none" });

        const tl = gsap.timeline({
          defaults: {
            duration: DURATION.reveal,
            ease: EASE.out,
          },
          onComplete: () => {
            gsap.set(blocks, { clearProps: "transition,transform,opacity,visibility" });
          },
        });

        tl.from(
          cardItems,
          {
            autoAlpha: 0,
            y: OFFSET.y,
            stagger: cappedStagger(cardItems.length, STAGGER.items),
          },
          0
        );

        tl.from(
          filterItems,
          {
            autoAlpha: 0,
            y: OFFSET.y,
            stagger: cappedStagger(filterItems.length, STAGGER.words),
          },
          0.1
        );

        let split: SplitText | null = null;
        if (bodyTextElement) {
          split = SplitText.create(bodyTextElement, {
            type: "lines",
            linesClass: "split-line",
            mask: "lines",
          });

          tl.from(
            split.lines,
            {
              yPercent: 100,
              stagger: cappedStagger(split.lines.length, STAGGER.items),
            },
            0.2
          );
        }

        return () => {
          split?.revert();
        };
      });
    },
    { dependencies: [scope, isPageReady], scope }
  );
}
