"use client";

import Badge from "@/soul/primitives/Badge";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useTextReveal } from "@/hooks/useTextReveal";
import { InquiryForm } from "./form";

gsap.registerPlugin(ScrollTrigger);

export function OutroSection() {
  const outroRef = useRef<HTMLElement>(null);
  const formIntroRef = useRef<HTMLParagraphElement>(null);
  const emailBriefingRef = useRef<HTMLParagraphElement>(null);
  const closingRef = useRef<HTMLParagraphElement>(null);

  useTextReveal(formIntroRef, {
    isReady: true,
    animateOnScroll: true,
  });

  useTextReveal(emailBriefingRef, {
    isReady: true,
    animateOnScroll: true,
  });

  useTextReveal(closingRef, {
    isReady: true,
    animateOnScroll: true,
  });

  useGSAP(
    () => {
      const outro = outroRef.current;
      if (!outro) return;
      
      const leftColumn = outro.querySelector<HTMLElement>(".request");
      const largeChild = outro.querySelector<HTMLElement>(".large-child");


      if (!leftColumn || !largeChild) return;


      // Side-by-side columns only from 1024px; below that they stack and the
      // spacing-less pin would overlap the form.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        // Hold the request column at 20% of the viewport while the form scrolls
        // past it; release it when their bottoms line up so both scroll together.
        const PIN_TOP = 0.2;
        // Both columns start at the top of the same row. While this column is
        // held, the other scrolls past it 1px per 1px, so holding it for exactly
        // (other column height - this column height) makes their bottoms meet at
        // the release point. offsetHeight is layout height: scroll, transforms and
        // the pin itself don't change it.
        ScrollTrigger.create({
          trigger: leftColumn,
          pin: true,
          pinSpacing: false,
          start: `top ${PIN_TOP * 100}%`,
          end: () => `+=${Math.max(0, largeChild.offsetHeight - leftColumn.offsetHeight)}`,
          invalidateOnRefresh: true,
        });

        // Re-measure only if a column's height really changes after load (late
        // fonts or images), debounced so it never fires repeatedly mid-scroll.
        let timer = 0;
        let last = [leftColumn.offsetHeight, largeChild.offsetHeight];
        const ro = new ResizeObserver(() => {
          const now = [leftColumn.offsetHeight, largeChild.offsetHeight];
          if (Math.abs(now[0] - last[0]) < 2 && Math.abs(now[1] - last[1]) < 2) return;
          last = now;
          window.clearTimeout(timer);
          timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
        });
        ro.observe(leftColumn);
        ro.observe(largeChild);
        return () => {
          window.clearTimeout(timer);
          ro.disconnect();
        };
      });

      // The panel is laid out full width and revealed from the gutter to the
      // screen edges with clip-path. Animating its margins instead re-wrapped all
      // the text inside on every frame of scroll, which read as jitter.
      const inset = () =>
        parseFloat(getComputedStyle(outro).getPropertyValue("--panel-inset")) || 0;
      gsap.fromTo(
        outro,
        { clipPath: () => `inset(0px ${inset()}px 0px ${inset()}px round 12px 12px 0px 0px)` },
        {
          clipPath: "inset(0px 0px 0px 0px round 12px 12px 0px 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: outro,
            start: "top 100%",
            end: "center 100%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      );
    },
    { scope: outroRef, dependencies: [] } 
  );

  return (
    <section
      ref={outroRef}
      // --panel-inset is the page gutter: the clip starts there and opens to full width.
      className="relative mt-12 md:mt-16 xl:mt-20 [--panel-inset:16px] sm:[--panel-inset:20px] lg:[--panel-inset:24px] xl:[--panel-inset:32px] [clip-path:inset(0px_var(--panel-inset)_0px_var(--panel-inset)_round_12px_12px_0px_0px)] bg-white text-kainé-black overflow-hidden"
    >
      <div className="overflow-hidden px-8 sm:px-10 lg:px-12 xl:px-16 py-12 md:py-16 xl:py-20">
        <div className="vertical-section mx-auto">
          <div className="grid grid-cols-1 gap-8 md:gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start gap-6 md:gap-8 text-xl md:text-2xl request lg:self-start">
              <Badge variant="outline" size="sm">
                Request a project
              </Badge>
              <h2 className="text-4xl md:text-5xl font-medium leading-[1.08] tracking-tight">Hello!</h2>

              <p ref={formIntroRef} data-body-text className="max-w-prose text-kainé-ink-muted">
                Contact form? Yes—this makes it easier for all of us. It makes
                your inquiry more concrete and gives us the first important
                reference points for your project.
              </p>
              <p ref={emailBriefingRef} data-body-text className="max-w-prose text-kainé-ink-muted">
                For more extensive inquiries you can also send us an{" "}
                <a href="#" className="underline">
                  email
                </a>
                . We&apos;ll also gladly provide our{" "}
                <a href="#" className="underline">
                  agency briefing checklist
                </a>
                . It helps you prepare for our initial conversation and to write
                a thoughtful brief, because good briefs are the foundation for
                good results.
              </p>
              <p ref={closingRef} data-body-text className="max-w-prose text-kainé-ink-muted">
                Either way, we&apos;re excited about your project and look forward to
                hearing more.
              </p>
            </div>

            <div className="large-child min-w-0">
              <InquiryForm />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-8 -translate-y-1/2 rounded-t-2xl bg-white" />
    </section>
  );
}
