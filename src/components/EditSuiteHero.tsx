"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import gsap from "gsap";
import {
  A1_AUDIO_CLIPS,
  REEL_CLIPS,
  V2_TITLE_CLIPS,
  type ReelClip,
} from "@/data/reel";
import { BracketAction } from "./BracketAction";
import { WebGLProgramMonitor } from "./WebGLProgramMonitor";

const TOTAL_TIMELINE_SECONDS = 18 * 60 + 38; // 01:00:00:00 -> 01:18:38:00

function formatScrubTimecode(pct: number, includeFrames: boolean): string {
  const clamped = Math.max(0, Math.min(100, pct));
  const totalSec = (clamped / 100) * TOTAL_TIMELINE_SECONDS;
  const wholeSec = Math.floor(totalSec);
  const mins = Math.floor(wholeSec / 60);
  const secs = wholeSec % 60;
  const frames = Math.floor((totalSec - wholeSec) * 25);

  const mm = mins.toString().padStart(2, "0");
  const ss = secs.toString().padStart(2, "0");
  if (!includeFrames) {
    return `01:${mm}:${ss}:00`;
  }
  const ff = frames.toString().padStart(2, "0");
  return `01:${mm}:${ss}:${ff}`;
}

function getClipForPct(pct: number): number {
  const idx = REEL_CLIPS.findIndex(
    (clip) => pct >= clip.startPct && pct <= clip.endPct
  );
  if (idx !== -1) return idx;
  let bestIdx = 0;
  let bestDist = Infinity;
  REEL_CLIPS.forEach((clip, i) => {
    const center = (clip.startPct + clip.endPct) / 2;
    const dist = Math.abs(pct - center);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  });
  return bestIdx;
}

function getClipCenter(clip: ReelClip): number {
  return (clip.startPct + clip.endPct) / 2;
}

