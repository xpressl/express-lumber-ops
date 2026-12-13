"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckColumnMap } from "@/components/moulding/check-column-map";
import { compareExport, type ColumnMap, type Field } from "@/lib/moulding/eagle-compare";
import { downloadCsv, toCsv } from "@/lib/moulding/csv";
import { expectedState } from "@/lib/moulding/data";

const dash = (v: string | number | null) => (v === null || v === "" ? "—" : v);

function Tile({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="text-4xl font-light">{value}</p>
      </CardContent>
    </Card>
  );
}

/** Section B: compare a fresh Eagle export (read in the browser, never uploaded). */
export function CheckNewExport() {
  const [text, setText] = useState("");
  const [overrides, setOverrides] = useState<ColumnMap>({});
  const [showAll, setShowAll] = useState(false);
  const result = useMemo(() => (text.trim() ? compareExport(text, expectedState, overrides) : null), [text, overrides]);

  const onFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setOverrides({});
      setText(String(reader.result ?? ""));
    };
    reader.readAsText(file);
  };

  const lines = result ? (showAll ? result.lines : result.lines.filter((l) => l.problems.length > 0)) : [];
  const download = () => {
    if (!result) return;
    downloadCsv(
      "eagle-check.csv",
      toCsv(
        ["SKU", "Kind", "Expected QOH", "Eagle QOH", "Expected bin", "Eagle bin", "Expected last phys", "Eagle last phys", "Problems"],
        result.lines.map((l) => [l.sku, l.kind, l.expectedQoh, l.eagleQoh, l.expectedBin, l.eagleBin, l.expectedLastPhys, l.eagleLastPhys, l.problems.join("; ")]),
      ),
    );
  };

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold">Check a new Eagle export</h2>
      <div className="space-y-2 print:hidden">
        <input type="file" accept=".csv,text/csv" onChange={(e) => onFile(e.target.files?.[0])} className="block text-sm" />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="…or paste CSV here (first line = headers)"
          rows={4}
          className="w-full rounded-md border border-border bg-background p-2 font-mono text-xs"
        />
        <p className="text-xs text-muted-foreground">Nothing is uploaded. The file is read in your browser.</p>
      </div>
      {result && (
        <>
          <CheckColumnMap headers={result.headers} columns={result.columns} onChange={(f: Field, h) => setOverrides((o) => ({ ...o, [f]: h }))} />
          {result.columns.sku && (
            <>
              <div className="grid grid-cols-3 gap-3">
                <Tile label="Matched" value={result.matched} />
                <Tile label="With problems" value={result.withProblems} />
                <Tile label="Missing from export" value={result.missing} />
              </div>
              <div className="flex gap-2 print:hidden">
                <Button size="sm" variant="outline" onClick={() => setShowAll((s) => !s)}>
                  {showAll ? "Show problems only" : "Show all lines"}
                </Button>
                <Button size="sm" onClick={download}>Download CSV</Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    {["SKU", "Kind", "Exp QOH", "Eagle QOH", "Exp bin", "Eagle bin", "Exp last phys", "Eagle last phys", "Problems"].map((h) => (
                      <TableHead key={h}>{h}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lines.map((l) => (
                    <TableRow key={l.sku}>
                      <TableCell className="font-mono">{l.sku}</TableCell>
                      <TableCell>{l.kind}</TableCell>
                      <TableCell>{dash(l.expectedQoh)}</TableCell>
                      <TableCell>{dash(l.eagleQoh)}</TableCell>
                      <TableCell className="font-mono">{l.expectedBin}</TableCell>
                      <TableCell className="font-mono">{dash(l.eagleBin)}</TableCell>
                      <TableCell>{l.expectedLastPhys}</TableCell>
                      <TableCell>{dash(l.eagleLastPhys)}</TableCell>
                      <TableCell className="space-x-1">
                        {l.problems.length === 0 ? <span className="text-green-700">OK</span> : l.problems.map((p) => <Badge key={p} variant="outline" className="border-red-300 text-red-700">{p}</Badge>)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </>
          )}
        </>
      )}
      <p className="text-xs text-muted-foreground">Header quantities are not checked: a random-length header holds only committed footage.</p>
    </section>
  );
}
