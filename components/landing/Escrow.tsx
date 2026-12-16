import Link from "next/link";
import { ESCROW } from "@/lib/demo/landing";
import { kes } from "@/lib/tokens";
import { DemoChip } from "@/components/ds/DemoChip";
import { EscrowFlow } from "./EscrowFlow";

/**
 * The trust story, as the page's centrepiece: money held until the job is
 * done.
 *
 * A split: the claim and the way out on the left, held still while the money
 * moves down its line on the right. The left column is sticky on a wide
 * screen, so the promise stays beside every step of the proof. It sits on the
 * sunken surface, the only tinted band above the map, so the page changes key
 * where the subject changes from people to money.
 */
export function Escrow() {
  return (
    <section id="escrow" className="scroll-mt-20 bg-surface py-section" aria-labelledby="escrow-title">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id="escrow-title"
            data-reveal
            className="font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-bold leading-[0.97] tracking-[-0.03em] text-text-primary"
          >
            Your money waits until the job is done.
          </h2>
          <p data-reveal style={{ ["--reveal-delay" as string]: "80ms" }} className="mt-6 max-w-md text-body-lg leading-relaxed text-text-secondary">
            When you pay through Help24, the money does not go straight to the provider. Help24
            holds it, and it is released only when you approve the work.
          </p>
          <p data-reveal style={{ ["--reveal-delay" as string]: "120ms" }} className="mt-4 max-w-md text-body-lg leading-relaxed text-text-secondary">
            If something goes wrong, open a dispute and the money stays put while our team looks at
            what happened.
          </p>
          <div data-reveal style={{ ["--reveal-delay" as string]: "160ms" }} className="mt-9">
            <Link
              href="/safety"
              className="group inline-flex items-center gap-2.5 rounded-button border border-border-strong px-6 py-3.5 text-body-lg font-semibold text-text-primary transition-[background-color,border-color] duration-200 hover:border-text-primary hover:bg-card"
            >
              How payment protection works
              <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5">
                <path d="M5 12h14 M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-8 flex flex-wrap items-center gap-3 text-body text-text-secondary">
            <DemoChip title="A sample job and sample names. The fee rule is the real one." />
            A {kes(ESCROW.job)} job with {ESCROW.provider}, a {ESCROW.trade}
          </p>
          <EscrowFlow />
        </div>
      </div>
    </section>
  );
}
