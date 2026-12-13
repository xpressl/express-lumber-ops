import { profiles, regulars } from "./data";
import type { OrderPoint } from "./types";

export type BuyGroup = "order-now" | "check-first" | "reorder-rule" | "to-order" | "hold" | "do-not-reorder";

export const BUY_GROUPS: { id: BuyGroup; title: string; hint: string; tone: "destructive" | "warning" | "default" | "muted" }[] = [
  { id: "order-now", title: "Order now", hint: "Below the order point today. Order up to the max.", tone: "destructive" },
  { id: "check-first", title: "Check before buying", hint: "Sales dropped off or stock is in doubt. Confirm first.", tone: "warning" },
  { id: "reorder-rule", title: "Reorder when low", hint: "Stock is fine now. Reorder at the order point.", tone: "default" },
  { id: "hold", title: "Hold off (overstocked)", hint: "More than 12 months on hand. No buying.", tone: "muted" },
  { id: "to-order", title: "Buy to customer order only", hint: "Sells in fewer than 4 months a year. No order point.", tone: "muted" },
  { id: "do-not-reorder", title: "Do not reorder", hint: "No sales in 12 months. Sell down.", tone: "muted" },
];

export interface BuyLine {
  sku: string;
  description: string;
  vendor: string | null;
  kind: "profile" | "regular";
  op: OrderPoint;
  group: BuyGroup;
  /** Suggested order quantity (max - on hand now) when below the order point. */
  suggestQty: number | null;
  reason: string | null;
}

/** SKUs whose stock is in doubt (open items needing a person). */
const STOCK_IN_DOUBT: Record<string, string> = {
  MOC2752: "Eagle shows 5 vs 69 counted 12/06. Confirm sales since the count before buying.",
  MOC312: "Sales stopped in May when the 17 ft PFJ casings started. Owner to confirm.",
};

/** Sort every SKU with an order-point record into a purchasing group. */
export function classify(op: OrderPoint, sku: string): BuyGroup {
  const f = op.flags;
  if (f.includes("No sales")) return "do-not-reorder";
  if (f.includes("Low / lumpy sales")) return "to-order";
  if (f.includes("Overstocked (>12 months)")) return "hold";
  if (f.includes("Sales falling") || STOCK_IN_DOUBT[sku]) return "check-first";
  if (f.includes("Below order point now")) return "order-now";
  return "reorder-rule";
}

/** Every buy line, profiles first then regular SKUs, biggest sellers first in each group. */
export function buyLines(): BuyLine[] {
  const lines: BuyLine[] = [];
  for (const p of profiles) {
    if (p.orderPoint) lines.push(toLine(p.sku, p.description, p.vendor, "profile", p.orderPoint));
  }
  for (const r of regulars) {
    if (r.orderPoint) lines.push(toLine(r.sku, r.description, null, "regular", r.orderPoint));
  }
  return lines.sort((a, b) => (b.op.sales12 ?? 0) - (a.op.sales12 ?? 0));
}

function toLine(sku: string, description: string, vendor: string | null, kind: BuyLine["kind"], op: OrderPoint): BuyLine {
  const group = classify(op, sku);
  const below = op.flags.includes("Below order point now");
  const suggestQty = below && op.max !== null && op.onHandNow !== null ? Math.max(0, Math.round(op.max - op.onHandNow)) : null;
  const reason = STOCK_IN_DOUBT[sku] ?? (op.flags.includes("Sales falling") ? fallingText(op.action) : null);
  return { sku, description, vendor: vendor ?? null, kind, op, group, suggestQty, reason };
}

/** Pull the "Sales fell off..." sentence out of the builder's action text. */
function fallingText(action: string): string | null {
  const m = action.match(/Sales fell off:[^]*?(?=check whether|$)/);
  return m ? m[0].trim() : null;
}
