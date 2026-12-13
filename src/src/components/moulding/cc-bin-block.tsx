import { CrayonSwatch } from "@/components/moulding/crayon-swatch";
import { Badge } from "@/components/ui/badge";
import { fmt } from "@/lib/moulding/data";
import type { CycleCountRow } from "@/lib/moulding/types";

const TH = "px-2 py-1 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground print:text-black";
const BOX = "h-9 border-b-2 border-black/60";

/** One bin: big mono heading and a row per length with blank Counted / Initials boxes. */
export function CcBinBlock({ bin, rows, blind }: { bin: string; rows: CycleCountRow[]; blind: boolean }) {
  return (
    <section className="print-break-avoid rounded-md border border-border bg-white p-3 text-black dark:bg-card dark:text-foreground print:bg-white print:text-black">
      <h2 className="font-mono text-2xl font-bold">{bin}</h2>
      <table className="mt-1 w-full text-[13px]">
        <thead className="border-b border-border">
          <tr>
            <th className={TH}>Profile</th>
            <th className={TH}>Description</th>
            <th className={TH}>Length</th>
            <th className={TH}>Length SKU</th>
            <th className={TH}>Crayon</th>
            {!blind && <th className={`${TH} text-right`}>Expected</th>}
            <th className={`${TH} w-24`}>Counted</th>
            <th className={`${TH} w-20`}>Initials</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.sku}-${r.bin}`} className="border-b border-border/60 last:border-0">
              <td className="px-2 py-1 font-mono font-semibold">
                {r.profile}{" "}
                <Badge variant="outline" className="ml-1 align-middle text-[10px] print:border-black print:text-black">
                  {r.frequency}
                </Badge>
              </td>
              <td className="px-2 py-1">{r.description}</td>
              <td className="px-2 py-1 text-base font-bold">{r.lengthFt ? `${r.lengthFt}'` : "—"}</td>
              <td className="px-2 py-1 font-mono">{r.sku}</td>
              <td className="px-2 py-1"><CrayonSwatch crayon={r.crayon} /></td>
              {!blind && <td className="px-2 py-1 text-right tabular-nums">{fmt(r.expected)}</td>}
              <td className="px-2 py-1"><div className={BOX} /></td>
              <td className="px-2 py-1"><div className={BOX} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
