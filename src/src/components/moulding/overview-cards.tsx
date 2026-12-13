"use client";

import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { HANDOFF, LIVE_CHECK_FIXES, NEEDS_A_PERSON, NOTES, TOP_TEN } from "@/lib/moulding/data";

/** Items from the live check that still need a person in Eagle. */
export function NeedsPersonCard() {
  return (
    <Card className="border-amber-500/50 bg-amber-500/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-bold">
          <AlertTriangle className="text-amber-600" size={20} /> Needs a person
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-3">
        {NEEDS_A_PERSON.map((n) => (
          <div key={n.sku} className="space-y-1.5 rounded-lg border bg-background p-4">
            <p className="font-mono text-lg font-bold">{n.sku}</p>
            <p className="font-semibold">{n.title}</p>
            <p className="text-sm text-muted-foreground">{n.detail}</p>
            <p className="text-sm font-medium">Do: {n.action}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

/** Live check result, what was fixed, and notes. */
export function LiveCheckCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-bold">Live check {HANDOFF.liveCheckAt}</CardTitle>
        <p className="text-3xl font-light">
          {HANDOFF.liveCheckMatched} <span className="text-base text-muted-foreground">of {HANDOFF.liveCheckTotal} SKUs matched</span>
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-1.5">
          {LIVE_CHECK_FIXES.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-green-600" />
              {f}
            </li>
          ))}
        </ul>
        <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
          {NOTES.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </CardContent>
    </Card>
  );
}

const PILL = {
  done: { label: "Done", cls: "bg-green-100 text-green-800" },
  partial: { label: "Partly", cls: "bg-amber-100 text-amber-800" },
  open: { label: "Open", cls: "bg-muted text-muted-foreground" },
} as const;

/** Top 10 list with a status pill per item. */
export function TopTenCard() {
  return (
    <Card>
      <CardHeader><CardTitle className="font-bold">Top 10 to fix</CardTitle></CardHeader>
      <CardContent>
        <ol className="space-y-3">
          {TOP_TEN.map((t, i) => {
            const pill = PILL[t.status];
            return (
              <li key={t.text} className="flex items-start gap-3 text-sm">
                <span className="w-5 shrink-0 text-right font-bold text-muted-foreground">{i + 1}</span>
                <div className="flex-1">
                  <p>{t.text}</p>
                  {"note" in t && <p className="text-xs text-amber-700">{t.note}</p>}
                </div>
                <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-medium", pill.cls)}>{pill.label}</span>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
