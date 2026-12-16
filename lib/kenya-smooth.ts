/**
 * The Kenya outline from lib/kenya.ts, smoothed for display.
 *
 * lib/kenya.ts is generated boundary data (235 points, Douglas–Peucker) and
 * is never edited by hand. Joined with straight lines at the size the
 * homepage now draws it, the simplification shows as stair-steps along the
 * coast and the Lake Victoria shore.
 *
 * This passes the same points through two rounds of Chaikin corner cutting:
 * each corner is replaced by two points a quarter of the way along its
 * edges. The shape converges on a smooth curve inside the original polygon,
 * and the most any border moves is a fraction of one simplification step
 * (well under 1% of the map's width), so every city still sits where its
 * real coordinates put it. Output stays a straight-segment path, which keeps
 * it small enough to inline.
 *
 * Computed once, on the server, at build time.
 */

import { KENYA_PATH } from "./kenya";

type Pt = [number, number];

function points(path: string): Pt[] {
  return path
    .replace(/[MZ]/g, "")
    .split("L")
    .filter(Boolean)
    .map((pair) => pair.split(",").map(Number) as Pt);
}

/** One round of Chaikin's algorithm on a closed polygon. */
function chaikin(pts: Pt[]): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[(i + 1) % pts.length];
    out.push([0.75 * ax + 0.25 * bx, 0.75 * ay + 0.25 * by], [0.25 * ax + 0.75 * bx, 0.25 * ay + 0.75 * by]);
  }
  return out;
}

export function smoothClosedPath(pts: Pt[], rounds = 2): string {
  let p = pts;
  for (let i = 0; i < rounds; i++) p = chaikin(p);
  const f = (n: number) => +n.toFixed(2);
  return `M${p.map(([x, y]) => `${f(x)},${f(y)}`).join("L")}Z`;
}

const RAW = points(KENYA_PATH);
// The generated path repeats its first point at the end; a closed curve must
// not visit it twice or it draws a kink there.
const UNIQUE =
  RAW.length > 1 && RAW[0][0] === RAW[RAW.length - 1][0] && RAW[0][1] === RAW[RAW.length - 1][1]
    ? RAW.slice(0, -1)
    : RAW;

export const KENYA_SMOOTH_PATH = smoothClosedPath(UNIQUE);
