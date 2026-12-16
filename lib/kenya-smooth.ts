/**
 * The Kenya outline from lib/kenya.ts, drawn with curves.
 *
 * lib/kenya.ts is generated boundary data (235 points, Douglas–Peucker) and
 * is never edited by hand. Joined with straight lines it reads as a jagged
 * polygon at the size the homepage now draws it. This passes the SAME points
 * through a centripetal-free, uniform Catmull–Rom spline converted to cubic
 * Béziers, which goes through every original point: the border is not moved,
 * only the corners between points are rounded. Lake Victoria's gulf and the
 * northern border keep their shape because the curve is pinned to them.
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

const r = (n: number) => +n.toFixed(2);

/**
 * `tension` 0 is a straight polygon; 1 is the full Catmull–Rom curve. 0.6
 * rounds the simplification's corners without bulging the coast.
 */
export function smoothClosedPath(pts: Pt[], tension = 0.6): string {
  const n = pts.length;
  const k = tension / 6;
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    d += `C${r(c1[0])},${r(c1[1])} ${r(c2[0])},${r(c2[1])} ${p2[0]},${p2[1]}`;
  }
  return `${d}Z`;
}

const RAW = points(KENYA_PATH);
// The generated path repeats its first point at the end; a closed spline must
// not visit it twice or it draws a kink there.
const UNIQUE =
  RAW.length > 1 && RAW[0][0] === RAW[RAW.length - 1][0] && RAW[0][1] === RAW[RAW.length - 1][1]
    ? RAW.slice(0, -1)
    : RAW;

export const KENYA_SMOOTH_PATH = smoothClosedPath(UNIQUE);
