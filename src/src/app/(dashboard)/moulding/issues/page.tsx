"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { MouldingNav } from "@/components/moulding/moulding-nav";
import { IssueCard, PriorityBadge } from "@/components/moulding/issue-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { issues, upgrades } from "@/lib/moulding/data";

type StatusFilter = "open" | "fixed" | "all";
const PRIORITIES = ["All", "High", "Medium", "Low", "Info"] as const;

function Tile({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="text-4xl font-light">{value}</p>
      </CardContent>
    </Card>
  );
}

export default function MouldingIssuesPage() {
  const [status, setStatus] = useState<StatusFilter>("open");
  const [priority, setPriority] = useState<(typeof PRIORITIES)[number]>("All");
  const open = issues.filter((i) => i.status === "open");
  const fixed = issues.filter((i) => i.status === "fixed");
  const shown = issues.filter(
    (i) => (status === "all" || i.status === status) && (priority === "All" || i.priority === priority),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Issues & fixes"
        breadcrumbs={[{ label: "Moulding", href: "/moulding" }, { label: "Issues & fixes" }]}
      />
      <MouldingNav />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Tile label="Open High" value={open.filter((i) => i.priority === "High").length} />
        <Tile label="Open Medium" value={open.filter((i) => i.priority === "Medium").length} />
        <Tile label="Open Low / Info" value={open.filter((i) => i.priority === "Low" || i.priority === "Info").length} />
        <Tile label="Fixed 12/13" value={`${fixed.length}/${issues.length}`} />
      </div>
      <div className="flex flex-wrap gap-4 print:hidden">
        <div className="flex gap-1">
          {(["open", "fixed", "all"] as StatusFilter[]).map((s) => (
            <Button key={s} size="sm" variant={status === s ? "default" : "outline"} onClick={() => setStatus(s)}>
              {s[0]!.toUpperCase() + s.slice(1)}
            </Button>
          ))}
        </div>
        <div className="flex gap-1">
          {PRIORITIES.map((p) => (
            <Button key={p} size="sm" variant={priority === p ? "default" : "outline"} onClick={() => setPriority(p)}>
              {p}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {shown.map((i) => (
          <IssueCard key={i.id} issue={i} />
        ))}
        {shown.length === 0 && <p className="text-sm text-muted-foreground">Nothing here.</p>}
      </div>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Upgrades</h2>
        <div className="grid gap-2 lg:grid-cols-2">
          {upgrades.map((u) => (
            <Card key={u.id}>
              <CardContent className="space-y-1 p-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{u.id}</span>
                  <PriorityBadge priority={u.priority} />
                  <span className="text-muted-foreground">{u.area}</span>
                  <span className="ml-auto text-xs">Owner: <b>{u.owner}</b></span>
                </div>
                <p>{u.idea}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
