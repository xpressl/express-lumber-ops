import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CrayonSwatch } from "./crayon-swatch";
import { fmt } from "@/lib/moulding/data";
import type { Profile } from "@/lib/moulding/types";

/** One profile: totals, order point line, and a bar per stick length. */
export function StockCard({ p }: { p: Profile }) {
  const maxLf = Math.max(1, ...p.lengths.map((l) => l.lf));
  const op = p.orderPoint;
  const below = op?.flags.includes("Below order point now");
  return (
    <Card>
      <CardContent className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-mono text-2xl font-bold">{p.sku}</p>
            <p className="truncate text-sm text-muted-foreground" title={p.description}>{p.description}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <Badge variant="outline">ABC {p.abc}</Badge>
            <span className="text-xs text-muted-foreground">Bin {p.bin}</span>
          </div>
        </div>
        <p className="text-2xl font-light">
          {fmt(p.lf)} <span className="text-sm text-muted-foreground">LF · {fmt(p.pieces)} pcs</span>
        </p>
        <div className="space-y-1.5">
          {[...p.lengths].sort((a, b) => a.lengthFt - b.lengthFt).map((l) => (
            <div key={l.sku} className="flex items-center gap-2 text-sm">
              <span className="w-8 text-right font-medium">{l.lengthFt}&apos;</span>
              <CrayonSwatch crayon={l.crayon} showLabel={false} />
              <div className="h-3 flex-1 rounded-sm bg-muted">
                <div className="h-3 rounded-sm bg-primary/70" style={{ width: `${(l.lf / maxLf) * 100}%` }} />
              </div>
              <span className="w-10 text-right tabular-nums">{fmt(l.pieces)}</span>
            </div>
          ))}
        </div>
        {(op?.orderPoint != null && op.max != null) && (
          <p className="text-xs text-muted-foreground">Reorder at {fmt(op.orderPoint)} LF · up to {fmt(op.max)} LF</p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {below && <Badge variant="destructive">Below order point</Badge>}
          {op?.monthsOnHand != null && <span className="text-xs text-muted-foreground">{fmt(op.monthsOnHand, 1)} months on hand</span>}
          {op?.monthsOnHand == null && p.monthsOnHand != null && <span className="text-xs text-muted-foreground">{fmt(p.monthsOnHand, 1)} months on hand</span>}
        </div>
      </CardContent>
    </Card>
  );
}
