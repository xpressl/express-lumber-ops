"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { MouldingNav } from "@/components/moulding/moulding-nav";
import { PrintButton } from "@/components/moulding/print-button";
import { OpBuyTable } from "@/components/moulding/op-buy-table";
import { downloadEagleEntryCsv, downloadPurchasingCsv } from "@/components/moulding/op-csv";
import { BUY_GROUPS, buyLines } from "@/lib/moulding/purchasing";

const ALL_LINES = buyLines();
const NO_VENDOR = "__none__";

export default function OrderPointsPage() {
  const [vendor, setVendor] = useState("all");

  const vendors = useMemo(
    () => [...new Set(ALL_LINES.map((l) => l.vendor).filter((v): v is string => !!v))].sort(),
    [],
  );
  const lines = useMemo(
    () =>
      ALL_LINES.filter((l) =>
        vendor === "all" ? true : vendor === NO_VENDOR ? !l.vendor : l.vendor === vendor,
      ),
    [vendor],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Order points for purchasing"
        description="Dec 13, 2026. Send this sheet to purchasing."
        breadcrumbs={[{ label: "Moulding", href: "/moulding" }, { label: "Order points" }]}
      />
      <MouldingNav />

      <div className="print-break-avoid rounded-lg border border-border bg-card p-4 print:bg-white print:text-black">
        <h2 className="text-lg font-bold">How to use</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px]">
          <li>
            <b>Reorder</b> when on hand (LF) drops to the order point.
          </li>
          <li>
            <b>Order up to the max.</b>
          </li>
          <li>
            Enter per-length numbers on the <b>LENGTH SKUs in pieces</b>. Never on the header (headers hold only committed footage).
          </li>
        </ul>
        <p className="mt-3 text-[11px] text-muted-foreground print:text-black">
          Lead time 1 week; review 1 week for weekly vendors (ALPIN) and 2 weeks for others. Order point = weekly sales x lead time + safety stock. Max = order point + weekly sales x review weeks.
        </p>
      </div>

      <div className="print:hidden flex flex-wrap items-center gap-2">
        <select
          aria-label="Filter by vendor"
          value={vendor}
          onChange={(e) => setVendor(e.target.value)}
          className="h-8 rounded-md border border-input bg-background px-2 text-sm"
        >
          <option value="all">All vendors</option>
          {vendors.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
          <option value={NO_VENDOR}>No vendor</option>
        </select>
        <PrintButton />
        <Button variant="outline" size="sm" onClick={() => downloadPurchasingCsv(lines)}>
          <Download size={14} className="mr-1.5" />
          Download CSV for purchasing
        </Button>
        <Button variant="outline" size="sm" onClick={() => downloadEagleEntryCsv(lines)}>
          <Download size={14} className="mr-1.5" />
          Download per-length Eagle entry
        </Button>
      </div>

      {BUY_GROUPS.map((g) => {
        const gl = lines.filter((l) => l.group === g.id);
        return gl.length ? <OpBuyTable key={g.id} group={g} lines={gl} /> : null;
      })}
    </div>
  );
}
