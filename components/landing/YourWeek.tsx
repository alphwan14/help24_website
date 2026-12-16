import Link from "next/link";
import { WEEK } from "@/lib/demo/landing";
import { DemoChip } from "@/components/ds/DemoChip";
import { ChatBubble, ListingRow } from "./AppUI";
import { PhotoSlot } from "./PhotoSlot";
import { WeekRail } from "./WeekRail";

/**
 * "Sound like your week?"
 *
 * The old version was a list of six one-line problems beside a large empty
 * panel. Each problem is now the thing a visitor would actually do about it:
 * a message, in the app's own chat bubble, over a photograph of that trade,
 * and below it the Discover row the message becomes once it is posted. The
 * rail scrolls sideways, so the section is one strip of the week rather than
 * another grid of cards.
 */
export function YourWeek() {
  return (
    <section className="py-section" aria-labelledby="week-title">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-5 px-4 sm:px-6 lg:px-8">
        <h2
          id="week-title"
          data-reveal
          className="font-display text-[clamp(2.25rem,5.4vw,4rem)] font-bold leading-[0.98] tracking-[-0.03em] text-text-primary"
        >
          Sound like your week?
        </h2>
        <p data-reveal className="flex max-w-sm items-center gap-3 text-body text-text-secondary" style={{ ["--reveal-delay" as string]: "80ms" }}>
          <DemoChip title="Sample messages and posts. These are not real people or real jobs." />
          Say it the way you would say it. It becomes a post nearby fundis can answer.
        </p>
      </div>

      <div className="mt-12">
        <WeekRail
          label="Examples of jobs people post, scroll sideways for more"
          footer={
            <Link
              href="/how-it-works"
              className="text-body-lg font-semibold text-text-primary underline decoration-border-strong underline-offset-[6px] transition-colors hover:decoration-primary"
            >
              How a post becomes a job
            </Link>
          }
        >
          {WEEK.map((m, i) => (
            <article
              key={m.photo}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${Math.min(i, 3) * 70}ms` }}
              className="w-[min(78vw,21rem)] shrink-0 sm:w-[22rem]"
            >
              <div className="relative">
                <PhotoSlot id={m.photo} sizes="(min-width: 640px) 22rem, 78vw" className="rounded-card" />
                <div className="absolute inset-x-0 bottom-0 flex justify-end p-4">
                  <ChatBubble>{m.message}</ChatBubble>
                </div>
              </div>
              <ListingRow row={m.row} rule={false} className="px-1" />
            </article>
          ))}
        </WeekRail>
      </div>

    </section>
  );
}
