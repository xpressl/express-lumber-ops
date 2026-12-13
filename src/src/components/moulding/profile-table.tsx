"use client";

import { Fragment, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CrayonSwatch } from "./crayon-swatch";
import { fmt, money } from "@/lib/moulding/data";
import type { Profile } from "@/lib/moulding/types";

/** Expandable table of converted profiles; each row opens its length SKUs. */
export function ProfileTable({ rows }: { rows: Profile[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead />
          <TableHead>SKU</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Vendor</TableHead>
          <TableHead>Count date</TableHead>
          <TableHead>Lengths</TableHead>
          <TableHead className="text-right">Length SKUs</TableHead>
          <TableHead className="text-right">Pieces</TableHead>
          <TableHead className="text-right">LF</TableHead>
          <TableHead className="text-right">Stock at cost</TableHead>
          <TableHead>Bin</TableHead>
          <TableHead>Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((p) => {
          const isOpen = open === p.sku;
          return (
            <Fragment key={p.sku}>
              <TableRow className="cursor-pointer" onClick={() => setOpen(isOpen ? null : p.sku)}>
                <TableCell>{isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</TableCell>
                <TableCell className="font-mono font-bold">{p.sku}</TableCell>
                <TableCell>{p.description}</TableCell>
                <TableCell>{p.vendor ?? "—"}</TableCell>
                <TableCell>{p.countDate}</TableCell>
                <TableCell>{p.lengths.map((l) => l.lengthFt).join(", ")}</TableCell>
                <TableCell className="text-right">{p.lengths.length}</TableCell>
                <TableCell className="text-right">{fmt(p.pieces)}</TableCell>
                <TableCell className="text-right">{fmt(p.lf)}</TableCell>
                <TableCell className="text-right">{money(p.stockCost)}</TableCell>
                <TableCell>{p.bin}</TableCell>
                <TableCell className="max-w-[200px] truncate" title={p.notes ?? undefined}>{p.notes ?? "—"}</TableCell>
              </TableRow>
              {isOpen && (
                <TableRow className="bg-muted/30 hover:bg-muted/30">
                  <TableCell colSpan={12}>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Length SKU</TableHead>
                          <TableHead>Length ft</TableHead>
                          <TableHead className="text-right">Pieces</TableHead>
                          <TableHead className="text-right">LF</TableHead>
                          <TableHead>Crayon</TableHead>
                          <TableHead className="text-right">Retail/pc</TableHead>
                          <TableHead className="text-right">Cost/pc</TableHead>
                          <TableHead>Bin</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {p.lengths.map((l) => (
                          <TableRow key={l.sku}>
                            <TableCell className="font-mono">{l.sku}</TableCell>
                            <TableCell>{l.lengthFt}</TableCell>
                            <TableCell className="text-right">{fmt(l.pieces)}</TableCell>
                            <TableCell className="text-right">{fmt(l.lf)}</TableCell>
                            <TableCell><CrayonSwatch crayon={l.crayon} /></TableCell>
                            <TableCell className="text-right">{l.retailPc == null ? "—" : "$" + fmt(l.retailPc, 2)}</TableCell>
                            <TableCell className="text-right">{l.costPc == null ? "—" : "$" + fmt(l.costPc, 2)}</TableCell>
                            <TableCell>{l.bin}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableCell>
                </TableRow>
              )}
            </Fragment>
          );
        })}
      </TableBody>
    </Table>
  );
}
