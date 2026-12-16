import Link from "next/link";

/**
 * The close: one band in the action colour.
 *
 * Ink on a light page and near-white on a dark one, because that is what the
 * app's action fill does: it inverts, and stays the one loud thing on screen.
 * Text on it uses the action's own `on-action` token, so both themes are
 * covered by the token pair rather than by a theme check here.
 *
 * Two paths, said once: get help, or earn. The download is the errand.
 */
export function CloseBand() {
  return (
    <section className="px-3 pb-3 sm:px-4 sm:pb-4" aria-labelledby="close-title">
      <div className="mx-auto overflow-hidden rounded-sheet bg-action text-on-action">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-[clamp(4rem,10vw,7.5rem)] sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:px-10">
          <div>
            <h2
              id="close-title"
              data-reveal
              className="font-display text-[clamp(2.6rem,6.6vw,5.25rem)] font-bold leading-[0.95] tracking-[-0.035em]"
            >
              Get Help24 on your phone.
            </h2>
            <p data-reveal style={{ ["--reveal-delay" as string]: "80ms" }} className="mt-6 max-w-md text-body-lg leading-relaxed opacity-80">
              Free on Android. Post what you need, or offer what you do. It takes a minute to set up.
            </p>
          </div>
          <div data-reveal style={{ ["--reveal-delay" as string]: "140ms" }} className="flex flex-col gap-4 sm:flex-row sm:items-center lg:justify-end">
            <Link
              href="/download"
              className="group inline-flex items-center justify-center gap-2.5 rounded-button bg-accent px-7 py-4 text-body-lg font-semibold text-on-accent transition-transform duration-300 ease-expo hover:-translate-y-0.5"
            >
              Download for Android
              <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-300 ease-expo group-hover:translate-y-0.5">
                <path d="M12 4v13 M6 11l6 6 6-6 M5 20h14" />
              </svg>
            </Link>
            <Link
              href="/for-providers"
              className="inline-flex items-center justify-center px-2 py-3 text-body-lg font-semibold underline decoration-[color:rgb(var(--on-action-rgb)/0.4)] underline-offset-[6px] transition-[text-decoration-color] hover:decoration-[color:rgb(var(--on-action-rgb)/1)]"
            >
              Earn with Help24
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
