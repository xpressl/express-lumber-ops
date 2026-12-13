"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { fmt, yard } from "@/lib/moulding/data";
import type { YardRow } from "@/lib/moulding/types";

/** Space a SKU needs at its max: sticks, longest length +1 ft, bundle face. */
function SpaceNeeded({ r }: { r: YardRow }) {
  return (
    <p className="text-xs text-muted-foreground">
      Space: <b>{fmt(r.sticksAtMax)}</b> sticks at max · <b>{r.longestFt ? r.longestFt + 1 : "—"} ft</b> long (longest +1) · <b>{fmt(r.bundleFace)}</b> sq in face
    </p>
  );
}

/** Big cards for every "Move closer" row, plus a small list of other moves. */
export function YardMoveCards() {
  const closer = yard.filter((r) => r.move === "Move closer");
  const others = yard.filter((r) => r.move && r.move !== "Move closer");
  const binOf = (sku: string | null) => yard.find((y) => y.sku === sku)?.bin ?? "?";
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Move these ({closer.length})</h2>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {closer.map((r) => (
          <Card key={r.sku} className="ring-1 ring-red-500/40">
            <CardContent className="space-y-1.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-semibold">{r.sku}</span>
                <Badge variant="outline">Reach {r.reach ?? "—"}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{r.description}</p>
              <p className="text-2xl font-light">
                {r.bin} <span className="text-base text-muted-foreground">→ prime zone</span>
              </p>
              {r.swapWith && (
                <p className="text-sm">
                  Swap with <b className="font-mono">{r.swapWith}</b> (bin <b>{binOf(r.swapWith)}</b>)
                </p>
              )}
              <SpaceNeeded r={r} />
            </CardContent>
          </Card>
        ))}
      </div>
      {others.length > 0 && (
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Other moves</h3>
          <ul className="grid gap-1 text-sm sm:grid-cols-2">
            {others.map((r) => (
              <li key={r.sku} className="rounded-md border border-border/50 px-3 py-1.5">
                <span className="font-mono font-medium">{r.sku}</span> · {r.bin} · <b>{r.move}</b>
                {r.swapWith && <> · swap {r.swapWith} ({binOf(r.swapWith)})</>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
