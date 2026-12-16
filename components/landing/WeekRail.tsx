"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The horizontal rail under "Sound like your week?".
 *
 * Native scrolling with snap points, so a thumb on a phone does exactly what
 * it expects and nothing is animated by script. The two buttons are for a
 * mouse, and they disable at each end rather than wrapping: wrapping a rail
 * of five hides the fact that there are five. The rail itself is focusable,
 * so arrow keys scroll it.
 *
 * The cards are rendered by the server and passed in as children.
 */
export function WeekRail({ children, label, footer }: { children: ReactNode; label: string; footer?: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    measure();
    const el = rail.current;
    if (!el) return;
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const by = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * by, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      <div
        ref={rail}
        tabIndex={0}
        role="region"
        aria-label={label}
        className="snap-rail no-scrollbar flex gap-6 overflow-x-auto pb-4 [--rail-pad:max(1rem,calc((100vw_-_72rem)/2_+_2rem))] sm:[--rail-pad:max(1.5rem,calc((100vw_-_72rem)/2_+_2rem))] [padding-inline:var(--rail-pad)] focus-visible:outline-offset-[-2px]"
      >
        {children}
      </div>
      <div className="mx-auto mt-6 flex w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="min-w-0">{footer}</div>
        <div className="flex shrink-0 gap-3">
          <RailButton label="Previous" disabled={atStart} onClick={() => step(-1)} flip />
          <RailButton label="Next" disabled={atEnd} onClick={() => step(1)} />
        </div>
      </div>
    </div>
  );
}

function RailButton({
  label,
  disabled,
  onClick,
  flip = false,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong text-text-primary transition-[background-color,border-color,opacity] duration-200 hover:border-text-primary hover:bg-card disabled:cursor-default disabled:opacity-35 disabled:hover:border-border-strong disabled:hover:bg-transparent"
    >
      <svg
        viewBox="0 0 24 24"
        width={18}
        height={18}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      >
        <path d="M5 12h14 M12 5l7 7-7 7" />
      </svg>
    </button>
  );
}
