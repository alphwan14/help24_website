# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two sides of one local marketplace in Kenya, starting in Mombasa, Nairobi and Kisumu.

- **Customers**: households and small businesses who need a job done near them, often soon: a leaking sink, a deep clean, a move, a fault in the wiring, a driver. They read the site on an Android phone, usually on mobile data.
- **Providers ("fundis")**: plumbers, cleaners, movers, electricians, drivers and other trades who want paid work nearby without paying for leads.

The website's job is to explain Help24 to both, earn their trust about money, and send them to the Android app.

## Product Purpose

Help24 lets a customer post a job for free, receive offers from providers nearby, compare them and agree a price before any work starts. The customer pays by mobile money, Help24 holds the payment, and it is released to the provider when the job is done. Success is a job agreed, paid and finished on Help24, and the second job with the same provider staying on Help24.

## Positioning

"Nearby. Agreed. Protected." Help24 is not a classifieds board: the price is agreed in the app before work starts, and the money is held by Help24 until the customer confirms the job is done. A classifieds site or a WhatsApp group cannot truthfully claim the held payment.

## Operating Context

- The product is the Android app (`com.help24.help24`), downloaded directly from help24.co.ke. It is not on Google Play yet.
- The app's main surfaces are Discover (a feed of "Needs help", "Offering" and "Hiring" posts), Activity, Messages and Profile.
- Payment is an M-Pesa STK prompt. Airtel Money is named on the site ahead of its integration, by owner decision; every sentence about paying reads from `PAYMENTS` in `lib/site.ts`.
- Fees: 5% of the job (minimum KES 30, maximum KES 1,000). A repeat job with the same provider is 3% (minimum KES 30, maximum KES 500).
- Posts quote a price per task, hour, day, week or month.

## Capabilities and Constraints

- Every route, URL and SEO rule on the site stays. Service-in-city pages exist only where a hand-written local note exists (`lib/places.ts`).
- The site renders demo content from `lib/demo/`. Anything sample carries a visible "Demo" label.
- No live counts, timestamps, ratings or job numbers while real volume is small.
- Light and dark themes both work; light is the default.
- Next.js 14 App Router, Tailwind, tokens generated from the app in `lib/tokens.ts`. Server components by default.
- Recurring (weekly or monthly) payments do not exist. They are parked; see `docs/later-with-traction.md` in the app repo.

## Brand Commitments

- The Help24 mark and lockup in `brand/` and `public/`, unchanged.
- The app's palette: ink `#12161A`, amber `#E8A33D`, warm paper. The primary action is ink, never amber; amber marks selection and emphasis.
- The website must look like the same product as the app.
- Copy: plain, short, sentence case. No em dashes anywhere in UI text. "Nearby. Agreed. Protected." stays.
- No decorative background grids or boxes. No fabricated activity.

## Evidence on Hand

- Real app screens exist only as phone captures that contain real members' names and photos, so the site rebuilds the app UI in code with labelled demo data instead of shipping those captures.
- No photography of providers or customers yet. The site carries swappable image slots for it.
- No testimonials, press, ratings or user counts. None may be invented.

## Product Principles

1. Show the product working, not a description of it.
2. Honest by construction: label every demo, never imply live supply.
3. Money is the trust story: say exactly when it is held and when it moves.
4. One product: the site uses the app's colours, components and words.
5. Fast on mobile data.

## Accessibility & Inclusion

WCAG AA contrast in both themes. Every timed or moving module has a complete static version under `prefers-reduced-motion`. Full keyboard access with visible focus.
