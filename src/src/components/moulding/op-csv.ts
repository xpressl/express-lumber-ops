import { splitText } from "@/lib/moulding/data";
import { profiles } from "@/lib/moulding/data";
import { BUY_GROUPS, type BuyLine } from "@/lib/moulding/purchasing";
import { downloadCsv, toCsv } from "@/lib/moulding/csv";

/** Download the purchasing sheet (one row per SKU) for the lines shown. */
export function downloadPurchasingCsv(lines: BuyLine[]): void {
  const rows = BUY_GROUPS.flatMap((g) =>
    lines
      .filter((l) => l.group === g.id)
      .map((l) => [
        g.title, l.sku, l.description, l.vendor, l.op.unit, l.op.onHandNow, l.op.orderPoint, l.op.max,
        l.group === "order-now" ? l.suggestQty : null,
        splitText(l.op.splitOp), splitText(l.op.splitMax), l.reason ?? l.op.action,
      ]),
  );
  const headers = ["Group", "SKU", "Description", "Vendor", "Unit", "On hand now", "Order point", "Max", "Suggested order", "Split at order point (pcs)", "Split at max (pcs)", "Why"];
  downloadCsv("moulding-order-points-2026-12-13.csv", toCsv(headers, rows));
}

/** Download one row per (profile, length) with per-piece order point and max for Eagle entry. */
export function downloadEagleEntryCsv(lines: BuyLine[]): void {
  const rows: (string | number | null)[][] = [];
  for (const l of lines) {
    const p = profiles.find((x) => x.sku === l.sku);
    if (!p || !p.orderPoint) continue;
    const lengths = new Set([...p.orderPoint.splitOp, ...p.orderPoint.splitMax].map((s) => s.length));
    for (const len of [...lengths].sort((a, b) => a - b)) {
      const sku = p.lengths.find((x) => x.lengthFt === len)?.sku ?? "";
      rows.push([
        p.sku, len, sku || "add length SKU first",
        p.orderPoint.splitOp.find((s) => s.length === len)?.pieces ?? 0,
        p.orderPoint.splitMax.find((s) => s.length === len)?.pieces ?? 0,
      ]);
    }
  }
  const headers = ["sku", "length ft", "length SKU", "order point pcs", "max pcs"];
  downloadCsv("moulding-eagle-length-entry-2026-12-13.csv", toCsv(headers, rows));
}
