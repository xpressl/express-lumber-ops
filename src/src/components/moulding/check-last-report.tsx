"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { eagleCheck, HANDOFF } from "@/lib/moulding/data";

const dash = (v: string | number | null) => (v === null || v === "" ? "—" : v);

/** Section A: the 12/13 3:41 pm live check, problems only. */
export function CheckLastReport() {
  const bad = eagleCheck.filter((r) => r.status !== "ok");
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Last check {HANDOFF.liveCheckAt}</h2>
      <p className="text-4xl font-light">
        {HANDOFF.liveCheckMatched} <span className="text-lg text-muted-foreground">of {HANDOFF.liveCheckTotal} matched</span>
      </p>
      <p className="text-xs text-muted-foreground">
        These rows come from the {HANDOFF.exportAt.split(" ")[1]} export. Many were fixed in the afternoon.
      </p>
      <Table>
        <TableHeader>
          <TableRow>
            {["SKU", "Kind", "Expected", "Eagle QOH 05:22", "Sold since", "Status", "Bin (exp / Eagle)", "Last phys (exp / Eagle)"].map((h) => (
              <TableHead key={h}>{h}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {bad.map((r) => (
            <TableRow key={r.sku}>
              <TableCell className="font-mono">{r.sku}</TableCell>
              <TableCell>{r.kind}</TableCell>
              <TableCell>{dash(r.expected)}</TableCell>
              <TableCell>{dash(r.eagleQoh)}</TableCell>
              <TableCell>{dash(r.soldSince)}</TableCell>
              <TableCell><Badge variant="outline">{r.status}</Badge></TableCell>
              <TableCell className="font-mono text-xs">{dash(r.expectedBin)} / {dash(r.eagleBin)}</TableCell>
              <TableCell className="text-xs">{dash(r.expectedLastPhys)} / {dash(r.eagleLastPhys)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
