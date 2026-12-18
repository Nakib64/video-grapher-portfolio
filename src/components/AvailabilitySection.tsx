"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AVAILABILITY_MONTHS } from "@/data/reel";
import { CutHeading } from "./CutHeading";

gsap.registerPlugin(ScrollTrigger);

export function AvailabilitySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".avail-cell",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".avail-grid",
            start: "top 88%",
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
      id="dates"
      className="bg-transparent py-[80px] md:py-[128px] border-t border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <CutHeading
          timecode="01:00:54:00 · Availability"
          title="Availability"
        />

        <div className="avail-grid mt-12 md:mt-16 grid grid-cols-3 md:grid-cols-6 border-t border-l border-[var(--line)]">
          {AVAILABILITY_MONTHS.map((cell) => (
            <div
              key={cell.month}
              className="avail-cell border-r border-b border-[var(--line)] p-3 sm:p-4 md:p-5 flex flex-col justify-between gap-6 min-h-[136px]"
            >
              <div className="flex flex-col gap-3">
                <p className="font-sans font-medium text-[15px] sm:text-[16px] text-[var(--ink)]">
                  {cell.month}
                </p>

                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={clsx(
                      "w-[8px] h-[8px] rounded-full shrink-0",
                      cell.status === "open" && "bg-[var(--accent)]",
                      cell.status === "limited" && "bg-[var(--muted)]",
                      cell.status === "booked" &&
                        "border border-[var(--muted)] bg-transparent"
                    )}
                  />
                  <span
                    className={clsx(
                      "font-mono text-[14px] tracking-[0.04em]",
                      cell.status === "open"
                        ? "text-[var(--accent)]"
                        : "text-[var(--ink)]"
                    )}
                  >
                    {cell.statusLabel}
                  </span>
                </div>
              </div>

              {cell.note ? (
                <p className="font-mono text-[14px] leading-[1.45] tracking-[0.02em] text-[var(--muted)]">
                  {cell.note}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
