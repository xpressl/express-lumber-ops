import { describe, it, expect } from "vitest";
import { compareExport, guessColumns, normDate } from "../eagle-compare";
import type { ExpectedStateRow } from "../types";

const exp = (o: Partial<ExpectedStateRow> & { sku: string }): ExpectedStateRow => ({
  kind: "component", expected_qoh: 10, unit: "EA", bin: "M01A1", last_phys_date: "12/01/2026", source_batch: "t", ...o,
});
const HEAD = "Item Number,Qty On Hand,Location,Last Phys Inv\n";

describe("guessColumns", () => {
  it("maps common Eagle headers", () => {
    expect(guessColumns(["Item Number", "Qty On Hand", "Location", "Last Phys Inv"])).toEqual({
      sku: "Item Number", qoh: "Qty On Hand", bin: "Location", lastPhys: "Last Phys Inv",
    });
  });
});

describe("compareExport", () => {
  it("has no problems for a matching row", () => {
    const r = compareExport(HEAD + "A1,10,M01A1,12/1/2026\n", [exp({ sku: "A1" })]);
    expect(r.lines[0]!.problems).toEqual([]);
    expect(r.matched).toBe(1);
  });
  it("flags lower QOH", () => {
    const r = compareExport(HEAD + "A1,4,M01A1,12/1/2026\n", [exp({ sku: "A1" })]);
    expect(r.lines[0]!.problems).toContain("QOH lower (sales since count?)");
  });
  it("skips the QOH check for headers", () => {
    const r = compareExport(HEAD + "H1,999,M01A1,12/1/2026\n", [exp({ sku: "H1", kind: "header" })]);
    expect(r.lines[0]!.problems).toEqual([]);
  });
  it("flags a SKU missing from the export", () => {
    const r = compareExport(HEAD + "A1,10,M01A1,12/1/2026\n", [exp({ sku: "ZZ" })]);
    expect(r.lines[0]!.problems).toEqual(["Not in export"]);
    expect(r.missing).toBe(1);
  });
});

describe("normDate", () => {
  it("normalises both formats", () => {
    expect(normDate("12/1/2026")).toBe("12/01/2026");
    expect(normDate("2026-12-01")).toBe("12/01/2026");
  });
});
