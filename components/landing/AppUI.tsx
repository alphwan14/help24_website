/**
 * The app's own UI, rebuilt for the web.
 *
 * Each piece mirrors a Flutter widget, at the app's sizes, in the app's
 * tokens, so it follows the site's light and dark themes exactly as the app
 * follows the phone's:
 *
 *   ListingRow   widgets/listing_card.dart (the Discover row since 1.0.14)
 *   ChatBubble   the outgoing bubble in the chat screen (chatBubbleRadius)
 *   Phone        an Android frame around a 390 x 844 screen
 *   Discover     screens/discover: title, Urgent, search, filters, feed, nav
 *
 * Server components: none of this needs script.
 */

import type { CSSProperties, ReactNode } from "react";
import { CHAT, LIGHT } from "@/lib/tokens";

/** The frame is brand ink in both themes: it is hardware, not UI. */
const INK = LIGHT["text-primary"];
import { KIND_LABEL, moneyFor, type DemoRow } from "@/lib/demo/landing";

/* ── Icons ─────────────────────────────────────────────────────────────── */

const ICON: Record<string, string> = {
  bell: "M18 16v-5a6 6 0 1 0-12 0v5l-2 2h16z M10 20.5a2 2 0 0 0 4 0",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35",
  filter: "M4 5h16l-6 7.5V19l-4 2v-8.5z",
  pin: "M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  plus: "M12 5v14 M5 12h14",
  discover: "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19z M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z",
  activity: "M4 8h16v11H4z M9 8V5.5h6V8 M4 13h16",
  messages: "M4 5h16v11H9.5L4 20z M9 10.5h.01 M12 10.5h.01 M15 10.5h.01",
  profile: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 12.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6.6 18.4a6.5 6.5 0 0 1 10.8 0",
};

export function AppIcon({
  name,
  size = 20,
  className = "",
  strokeWidth = 1.7,
  style,
}: {
  name: keyof typeof ICON;
  size?: number;
  className?: string;
  strokeWidth?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden
      focusable="false"
    >
      <path d={ICON[name]} />
    </svg>
  );
}

/* ── ListingRow ────────────────────────────────────────────────────────── */

const KIND_TONE: Record<DemoRow["kind"], string> = {
  request: "text-info",
  offer: "text-success",
  job: "text-primary",
};

/**
 * One Discover row. `rule` draws the hairline under it, the one divider the
 * app allows (between Discover rows, by owner decision); off everywhere else.
 */
export function ListingRow({ row, rule = true, className = "" }: { row: DemoRow; rule?: boolean; className?: string }) {
  const money = moneyFor(row);
  const muted = money === "Open to offers";
  return (
    <div className={`py-[18px] ${rule ? "border-b border-border" : ""} ${className}`}>
      <p className="flex items-baseline gap-1.5 text-[12.5px] leading-[1.3]">
        <span className={`font-semibold ${KIND_TONE[row.kind]}`}>{KIND_LABEL[row.kind]}</span>
        <span className="truncate text-text-tertiary">{row.category}</span>
      </p>
      <p className="mt-1 line-clamp-2 text-[16px] font-semibold leading-[22px] text-text-primary">{row.title}</p>
      <p className="mt-1.5 flex items-center gap-1 text-[13px] leading-[18px] text-text-secondary">
        <AppIcon name="pin" size={14} className="shrink-0 text-text-tertiary" />
        <span className="truncate">{row.place}</span>
      </p>
      {money ? (
        <p
          className={`mt-2.5 text-[15px] tabular-nums leading-[20px] ${
            muted ? "font-normal text-text-secondary" : "font-semibold text-text-primary"
          }`}
        >
          {money}
        </p>
      ) : null}
    </div>
  );
}

/* ── ChatBubble ────────────────────────────────────────────────────────── */

/**
 * The message a customer sends. 18px corners with the 6px join on the tail
 * side, exactly as `chatBubbleRadius()` draws a single outgoing bubble.
 */
export function ChatBubble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`max-w-[18rem] rounded-[18px] rounded-br-[6px] px-3.5 py-2.5 text-[15px] leading-[20px] shadow-card ${className}`}
      style={{ backgroundColor: CHAT.outgoing, color: CHAT.onOutgoing }}
    >
      {children}
    </p>
  );
}

/* ── Phone ─────────────────────────────────────────────────────────────── */

/**
 * An Android phone: ink frame, punch-hole camera, 390 x 844 screen.
 *
 * Drawn at the app's logical size and scaled with `zoom`, so every measure
 * inside it is the app's own number (a 16px title is 16px) and the whole
 * thing scales as one object. `.phone-scale` sets the zoom per breakpoint.
 */
