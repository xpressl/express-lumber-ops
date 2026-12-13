/** Types for the moulding random-length hand-off data (src/data/moulding/*.json). */

export type Abc = "A" | "B" | "C" | "N";

export interface LengthSplit {
  length: number;
  pieces: number;
}

export interface OrderPoint {
  unit: string;
  abc: Abc;
  pattern: string;
  monthsSold: number;
  sales12: number | null;
  avgMonthly: number | null;
  peakMonth: string | null;
  peakQty: number | null;
  weeklyRate: number | null;
  leadWeeks: number | null;
  reviewWeeks: number | null;
  safety: number | null;
  orderPoint: number | null;
  max: number | null;
  currentEagleOp: number | null;
  opBefore: number | null;
  onHandAtCount: number | null;
  onHandNow: number | null;
  monthsOnHand: number | null;
  flags: string[];
  action: string;
  splitMax: LengthSplit[];
  splitOp: LengthSplit[];
  splitBasis: string | null;
}

export interface LengthSku {
  lengthFt: number;
  sku: string;
  description: string;
  pieces: number;
  lf: number;
  countDate: string;
  bin: string;
  retailPc: number | null;
  costPc: number | null;
  crayon: string | null;
}

export interface Profile {
  sku: string;
  description: string;
  vendor: string | null;
  bin: string;
  countDate: string;
  pieces: number;
  lf: number;
  retailFt: number | null;
  costFt: number | null;
  stockCost: number | null;
  sales12Lf: number | null;
  avgMonthlyLf: number | null;
  monthsOnHand: number | null;
  abc: Abc;
  eagleQohBefore: string | null;
  batch: string;
  notes: string | null;
  lengths: LengthSku[];
  orderPoint: OrderPoint | null;
}

export interface RegularSku {
  sku: string;
  description: string;
  unit: string;
  count: number;
  qohSet: number;
  bin: string;
  countDate: string;
  eagleQoh0522: number | null;
  sales12: number | null;
  avgMonthly: number | null;
  batch: string;
  note: string | null;
  orderPoint: OrderPoint | null;
}

export type CountFrequency = "Monthly" | "Quarterly" | "Twice a year";

export interface CycleCountRow {
  bin: string;
  frequency: CountFrequency;
  profile: string;
  description: string;
  lengthFt: number | null;
  sku: string;
  crayon: string | null;
  expected: number;
}

export interface YardRow {
  sku: string;
  description: string;
  abc: Abc;
  avgMonthlyLf: number | null;
  bin: string;
  bay: number | null;
  row: string | null;
  slot: string | null;
  reach: number | null;
  targetZone: string;
  move: string | null;
  swapWith: string | null;
  maxLf: number | null;
  sticksAtMax: number | null;
  longestFt: number | null;
  section: string | null;
  bundleFace: number | null;
  note: string | null;
}

export interface Issue {
  id: number;
  priority: "High" | "Medium" | "Low" | "Info";
  area: string;
  skus: string;
  finding: string;
  action: string;
  status: "open" | "fixed";
  statusNote: string | null;
}

export interface Upgrade {
  id: string;
  priority: string;
  area: string;
  idea: string;
  owner: string;
}

export interface EagleCheckRow {
  sku: string;
  kind: string;
  batch: string;
  expected: number | null;
  eagleQoh: number | null;
  soldSince: number | null;
  receivedAfter: string | null;
  reconciles: string | null;
  expectedBin: string | null;
  eagleBin: string | null;
  expectedLastPhys: string | null;
  eagleLastPhys: string | null;
  status: string;
}

export interface ExpectedStateRow {
  sku: string;
  kind: "header" | "component" | "regular";
  expected_qoh: number | null;
  unit: string;
  bin: string;
  last_phys_date: string;
  source_batch: string;
}
