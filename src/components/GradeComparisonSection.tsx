"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { GRADE_COMPARISON } from "@/data/reel";
import { CutHeading } from "./CutHeading";

export function GradeComparisonSection() {
  const [splitPct, setSplitPct] = useState<number>(50);
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(0, Math.min(100, raw)));
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplitPct((prev) => Math.max(0, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplitPct((prev) => Math.min(100, prev + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSplitPct(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setSplitPct(100);
    }
  };

  return (
    <section
      id="grade"
      className="bg-transparent py-[80px] md:py-[128px]"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="flex flex-col gap-4 max-w-[56ch]">
          <CutHeading
            timecode={GRADE_COMPARISON.timecode}
            title={GRADE_COMPARISON.title}
          />
          <p className="font-sans text-[16px] leading-[1.6] text-[var(--muted)]">
            {GRADE_COMPARISON.subtitle}
          </p>
        </div>

        <div className="mt-10 md:mt-14">
          <div
            ref={frameRef}
            onPointerDown={(e) => {
              setIsDragging(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (isDragging) {
                updateFromClientX(e.clientX);
              }
            }}
            onPointerUp={(e) => {
              setIsDragging(false);
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
            className="relative w-full aspect-[2.39/1] bg-[#000000] border border-[var(--line)] overflow-hidden cursor-ew-resize select-none touch-none"
          >
            {/* Finished Grade (Right side base layer) */}
            <Image
              src={GRADE_COMPARISON.gradeImage}
              alt={GRADE_COMPARISON.alt}
              fill
              unoptimized
              loading="eager"
              sizes="(max-width: 768px) 100vw, 1320px"
              draggable={false}
              className="object-cover object-[50%_22%] rounded-none pointer-events-none"
            />

            {/* Flat Log Still (Left side clipped layer) */}
            <div
              aria-hidden="true"
              style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              className="absolute inset-0 pointer-events-none"
            >
              <Image
                src={GRADE_COMPARISON.logImage}
                alt=""
                fill
                unoptimized
                loading="eager"
                sizes="(max-width: 768px) 100vw, 1320px"
                draggable={false}
                className="object-cover object-[50%_22%] rounded-none pointer-events-none"
              />
            </div>

            {/* Draggable & Keyboard-Accessible Vertical Grade Handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Grade comparison slider. Use left and right arrow keys to compare flat log and graded image."
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(splitPct)}
              aria-valuetext={`${Math.round(splitPct)} percent log still visible`}
              onKeyDown={handleKeyDown}
              style={{ left: `${splitPct}%` }}
              className="absolute top-0 bottom-0 z-20 w-[2px] -translate-x-1/2 bg-[var(--accent)] cursor-ew-resize"
            >
              <span className="absolute top-4 left-1/2 -translate-x-1/2 bg-[var(--accent)] text-[var(--on-accent)] font-mono font-medium text-[14px] tracking-[0.04em] uppercase px-2.5 py-1 whitespace-nowrap rounded-none select-none">
                GRADE
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[14px] tracking-[0.04em] text-[var(--muted)] tabular-tc">
            <span>ARRI LOG C</span>
            <span>REC 709 GRADE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
