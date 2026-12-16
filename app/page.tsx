import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LandingHero } from "@/components/landing/LandingHero";
import { YourWeek } from "@/components/landing/YourWeek";
import { FullBleed } from "@/components/landing/FullBleed";
import { Pledge } from "@/components/landing/Pledge";
import { Escrow } from "@/components/landing/Escrow";
import { ServiceTiles } from "@/components/landing/ServiceTiles";
import { KenyaMap } from "@/components/landing/KenyaMap";
import { CloseBand } from "@/components/landing/CloseBand";
import { RevealObserver } from "@/components/landing/RevealObserver";
import { PhotoCredits } from "@/components/landing/PhotoCredits";
import { pageMetadata } from "@/lib/seo";
import { SITE, PAYMENTS } from "@/lib/site";

/**
 * The homepage's own metadata.
 *
 * The root layout carries a default title and description, and until now this
 * page relied on them — which also meant it relied on the layout's
 * `alternates: { canonical: "/" }`. Declaring both here makes the homepage's
 * canonical explicit rather than inherited, which is the same rule every other
 * route follows and the reason tests/routes.test.ts can check it.
 */
export const metadata = pageMetadata({
  /*
   * THE BRAND IS SPELLED OUT HERE, unlike every other page.
   *
   * The root layout's `title.template` ("%s · Help24") applies to CHILD route
   * segments. app/page.tsx sits in the same segment as that layout, so the
   * template does not reach it — declaring a title here silently dropped the
   * brand from the one page most likely to be returned for the query "help24".
   * Caught by rendering it, not by reading the code.
   */
  /*
   * TITLE: the brand, then concrete categories.
   *
   * "Find Trusted Local Service Providers" is a category of company, not a
   * thing anybody searches for, and it told a reader nothing they could act on.
   * Naming real trades is what Taskrabbit and Bark do on their home pages, and
   * it is what people actually type. Under 60 characters so it rarely
   * truncates, and if Google drops the leading brand — it may, because the site
   * name is already shown on its own line above the title — what is left still
   * reads as a sentence.
   */
  title: `${SITE.siteName}: Local Services, Plumbers, Cleaners & More`,
  /*
   * DESCRIPTION: the mechanism, in the order somebody experiences it.
   *
   * The old one repeated the title's job — trust, Kenya, a list of trades — and
   * ran to 177 characters, so the part that actually distinguishes Help24 was
   * the part that got truncated. This one says nothing the title says. It ends
   * on escrow, because "your payment is held until the job is done" is the
   * single sentence that separates Help24 from a classifieds board.
   */
  description:
    `Post a job free, compare offers from providers near you, and agree the price before work starts. Your ${PAYMENTS.methods} payment is held until the job is done.`,
  path: "/",
});

/**
 * The homepage.
 *
 * THE APP, AT POSTER SCALE. Every section uses the app's own tokens and
 * rebuilt app components (components/landing/AppUI.tsx), and each has its own
 * shape, so the page never settles into hero, three cards, grid, CTA:
 *
 *   LandingHero   split      the promise beside the app's Discover screen
 *   YourWeek      sideways   a rail of messages on photographs, each with the
 *                            post it becomes
 *   FullBleed     edge to    one photograph, the provider's side of the deal
 *                 edge
 *   Pledge        oversized  "Nearby. Agreed. Protected." at page width
 *   Escrow        split      the money's path, lit as it scrolls (#escrow)
 *   ServiceTiles  two        twelve trades as a typographic index
 *                 columns
 *   KenyaMap      full       the three cities and their neighbourhoods
 *                 width
 *   CloseBand     band       download, or earn
 *
 * HONEST BY CONSTRUCTION. Everything sample comes from lib/demo/landing.ts
 * and sits beside a Demo chip. No counts, no timestamps, no live claims.
 * Photographs are slots (lib/photos.ts) until real ones are added.
 *
 * FIRST PAINT. The hero is server-rendered and never waits on script. Scroll
 * reveals only hide content when script is running and motion is allowed;
 * see app/globals.css.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <LandingHero />
        <YourWeek />
        <FullBleed />
        <Pledge />
        <Escrow />
        <ServiceTiles />
        <KenyaMap />
        <CloseBand />
        <PhotoCredits />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
