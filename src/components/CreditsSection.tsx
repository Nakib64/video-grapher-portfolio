"use client";

import { CREDITS_ROWS } from "@/data/reel";
import { CutHeading } from "./CutHeading";

export function CreditsSection() {
  return (
    <section
      id="about"
      className="bg-transparent py-[80px] md:py-[128px] border-t border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <CutHeading
          timecode="01:00:08:00 · About"
          title="About the videographer"
          align="center"
        />

        <div className="mx-auto mt-10 md:mt-12 max-w-[740px] text-center flex flex-col gap-4 font-sans text-[16px] md:text-[18px] leading-[1.65] text-[var(--ink)]">
          <p>
            Rafe Adeyemi is a London based film editor and colourist cutting
            commercials, music videos and short films from a private room on
            Dean Street in Soho.
          </p>
          <p className="text-[var(--muted)]">
            Every project moves from offline assembly through conform and
            DaVinci Resolve finishing under one roof, built around pacing,
            natural performance and restraint.
          </p>
        </div>

        <dl className="mx-auto mt-14 md:mt-16 pt-12 border-t border-[var(--line)] max-w-[820px] flex flex-col gap-7 md:gap-8">
          {CREDITS_ROWS.map((row) => (
            <div
              key={row.role}
              className="grid grid-cols-1 sm:grid-cols-[200px_1fr] items-baseline gap-2 sm:gap-8"
            >
              <dt className="font-mono text-[14px] uppercase tracking-[0.04em] text-[var(--muted)] sm:text-right">
                {row.role}
              </dt>
              <dd className="font-sans font-medium text-[18px] leading-[1.7] text-[var(--ink)] text-left">
                {row.names}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
