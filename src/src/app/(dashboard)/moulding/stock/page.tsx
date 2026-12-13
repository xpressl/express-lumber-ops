"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MouldingNav } from "@/components/moulding/moulding-nav";
import { StockCard } from "@/components/moulding/stock-card";
import { profiles } from "@/lib/moulding/data";

const FILTERS = ["All", "A", "B", "C"] as const;
const ORDER: Record<string, number> = { A: 0, B: 1, C: 2, N: 3 };

export default function MouldingStockPage() {
  const [abc, setAbc] = useState<(typeof FILTERS)[number]>("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return profiles
      .filter((p) => abc === "All" || p.abc === abc)
      .filter((p) => !s || p.sku.toLowerCase().includes(s) || p.description.toLowerCase().includes(s))
      .sort((a, b) => (ORDER[a.abc] ?? 9) - (ORDER[b.abc] ?? 9) || b.lf - a.lf);
  }, [abc, q]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Stock by length"
        breadcrumbs={[{ label: "Moulding", href: "/moulding" }, { label: "Stock by length" }]}
      />
      <MouldingNav />
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <Button key={f} size="sm" variant={abc === f ? "default" : "outline"} onClick={() => setAbc(f)}>
            {f}
          </Button>
        ))}
        <Input className="max-w-xs" placeholder="Search SKU or description" value={q} onChange={(e) => setQ(e.target.value)} />
        <span className="text-sm text-muted-foreground">{list.length} profiles</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((p) => <StockCard key={p.sku} p={p} />)}
      </div>
    </div>
  );
}
