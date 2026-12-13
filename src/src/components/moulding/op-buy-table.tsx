import { fmt, splitText } from "@/lib/moulding/data";
import type { BUY_GROUPS, BuyLine } from "@/lib/moulding/purchasing";
import { cn } from "@/lib/utils";

type Group = (typeof BUY_GROUPS)[number];

const TONE: Record<Group["tone"], string> = {
  destructive: "border-red-500 bg-red-50 text-red-800",
  warning: "border-amber-500 bg-amber-50 text-amber-900",
  default: "border-border bg-muted/40 text-foreground",
  muted: "border-border bg-muted/20 text-muted-foreground",
};

const TH = "px-2 py-1.5 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground print:text-black";
const TD = "px-2 py-1.5 align-top";

/** One purchasing group: colored title bar plus its table of SKUs. */
export function OpBuyTable({ group, lines }: { group: Group; lines: BuyLine[] }) {
  return (
    <section className="print-break-avoid space-y-2">
      <div className={cn("rounded-md border-l-4 px-3 py-2", TONE[group.tone])}>
        <h2 className="text-lg font-bold">
          {group.title} <span className="font-mono text-base">({lines.length})</span>
        </h2>
        <p className="text-xs">{group.hint}</p>
      </div>
      <div className="overflow-x-auto rounded-md border border-border bg-white text-black dark:bg-card dark:text-foreground print:bg-white print:text-black">
        <table className="w-full text-[13px]">
          <thead className="border-b border-border">
            <tr>
              <th className={TH}>SKU</th>
              <th className={TH}>Description</th>
              <th className={TH}>Vendor</th>
              <th className={TH}>Unit</th>
              <th className={cn(TH, "text-right")}>On hand</th>
              <th className={cn(TH, "text-right")}>Order pt</th>
              <th className={cn(TH, "text-right")}>Max</th>
              <th className={cn(TH, "text-right")}>Order</th>
              <th className={TH}>Pcs at order pt</th>
              <th className={TH}>Pcs at max</th>
              <th className={cn(TH, "text-right")}>Mo. on hand</th>
              <th className={TH}>Why</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.sku} className="border-b border-border/60 last:border-0">
                <td className={cn(TD, "font-mono font-semibold whitespace-nowrap")}>{l.sku}</td>
                <td className={TD}>{l.description}</td>
                <td className={cn(TD, "whitespace-nowrap")}>{l.vendor ?? "—"}</td>
                <td className={TD}>{l.op.unit}</td>
                <td className={cn(TD, "text-right tabular-nums")}>{fmt(l.op.onHandNow)}</td>
                <td className={cn(TD, "text-right tabular-nums")}>{fmt(l.op.orderPoint)}</td>
                <td className={cn(TD, "text-right tabular-nums")}>{fmt(l.op.max)}</td>
                <td className={cn(TD, "text-right tabular-nums text-base font-bold")}>
                  {l.group === "order-now" ? fmt(l.suggestQty) : ""}
                </td>
                <td className={cn(TD, "text-xs")}>{splitText(l.op.splitOp) || "—"}</td>
                <td className={cn(TD, "text-xs")}>{splitText(l.op.splitMax) || "—"}</td>
                <td className={cn(TD, "text-right tabular-nums")}>{fmt(l.op.monthsOnHand, 1)}</td>
                <td className={cn(TD, "min-w-48 text-[11px] leading-snug")}>{l.reason ?? l.op.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