export function EditSuiteHero() {
  const prefersReducedMotion = useReducedMotion();
  const initialPct = getClipCenter(REEL_CLIPS[0]);

  const [playheadPct, setPlayheadPct] = useState<number>(
    prefersReducedMotion ? initialPct : 0
  );
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [useSmoothEase, setUseSmoothEase] = useState(!prefersReducedMotion);
  const [loadDurationMs, setLoadDurationMs] = useState<number>(1200);

  const sectionRef = useRef<HTMLElement>(null);
  const nameLine1Ref = useRef<HTMLSpanElement>(null);
  const nameLine2Ref = useRef<HTMLSpanElement>(null);
  const monitorGateRef = useRef<HTMLDivElement>(null);
  const timelineStripRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const mobileTrackWidth = 1140;

  // GSAP Entrance Choreography: split display title + cinema shutter open
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        [nameLine1Ref.current, nameLine2Ref.current],
        { yPercent: 105 },
        { yPercent: 0, duration: 0.9, stagger: 0.08 }
      )
        .fromTo(
          monitorGateRef.current,
          { clipPath: "inset(14% 0% 14% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.85,
            ease: "power3.inOut",
          },
          0.12
        )
        .fromTo(
          timelineStripRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          0.35
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // On load: slide playhead from 0 to the first clip over 1.2s with cubic-bezier(.22,1,.36,1)
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      if (prefersReducedMotion) {
        setUseSmoothEase(false);
        setPlayheadPct(initialPct);
      } else {
        setLoadDurationMs(1200);
        setUseSmoothEase(true);
        setPlayheadPct(initialPct);
      }

      const mobileEl = mobileScrollRef.current;
      if (mobileEl) {
        mobileEl.scrollLeft = (initialPct / 100) * mobileTrackWidth;
      }
    });

    return () => window.cancelAnimationFrame(raf);
  }, [initialPct, prefersReducedMotion]);

  // Listen for external "load clip in monitor" events
  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{ clipId: string }>;
      const idx = REEL_CLIPS.findIndex((c) => c.id === custom.detail.clipId);
      if (idx === -1) return;
      const target = getClipCenter(REEL_CLIPS[idx]);
      setLoadDurationMs(260);
      setUseSmoothEase(!prefersReducedMotion);
      setPlayheadPct(target);
      if (mobileScrollRef.current) {
        mobileScrollRef.current.scrollLeft = (target / 100) * mobileTrackWidth;
      }
    };
    window.addEventListener("rafe:select-clip", handler);
    return () => window.removeEventListener("rafe:select-clip", handler);
  }, [prefersReducedMotion]);

  const activeClipIndex = useMemo(
    () => getClipForPct(playheadPct),
    [playheadPct]
  );
  const activeClip = REEL_CLIPS[activeClipIndex] ?? REEL_CLIPS[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = desktopTrackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, rawPct));
    setUseSmoothEase(false);
    setPlayheadPct(clamped);
  }, []);

  const jumpToClip = useCallback(
    (nextIndex: number) => {
      const clampedIdx = Math.max(
        0,
        Math.min(REEL_CLIPS.length - 1, nextIndex)
      );
      const target = getClipCenter(REEL_CLIPS[clampedIdx]);
      setLoadDurationMs(240);
      setUseSmoothEase(!prefersReducedMotion);
      setPlayheadPct(target);
      if (mobileScrollRef.current) {
        mobileScrollRef.current.scrollLeft = (target / 100) * mobileTrackWidth;
      }
    },
    [prefersReducedMotion]
  );

  const handleTimelineKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      jumpToClip(activeClipIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      jumpToClip(activeClipIndex - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      jumpToClip(0);
    } else if (e.key === "End") {
      e.preventDefault();
      jumpToClip(REEL_CLIPS.length - 1);
    }
  };

  const handleMobileScroll = () => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const pct = Math.max(
      0,
      Math.min(100, (el.scrollLeft / mobileTrackWidth) * 100)
    );
    setUseSmoothEase(false);
    setPlayheadPct(pct);
  };

  const openActiveInScreeningRoom = () => {
    window.dispatchEvent(
      new CustomEvent("rafe:open-screening", {
        detail: { clipId: activeClip.id },
      })
    );
  };

  const monitorTimecode =
    playheadPct <= 0.1
      ? "01:00:00:00"
      : formatScrubTimecode(playheadPct, !prefersReducedMotion);

  const renderTrackContents = (isMobile: boolean) => (
    <>
      {/* V2 Track: two short title clips */}
      <div className="relative h-[28px] border-b border-[var(--line)]">
        {V2_TITLE_CLIPS.map((tc) => (
          <div
            key={tc.id}
            style={{
              left: `${tc.startPct}%`,
              width: `${tc.endPct - tc.startPct}%`,
            }}
            className="absolute top-[3px] bottom-[3px] rounded-[4px] bg-[var(--clip-v)] border border-[var(--line)] px-2 flex items-center overflow-hidden"
          >
            <span className="font-mono text-[14px] leading-none text-[var(--ink)] truncate">
              {tc.label}
            </span>
          </div>
        ))}
      </div>

      {/* V1 Track: six rounded clips */}
      <div className="relative h-[52px] border-b border-[var(--line)]">
        {REEL_CLIPS.map((clip, idx) => {
          const isActive = idx === activeClipIndex;
          return (
            <button
              key={clip.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                jumpToClip(idx);
              }}
              style={{
                left: `${clip.startPct}%`,
                width: `${clip.endPct - clip.startPct}%`,
              }}
              aria-label={`Jump to ${clip.title}`}
              className={`absolute top-[4px] bottom-[4px] rounded-[4px] bg-[var(--clip-v)] px-2.5 flex items-center justify-between text-left cursor-pointer transition-colors ${
                isActive
                  ? "ring-1 ring-inset ring-[var(--accent)]"
                  : "border border-[var(--line)] hover:border-[var(--accent)]"
              }`}
            >
              <span className="font-sans font-medium text-[14px] leading-none text-[var(--ink)] truncate">
                {clip.title}
              </span>
              {isMobile ? (
                <span className="font-mono text-[14px] leading-none text-[var(--muted)] ml-2 shrink-0">
                  {clip.runtime}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* A1 Track: two long music clips with drawn SVG waveform */}
      <div className="relative h-[40px]">
        {A1_AUDIO_CLIPS.map((ac) => (
          <div
            key={ac.id}
            style={{
              left: `${ac.startPct}%`,
              width: `${ac.endPct - ac.startPct}%`,
            }}
            className="absolute top-[4px] bottom-[4px] rounded-[4px] bg-[var(--clip-a)] border border-[var(--line)] px-2 flex items-center overflow-hidden"
          >
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${ac.peaks.length * 10} 24`}
              preserveAspectRatio="none"
              className="h-[22px] w-full"
            >
              {ac.peaks.map((amp, pIdx) => {
                const barH = Math.max(3, Math.round(amp * 20));
                const y = (24 - barH) / 2;
                return (
                  <rect
                    key={pIdx}
                    x={pIdx * 10 + 2}
                    y={y}
                    width={4}
                    height={barH}
                    fill="#EEEBE5"
                    fillOpacity={0.58}
                  />
                );
              })}
            </svg>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="bg-transparent pt-8 pb-20 md:pt-10 md:pb-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Display Name */}
        <h1 className="font-display font-extrabold uppercase text-[var(--ink)] text-[clamp(38px,11.6vw,84px)] md:text-[clamp(64px,11.2vw,164px)] leading-[0.86] tracking-[-0.04em] select-none">
          <span className="block overflow-hidden">
            <span ref={nameLine1Ref} className="block">
              RAFE
            </span>
          </span>
          <span className="block overflow-hidden">
            <span ref={nameLine2Ref} className="block">
              ADEYEMI
            </span>
          </span>
        </h1>

        {/* Program Monitor Meta Row */}
        <div className="mt-8 md:mt-10 flex items-center justify-between font-mono text-[14px] tracking-[0.04em] tabular-tc">
          <span className="text-[var(--ink)]">REEL 2026</span>
          <span className="text-[var(--accent)]">{monitorTimecode}</span>
        </div>

        {/* Letterboxed 2.39:1 Program Monitor (Three.js WebGL + <img> fallback) */}
        <div
          ref={monitorGateRef}
          className="mt-2 relative w-full aspect-[2.39/1] bg-[#000000] border border-[var(--line)] overflow-hidden"
        >
          <WebGLProgramMonitor
            clips={REEL_CLIPS}
            activeClipIndex={activeClipIndex}
          />
          {REEL_CLIPS.map((clip, idx) => (
            <Image
              key={clip.id}
              src={clip.stillPrimary}
              alt={clip.altPrimary}
              fill
              unoptimized
              loading="eager"
              sizes="(max-width: 768px) 100vw, 1320px"
              priority
              className={
                idx === activeClipIndex
                  ? "block object-cover rounded-none"
                  : "hidden"
              }
            />
          ))}
        </div>

        {/* Signature 120px Timeline */}
        <div
          ref={timelineStripRef}
          className="mt-3 h-[120px] border border-[var(--line)] bg-[var(--ground)] flex relative"
        >
          {/* Track Labels Column */}
          <div
            aria-hidden="true"
            className="w-[44px] shrink-0 border-r border-[var(--line)] flex flex-col select-none bg-[var(--ground)] z-10"
          >
            <div className="h-[28px] border-b border-[var(--line)] flex items-center justify-center font-mono text-[14px] text-[var(--muted)]">
              V2
            </div>
            <div className="h-[52px] border-b border-[var(--line)] flex items-center justify-center font-mono text-[14px] text-[var(--muted)]">
              V1
            </div>
            <div className="h-[40px] flex items-center justify-center font-mono text-[14px] text-[var(--muted)]">
              A1
            </div>
          </div>

          {/* Desktop Interactive Scrubbing Timeline */}
          <div
            ref={desktopTrackRef}
            tabIndex={0}
            role="slider"
            aria-label="Timeline scrubber. Move pointer, drag, or use left and right arrow keys to cut between clips."
            aria-valuemin={1}
            aria-valuemax={REEL_CLIPS.length}
            aria-valuenow={activeClipIndex + 1}
            aria-valuetext={`${activeClip.title}, ${activeClip.client}`}
            onKeyDown={handleTimelineKeyDown}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse" || isScrubbing) {
                updateFromClientX(e.clientX);
              }
            }}
            onPointerDown={(e) => {
              setIsScrubbing(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerUp={(e) => {
              setIsScrubbing(false);
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
            className="hidden md:block flex-1 relative h-full cursor-ew-resize select-none"
          >
            {renderTrackContents(false)}

            {/* Amber Playhead */}
            <div
              aria-hidden="true"
              style={{
                left: `${playheadPct}%`,
                transitionProperty: useSmoothEase ? "left" : "none",
                transitionDuration: useSmoothEase ? `${loadDurationMs}ms` : "0ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] -translate-x-1/2 bg-[var(--accent)]"
            >
              <span
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 55%, 50% 100%, 0 55%)",
                }}
                className="block w-[12px] h-[11px] -translate-x-[5px] bg-[var(--accent)]"
              />
            </div>
          </div>

          {/* Mobile Sideways-Scrollable Timeline with Center-Locked Playhead */}
          <div className="block md:hidden flex-1 relative h-full overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 bottom-0 z-20 w-[2px] -translate-x-1/2 bg-[var(--accent)]"
            >
              <span
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 55%, 50% 100%, 0 55%)",
                }}
                className="block w-[12px] h-[11px] -translate-x-[5px] bg-[var(--accent)]"
              />
            </div>

            <div
              ref={mobileScrollRef}
              onScroll={handleMobileScroll}
              aria-label="Timeline scrubber. Scroll horizontally to scrub clips."
              className="timeline-scroll-area h-full w-full overflow-x-auto overflow-y-hidden flex items-stretch"
            >
              <div aria-hidden="true" className="w-1/2 shrink-0 h-full" />
              <div
                style={{ width: `${mobileTrackWidth}px` }}
                className="relative h-full shrink-0"
              >
                {renderTrackContents(true)}
              </div>
              <div aria-hidden="true" className="w-1/2 shrink-0 h-full" />
            </div>
          </div>
        </div>

        {/* Live Caption Under Timeline + Screening Room Trigger */}
        <div className="mt-4 pt-4 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display font-semibold text-[18px] text-[var(--ink)]">
              {activeClip.title}
            </span>
            <span className="font-mono text-[14px] text-[var(--muted)] tracking-[0.04em] tabular-tc">
              {activeClip.client} · {activeClip.director} · {activeClip.runtime}
            </span>
          </p>

          <div className="flex items-center gap-5">
            <p className="hidden lg:block font-mono text-[14px] text-[var(--muted)] tracking-[0.04em]">
              Scrub strip or use arrow keys
            </p>
            <BracketAction
              variant="secondary"
              onClick={openActiveInScreeningRoom}
              className="text-[14px]"
            >
              SCREEN CUT
            </BracketAction>
          </div>
        </div>

        {/* Intro Copy + Primary/Secondary Bracket Actions */}
        <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-sans text-[16px] leading-[1.6] text-[var(--ink)] max-w-[46ch]">
            Editor. Commercials, music videos and short films, cut in Soho.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <BracketAction variant="primary" href="#work">
              WATCH THE CUTS
            </BracketAction>
            <BracketAction variant="secondary" href="#dates">
              CHECK DATES
            </BracketAction>
          </div>
        </div>
      </div>
    </section>
  );
}
