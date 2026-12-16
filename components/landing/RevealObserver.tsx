"use client";

import { useEffect } from "react";

/**
 * Marks `[data-reveal]` elements `.is-in` as they scroll into view.
 *
 * One observer for the page rather than one per section. Each element is
 * revealed once and then let go: content that has been read does not hide
 * itself again when the visitor scrolls back up. The CSS that hides and moves
 * them lives in app/globals.css, and only applies when script is running and
 * reduced motion is off, so nothing here has a fallback to get wrong.
 */
export function RevealObserver() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      // Fire a little before the element is fully on screen, so the motion is
      // finishing as the eye arrives rather than starting after it.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
