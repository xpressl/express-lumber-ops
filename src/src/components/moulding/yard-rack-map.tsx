"use client";

import { cn } from "@/lib/utils";
import { yard } from "@/lib/moulding/data";
import type { Abc, YardRow } from "@/lib/moulding/types";

const ROWS = "ABCDEFGHIJKLMN".split("").reverse();
const BAYS = [1, 2, 3, 4, 5, 6, 7];

const ABC_STYLE: Record<Abc, string> = {
  A: "bg-copper text-copper-foreground",
  B: "bg-copper/50 text-foreground",
  C: "bg-copper/20 text-foreground",
  N: "bg-muted text-muted-foreground",
};

const isPrime = (bay: number, row: string) => bay <= 3 && row >= "C" && row <= "G";

/** Rack grid: bays across, rows up (A at the floor), SKUs colored by ABC. */
export function YardRackMap() {
  const off = yard.filter((r) => r.bay === null);
  const at = (bay: number, row: string): YardRow[] => yard.filter((r) => r.bay === bay && r.row === row);
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Rack map</h2>
      <div className="flex flex-wrap items-center gap-3 text-xs">
        {(["A", "B", "C", "N"] as Abc[]).map((a) => (
          <span key={a} className={cn("rounded px-2 py-0.5", ABC_STYLE[a])}>{a}</span>
        ))}
        <span className="rounded px-2 py-0.5 ring-2 ring-red-500">Move closer</span>
        <span className="rounded bg-primary/10 px-2 py-0.5">Prime zone</span>
      </div>
      <div className="overflow-x-auto">
        <div className="grid min-w-[760px] gap-px" style={{ gridTemplateColumns: "2rem repeat(7, minmax(0, 1fr))" }}>
          <div />
          {BAYS.map((b) => (
            <div key={b} className="px-1 pb-1 text-center text-xs font-semibold">
              M0{b}
              {b === 1 && <div className="text-[10px] font-normal text-muted-foreground">near cutting / loading</div>}
            </div>
          ))}
          {ROWS.map((row) => (
            <RackRow key={row} row={row} cells={BAYS.map((b) => ({ bay: b, items: at(b, row) }))} />
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Prime zone: bays M01–M03, rows C–G (waist to shoulder). Row A is the floor.</p>
      {off.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold">Not on the racks (BACK / yard)</h3>
          <p className="font-mono text-xs text-muted-foreground">{off.map((r) => `${r.sku} (${r.bin})`).join(", ")}</p>
        </div>
      )}
    </section>
  );
}

function RackRow({ row, cells }: { row: string; cells: { bay: number; items: YardRow[] }[] }) {
  return (
    <>
      <div className="flex items-center justify-center text-xs font-semibold">{row}</div>
      {cells.map(({ bay, items }) => (
        <div
          key={bay}
          className={cn(
            "flex min-h-9 flex-wrap content-start gap-1 border border-border/40 p-1",
            isPrime(bay, row) && "bg-primary/10",
          )}
        >
          {isPrime(bay, row) && row === "G" && items.length === 0 && <span className="text-[9px] text-muted-foreground">Prime zone</span>}
          {items.map((r) => (
            <span
              key={r.sku}
              title={`${r.sku} ${r.bin} ${r.description}`}
              className={cn(
                "rounded px-1 font-mono text-[10px] leading-4",
                ABC_STYLE[r.abc],
                r.move === "Move closer" && "ring-2 ring-red-500",
              )}
            >
              {r.sku}
            </span>
          ))}
        </div>
      ))}
    </>
  );
}
