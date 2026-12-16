import Link from "next/link";
import { PAYMENTS } from "@/lib/site";
import { PHONE_FEED } from "@/lib/demo/landing";
import { DemoChip } from "@/components/ds/DemoChip";
import { Glyph } from "@/components/ds/glyphs";
import { DiscoverScreen, Phone } from "./AppUI";

/**
 * The first viewport: the promise on the left, the app on the right.
 *
 * Nothing else. No assurance row, no trust badges, no second demo: the phone
 * is the proof and the paragraph names the mechanism. One primary action
 * (ink, the app's action fill) and one quiet secondary, as the app has one
 * loud action per screen.
 *
 * The paragraph also says what Help24 IS in plain words, which is the
 * sentence search engines take for the snippet. It stays.
 */
export function LandingHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:min-h-[min(100svh,60rem)] lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:px-8 lg:pb-20 lg:pt-28">
        <div className="min-w-0">
          <h1 className="font-display text-[clamp(2.9rem,7.4vw,5.9rem)] font-bold leading-[0.94] tracking-[-0.035em] text-text-primary">
            Find someone nearby.
            <br />
            Get it done.
          </h1>
          <p className="mt-7 max-w-[34rem] text-[clamp(1.05rem,1.6vw,1.2rem)] leading-relaxed text-text-secondary">
            Help24 is Kenya&apos;s marketplace for local services. Post a job for free, compare
            offers from people near you and agree the price first. Pay by {PAYMENTS.methods}, and
            Help24 holds the money until the work is done.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/download"
              className="group inline-flex items-center gap-2.5 rounded-button bg-action px-7 py-4 text-body-lg font-semibold text-on-action shadow-card transition-[transform,box-shadow] duration-300 ease-expo hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0"
            >
              Get Help
              <Glyph
                name="arrowRight"
                size={17}
                className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/for-providers"
              className="group inline-flex items-center gap-2 py-2 text-body-lg font-semibold text-text-primary underline decoration-border-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-primary"
            >
              Earn with Help24
            </Link>
          </div>
        </div>

        <figure className="phone-enter mx-auto flex flex-col items-center lg:mx-0">
          <Phone label="The Help24 app's Discover screen, showing sample requests and offers in Mombasa">
            <DiscoverScreen feed={PHONE_FEED} />
          </Phone>
          <figcaption className="mt-5 flex items-center gap-2.5 text-body-sm text-text-secondary">
            <DemoChip title="A sample Discover feed. These are not real posts or real people." />
            The Discover screen, with sample posts
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
