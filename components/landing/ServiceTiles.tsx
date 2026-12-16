import Link from "next/link";
import { CategoryIcon } from "@/components/ds/CategoryIcon";
import { SERVICES, serviceBySlug, withArticle } from "@/lib/services";

/**
 * "What do you need done?", as a two-column index of trades.
 *
 * Replaces twelve identical bordered cards and the paragraph that introduced
 * them. Each trade is a large icon, its name at display size and the one-line
 * summary its own page opens with: three steps of type, no box. The tile
 * surface appears on hover and focus only, as the state of a control rather
 * than a container.
 *
 * Driver is in the twelve because a driver is the clearest case of work that
 * is priced by the month, which the app supports and the page now shows.
 */
const FEATURED = [
  "plumbing",
  "electrical",
  "house-cleaning",
  "moving-services",
  "driver",
  "carpentry",
  "painting",
  "appliance-repair",
  "ac-repair",
  "mechanic",
  "gardening",
  "masonry",
].map((slug) => serviceBySlug(slug)!);

export function ServiceTiles() {
  return (
    <section className="py-section" aria-labelledby="services-title">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="services-title"
            data-reveal
            className="font-display text-[clamp(2.25rem,5.4vw,4rem)] font-bold leading-[0.98] tracking-[-0.03em] text-text-primary"
          >
            What do you need done?
          </h2>
          <Link
            href="/services"
            className="text-body-lg font-semibold text-text-primary underline decoration-border-strong underline-offset-[6px] transition-colors hover:decoration-primary"
          >
            All {SERVICES.length} services
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-1 sm:mt-12 sm:gap-x-8 sm:gap-y-2">
          {FEATURED.map((s, i) => (
            <li key={s.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 2) * 60}ms` }}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex flex-col gap-3 rounded-card px-3 py-5 transition-colors duration-200 hover:bg-card focus-visible:bg-card sm:grid sm:grid-cols-[3.25rem_minmax(0,1fr)_auto] sm:items-start sm:gap-x-5 sm:gap-y-0 sm:px-5 sm:py-6"
              >
                <CategoryIcon
                  name={s.icon}
                  size={40}
                  className="h-8 w-8 text-text-primary transition-colors duration-200 group-hover:text-primary sm:mt-1 sm:h-10 sm:w-10"
                />
                <span className="min-w-0">
                  <span className="block font-display text-[clamp(1.25rem,2.6vw,2.1rem)] font-bold leading-tight tracking-[-0.02em] text-text-primary">
                    {s.category}
                  </span>
                  <span className="mt-1 hidden text-body font-medium text-text-primary sm:block">
                    Find {withArticle(s.worker)} near you
                  </span>
                  <span className="mt-1.5 line-clamp-2 hidden text-body leading-relaxed text-text-secondary sm:block">
                    {s.summary}
                  </span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  width={22}
                  height={22}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="mt-2.5 hidden text-text-tertiary transition-[transform,color] sm:block duration-300 ease-expo group-hover:translate-x-1 group-hover:text-text-primary"
                >
                  <path d="M5 12h14 M12 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl px-3 text-body-lg leading-relaxed text-text-secondary sm:px-5">
          Not sure what to ask for? Read the{" "}
          <Link
            href="/guides"
            className="font-semibold text-text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-primary"
          >
            guides on hiring in Kenya
          </Link>
          : writing a request that gets good offers, checking a fundi&apos;s credentials, and what to
          agree before work starts.
        </p>
      </div>
    </section>
  );
}
