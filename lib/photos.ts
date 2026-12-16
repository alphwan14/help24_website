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
  | "fundi-at-work";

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
   * file: shoot it landscape with the person in the left half and room on the
   * right, and `focus` keeps them in frame when a phone crops it to a portrait.
   */
  "fundi-at-work": {
    alt: "A fundi at work on a job in Mombasa",
    brief: "A fundi at work, wide, person on the left",
    ratio: "16 / 9",
    min: 2400,
    focus: "30% 50%",
  },
};
