/**
 * Every photograph on the homepage, and what each one should show.
 *
 * HOW TO ADD OR REPLACE A PHOTO. Save it as `public/photos/<id>.jpg` (the id
 * is the key below) and redeploy. `PhotoSlot` looks for the file at build
 * time and renders it through next/image, which resizes and compresses it for
 * each screen. With no file, the slot renders an empty frame of the right
 * shape. When you replace a photo, update its `alt` to describe the new one
 * and delete its `credit` (or set your own photographer's).
 *
 * WHAT IS THERE NOW (2026-12-16). Interim documentary photographs by Kenyan
 * photographers, from the Wiki Loves Africa 2017 "People at work" contest on
 * Wikimedia Commons, all CC BY-SA 4.0. They are cropped to each slot's shape.
 * The licence allows commercial use on two conditions this site meets:
 * every photo is credited with a link and the licence on /photo-credits
 * (app/photo-credits/page.tsx, linked from every page's footer), and the
 * cropped files are shared under the same licence.
 * The people in them are not Help24 members and the site never says they are:
 * the cards they sit beside are labelled Demo. Replace them with Help24's own
 * photographs, taken with consent, as soon as those exist.
 *
 * WHAT MAKES A GOOD ONE. Real Help24 providers and customers, photographed
 * with their consent, at work in the city named. Daylight, the person's face
 * or hands and the job itself in frame, no posed thumbs-up, no stock. Send the
 * largest file you have (at least the `min` width below); the site does the
 * resizing. `focus` is where the subject sits, so a crop for a phone keeps it.
 *
 * NEVER USE a photo of a member without their written consent, and never a
 * screenshot from the app with real names in it.
 */

export type PhotoId =
  | "plumber-mombasa"
  | "cleaner-nairobi"
  | "mover-kisumu"
  | "electrician-nairobi"
  | "driver-mombasa"
  | "fundi-at-work"
  | "service-plumbing"
  | "service-cleaning"
  | "service-moving"
  | "service-electrical";

export interface PhotoCredit {
  author: string;
  /** The file's page on Wikimedia Commons (or wherever it came from). */
  source: string;
  license: "CC BY-SA 4.0";
}

export interface PhotoSpec {
  /** Alt text, describing the photograph that IS there now. */
  alt: string;
  /** Shown inside the empty frame, so whoever shoots it knows what is wanted. */
  brief: string;
  /** Width / height, as CSS `aspect-ratio`. The slot is always this shape. */
  ratio: string;
  /** Smallest useful source width, in pixels. */
  min: number;
  /** `object-position` for the crop. */
  focus?: string;
  /** Required while the photo is someone else's licensed work. */
  credit?: PhotoCredit;
}

const COMMONS = "https://commons.wikimedia.org/wiki/File:";
const BY_SA = "CC BY-SA 4.0" as const;

export const PHOTOS: Record<PhotoId, PhotoSpec> = {
  "plumber-mombasa": {
    alt: "A plumber in a cap fitting a water pipe in a narrow trench beside a house",
    brief: "Plumber under a kitchen sink, Mombasa",
    ratio: "4 / 5",
    min: 1200,
    credit: { author: "Mungai Kiroga", source: `${COMMONS}Installing_water_pipes_2.jpg`, license: BY_SA },
  },
  "cleaner-nairobi": {
    alt: "A man sweeping the floor of a restaurant between wooden tables and chairs",
    brief: "Cleaner in an empty flat, Nairobi",
    ratio: "4 / 5",
    min: 1200,
    credit: { author: "Joseph Shipendi Mukafwa", source: `${COMMONS}Cleaning_up.jpg`, license: BY_SA },
  },
  "mover-kisumu": {
    alt: "A man pulling a handcart piled with sacks past buses on a Mombasa street",
    brief: "Movers loading a lorry, Kisumu",
    ratio: "4 / 5",
    min: 1200,
    credit: {
      author: "David Kawaida",
      source: `${COMMONS}Man_pulling_a_cart_packed_with_goods_in_a_Mombasa_street.jpg`,
      license: BY_SA,
    },
  },
  "electrician-nairobi": {
    alt: "An electrician standing on a trestle, fitting a ceiling light, while two workers look on",
    brief: "Electrician testing a socket, Nairobi",
    ratio: "4 / 5",
    min: 1200,
    credit: { author: "Arnold Ageta", source: `${COMMONS}Electricians_at_site.jpg`, license: BY_SA },
  },
  "driver-mombasa": {
    alt: "A driver at the wheel, seen through the windscreen of his vehicle",
    brief: "Driver beside the car, Mombasa",
    ratio: "4 / 5",
    min: 1200,
    credit: { author: "Simon Rwigi", source: `${COMMONS}MATATU_DRIVER.jpg`, license: BY_SA },
  },
  /*
   * The full-bleed photograph. Wide on a desktop, tall on a phone, from ONE
   * file: the person sits in the RIGHT half, because the headline sits over
   * the left half. `focus` keeps them in frame when a phone crops it to a
   * portrait, where the text sits below them over the scrim.
   */
  "fundi-at-work": {
    alt: "A young carpenter at work on wooden chair frames and cabinets outside his workshop",
    brief: "A fundi at work, wide, person on the right",
    ratio: "16 / 9",
    min: 2400,
    focus: "72% 40%",
    credit: {
      author: "Maina Pat Mbae",
      source: `${COMMONS}A_young_carpenter_makes_funiture_outside_a_local_workshop.jpg`,
      license: BY_SA,
    },
  },
  /*
   * The four photographed trades in "What do you need done?". Different
   * people, places and moments from the rail above, so the page never shows
   * the same photograph twice. Landscape.
   */
  "service-plumbing": {
    alt: "A plumber crouched in a trench, laying a green water pipe",
    brief: "Plumber replacing a tap, Kisumu",
    ratio: "3 / 2",
    min: 1600,
    credit: { author: "Mungai Kiroga", source: `${COMMONS}Installing_water_pipes.jpg`, license: BY_SA },
  },
  "service-cleaning": {
    alt: "Someone washing clothes by hand in a basin outside a house",
    brief: "Cleaner in a living room, Mombasa",
    ratio: "3 / 2",
    min: 1600,
    credit: { author: "Bearbrave", source: `${COMMONS}Washing_Clothes.jpg`, license: BY_SA },
  },
  "service-moving": {
    alt: "Two men pushing a handcart stacked with metal frames along a road",
    brief: "Movers on a stairwell, Nairobi",
    ratio: "3 / 2",
    min: 1600,
    credit: { author: "Kimathinjoki", source: `${COMMONS}Human_pushed_cart_(mkokoteni).jpg`, license: BY_SA },
  },
  "service-electrical": {
    alt: "A technician working on fittings inside a cabin with small windows",
    brief: "Electrician at a DB board, Mombasa",
    ratio: "3 / 2",
    min: 1600,
    credit: { author: "Ubenkiff", source: `${COMMONS}Electrical_fitting.jpg`, license: BY_SA },
  },
};
