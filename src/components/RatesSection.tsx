"use client";

import { RATES_ROWS } from "@/data/reel";
import { CutHeading } from "./CutHeading";

export function RatesSection() {
  return (
    <section
      id="rates"
      className="bg-transparent py-[80px] md:py-[128px] border-t border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <CutHeading timecode="01:00:42:00 · Rates" title="Rates" />

        {/* Desktop Hairline Table */}
        <div className="mt-12 md:mt-16 hidden md:block">
          <table className="w-full border-collapse border-t border-[var(--line)] text-left">
            <caption className="sr-only">
              Editing and grading day rates for Rafe Adeyemi
            </caption>
            <thead>
              <tr className="border-b border-[var(--line)]">
                <th
                  scope="col"
                  className="py-4 pr-6 font-mono text-[14px] font-normal uppercase tracking-[0.04em] text-[var(--muted)]"
                >
                  Service
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 font-mono text-[14px] font-normal uppercase tracking-[0.04em] text-[var(--muted)]"
                >
                  Included
                </th>
                <th
                  scope="col"
                  className="py-4 pl-6 font-mono text-[14px] font-normal uppercase tracking-[0.04em] text-[var(--muted)] text-right"
                >
                  Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {RATES_ROWS.map((row) => (
                <tr key={row.service} className="border-b border-[var(--line)]">
                  <td className="py-6 pr-6 font-display font-semibold text-[22px] text-[var(--ink)] whitespace-nowrap">
                    {row.service}
                  </td>
                  <td className="py-6 px-6 font-sans text-[16px] leading-[1.6] text-[var(--muted)]">
                    {row.included}
                  </td>
                  <td className="py-6 pl-6 font-mono text-[15px] tracking-[0.04em] text-[var(--accent)] tabular-tc text-right whitespace-nowrap">
                    {row.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards (< 768px) */}
        <div className="mt-10 flex flex-col gap-4 md:hidden">
          {RATES_ROWS.map((row) => (
            <div
              key={row.service}
              className="border border-[var(--line)] p-5 flex flex-col gap-3"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display font-semibold text-[20px] text-[var(--ink)]">
                  {row.service}
                </h3>
                <span className="font-mono text-[14px] tracking-[0.04em] text-[var(--accent)] tabular-tc shrink-0">
                  {row.rate}
                </span>
              </div>
              <p className="font-sans text-[16px] leading-[1.6] text-[var(--muted)]">
                {row.included}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 font-sans text-[16px] leading-[1.6] text-[var(--muted)]">
          Music videos and short films by conversation.
        </p>
      </div>
    </section>
  );
}
