import { existsSync } from "node:fs";
import { join } from "node:path";
import { PAYMENTS } from "@/lib/site";

/**
 * The two mobile-money rails, as name plates.
 *
 * OFFICIAL ARTWORK ONLY, OR PLAIN TEXT. A logo drawn by hand in a brand's
 * colour is an imitation of someone else's trademark, so until Help24 has the
 * real files each plate carries the rail's name in the site's own text face.
 * To use the official marks, save them from the Safaricom and Airtel brand
 * kits as:
 *
 *   public/brand/payments/mpesa.svg          (or .png)
 *   public/brand/payments/airtel-money.svg   (or .png)
 *
 * and redeploy. The plate finds the file at build time and shows it instead
 * of the text, at the plate's height. Server-only for that reason; the escrow
 * flow receives the rendered plates as a prop.
 *
 * Airtel Money is named ahead of its integration by owner decision; see
 * PAYMENTS in lib/site.ts, which is where that promise is managed.
 */

const RAILS = [
  { id: "mpesa", name: "M-Pesa" },
  { id: "airtel-money", name: "Airtel Money" },
] as const;

function artwork(id: string): string | null {
  for (const ext of ["svg", "png"]) {
    if (existsSync(join(process.cwd(), "public", "brand", "payments", `${id}.${ext}`))) {
      return `/brand/payments/${id}.${ext}`;
    }
  }
  return null;
}

export function PayMarks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`} aria-label={`Pay with ${PAYMENTS.methods}`}>
      {RAILS.map((r) => {
        const src = artwork(r.id);
        return (
          <li key={r.id} className="flex h-11 items-center rounded-button bg-card px-4 ring-1 ring-border">
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element -- a small static mark; next/image adds nothing here
              <img src={src} alt={r.name} className="h-6 w-auto" />
            ) : (
              <span className="text-body-lg font-semibold text-text-primary">{r.name}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
