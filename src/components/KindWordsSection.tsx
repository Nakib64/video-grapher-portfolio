"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KIND_WORDS } from "@/data/reel";
import { CutHeading } from "./CutHeading";

gsap.registerPlugin(ScrollTrigger);

export function KindWordsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const figureRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current || !figureRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        figureRef.current,
        { opacity: 0.2, y: 24 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            end: "center 58%",
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="kind-words"
      className="bg-transparent py-[80px] md:py-[128px] border-t border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10 text-center">
        <CutHeading timecode={KIND_WORDS.timecode} align="center" />

        <figure
          ref={figureRef}
          className="mx-auto mt-10 md:mt-14 max-w-[960px] flex flex-col items-center gap-8"
        >
          <blockquote className="font-display font-semibold text-[clamp(28px,3.4vw,48px)] leading-[1.18] tracking-[-0.025em] text-[var(--ink)]">
            {KIND_WORDS.quote}
          </blockquote>
          <figcaption className="font-mono text-[14px] tracking-[0.04em] text-[var(--accent)] uppercase">
            {KIND_WORDS.attribution}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
