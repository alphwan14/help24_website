/**
 * Demo content for the homepage. SAMPLE, NOT LIVE.
 *
 * Every module that renders anything from this file carries a visible
 * `<DemoChip/>`. Nothing here is a real post, a real person or a real price
 * someone paid. What IS real:
 *
 *   - Neighbourhood names: each one is in the app's location registry
 *     (lib/generated/places.ts), under the city it is listed with.
 *   - Kind labels, colours and money formats: the app's own
 *     (`kindLabel` in post_model.dart, `cardMoneyLabel` in lib/tokens.ts).
 *   - Price units: the app quotes per task, hour, day, week or month, so a
 *     driver's "KES 30,000/mo" is a format the app really shows.
 *   - The fee rule in ESCROW: 5% of the job, at least KES 30, at most
 *     KES 1,000, paid by the customer; the provider receives the full agreed
 *     price (Terms, section 4).
 *
 * Prices are set where a Kenyan customer would expect them for that job in
 * that city in 2026, not rounded to look good. No timestamps, no counts.
 */

import { cardMoneyLabel, type PostTypeKey, type PricingKey } from "@/lib/tokens";
import type { PhotoId } from "@/lib/photos";

export type Kind = PostTypeKey;

/** The app's words for a post type (PostTypeKindLabel in post_model.dart). */
export const KIND_LABEL: Record<Kind, string> = {
  request: "Needs help",
  offer: "Offering",
  job: "Hiring",
};

export interface DemoRow {
  kind: Kind;
  category: string;
  title: string;
  place: string;
  price: number;
  pricing?: PricingKey;
}

export function moneyFor(row: DemoRow): string | null {
  return cardMoneyLabel(row.kind, row.price, row.pricing ?? "task");
}

/**
 * The phone in the hero: one person's Discover feed in Mombasa. One city, on
 * purpose: Discover shows what is near you first, and a feed that hopped
 * between Kisumu and Mombasa would quietly contradict the page's first claim.
 */
export const PHONE_FEED: DemoRow[] = [
  { kind: "request", category: "Plumbing", title: "Kitchen sink leaking under the cabinet", place: "Nyali, Mombasa", price: 1500 },
  { kind: "offer", category: "Driver", title: "Personal driver, weekdays 7am to 6pm", place: "Kizingo, Mombasa", price: 30000, pricing: "month" },
  { kind: "request", category: "House Cleaning", title: "Deep clean before we move in, 3 bedrooms", place: "Bamburi, Mombasa", price: 0 },
  { kind: "offer", category: "Electrical", title: "Sockets, lighting and DB board faults", place: "Tudor, Mombasa", price: 700, pricing: "hour" },
  { kind: "job", category: "Gardening", title: "Gardener, two days a week", place: "Shanzu, Mombasa", price: 1000, pricing: "day" },
  { kind: "offer", category: "Moving Services", title: "3 tonne lorry with two movers", place: "Likoni, Mombasa", price: 8500, pricing: "day" },
];

/**
 * "Sound like your week?" Each one is the message a customer would actually
 * type, the post it becomes in the app, and the photograph of that trade.
 */
export interface WeekMoment {
  photo: PhotoId;
  message: string;
  row: DemoRow;
}

export const WEEK: WeekMoment[] = [
  {
    photo: "plumber-mombasa",
    message: "The kitchen sink has been leaking since this morning. Can someone come today?",
    row: { kind: "request", category: "Plumbing", title: "Leaking kitchen sink, needs fixing today", place: "Nyali, Mombasa", price: 1500 },
  },
  {
    photo: "cleaner-nairobi",
    message: "We move into the new flat on Saturday. It needs a proper deep clean first.",
    row: { kind: "request", category: "House Cleaning", title: "Deep clean before move-in, 3 bedrooms", place: "Kilimani, Nairobi", price: 6000 },
  },
  {
    photo: "mover-kisumu",
    message: "Moving from Kondele to Milimani this weekend. Two rooms of furniture.",
    row: { kind: "request", category: "Moving Services", title: "Two-room move, Kondele to Milimani", place: "Kondele, Kisumu", price: 0 },
  },
  {
    photo: "electrician-nairobi",
    message: "Half the sockets in the house went off after last night's storm.",
    row: { kind: "request", category: "Electrical", title: "Sockets dead after a power surge", place: "South B, Nairobi", price: 2000 },
  },
  {
    photo: "driver-mombasa",
    message: "Looking for a driver for the school run and errands, Monday to Friday.",
    row: { kind: "job", category: "Driver", title: "Driver for school runs, weekdays", place: "Nyali, Mombasa", price: 30000, pricing: "month" },
  },
];

/**
 * The escrow flow. The job price is the provider's; the fee is computed from
 * the real rule rather than typed, so the two can never disagree.
 */
const JOB = 2500;
const FEE = Math.min(1000, Math.max(30, Math.round(JOB * 0.05)));

export const ESCROW = {
  job: JOB,
  fee: FEE,
  total: JOB + FEE,
  provider: "Juma",
  trade: "plumber",
  approvalHours: 48,
} as const;
