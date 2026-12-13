"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { fmt, yard } from "@/lib/moulding/data";

/** Full yard table with every placement field. */
export function YardTable() {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">All SKUs</h2>
      <Table>
        <TableHeader>
          <TableRow>
            {["SKU", "Description", "ABC", "Avg LF / mo", "Bin", "Reach", "Target zone", "Move", "Swap with", "Max LF", "Sticks at max"].map((h) => (
              <TableHead key={h}>{h}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {yard.map((r) => (
            <TableRow key={r.sku}>
              <TableCell className="font-mono">{r.sku}</TableCell>
              <TableCell>{r.description}</TableCell>
              <TableCell>{r.abc}</TableCell>
              <TableCell>{fmt(r.avgMonthlyLf)}</TableCell>
              <TableCell className="font-mono">{r.bin}</TableCell>
              <TableCell>{r.reach ?? "—"}</TableCell>
              <TableCell className="text-xs">{r.targetZone}</TableCell>
              <TableCell className={r.move === "Move closer" ? "font-semibold text-red-600" : ""}>{r.move ?? "—"}</TableCell>
              <TableCell className="font-mono">{r.swapWith ?? "—"}</TableCell>
              <TableCell>{fmt(r.maxLf)}</TableCell>
              <TableCell>{fmt(r.sticksAtMax)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="text-xs text-muted-foreground">
        Reach score (0 = best): (bay − 1)/2 + row cost (C–G 0, A–B 1, H–J 2, K–L 3, M–N 4).
      </p>
    </section>
  );
}
