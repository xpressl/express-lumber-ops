import { CheckCircle2 } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LIVE_CHECK_FIXES, countDates, fmt, regulars } from "@/lib/moulding/data";

/** Table of SKUs kept as regular (non-random-length) items. */
export function RegularsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {["SKU", "Description", "Unit", "Counted", "QOH set", "Bin", "Date", "Note"].map((h) => <TableHead key={h}>{h}</TableHead>)}
        </TableRow>
      </TableHeader>
      <TableBody>
        {regulars.map((r) => (
          <TableRow key={r.sku}>
            <TableCell className="font-mono font-bold">{r.sku}</TableCell>
            <TableCell>{r.description}</TableCell>
            <TableCell>{r.unit}</TableCell>
            <TableCell>{fmt(r.count)}</TableCell>
            <TableCell>{fmt(r.qohSet)}</TableCell>
            <TableCell>{r.bin}</TableCell>
            <TableCell>{r.countDate}</TableCell>
            <TableCell className="max-w-[240px] truncate" title={r.note ?? undefined}>{r.note ?? "—"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** Checklist of fixes made in Eagle after the live check. */
export function FixesList() {
  return (
    <ul className="space-y-1.5">
      {LIVE_CHECK_FIXES.map((f) => (
        <li key={f} className="flex items-start gap-2 text-sm">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-green-600" />
          {f}
        </li>
      ))}
    </ul>
  );
}

/** Count sheet dates, each with its SKU chips. */
export function CountSheets() {
  return (
    <div className="space-y-2">
      {countDates().map((d) => (
        <div key={d.date} className="flex flex-wrap items-center gap-1.5">
          <span className="w-24 shrink-0 text-sm font-bold">{d.date}</span>
          {d.skus.map((s) => (
            <span key={s} className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">{s}</span>
          ))}
        </div>
      ))}
    </div>
  );
}
