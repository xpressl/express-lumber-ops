import profilesJson from "@/data/moulding/profiles.json";
import regularsJson from "@/data/moulding/regulars.json";
import cycleJson from "@/data/moulding/cycle-count.json";
import yardJson from "@/data/moulding/yard.json";
import issuesJson from "@/data/moulding/issues.json";
import checkJson from "@/data/moulding/eagle-check.json";
import expectedJson from "@/data/moulding/expected-state.json";
import type {
  CycleCountRow, EagleCheckRow, ExpectedStateRow, Issue, Profile, RegularSku, Upgrade, YardRow,
} from "./types";

/** Hand-off data, built by scripts/moulding/build_moulding_data.py from docs/moulding-handoff. */
export const profiles = profilesJson as unknown as Profile[];
export const regulars = regularsJson as unknown as RegularSku[];
export const cycleCount = cycleJson as unknown as CycleCountRow[];
export const yard = yardJson as unknown as YardRow[];
export const issues = (issuesJson as unknown as { issues: Issue[] }).issues;
export const upgrades = (issuesJson as unknown as { upgrades: Upgrade[] }).upgrades;
export const eagleCheck = checkJson as unknown as EagleCheckRow[];
export const expectedState = expectedJson as unknown as ExpectedStateRow[];

export const HANDOFF = {
  builtOn: "12/13/2026",
  exportAt: "12/13 05:22",
  liveCheckAt: "12/13 3:41 pm",
  liveCheckMatched: 250,
  liveCheckTotal: 284,
} as const;

/** Totals across every converted profile. */
export function totals() {
  return {
    profiles: profiles.length,
    lengthSkus: profiles.reduce((s, p) => s + p.lengths.length, 0),
    pieces: profiles.reduce((s, p) => s + p.pieces, 0),
    lf: profiles.reduce((s, p) => s + p.lf, 0),
    stockCost: profiles.reduce((s, p) => s + (p.stockCost ?? 0), 0),
    regulars: regulars.length,
  };
}

/** Items from the 12/13 live check that still need a person in Eagle. */
export const NEEDS_A_PERSON = [
  {
    sku: "L16P",
    title: "1,200 LF received to the header",
    detail: "Received 12/13 to the header instead of by length. Header shows 1,732 LF against 532 committed.",
    action: "ON HOLD: owner to speak with the office 12/14. Do not credit or change anything until then.",
  },
  {
    sku: "MODY263MDF",
    title: "Header bin M01A7, lengths in M07A7",
    detail: "The header and its lengths point to different bins.",
    action: "Walk to both bins and confirm which is right, then fix the header Location in IMU.",
  },
  {
    sku: "MOC2752",
    title: "5 on hand vs 69 counted on 12/06",
    detail: "44 are committed. Eagle may be right if sales since the count explain it.",
    action: "Check sales since 12/06 before buying; recount if they do not explain the drop.",
  },
] as const;

/** Changes made in Eagle the afternoon of 12/13 after the live check. */
export const LIVE_CHECK_FIXES = [
  "MODY9175-11: count of 3 posted",
  "MOSCOOP7: 384 LF double-counted header stock set to 0",
  "MOSCOOP55: 8 LF double-counted header stock set to 0",
  "Header order points cleared: PCH1, PCH118, L14P, L16P, L18P",
  "Header bins set: L14P M05E7, L18P M05F5, MOC312 M02A5, MOEBG212 M02A1",
  "Last Phys Inv set: PCH1, PCH118, L124P8, L124P12, L124P16",
] as const;

export const NOTES = [
  "MOBA118 count read as 44 sticks = 704 FT (the 16 ft box looked like \"44\" with an extra stroke).",
  "Most live-check differences are sales after the count (last sale date after count date).",
] as const;

/** Top 10 from the hand-off, with what the 12/13 live check already closed. */
export const TOP_TEN = [
  { text: "Finish entering the 12/11 and 12/13 sheets, then check Eagle against expected_state.csv", status: "done" },
  { text: "Clear header order points (PCH1, PCH118, L14P, L16P, L18P); put per-length order points on the length SKUs", status: "partial", note: "Headers cleared 12/13. Per-length order points still to enter." },
  { text: "Move stock on headers back to lengths: L16P, MOSCOOP7, MOSCOOP55", status: "partial", note: "MOSCOOP7 and MOSCOOP55 fixed. L16P on hold: owner to talk to the office 12/14." },
  { text: "Set the prime vendor on 17 headers and every length SKU", status: "open" },
  { text: "Give ST063 a retail price (rings at $0)", status: "open" },
  { text: "Owner: keep or revert the six PFJ profiles (MCC412, MOC312, MOSCOOP35, MOEBG212, MOSCOOP55, MOSCOOP7)", status: "open" },
  { text: "Do not reorder MOC312 on its 12-month rate; confirm with owner", status: "open" },
  { text: "Fix header bins: L14P, L18P, MOC312, MOEBG212, MODY263MDF", status: "partial", note: "Four fixed 12/13. MODY263MDF still open." },
  { text: "Settle duplicate descriptions (MODY7705-35/MODY7605-35, MODY2220/MODY3357, MOAE4346B/MODY7714)", status: "open" },
  { text: "Add LF roll-up to the low-stock report; get real lead times per moulding vendor", status: "open" },
] as const;

/** Count sheets by date (sheet date -> profiles). */
export function countDates(): { date: string; skus: string[] }[] {
  const map = new Map<string, string[]>();
  for (const p of profiles) map.set(p.countDate, [...(map.get(p.countDate) ?? []), p.sku]);
  return [...map.entries()]
    .map(([date, skus]) => ({ date, skus }))
    .sort((a, b) => toTime(a.date) - toTime(b.date));
}

/** Parse MM/DD/YYYY into a timestamp. */
export function toTime(mdy: string): number {
  const [m, d, y] = mdy.split("/").map(Number);
  return new Date(y ?? 0, (m ?? 1) - 1, d ?? 1).getTime();
}

export function fmt(n: number | null | undefined, digits = 0): string {
  if (n === null || n === undefined) return "—";
  return n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function money(n: number | null | undefined): string {
  if (n === null || n === undefined) return "—";
  return "$" + fmt(n, 0);
}

/** "8': 145, 9': 54" style text for a length split. */
export function splitText(split: { length: number; pieces: number }[]): string {
  return split.map((s) => `${s.length}': ${s.pieces}`).join(", ");
}
