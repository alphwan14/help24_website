/**
 * Every photograph the homepage has room for, and what each one should show.
 *
 * HOW TO ADD A PHOTO. Save it as `public/photos/<id>.jpg` (the id is the key
 * below) and redeploy. Nothing else changes: `PhotoSlot` looks for the file at
 * build time and renders it through next/image, which resizes and compresses
 * it for each screen. Until the file exists, the slot renders a quiet empty
 * frame of the right shape, so the layout already holds its final proportions.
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

export interface PhotoSpec {
  /** Alt text, describing the photograph that should be there. */
  alt: string;
  /** Shown inside the empty frame, so whoever shoots it knows what is wanted. */
  brief: string;
  /** Width / height, as CSS `aspect-ratio`. The slot is always this shape. */
  ratio: string;
  /** Smallest useful source width, in pixels. */
  min: number;
  /** `object-position` for the crop. */
  focus?: string;
}

export const PHOTOS: Record<PhotoId, PhotoSpec> = {
  "plumber-mombasa": {
    alt: "A plumber fixing the pipe under a kitchen sink in Mombasa",
    brief: "Plumber under a kitchen sink, Mombasa",
    ratio: "4 / 5",
    min: 1200,
  },
  "cleaner-nairobi": {
    alt: "A cleaner washing the floor of an empty apartment in Nairobi",
    brief: "Cleaner in an empty flat, Nairobi",
    ratio: "4 / 5",
    min: 1200,
  },
  "mover-kisumu": {
    alt: "Two movers carrying a sofa to a lorry in Kisumu",
    brief: "Movers loading a lorry, Kisumu",
    ratio: "4 / 5",
    min: 1200,
  },
  "electrician-nairobi": {
    alt: "An electrician testing a wall socket in a Nairobi house",
    brief: "Electrician testing a socket, Nairobi",
    ratio: "4 / 5",
    min: 1200,
  },
  "driver-mombasa": {
    alt: "A driver beside a car outside a home in Mombasa, ready for the school run",
    brief: "Driver beside the car, Mombasa",
    ratio: "4 / 5",
    min: 1200,
  },
  /*
   * The full-bleed photograph. Wide on a desktop, tall on a phone, from ONE
   * file: shoot it landscape with the person in the RIGHT half, because the
   * headline sits over the left half. `focus` keeps them in frame when a phone
   * crops it to a portrait, where the text sits below them over the scrim.
   */
  "fundi-at-work": {
    alt: "A fundi at work on a job in Mombasa",
    brief: "A fundi at work, wide, person on the right",
    ratio: "16 / 9",
    min: 2400,
    focus: "72% 40%",
  },
  /*
   * The four photographed trades in "What do you need done?". Different
   * people, places and moments from the rail above, so the page never shows
   * the same photograph twice. Landscape.
   */
  "service-plumbing": {
    alt: "A plumber replacing a tap in a Kisumu kitchen",
    brief: "Plumber replacing a tap, Kisumu",
    ratio: "3 / 2",
    min: 1600,
  },
  "service-cleaning": {
    alt: "A cleaner mopping a living room floor in Mombasa",
    brief: "Cleaner in a living room, Mombasa",
    ratio: "3 / 2",
    min: 1600,
  },
  "service-moving": {
    alt: "Movers carrying boxes down a stairwell in Nairobi",
    brief: "Movers on a stairwell, Nairobi",
    ratio: "3 / 2",
    min: 1600,
  },
  "service-electrical": {
    alt: "An electrician working on a distribution board in Mombasa",
    brief: "Electrician at a DB board, Mombasa",
    ratio: "3 / 2",
    min: 1600,
  },
};
