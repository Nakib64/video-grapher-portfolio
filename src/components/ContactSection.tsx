"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT_DETAILS } from "@/data/reel";
import { BracketAction } from "./BracketAction";
import { CutHeading } from "./CutHeading";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current || !panelRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { scale: 0.96, y: 28 },
        {
          scale: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            end: "top 38%",
            scrub: 0.9,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DETAILS.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_DETAILS.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-transparent py-[80px] md:py-[128px] border-t border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div
          ref={panelRef}
          className="amber-panel bg-[var(--accent)] text-[var(--on-accent)] rounded-[20px] p-7 sm:p-12 md:p-16 will-change-transform"
        >
          <CutHeading
            timecode={CONTACT_DETAILS.timecode}
            title={CONTACT_DETAILS.heading}
            timecodeClassName="text-[var(--on-accent)]"
            titleClassName="font-extrabold text-[var(--on-accent)] text-[clamp(40px,5.5vw,84px)] leading-[0.94] tracking-[-0.035em]"
          />

          <div className="mt-10 md:mt-14 pt-8 border-t border-[rgba(12,12,11,0.22)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              className="font-display font-bold text-[clamp(22px,3.2vw,44px)] leading-[1.1] tracking-[-0.02em] text-[var(--on-accent)] break-all"
            >
              {CONTACT_DETAILS.email}
            </a>

            <div className="shrink-0">
              <BracketAction
                variant="inverted"
                onClick={handleCopy}
                aria-live="polite"
              >
                {copied ? "COPIED" : "COPY EMAIL"}
              </BracketAction>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[rgba(12,12,11,0.22)] flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 font-mono text-[14px] md:text-[15px] tracking-[0.02em] text-[var(--on-accent)]">
            <a href="tel:07700900418" className="hover:underline">
              {CONTACT_DETAILS.phone}
            </a>
            <p>{CONTACT_DETAILS.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
