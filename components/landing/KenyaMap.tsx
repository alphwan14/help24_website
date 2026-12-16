import Link from "next/link";
import { KENYA_VIEWBOX, projectKE } from "@/lib/kenya";
import { KENYA_SMOOTH_PATH } from "@/lib/kenya-smooth";
import { CITY_PAGES, cityById, LAUNCH_CITY_IDS } from "@/lib/places";

/**
 * Where Help24 is starting: the map, the three cities, their neighbourhoods.
 *
 * Full width. The map is drawn large from real boundary data (lib/kenya.ts,
 * smoothed in lib/kenya-smooth.ts) and each city sits at its real coordinate
 * from the app's location registry, never placed by eye. The neighbourhoods
 * are the registry's own lists, the same ones the app's location picker
 * offers.
 *
 * NO COUNTS. Nothing here says how many providers, posts or jobs a city has:
 * there is no live number to show, and an invented one is the thing this
 * site does not do. The map says where, and the lists say how specifically.
 */

const SHOWN = 14;

/** The other cities with a page of their own, linked so the homepage still
 *  reaches every city page as it did before the redesign. */
const OTHER_CITIES = CITY_PAGES.filter((c) => !(LAUNCH_CITY_IDS as readonly string[]).includes(c.id));

const CITIES = LAUNCH_CITY_IDS.map((id) => {
  const c = cityById(id)!;
  return { ...c, ...projectKE(c.lng!, c.lat!) };
});

/** Which side of its dot each label sits on, so none crosses a border. */
const LABEL_SIDE: Record<string, "left" | "right"> = {
  kisumu: "right",
  nairobi: "right",
  mombasa: "right",
};

export function KenyaMap() {
  return (
    <section className="overflow-hidden py-section" aria-labelledby="map-title">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="map-title"
          data-reveal
          className="max-w-3xl font-display text-[clamp(2.25rem,5.4vw,4rem)] font-bold leading-[0.98] tracking-[-0.03em] text-text-primary"
        >
          Starting in Mombasa, Nairobi and Kisumu.
        </h2>
        <p data-reveal style={{ ["--reveal-delay" as string]: "80ms" }} className="mt-5 max-w-xl text-body-lg leading-relaxed text-text-secondary">
          Every Kenyan city and all 47 county headquarters are in the app. These three are where we
          are starting, neighbourhood by neighbourhood.
        </p>

        <div className="mt-14 grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <div
            data-reveal
            className="relative mx-auto w-full max-w-[34rem]"
            style={{ aspectRatio: `${KENYA_VIEWBOX.width} / ${KENYA_VIEWBOX.height}` }}
          >
            <svg
              viewBox={`-2 -2 ${KENYA_VIEWBOX.width + 4} ${KENYA_VIEWBOX.height + 4}`}
              className="absolute inset-0 h-full w-full overflow-visible"
              role="img"
              aria-label="Map of Kenya with Kisumu, Nairobi and Mombasa marked"
            >
              <path
                d={KENYA_SMOOTH_PATH}
                className="fill-surface stroke-border-strong"
                strokeWidth={0.32}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: 1.25 }}
              />
              {CITIES.map((c) => (
                <g key={c.id}>
                  <circle cx={c.x} cy={c.y} r={3.4} className="fill-accent/20" />
                  <circle cx={c.x} cy={c.y} r={1.55} className="fill-accent stroke-page" strokeWidth={0.6} />
                </g>
              ))}
            </svg>
            {CITIES.map((c) => (
              <span
                key={c.id}
                className="absolute whitespace-nowrap font-display text-[clamp(1rem,2.2vw,1.35rem)] font-bold tracking-[-0.01em] text-text-primary"
                style={{
                  left: `${((c.x + 2) / (KENYA_VIEWBOX.width + 4)) * 100}%`,
                  top: `${((c.y + 2) / (KENYA_VIEWBOX.height + 4)) * 100}%`,
                  transform:
                    LABEL_SIDE[c.id] === "right" ? "translate(0.9rem, -50%)" : "translate(calc(-100% - 0.9rem), -50%)",
                }}
                aria-hidden
              >
                {c.name}
              </span>
            ))}
          </div>

          <div className="space-y-12">
            {CITIES.map((c, i) => {
              const all = c.neighbourhoods ?? [];
              const more = all.length - SHOWN;
              return (
                <div key={c.id} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                  <h3 className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-[clamp(1.6rem,2.8vw,2.15rem)] font-bold tracking-[-0.02em] text-text-primary">
                      {c.name}
                    </span>
                    <Link
                      href={`/areas/${c.id}`}
                      className="shrink-0 text-body font-semibold text-text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-primary"
                    >
                      About {c.name}
                    </Link>
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-body text-text-secondary" aria-label={`Neighbourhoods in ${c.name}`}>
                    {all.slice(0, SHOWN).map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                    {more > 0 ? <li className="text-text-tertiary">and {more} more</li> : null}
                  </ul>
                </div>
              );
            })}
            {OTHER_CITIES.length > 0 ? (
              <p data-reveal className="text-body text-text-secondary">
                Also with a page of their own:{" "}
                {OTHER_CITIES.map((c, i) => (
                  <span key={c.id}>
                    {i > 0 ? (i === OTHER_CITIES.length - 1 ? " and " : ", ") : null}
                    <Link
                      href={`/areas/${c.id}`}
                      className="font-semibold text-text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-primary"
                    >
                      {c.name}
                    </Link>
                  </span>
                ))}
                .
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
