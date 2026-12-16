import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { Metadata } from "next";
import { SitePage } from "@/components/SitePage";
import { pageMetadata } from "@/lib/seo";
import { PHOTOS, type PhotoId } from "@/lib/photos";

/**
 * /photo-credits: who took the photographs on the homepage.
 *
 * The interim photos are CC BY-SA 4.0, which requires the author, a link to
 * the source, the licence and a note of any change (they are cropped). This
 * page is where that is met, linked from every page's footer, so the
 * homepage itself carries no credit line (owner decision, 2026-12-16).
 *
 * Built from lib/photos.ts: only photos actually on the site (their file
 * exists) that carry a `credit` are listed. Replacing a photo with Help24's
 * own and deleting its credit removes its entry here. Noindex: people need
 * this page, search does not.
 */
export const metadata: Metadata = pageMetadata({
  title: "Photo credits",
  description: "Who took the photographs on the Help24 homepage, and the licence they are used under.",
  path: "/photo-credits",
  robots: "noindex",
});

const EXTENSIONS = ["jpg", "jpeg", "webp", "avif", "png"];

function fileFor(id: PhotoId): string | null {
  for (const ext of EXTENSIONS) {
    if (existsSync(join(process.cwd(), "public", "photos", `${id}.${ext}`))) return `/photos/${id}.${ext}`;
  }
  return null;
}

const LICENSES: Record<string, string> = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

const link =
  "font-semibold text-text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-primary";

export default function PhotoCreditsPage() {
  const entries = (Object.keys(PHOTOS) as PhotoId[])
    .map((id) => ({ id, spec: PHOTOS[id], src: fileFor(id) }))
    .filter((e) => e.spec.credit && e.src);

  return (
    <SitePage>
      <div className="mx-auto w-full max-w-4xl px-4 pb-section pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <h1 className="font-display text-[clamp(2.4rem,5.4vw,4rem)] font-bold leading-[0.98] tracking-[-0.03em] text-text-primary">
          Photo credits
        </h1>
        <p className="mt-5 max-w-2xl text-body-lg leading-relaxed text-text-secondary">
          The photographs on our homepage were taken by Kenyan photographers for Wiki Loves Africa
          and shared on Wikimedia Commons. We use them under the licence each one carries, cropped to
          fit the page. The people shown are not Help24 members.
        </p>

        {entries.length === 0 ? (
          <p className="mt-12 text-body-lg text-text-secondary">
            Every photograph on the site is currently Help24&apos;s own.
          </p>
        ) : (
          <ul className="mt-12 grid gap-8 sm:grid-cols-2">
            {entries.map(({ id, spec, src }) => {
              const c = spec.credit!;
              return (
                <li key={id} className="flex gap-4">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-thumb bg-surface">
                    <Image src={src!} alt="" fill sizes="96px" className="object-cover" />
                  </div>
                  <div className="min-w-0 text-body leading-relaxed text-text-secondary">
                    <p className="text-text-primary">{spec.alt}.</p>
                    <p className="mt-1">
                      Photo by{" "}
                      <a href={c.source} className={link} rel="noopener" target="_blank">
                        {c.author}
                      </a>
                      ,{" "}
                      <a href={LICENSES[c.license]} className={link} rel="license noopener" target="_blank">
                        {c.license}
                      </a>
                      , cropped.
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </SitePage>
  );
}
