import Link from "next/link";
import { LIGHT } from "@/lib/tokens";
import { PhotoSlot } from "./PhotoSlot";

/**
 * The one full-bleed band: a photograph edge to edge, and the other side of
 * the marketplace written on it.
 *
 * Everything above this is the customer's story. This is the fundi's, said
 * once and plainly, at the same scale, rather than as a second column under
 * the customer's. The words are the site's existing promise to providers:
 * no lead fees, no paying to be seen.
 *
 * The scrim is functional, not decoration: white text needs it over any real
 * photograph. It darkens the bottom and the left third only, where the text
 * is, and the text column stops short of the photo's right half, where the
 * person is (see `fundi-at-work` in lib/photos.ts).
 */
export function FullBleed() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="earn-title">
      <div className="relative h-[min(88svh,46rem)] min-h-[34rem] w-full">
        <PhotoSlot id="fundi-at-work" sizes="100vw" fill tone="dark" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgb(0 0 0 / 0.72) 0%, rgb(0 0 0 / 0.38) 38%, rgb(0 0 0 / 0) 70%), linear-gradient(to right, rgb(0 0 0 / 0.55) 0%, rgb(0 0 0 / 0.3) 35%, rgb(0 0 0 / 0) 60%)",
          }}
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
            <h2
              id="earn-title"
              className="max-w-[34rem] font-display text-[clamp(2.4rem,5.4vw,4.25rem)] font-bold leading-[0.96] tracking-[-0.03em] text-white"
            >
              Have a skill? The work is around the corner.
            </h2>
            <p
              className="mt-5 max-w-md text-[clamp(1.05rem,1.5vw,1.2rem)] leading-relaxed text-white/85"
            >
              Your offers sit on the same board as everyone else&apos;s. No lead fees, no paying to
              be seen, and you receive the full agreed price when the job is approved.
            </p>
            <div className="mt-8">
              <Link
                href="/for-providers"
                className="group inline-flex items-center gap-2.5 rounded-button bg-white px-6 py-3.5 text-body-lg font-semibold transition-[transform,background-color] duration-300 ease-expo hover:-translate-y-0.5 hover:bg-white/90"
                style={{ color: LIGHT["text-primary"] }}
              >
                Earn with Help24
                <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5">
                  <path d="M5 12h14 M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
