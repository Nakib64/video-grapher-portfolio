"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { REEL_CLIPS, type ReelClip } from "@/data/reel";
import { CutHeading } from "./CutHeading";

gsap.registerPlugin(ScrollTrigger);

const MAX_RUNTIME_SECONDS = 680; // Margate in March (11:20)

function WorkCard({ clip }: { clip: ReelClip }) {
  const [showSecondStill, setShowSecondStill] = useState(false);

  const barPct = Math.max(
    5,
    Math.round((clip.runtimeSeconds / MAX_RUNTIME_SECONDS) * 1000) / 10
  );

  const handleOpenScreeningRoom = () => {
    window.dispatchEvent(
      new CustomEvent("rafe:select-clip", { detail: { clipId: clip.id } })
    );
    window.dispatchEvent(
      new CustomEvent("rafe:open-screening", { detail: { clipId: clip.id } })
    );
  };

  const hasPreviewVideo = Boolean(clip.video?.previewMp4Url);

  return (
    <article
      data-span={clip.gridSpan}
      className={clsx(
        "work-card flex flex-col gap-4 group",
        clip.gridClassName
      )}
      onMouseEnter={() => setShowSecondStill(true)}
      onMouseLeave={() => setShowSecondStill(false)}
    >
      <button
        type="button"
        onClick={handleOpenScreeningRoom}
        onFocus={() => setShowSecondStill(true)}
        onBlur={() => setShowSecondStill(false)}
        aria-label={`${clip.title} by ${clip.director}. Open in screening room.`}
        className="work-frame block w-full aspect-video bg-[#000000] border border-[var(--line)] overflow-hidden relative text-left cursor-pointer rounded-none"
      >
        <Image
          src={clip.stillPrimary}
          alt={clip.altPrimary}
          fill
          unoptimized
          loading="eager"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 760px"
          className={
            showSecondStill ? "hidden" : "block object-cover rounded-none"
          }
        />
        {hasPreviewVideo && showSecondStill ? (
          <video
            src={clip.video!.previewMp4Url}
            poster={clip.stillSecondary}
            autoPlay
            muted
            loop
            playsInline
            className="block h-full w-full object-cover rounded-none"
          />
        ) : (
          <Image
            src={clip.stillSecondary}
            alt={clip.altSecondary}
            fill
            unoptimized
            loading="eager"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 760px"
            className={
              showSecondStill ? "block object-cover rounded-none" : "hidden"
            }
          />
        )}
      </button>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display font-semibold text-[24px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
            <button
              type="button"
              onClick={handleOpenScreeningRoom}
              className="text-left hover:text-[var(--accent)] transition-colors duration-150 cursor-pointer"
            >
              {clip.title}
            </button>
          </h3>
          <span className="font-mono text-[14px] text-[var(--accent)] tabular-tc shrink-0">
            {clip.runtime}
          </span>
        </div>

        <p className="font-mono text-[14px] tracking-[0.04em] text-[var(--muted)] tabular-tc">
          {clip.client} · {clip.director} · {clip.runtime} · {clip.year}
        </p>

        {/* Thin in and out bar representing runtime */}
        <div
          aria-hidden="true"
          className="mt-1 flex items-center gap-2 font-mono text-[14px] text-[var(--muted)]"
        >
          <span>[</span>
          <div className="relative flex-1 h-[3px] bg-[var(--line)]">
            <div
              style={{ width: `${barPct}%` }}
              className="absolute left-0 top-0 bottom-0 bg-[var(--accent)]"
            />
          </div>
          <span>]</span>
        </div>
      </div>
    </article>
  );
}

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Crisp shutter clip reveal on each frame
      gsap.utils.toArray<HTMLElement>(".work-frame").forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frame,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // Desktop staggered parallax depth between 7-col and 5-col cards
      mm.add("(min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
          const isLarge = card.dataset.span === "large";
          gsap.fromTo(
            card,
            { y: isLarge ? 18 : -16 },
            {
              y: isLarge ? -18 : 16,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="bg-transparent py-[80px] md:py-[128px] border-t border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <CutHeading
          timecode="01:00:12:00 · Selected work"
          title="Selected work"
        />

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 md:gap-y-24 items-start">
          {REEL_CLIPS.map((clip) => (
            <WorkCard key={clip.id} clip={clip} />
          ))}
        </div>
      </div>
    </section>
  );
}
