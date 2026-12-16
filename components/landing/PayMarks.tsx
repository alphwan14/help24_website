import { PAY_MARKS } from "@/lib/tokens";
import { PAYMENTS } from "@/lib/site";

/**
 * The two mobile-money rails, as marks.
 *
 * Typographic stand-ins drawn in each brand's colour on a white plate, which
 * is how both appear on a shop counter in Kenya. They are not the official
 * artwork: when Help24 has the files from the Safaricom and Airtel brand kits,
 * replace the inner text with them and keep the plate and the labels.
 *
 * Airtel Money is named ahead of its integration by owner decision; see
 * PAYMENTS in lib/site.ts, which is where that promise is managed.
 */
export function PayMarks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`} aria-label={`Pay with ${PAYMENTS.methods}`}>
      <li
        className="flex h-11 items-center rounded-button bg-white px-4 shadow-card ring-1 ring-black/5"
      >
        <span className="sr-only">M-Pesa</span>
        <span
          className="text-[19px] font-extrabold italic tracking-[-0.02em]"
          style={{ color: PAY_MARKS.mpesa }}
          aria-hidden
        >
          M-PESA
        </span>
      </li>
      <li
        className="flex h-11 items-center gap-1.5 rounded-button bg-white px-4 shadow-card ring-1 ring-black/5"
      >
        <span className="sr-only">Airtel Money</span>
        <span className="text-[19px] font-bold lowercase tracking-[-0.03em]" style={{ color: PAY_MARKS.airtel }} aria-hidden>
          airtel
        </span>
        <span className="text-[15px] font-semibold lowercase" style={{ color: PAY_MARKS.airtel }} aria-hidden>
          money
        </span>
      </li>
    </ul>
  );
}
