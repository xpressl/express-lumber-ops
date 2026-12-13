import { describe, it, expect } from "vitest";
import { buyLines, classify } from "../purchasing";
import { profiles, regulars } from "../data";
import type { OrderPoint } from "../types";

const op = (flags: string[]): OrderPoint => ({ flags } as unknown as OrderPoint);

describe("classify", () => {
  it("sorts by flag", () => {
    expect(classify(op(["No sales"]), "X")).toBe("do-not-reorder");
    expect(classify(op(["Low / lumpy sales"]), "X")).toBe("to-order");
    expect(classify(op(["Overstocked (>12 months)"]), "X")).toBe("hold");
    expect(classify(op(["Sales falling"]), "X")).toBe("check-first");
    expect(classify(op(["Below order point now"]), "X")).toBe("order-now");
    expect(classify(op([]), "X")).toBe("reorder-rule");
  });
});

describe("buyLines", () => {
  const lines = buyLines();
  const by = (sku: string) => lines.find((l) => l.sku === sku)!;
  it("puts doubtful SKUs in check-first", () => {
    expect(by("MOC2752").group).toBe("check-first");
    expect(by("MOC312").group).toBe("check-first");
  });
  it("suggests max minus on hand for order-now", () => {
    const l = by("MOSCOOP35");
    expect(l.group).toBe("order-now");
    expect(l.suggestQty).toBe(Math.max(0, Math.round(l.op.max! - l.op.onHandNow!)));
  });
  it("covers every SKU with an order point", () => {
    const n = [...profiles, ...regulars].filter((s) => s.orderPoint).length;
    expect(lines).toHaveLength(n);
    expect(lines).toHaveLength(58);
  });
});