export function Phone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="phone-scale">
      <div
        className="relative rounded-[54px] p-[11px] shadow-lift ring-1 ring-border-strong/30"
        style={{ width: 412, backgroundColor: INK }}
        role="img"
        aria-label={label}
      >
        <div className="relative h-[844px] w-[390px] overflow-hidden rounded-[44px] bg-page">
          {children}
          <span
            className="absolute left-1/2 top-[11px] h-[12px] w-[12px] -translate-x-1/2 rounded-full"
            style={{ backgroundColor: INK }}
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}

/* ── Discover ──────────────────────────────────────────────────────────── */

const FILTERS = ["All", "Requests", "Offers", "Jobs"];
const TABS = [
  { name: "discover", label: "Discover" },
  { name: "activity", label: "Activity" },
  { name: "messages", label: "Messages" },
  { name: "profile", label: "Profile" },
] as const;

export function DiscoverScreen({ feed }: { feed: DemoRow[] }) {
  return (
    <div className="flex h-full flex-col font-sans" aria-hidden>
      {/* Status bar. A fixed, neutral time: no clock that implies "now". */}
      <div className="flex h-[40px] shrink-0 items-end justify-between px-7 pb-1 text-[13px] font-semibold text-text-primary">
        <span>8:30</span>
        <span className="flex items-center gap-1.5">
          <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor" aria-hidden>
            <rect x="0" y="7" width="3" height="4" rx="1" />
            <rect x="4.3" y="5" width="3" height="6" rx="1" />
            <rect x="8.6" y="2.5" width="3" height="8.5" rx="1" />
            <rect x="12.9" y="0" width="3" height="11" rx="1" />
          </svg>
          <svg width="24" height="12" viewBox="0 0 24 12" fill="none" aria-hidden>
            <rect x="0.5" y="0.5" width="20" height="11" rx="3" stroke="currentColor" opacity="0.5" />
            <rect x="2" y="2" width="14" height="8" rx="1.6" fill="currentColor" />
            <rect x="21.5" y="4" width="2" height="4" rx="1" fill="currentColor" opacity="0.5" />
          </svg>
        </span>
      </div>

      {/* Title row */}
      <div className="flex shrink-0 items-center justify-between px-5 pb-3 pt-4">
        <span className="text-[26px] font-bold leading-none tracking-[-0.02em] text-text-primary">Discover</span>
        <span className="flex items-center gap-4">
          <AppIcon name="bell" size={23} className="text-text-primary" />
          <span className="flex items-center gap-1.5 rounded-[12px] bg-error/10 px-3.5 py-2 text-[15px] font-medium text-error">
            <AppIcon name="bolt" size={16} />
            Urgent
          </span>
        </span>
      </div>

      {/* Search */}
      <div className="mx-5 mt-1 flex h-[50px] shrink-0 items-center gap-3 rounded-[12px] border border-border bg-surface px-4 text-[15px] text-text-tertiary">
        <AppIcon name="search" size={20} className="text-text-secondary" />
        Search services and requests
      </div>

      {/* Filters: the selected pill is amber with ink on it (8.4:1). */}
      <div className="flex shrink-0 items-center gap-1.5 px-5 pb-1 pt-4">
        {FILTERS.map((f, i) => (
          <span
            key={f}
            className={`rounded-full px-[15px] py-[9px] text-[15px] font-medium ${
              i === 0 ? "bg-accent text-on-accent" : "border border-border text-text-primary"
            }`}
          >
            {f}
          </span>
        ))}
        <span className="ml-auto flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border border-border text-text-primary">
          <AppIcon name="filter" size={18} />
        </span>
      </div>

      {/* Feed */}
      <div className="relative min-h-0 flex-1 overflow-hidden px-5">
        {feed.map((row) => (
          <ListingRow key={row.title} row={row} />
        ))}
        {/* The Post button: the action, so it carries the action fill. */}
        <span className="absolute bottom-4 right-5 flex items-center gap-2 rounded-[16px] bg-action px-5 py-3.5 text-[16px] font-semibold text-on-action shadow-lift">
          <AppIcon name="plus" size={18} strokeWidth={2.2} />
          Post
        </span>
      </div>

      {/* Bottom navigation */}
      <div className="flex h-[78px] shrink-0 items-start justify-around bg-card pt-3">
        {TABS.map((t, i) => (
          <span
            key={t.name}
            className={`flex w-[76px] flex-col items-center gap-1 text-[12.5px] ${
              i === 0 ? "font-semibold text-text-primary" : "text-text-secondary"
            }`}
          >
            <AppIcon name={t.name} size={24} strokeWidth={i === 0 ? 2 : 1.6} />
            {t.label}
            <span className={`mt-0.5 h-[3px] w-[18px] rounded-full ${i === 0 ? "bg-accent" : "bg-transparent"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
