"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { kes } from "@/lib/tokens";
import { ESCROW } from "@/lib/demo/landing";

/**
 * The money's path, as four stations on one line.
 *
 * SCROLL IS THE CLOCK. The line fills and each station lights as the visitor
 * scrolls the section through the middle of the screen, and runs backwards
 * if they scroll back. Nothing moves on its own, so it never plays to an empty
 * room, and the visitor sets the pace of the one part of the page that asks
 * them to follow a sequence.
 *
 * COMPLETE BY DEFAULT. The server renders every station lit, which is what
 * a visitor without script or with reduced motion keeps: the whole argument,
 * still. Only a running, motion-allowed page rewinds it to the start.
 *
 * The figures come from ESCROW, which computes the fee from the real rule.
 */

const STATIONS = [
  {
    title: "You pay",
    detail: `${kes(ESCROW.job)} for the job plus the 5% protection fee, ${kes(ESCROW.fee)}. You see the total before you enter your PIN.`,
    figure: kes(ESCROW.total),
    marks: true,
  },
  {
    title: "Help24 holds it",
    detail: `${ESCROW.provider} can see the money is there. Neither of you can move it while the work is being done.`,
    figure: "Held",
  },
  {
    title: "You approve the work",
    detail: `You have ${ESCROW.approvalHours} hours to approve it or open a dispute. A dispute keeps the money where it is until our team decides.`,
    figure: `${ESCROW.approvalHours} hours`,
  },
  {
    title: `${ESCROW.provider} is paid`,
    detail: `The full agreed price goes to ${ESCROW.provider}. The fee is the only thing Help24 keeps.`,
    figure: kes(ESCROW.job),
  },
];

/** `marks` is the server-rendered PayMarks, shown under the first station. */
export function EscrowFlow({ marks }: { marks?: ReactNode }) {
  const root = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = root.current;
      if (!el || reduce.matches) {
        setProgress(1);
        return;
      }
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the list's top reaches 70% down the screen, 1 when its bottom
      // reaches 55%: the last station lights while it is still well in view.
      const start = vh * 0.7;
      const end = vh * 0.55;
      const p = (start - r.top) / (r.height + start - end);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduce.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduce.removeEventListener("change", onScroll);
    };
  }, []);

  const lit = Math.min(STATIONS.length, Math.floor(progress * STATIONS.length + 0.25));

  return (
    <ol ref={root} className="relative" aria-label="How the money moves on a sample job">
      {/* The track, and the amber line that fills it. */}
      <span className="absolute bottom-6 left-[15px] top-6 w-[2px] rounded-full bg-border" aria-hidden />
      <span
        className="absolute left-[15px] top-6 w-[2px] origin-top rounded-full bg-accent transition-[height] duration-300 ease-out"
        style={{ height: `calc((100% - 3rem) * ${progress})` }}
        aria-hidden
      />
      {STATIONS.map((s, i) => {
        const on = i < lit;
        return (
          <li key={s.title} className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-x-6 pb-10 last:pb-0">
            <span
              className={`relative z-10 mt-1 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                on ? "border-accent bg-accent text-on-accent" : "border-border-strong bg-surface text-text-tertiary"
              }`}
              aria-hidden
            >
              {on ? (
                <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              )}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3
                  className={`font-display text-[clamp(1.4rem,2.4vw,1.85rem)] font-bold leading-tight tracking-[-0.02em] transition-colors duration-500 ${
                    on ? "text-text-primary" : "text-text-tertiary"
                  }`}
                >
                  {s.title}
                </h3>
                <span
                  className={`text-body-lg font-semibold tabular-nums transition-colors duration-500 ${
                    on ? (i === STATIONS.length - 1 ? "text-money" : "text-text-primary") : "text-text-tertiary"
                  }`}
                >
                  {s.figure}
                </span>
              </div>
              <p className={`mt-2 max-w-md text-body leading-relaxed transition-colors duration-500 ${on ? "text-text-secondary" : "text-text-tertiary"}`}>
                {s.detail}
              </p>
              {s.marks && marks ? <div className="mt-4">{marks}</div> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
