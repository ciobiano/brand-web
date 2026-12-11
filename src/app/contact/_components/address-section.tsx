"use client";

import "mapbox-gl/dist/mapbox-gl.css";
import Map, { Marker, NavigationControl } from "react-map-gl/mapbox";
import Image from "next/image";
import Badge from "@/soul/primitives/Badge";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { usePageAnimationReady } from "@/soul/primitives/page-transition";
import { useHeadingCharAnimation } from "@/hooks/useHeadingCharAnimation";
import { useTextReveal } from "@/hooks/useTextReveal";
import { mapConfig, logoSize, companyInfo } from "@/data";

gsap.registerPlugin(ScrollTrigger);

const VISUAL_BLOCK_CLASS =
  "w-full max-w-[1220px] aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[709px] overflow-hidden rounded-xl border border-white/10";

export function AddressSection() {
  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const addressRef = useRef<HTMLParagraphElement>(null);
  const addressDescRef = useRef<HTMLParagraphElement>(null);
  const contactIntroRef = useRef<HTMLParagraphElement>(null);
  const contactDetailsRef = useRef<HTMLParagraphElement>(null);
  const isPageReady = usePageAnimationReady();

  useHeadingCharAnimation(headingRef, isPageReady);

  useTextReveal(addressRef, {
    isReady: isPageReady,
    animateOnScroll: true,
  });

  useTextReveal(addressDescRef, {
    isReady: isPageReady,
    animateOnScroll: true,
  });

  useTextReveal(contactIntroRef, {
    isReady: isPageReady,
    animateOnScroll: true,
  });

  useTextReveal(contactDetailsRef, {
    isReady: isPageReady,
    animateOnScroll: true,
  });

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const leftColumn = container.querySelector<HTMLElement>(".address-column");
      const largeChild = container.querySelector<HTMLElement>(".large-child");

      if (!leftColumn || !largeChild) return;

      const section = container.querySelector<HTMLElement>("section");
      if (!section) return;

      // The address column only sits beside the contact column from 1024px up.
      // Below that the columns stack, and a pin without spacing would overlap them.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        // Hold the address column at 25% of the viewport while the contact column
        // scrolls past it. Release it the moment the contact column's bottom lines
        // up with the address column's bottom, so from there both scroll together.
        const PIN_TOP = 0.25;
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

      ScrollTrigger.create({
        trigger: container,
        pin: true,
        pinSpacing: false,
        start: "bottom 40%",
        end: "+=100%",
      });

      // Parallax only the "Hello!" heading. Moving the whole section dragged the
      // pinned address column with it, so it no longer met the contact column
      // at the point where the pin releases.
      const heading = section.firstElementChild as HTMLElement | null;
      if (heading) {
        gsap.to(heading, {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} data-cursor-invert>
      <section className="flex flex-col text-kainé-white bg-kainé-black -mt-16 pt-16">
        <div className="mx-auto w-full pt-16 md:pt-20 lg:pt-24 px-4 sm:px-5 lg:px-6 xl:px-8">
          <h1 ref={headingRef} className="text-display font-medium" style={{ perspective: "1000px" }}>Hello!</h1>
        </div>

        <div className="vertical-section mx-auto flex w-full flex-col lg:flex-row px-4 sm:px-5 lg:px-6 xl:px-8">
          <div className="address-column w-full lg:max-w-md lg:self-start flex flex-col items-start gap-6 py-8 md:py-12">
            <span>
              <Badge
                variant="outline"
                size="sm"
                className="text-kainé-white border-kainé-white"
              >
                Location
              </Badge>
            </span>
            <p ref={addressRef} data-body-text className="text-2xl md:text-3xl font-medium leading-tight tracking-tight">
              Lagos, Nigeria
            </p>
            <p ref={addressDescRef} data-body-text className="max-w-prose text-lg text-white/80">
              I work from Lagos with clients anywhere. Most projects run
              remotely, with calls when they help.
            </p>
          </div>

          <div className="w-full min-w-0 flex flex-col large-child">
            <div className="w-full flex flex-col items-center py-8 md:py-12 lg:pl-6 gap-8 md:gap-12">
              <div className="flex flex-col items-start gap-6 md:gap-8 w-full max-w-md">
                <span>
                  <Badge
                    variant="outline"
                    size="sm"
                    className="text-kainé-white border-kainé-white"
                  >
                    Contact
                  </Badge>
                </span>
                <p ref={contactIntroRef} data-body-text className="text-2xl md:text-3xl leading-tight tracking-tight">
                  Got a project in mind? The fastest way to reach me is email.
                </p>
                <p ref={contactDetailsRef} data-body-text className="text-2xl md:text-3xl tracking-tight flex flex-col gap-4 break-words">
                  <a href={`mailto:${companyInfo.contact.email}`} className="hover:text-kainé-highlight">{companyInfo.contact.email}</a>
                  <a href={`tel:${companyInfo.contact.phone.replace(/\s/g, "")}`} className="hover:text-kainé-highlight">{companyInfo.contact.phone}</a>
                </p>
              </div>

              <div className={VISUAL_BLOCK_CLASS} >
                {mapboxToken ? (
                  <Map
                    mapboxAccessToken={mapboxToken}
                    mapStyle="mapbox://styles/mapbox/dark-v11"
                    initialViewState={{
                      longitude: mapConfig.longitude,
                      latitude: mapConfig.latitude,
                      zoom: mapConfig.zoom,
                    }}
                    style={{ width: "100%", height: "100%" }}
                    attributionControl={false}
                    onLoad={() => ScrollTrigger.refresh()}
                    dragPan={false}
                    scrollZoom={false}
                    boxZoom={false}
                    doubleClickZoom={false}
                    keyboard={false}
                    dragRotate={false}
                    touchZoomRotate={false}
                  >
                    <Marker
                      longitude={mapConfig.longitude}
                      latitude={mapConfig.latitude}
                      anchor="bottom"
                    >
                      {/* Wordmark pin: the site's own type, no image to go missing. */}
                      <div
                        style={{ minWidth: logoSize.width, height: logoSize.height / 2 }}
                        className="flex items-center justify-center rounded-full bg-kainé-black px-4 font-athletics text-lg font-medium lowercase leading-none tracking-tight text-kainé-white shadow-lg"
                      >
                        {companyInfo.shortName}
                      </div>
                    </Marker>
                    <NavigationControl
                      showCompass={false}
                    />
                  </Map>
                ) : (
                  // No Mapbox key configured: show the location as text instead of a developer message.
                  <div className="w-full h-full flex items-center justify-center bg-kainé-charcoal p-6 text-center text-2xl md:text-3xl tracking-tight text-kainé-white">
                  	{companyInfo.address.full}
                  </div>
                )}
              </div>

              <div className={`${VISUAL_BLOCK_CLASS} relative`}>
                <Image
                  src="/images/placeholder1.jpg"
                  alt="Rocky mountain valley with a waterfall"
                  fill
                  onLoad={() => ScrollTrigger.refresh()}
                  className="object-cover rounded-xl"
                  sizes="(min-width: 1280px) 1220px, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
