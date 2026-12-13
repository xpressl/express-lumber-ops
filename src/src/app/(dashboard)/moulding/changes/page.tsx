"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MouldingNav } from "@/components/moulding/moulding-nav";
import { PrintButton } from "@/components/moulding/print-button";
import { ProfileTable } from "@/components/moulding/profile-table";
import { CountSheets, FixesList, RegularsTable } from "@/components/moulding/changes-extras";
import { countDates, profiles, regulars } from "@/lib/moulding/data";
import { downloadCsv, toCsv } from "@/lib/moulding/csv";

/** Build and download the one-row-per-length-SKU CSV plus regulars. */
function exportCsv() {
  const headers = ["SKU", "description", "length ft", "length SKU", "pieces", "LF", "count date", "bin", "crayon", "retail/pc", "cost/pc", "kind"];
  const rows: (string | number | null)[][] = [];
  for (const p of profiles) {
    for (const l of p.lengths) {
      rows.push([p.sku, p.description, l.lengthFt, l.sku, l.pieces, l.lf, l.countDate, l.bin, l.crayon, l.retailPc, l.costPc, "random length"]);
    }
  }
  for (const r of regulars) {
    rows.push([r.sku, r.description, null, r.sku, r.count, null, r.countDate, r.bin, null, null, null, "regular"]);
  }
  downloadCsv("moulding-changes-2026-12-13.csv", toCsv(headers, rows));
}

export default function MouldingChangesPage() {
  const [q, setQ] = useState("");
  const [date, setDate] = useState<string | null>(null);
  const dates = countDates();

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return profiles.filter(
      (p) => (!date || p.countDate === date) && (!s || p.sku.toLowerCase().includes(s) || p.description.toLowerCase().includes(s)),
    );
  }, [q, date]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="What changed"
        breadcrumbs={[{ label: "Moulding", href: "/moulding" }, { label: "What changed" }]}
        actions={
          <>
            <Button size="sm" onClick={exportCsv} className="print:hidden">
              <Download size={14} className="mr-1.5" /> Download CSV
            </Button>
            <PrintButton />
          </>
        }
      />
      <MouldingNav />

      <Card>
        <CardHeader><CardTitle className="font-bold">Changed to random length ({rows.length})</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <Input className="max-w-xs" placeholder="Search SKU or description" value={q} onChange={(e) => setQ(e.target.value)} />
            <Button size="sm" variant={date === null ? "default" : "outline"} onClick={() => setDate(null)}>All dates</Button>
            {dates.map((d) => (
              <Button key={d.date} size="sm" variant={date === d.date ? "default" : "outline"} onClick={() => setDate(d.date)}>
                {d.date}
              </Button>
            ))}
          </div>
          <ProfileTable rows={rows} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="font-bold">Kept as regular SKUs ({regulars.length})</CardTitle></CardHeader>
        <CardContent><RegularsTable /></CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="font-bold">Fixed in Eagle 12/13 afternoon</CardTitle></CardHeader>
          <CardContent><FixesList /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="font-bold">Count sheets by date</CardTitle></CardHeader>
          <CardContent><CountSheets /></CardContent>
        </Card>
      </div>
    </div>
  );
}
