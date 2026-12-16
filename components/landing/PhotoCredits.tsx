import { existsSync } from "node:fs";
import { join } from "node:path";
import { PHOTOS, type PhotoId } from "@/lib/photos";

/**
 * Credits for every licensed photograph shown on the page.
 *
 * CC BY-SA 4.0 requires the author, a link to the source and the licence,
 * and a note that the work was changed (they are cropped). Only photos that
 * are actually on the page (their file exists) and carry a `credit` are
 * listed, so replacing a photo with Help24's own and deleting its credit
 * removes the line by itself. When no licensed photo is left, this renders
 * nothing.
 */
const EXTENSIONS = ["jpg", "jpeg", "webp", "avif", "png"];

function shown(id: PhotoId): boolean {
  return EXTENSIONS.some((ext) => existsSync(join(process.cwd(), "public", "photos", `${id}.${ext}`)));
}

export function PhotoCredits() {
  // One entry per photographer, with a link to each of their photos.
  const byAuthor = new Map<string, string[]>();
  for (const id of Object.keys(PHOTOS) as PhotoId[]) {
    const c = PHOTOS[id].credit;
    if (!c || !shown(id)) continue;
    byAuthor.set(c.author, [...(byAuthor.get(c.author) ?? []), c.source]);
  }
  const credits = Array.from(byAuthor.entries()).map(([author, sources]) => ({ author, sources }));
  if (credits.length === 0) return null;

  const link = "underline decoration-border-strong underline-offset-2 transition-colors hover:text-text-primary hover:decoration-primary";
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-6 pt-10 sm:px-6 lg:px-8">
      <p className="max-w-4xl text-body-sm leading-relaxed text-text-secondary">
        Photographs by{" "}
        {credits.map((c, i) => (
          <span key={c.author}>
            {i > 0 ? (i === credits.length - 1 ? " and " : ", ") : null}
            <a href={c.sources[0]} className={link} rel="noopener" target="_blank">
              {c.author}
            </a>
            {c.sources.length > 1 ? (
              <>
                {" ("}
                {c.sources.map((src, n) => (
                  <span key={src}>
                    {n > 0 ? ", " : null}
                    <a href={src} className={link} rel="noopener" target="_blank">
                      photo {n + 1}
                    </a>
                  </span>
                ))}
                {")"}
              </>
            ) : null}
          </span>
        ))}
        , from Wiki Loves Africa on Wikimedia Commons, used under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" className={link} rel="license noopener" target="_blank">
          CC BY-SA 4.0
        </a>{" "}
        and cropped. The people shown are not Help24 members.
      </p>
    </div>
  );
}
