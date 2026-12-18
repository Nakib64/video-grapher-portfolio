"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { NAV_LINKS } from "@/data/reel";
import { BracketAction } from "./BracketAction";

function formatLondonTimecode(includeFrames: boolean): string {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const hh = parts.find((p) => p.type === "hour")?.value ?? "00";
  const mm = parts.find((p) => p.type === "minute")?.value ?? "00";
  const ss = parts.find((p) => p.type === "second")?.value ?? "00";

  if (!includeFrames) {
    return `${hh}:${mm}:${ss}`;
  }

  const ff = Math.floor(now.getMilliseconds() / 40)
    .toString()
    .padStart(2, "0");
  return `${hh}:${mm}:${ss}:${ff}`;
}

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [timecode, setTimecode] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const showFrames = !prefersReducedMotion;
    const initialTimer = window.setTimeout(() => {
      setTimecode(formatLondonTimecode(showFrames));
    }, 0);

    const intervalMs = showFrames ? 40 : 1000;
    const id = window.setInterval(() => {
      setTimecode(formatLondonTimecode(showFrames));
    }, intervalMs);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(id);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!menuOpen) {
      window.dispatchEvent(new Event("rafe:lenis-resume"));
      return;
    }
    window.dispatchEvent(new Event("rafe:lenis-pause"));
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.dispatchEvent(new Event("rafe:lenis-resume"));
    };
  }, [menuOpen]);

  const displayTc =
    timecode ?? (prefersReducedMotion ? "00:00:00" : "00:00:00:00");

  return (
    <header className="sticky top-0 z-40 h-[64px] bg-[var(--ground)] border-b border-[var(--line)]">
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-5 md:px-10 gap-4">
        <a
          href="#top"
          className="font-display font-bold text-[18px] tracking-[-0.02em] text-[var(--ink)] whitespace-nowrap"
        >
          RAFE ADEYEMI
        </a>

        <div
          aria-label="Current London timecode"
          className="hidden sm:flex items-center font-mono text-[14px] tracking-[0.04em] text-[var(--accent)] tabular-tc"
        >
          {displayTc}
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[14px] uppercase tracking-[0.04em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <BracketAction
            variant="secondary"
            href="#dates"
            className="text-[14px] pl-2"
          >
            AVAILABLE FROM JANUARY
          </BracketAction>
        </nav>

        <div className="flex md:hidden items-center">
          <BracketAction
            variant="secondary"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            className="text-[14px]"
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </BracketAction>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-panel"
          className="fixed inset-x-0 top-[64px] bottom-0 z-50 bg-[var(--ground)] border-t border-[var(--line)] px-5 py-10 flex flex-col justify-between md:hidden"
        >
          <div className="flex flex-col gap-6">
            <p className="font-mono text-[14px] tracking-[0.04em] text-[var(--accent)] tabular-tc">
              {displayTc} · SOHO LDN
            </p>
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-5"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display font-bold text-[36px] leading-[1.08] tracking-[-0.03em] text-[var(--ink)] hover:text-[var(--accent)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 border-t border-[var(--line)] flex flex-col items-start gap-4">
            <BracketAction
              variant="primary"
              href="#dates"
              onClick={() => setMenuOpen(false)}
            >
              AVAILABLE FROM JANUARY
            </BracketAction>
          </div>
        </div>
      ) : null}
    </header>
  );
}
