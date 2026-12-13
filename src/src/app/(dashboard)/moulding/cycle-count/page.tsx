"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { MouldingNav } from "@/components/moulding/moulding-nav";
import { PrintButton } from "@/components/moulding/print-button";
import { CcBinBlock } from "@/components/moulding/cc-bin-block";
import { cycleCount } from "@/lib/moulding/data";
import { downloadCsv, toCsv } from "@/lib/moulding/csv";
import type { CountFrequency, CycleCountRow } from "@/lib/moulding/types";
import { cn } from "@/lib/utils";

type Scope = "month" | "quarter" | "all";
const SCOPES: { id: Scope; label: string; freqs: CountFrequency[] }[] = [
  { id: "month", label: "Due this month", freqs: ["Monthly"] },
  { id: "quarter", label: "Quarter", freqs: ["Monthly", "Quarterly"] },
  { id: "all", label: "All", freqs: ["Monthly", "Quarterly", "Twice a year"] },
];

const profilesIn = (f: CountFrequency) => new Set(cycleCount.filter((r) => r.frequency === f).map((r) => r.profile)).size;

const KPIS: { label: string; freq: CountFrequency; note: string }[] = [
  { label: "A: monthly", freq: "Monthly", note: "profiles" },
  { label: "B: quarterly", freq: "Quarterly", note: "profiles" },
  { label: "C: twice a year", freq: "Twice a year", note: "profiles" },
];

/** Group rows by bin, keeping the incoming walk order. */
function groupByBin(rows: CycleCountRow[]): [string, CycleCountRow[]][] {
  const map = new Map<string, CycleCountRow[]>();
  for (const r of rows) map.set(r.bin, [...(map.get(r.bin) ?? []), r]);
  return [...map.entries()];
}

function downloadCountCsv(rows: CycleCountRow[]) {
  const headers = ["Bin", "Frequency", "Profile", "Description", "Length", "Length SKU", "Crayon", "Expected", "Counted"];
  downloadCsv(
    "moulding-cycle-count-2026-12-13.csv",
    toCsv(headers, rows.map((r) => [r.bin, r.frequency, r.profile, r.description, r.lengthFt ? `${r.lengthFt}'` : "", r.sku, r.crayon, r.expected, ""])),
  );
}

export default function CycleCountPage() {
  const [scope, setScope] = useState<Scope>("month");
  const [search, setSearch] = useState("");
  const [blind, setBlind] = useState(false);

  const rows = useMemo(() => {
    const freqs = SCOPES.find((s) => s.id === scope)?.freqs ?? [];
    const q = search.trim().toLowerCase();
    return cycleCount.filter(
      (r) =>
        freqs.includes(r.frequency) &&
        (!q || [r.profile, r.description, r.sku, r.bin].some((v) => v.toLowerCase().includes(q))),
    );
  }, [scope, search]);
  const bins = useMemo(() => groupByBin(rows), [rows]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cycle count"
        description="Walk the bins in order. Count every stick by crayon color."
        breadcrumbs={[{ label: "Moulding", href: "/moulding" }, { label: "Cycle count" }]}
      />
      <MouldingNav />

      <div className="grid grid-cols-3 gap-3 print-break-avoid">
        {KPIS.map((k) => (
          <Card key={k.freq}>
            <CardContent className="p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground print:text-black">{k.label}</p>
              <p className="text-4xl font-bold tabular-nums">{profilesIn(k.freq)}</p>
              <p className="text-xs text-muted-foreground print:text-black">{k.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="print:hidden flex flex-wrap items-center gap-3">
        <div className="flex gap-1">
          {SCOPES.map((s) => (
            <Button key={s.id} size="sm" variant={scope === s.id ? "default" : "outline"} onClick={() => setScope(s.id)}>
              {s.label}
            </Button>
          ))}
        </div>
        <input
          type="search"
          placeholder="Search SKU, bin, description"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-8 w-60 rounded-md border border-input bg-background px-2 text-sm"
        />
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={blind} onCheckedChange={setBlind} />
          Blind count (hide expected)
        </label>
        <PrintButton label="Print count sheet" />
        <Button variant="outline" size="sm" onClick={() => downloadCountCsv(rows)}>
          <Download size={14} className="mr-1.5" />
          Download CSV
        </Button>
      </div>

      <p className={cn("text-sm font-medium", rows.length === 0 && "text-muted-foreground")}>
        {bins.length} bins, {rows.length} lengths to count
      </p>

      <div className="space-y-4">
        {bins.map(([bin, br]) => (
          <CcBinBlock key={bin} bin={bin} rows={br} blind={blind} />
        ))}
      </div>

      <div className="print-break-avoid rounded-lg border border-border p-4 text-[14px]">
        <h2 className="text-base font-bold">When done</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li>Count every stick by crayon color. Write 0 when a length is empty.</li>
          <li>Post through PIP, Selected Items Only, one profile&apos;s SKU range, zero first (PIP finalize adds to on hand).</li>
        </ul>
      </div>
    </div>
  );
}
