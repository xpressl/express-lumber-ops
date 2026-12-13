import { parseCSV } from "@/lib/bridge/parsers/csv-parser";
import type { ExpectedStateRow } from "./types";

export type Field = "sku" | "qoh" | "bin" | "lastPhys";

/** Header names seen in Eagle item exports, lower-cased, per field. */
const ALIASES: Record<Field, string[]> = {
  sku: ["sku", "item", "item number", "item #", "item no", "itemnumber", "item_number"],
  qoh: ["qoh", "on hand", "qty on hand", "quantity on hand", "onhand", "qty_on_hand"],
  bin: ["bin", "location", "loc", "primary location", "bin location"],
  lastPhys: ["last phys inv", "last phys", "last physical", "last physical inventory", "last_phys_date", "lastphys"],
};

export type ColumnMap = Partial<Record<Field, string>>;

/** Guess which export column holds each field. */
export function guessColumns(headers: string[]): ColumnMap {
  const map: ColumnMap = {};
  for (const field of Object.keys(ALIASES) as Field[]) {
    const hit = headers.find((h) => ALIASES[field].includes(h.trim().toLowerCase()));
    if (hit) map[field] = hit;
  }
  return map;
}

export interface CompareLine {
  sku: string;
  kind: ExpectedStateRow["kind"];
  expectedQoh: number | null;
  eagleQoh: number | null;
  expectedBin: string;
  eagleBin: string | null;
  expectedLastPhys: string;
  eagleLastPhys: string | null;
  problems: string[];
}

export interface CompareResult {
  lines: CompareLine[];
  matched: number;
  missing: number;
  withProblems: number;
}

/** Normalise a date like 12/1/2026 or 2026-12-01 to MM/DD/YYYY. */
export function normDate(v: string | null | undefined): string | null {
  if (!v) return null;
  const s = v.trim().split(" ")[0] ?? "";
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
  if (m) {
    const y = m[3]!.length === 2 ? `20${m[3]}` : m[3]!;
    return `${m[1]!.padStart(2, "0")}/${m[2]!.padStart(2, "0")}/${y}`;
  }
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[2]}/${m[3]}/${m[1]}` : s || null;
}

function toNum(v: string | undefined): number | null {
  if (v === undefined || v.trim() === "") return null;
  const n = Number(v.replace(/[,\s]/g, ""));
  return Number.isFinite(n) ? n : null;
}

/**
 * Compare an Eagle item export (CSV text) with the expected state.
 * Header quantities are not checked (they hold only committed footage).
 */
export function compareExport(csv: string, expected: ExpectedStateRow[], columns?: ColumnMap): CompareResult & { headers: string[]; columns: ColumnMap } {
  const parsed = parseCSV(csv);
  const cols = { ...guessColumns(parsed.headers), ...columns };
  const bySku = new Map<string, Record<string, string>>();
  if (cols.sku) {
    for (const r of parsed.rows) bySku.set((r.data[cols.sku] ?? "").trim().toUpperCase(), r.data);
  }

  const lines = expected.map((e): CompareLine => {
    const row = bySku.get(e.sku.toUpperCase());
    const eagleQoh = row && cols.qoh ? toNum(row[cols.qoh]) : null;
    const eagleBin = row && cols.bin ? (row[cols.bin] ?? "").trim() || null : null;
    const eagleLastPhys = row && cols.lastPhys ? normDate(row[cols.lastPhys]) : null;
    const problems: string[] = [];
    if (!row) problems.push("Not in export");
    else {
      if (cols.qoh && e.kind !== "header" && e.expected_qoh !== null && eagleQoh !== e.expected_qoh) {
        problems.push(eagleQoh !== null && eagleQoh < e.expected_qoh ? "QOH lower (sales since count?)" : "QOH differs");
      }
      if (cols.bin && eagleBin?.toUpperCase() !== e.bin.toUpperCase()) problems.push("Bin differs");
      if (cols.lastPhys && eagleLastPhys !== e.last_phys_date) problems.push("Last Phys differs");
    }
    return {
      sku: e.sku, kind: e.kind, expectedQoh: e.expected_qoh, eagleQoh,
      expectedBin: e.bin, eagleBin, expectedLastPhys: e.last_phys_date, eagleLastPhys, problems,
    };
  });

  return {
    headers: parsed.headers,
    columns: cols,
    lines,
    matched: lines.filter((l) => l.problems.length === 0).length,
    missing: lines.filter((l) => l.problems.includes("Not in export")).length,
    withProblems: lines.filter((l) => l.problems.length > 0).length,
  };
}
