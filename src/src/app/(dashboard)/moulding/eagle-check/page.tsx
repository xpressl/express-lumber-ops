"use client";

import { PageHeader } from "@/components/shared/page-header";
import { MouldingNav } from "@/components/moulding/moulding-nav";
import { CheckLastReport } from "@/components/moulding/check-last-report";
import { CheckNewExport } from "@/components/moulding/check-new-export";

export default function MouldingEagleCheckPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Eagle check"
        description="Compare a fresh Eagle item export with what we expect. Nothing in Eagle is touched."
        breadcrumbs={[{ label: "Moulding", href: "/moulding" }, { label: "Eagle check" }]}
      />
      <MouldingNav />
      <CheckLastReport />
      <CheckNewExport />
    </div>
  );
}
