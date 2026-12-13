"use client";

import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { KPICard } from "@/components/shared/kpi-card";
import { Card, CardContent } from "@/components/ui/card";
import { MouldingNav, MOULDING_PAGES } from "@/components/moulding/moulding-nav";
import { LiveCheckCard, NeedsPersonCard, TopTenCard } from "@/components/moulding/overview-cards";
import { fmt, money, totals } from "@/lib/moulding/data";

const DESCRIPTIONS: Record<string, string> = {
  "/moulding/changes": "Everything converted or kept, by profile.",
  "/moulding/stock": "Pieces and LF per length, at a glance.",
  "/moulding/order-points": "When to reorder, and how much.",
  "/moulding/cycle-count": "Which bins to count, and how often.",
  "/moulding/yard": "Where each profile belongs in the yard.",
  "/moulding/issues": "Open problems and the fixes.",
  "/moulding/eagle-check": "Expected vs what Eagle shows.",
};

export default function MouldingOverviewPage() {
  const t = totals();
  return (
    <div className="space-y-6">
      <PageHeader title="Moulding" breadcrumbs={[{ label: "Moulding" }]} />
      <MouldingNav />
      <p className="text-xs text-muted-foreground">Read-only data from the moulding hand-off. Nothing here changes Eagle.</p>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <KPICard title="Profiles converted" value={fmt(t.profiles)} />
        <KPICard title="Length SKUs" value={fmt(t.lengthSkus)} />
        <KPICard title="Pieces" value={fmt(t.pieces)} />
        <KPICard title="Linear feet" value={fmt(t.lf)} />
        <KPICard title="Stock at cost" value={money(t.stockCost)} />
        <KPICard title="Regular SKUs kept" value={fmt(t.regulars)} />
      </div>

      <NeedsPersonCard />

      <div className="grid gap-6 lg:grid-cols-2">
        <LiveCheckCard />
        <TopTenCard />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MOULDING_PAGES.filter((p) => p.href !== "/moulding").map((p) => (
          <Link key={p.href} href={p.href}>
            <Card className="h-full transition-colors hover:bg-muted/50">
              <CardContent className="space-y-1 p-5">
                <p className="font-bold">{p.label}</p>
                <p className="text-sm text-muted-foreground">{DESCRIPTIONS[p.href]}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
