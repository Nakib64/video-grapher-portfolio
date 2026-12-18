"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CASE_STUDY } from "@/data/reel";
import { CutHeading } from "./CutHeading";

gsap.registerPlugin(ScrollTrigger);

export function CaseStudySection() {
  const finalPct = (CASE_STUDY.finalSeconds / CASE_STUDY.rushesSeconds) * 100;
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const rushesBarRef = useRef<HTMLDivElement>(null);
  const finalBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.07 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        [rushesBarRef.current, finalBarRef.current],
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.16,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: rushesBarRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="the-cut"
      className="bg-[var(--surface)] py-[80px] md:py-[128px] border-y border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <CutHeading timecode={CASE_STUDY.timecode} />

        <div className="mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Large Still with gentle optical push-in */}
          <div className="lg:col-span-7">
            <div className="relative aspect-video w-full bg-[#000000] border border-[var(--line)] overflow-hidden">
              <Image
                ref={imgRef}
                src={CASE_STUDY.still}
                alt={CASE_STUDY.alt}
                fill
                unoptimized
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover rounded-none will-change-transform"
              />
            </div>
          </div>

          {/* Right: Title, True Proportion Amber Bars, and Copy */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.04] text-[clamp(36px,4.4vw,64px)] text-[var(--ink)]">
              {CASE_STUDY.title}
            </h2>

            {/* True Proportion Amber Bars */}
            <div className="flex flex-col gap-5 py-6 border-y border-[var(--line)]">
              <div className="flex flex-col gap-2">
                <div className="font-mono text-[14px] tracking-[0.04em] text-[var(--ink)] tabular-tc">
                  {CASE_STUDY.rushesLabel}
                </div>
                <div className="w-full h-[12px] bg-[var(--ground)] border border-[var(--line)] overflow-hidden">
                  <div
                    ref={rushesBarRef}
                    className="h-full w-full bg-[var(--accent)]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="font-mono text-[14px] tracking-[0.04em] text-[var(--ink)] tabular-tc">
                  {CASE_STUDY.finalLabel}
                </div>
                <div className="w-full h-[12px] bg-[var(--ground)] border border-[var(--line)] overflow-hidden">
                  <div
                    ref={finalBarRef}
                    style={{ width: `${finalPct}%` }}
                    className="h-full min-w-[3px] bg-[var(--accent)]"
                  />
                </div>
              </div>
            </div>

            {/* Three Short Paragraphs */}
            <div className="flex flex-col gap-4 font-sans text-[16px] leading-[1.6] text-[var(--ink)]">
              {CASE_STUDY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
