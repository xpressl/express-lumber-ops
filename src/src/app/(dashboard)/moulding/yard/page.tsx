"use client";

import { PageHeader } from "@/components/shared/page-header";
import { MouldingNav } from "@/components/moulding/moulding-nav";
import { PrintButton } from "@/components/moulding/print-button";
import { YardMoveCards } from "@/components/moulding/yard-move-cards";
import { YardRackMap } from "@/components/moulding/yard-rack-map";
import { YardTable } from "@/components/moulding/yard-table";

export default function MouldingYardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Yard placement"
        breadcrumbs={[{ label: "Moulding", href: "/moulding" }, { label: "Yard placement" }]}
        actions={<PrintButton />}
      />
      <MouldingNav />
      <div className="rounded-lg border border-amber-400/60 bg-amber-50 p-4 text-sm text-amber-950 dark:bg-amber-950/30 dark:text-amber-100">
        <p className="font-semibold">Assumption</p>
        <p>
          No rack map exists. A bin reads as M + bay + row letter + slot. M01 is nearest the cutting / loading area. Row A is
          at the floor; rows C–G are waist to shoulder. <b>Please confirm on a walk.</b>
        </p>
      </div>
      <YardMoveCards />
      <YardRackMap />
      <YardTable />
    </div>
  );
}
