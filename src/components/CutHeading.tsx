"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CutHeadingProps {
  timecode: string;
  title?: string;
  titleClassName?: string;
  timecodeClassName?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export function CutHeading({
  timecode,
  title,
  titleClassName,
  timecodeClassName,
  align = "left",
  as = "h2",
}: CutHeadingProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !headingRef.current || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { clipPath: "inset(100% 0% 0% 0%)", y: 18 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const HeadingTag = as === "h1" ? "h1" : "h2";

  return (
    <div
      ref={rootRef}
      className={clsx(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center"
      )}
    >
      <p
        className={clsx(
          "font-mono text-[14px] tracking-[0.04em] tabular-tc",
          timecodeClassName ?? "text-[var(--muted)]"
        )}
      >
        {timecode}
      </p>

      {title ? (
        <div className="overflow-hidden">
          <HeadingTag
            ref={headingRef}
            className={clsx(
              "font-display font-bold tracking-[-0.03em] leading-[1.02] text-[clamp(36px,4.4vw,64px)]",
              titleClassName ?? "text-[var(--ink)]"
            )}
          >
            {title}
          </HeadingTag>
        </div>
      ) : null}
    </div>
  );
}
