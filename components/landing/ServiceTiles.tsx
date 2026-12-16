import Link from "next/link";
import { CategoryIcon } from "@/components/ds/CategoryIcon";
import { SERVICES, serviceBySlug } from "@/lib/services";
import type { PhotoId } from "@/lib/photos";
import { PhotoSlot } from "./PhotoSlot";

/**
 * "What do you need done?", in two tiers rather than twelve equal cards.
 *
 * The four trades people post most get a photograph each, two to a row: a
 * real person doing that job is the fastest way to say what the category
 * means. The next eight are a compact index, two columns of icon and name,
 * so the eye can run down them. Each links to its own service page, where the
 * detail lives; the homepage carries no paragraph per trade.
 *
 * Driver is in the index because a driver is the clearest case of work priced
 * by the month, which the app supports and the page shows.
 *
 * ALIGNMENT. The hover plate needs padding, and padding would push the
 * content in from the heading's edge. A matching negative margin on the list
 * puts every icon and name on the same left line as the heading.
 */
const PHOTOGRAPHED: { slug: string; photo: PhotoId }[] = [
  { slug: "plumbing", photo: "service-plumbing" },
  { slug: "house-cleaning", photo: "service-cleaning" },
  { slug: "moving-services", photo: "service-moving" },
  { slug: "electrical", photo: "service-electrical" },
];

const INDEX = [
  "driver",
  "carpentry",
  "painting",
  "appliance-repair",
  "ac-repair",
  "mechanic",
  "gardening",
  "masonry",
].map((slug) => serviceBySlug(slug)!);

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`shrink-0 transition-transform duration-300 ease-expo group-hover:translate-x-1 ${className}`}
    >
      <path d="M5 12h14 M12 5l7 7-7 7" />
    </svg>
  );
}

export function ServiceTiles() {
  return (
    <section className="py-section" aria-labelledby="services-title">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="services-title"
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

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14">
          {PHOTOGRAPHED.map(({ slug, photo }) => {
            const s = serviceBySlug(slug)!;
            return (
              <li key={slug}>
                <Link href={`/services/${s.slug}`} className="group block rounded-card">
                  <span className="block overflow-hidden rounded-card">
                    <span className="block transition-transform duration-700 ease-expo group-hover:scale-[1.03]">
                      <PhotoSlot id={photo} sizes="(min-width: 1152px) 540px, 46vw" />
                    </span>
                  </span>
                  <span className="mt-4 flex items-center justify-between gap-3">
                    <span className="font-display text-[clamp(1.35rem,3vw,2.4rem)] font-bold leading-tight tracking-[-0.02em] text-text-primary underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-200 group-hover:decoration-primary">
                      {s.category}
                    </span>
                    <Arrow className="hidden text-text-tertiary group-hover:text-text-primary sm:block" />
                  </span>
                  <span className="mt-2 hidden max-w-md text-body leading-relaxed text-text-secondary sm:line-clamp-2">
                    {s.summary}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <ul className="-mx-3 mt-14 grid grid-cols-2 gap-x-4 sm:-mx-4 sm:mt-16 sm:gap-x-8" aria-label="More services">
          {INDEX.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex items-center gap-3 rounded-button px-3 py-3.5 transition-colors duration-200 hover:bg-card focus-visible:bg-card sm:gap-4 sm:px-4 sm:py-4"
              >
                <CategoryIcon
                  name={s.icon}
                  size={28}
                  className="shrink-0 text-text-primary transition-colors duration-200 group-hover:text-primary"
                />
                <span className="min-w-0 flex-1 font-display text-[clamp(1.05rem,1.9vw,1.5rem)] font-bold leading-tight tracking-[-0.015em] text-text-primary">
                  {s.category}
                </span>
                <Arrow className="hidden text-text-tertiary group-hover:text-text-primary sm:block" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl text-body-lg leading-relaxed text-text-secondary">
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
