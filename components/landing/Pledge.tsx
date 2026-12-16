import { PAYMENTS } from "@/lib/site";

/**
 * "Nearby. Agreed. Protected." at the size of the page.
 *
 * The three words are Help24's whole argument, so they get the one oversized
 * typographic moment and nothing else in the section: no icons, no cards, no
 * numbers. Each word carries one sentence, set small beside it, so the scale
 * difference does the work a box would otherwise do.
 *
 * The heading is spoken once, whole; the giant words are its visual setting
 * and are hidden from assistive tech so the phrase is not read twice.
 */
const LINES = [
  {
    word: "Nearby.",
    line: "Help24 looks in your area first, so whoever answers can actually get to you.",
  },
  {
    word: "Agreed.",
    line: "Providers send their own price and you pick one. Nothing starts until you both agree.",
  },
  {
    word: "Protected.",
    line: `You pay by ${PAYMENTS.methods}. Help24 holds the money until the job is done.`,
  },
];

export function Pledge() {
  return (
    <section className="overflow-hidden py-section" aria-labelledby="promise-title">
      <h2 id="promise-title" className="sr-only">
        Nearby. Agreed. Protected.
      </h2>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {LINES.map((l, i) => (
          <div
            key={l.word}
            className="grid items-end gap-x-10 gap-y-3 pb-8 last:pb-0 sm:pb-6 lg:grid-cols-[minmax(0,1fr)_17rem]"
          >
            <p
              aria-hidden
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              className={`font-display text-[clamp(3.6rem,14.5vw,11.5rem)] font-extrabold leading-[0.86] tracking-[-0.035em] ${
                i === 2 ? "text-primary" : "text-text-primary"
              }`}
            >
              {l.word}
            </p>
            <p className="max-w-sm pb-[0.6em] text-body-lg leading-relaxed text-text-secondary lg:pb-[1.1rem]">
              {l.line}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
