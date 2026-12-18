"use client";

import { A1_AUDIO_CLIPS, FOOTER_DATA, REEL_CLIPS, V2_TITLE_CLIPS } from "@/data/reel";

export function Footer() {
  return (
    <footer className="bg-transparent pt-4 pb-14">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Closed Timeline Strip */}
        <div
          aria-hidden="true"
          className="h-[52px] border border-[var(--line)] bg-[var(--ground)] flex relative overflow-hidden"
        >
          <div className="w-[44px] shrink-0 border-r border-[var(--line)] flex flex-col justify-center items-center font-mono text-[14px] text-[var(--muted)]">
            OUT
          </div>
          <div className="flex-1 relative h-full">
            {/* V2 */}
            <div className="relative h-[14px] border-b border-[var(--line)]">
              {V2_TITLE_CLIPS.map((tc) => (
                <div
                  key={tc.id}
                  style={{
                    left: `${tc.startPct}%`,
                    width: `${tc.endPct - tc.startPct}%`,
                  }}
                  className="absolute top-[2px] bottom-[2px] rounded-[4px] bg-[var(--clip-v)]"
                />
              ))}
            </div>
            {/* V1 */}
            <div className="relative h-[22px] border-b border-[var(--line)]">
              {REEL_CLIPS.map((clip) => (
                <div
                  key={clip.id}
                  style={{
                    left: `${clip.startPct}%`,
                    width: `${clip.endPct - clip.startPct}%`,
                  }}
                  className="absolute top-[3px] bottom-[3px] rounded-[4px] bg-[var(--clip-v)]"
                />
              ))}
            </div>
            {/* A1 */}
            <div className="relative h-[16px]">
              {A1_AUDIO_CLIPS.map((ac) => (
                <div
                  key={ac.id}
                  style={{
                    left: `${ac.startPct}%`,
                    width: `${ac.endPct - ac.startPct}%`,
                  }}
                  className="absolute top-[2px] bottom-[2px] rounded-[4px] bg-[var(--clip-a)]"
                />
              ))}
            </div>
            {/* Closed Playhead parked at end of reel */}
            <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-[var(--accent)]" />
          </div>
        </div>

        {/* Footer Meta Row */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[14px] tracking-[0.04em]">
          <p className="text-[var(--accent)]">{FOOTER_DATA.endLabel}</p>

          <nav aria-label="External links" className="flex items-center gap-6">
            {FOOTER_DATA.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-[var(--muted)]">{FOOTER_DATA.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
