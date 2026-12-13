"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const MOULDING_PAGES = [
  { href: "/moulding", label: "Overview" },
  { href: "/moulding/changes", label: "What changed" },
  { href: "/moulding/stock", label: "Stock by length" },
  { href: "/moulding/order-points", label: "Order points" },
  { href: "/moulding/cycle-count", label: "Cycle count" },
  { href: "/moulding/yard", label: "Yard placement" },
  { href: "/moulding/issues", label: "Issues & fixes" },
  { href: "/moulding/eagle-check", label: "Eagle check" },
] as const;

/** Sub-navigation shared by every moulding page; hidden when printing. */
export function MouldingNav() {
  const pathname = usePathname();
  return (
    <nav className="print:hidden flex gap-1 overflow-x-auto border-b border-border/50 -mt-2">
      {MOULDING_PAGES.map((p) => {
        const active = pathname === p.href;
        return (
          <Link
            key={p.href}
            href={p.href}
            className={cn(
              "whitespace-nowrap px-3 py-2 text-[13px] border-b-2 -mb-px transition-colors",
              active ? "border-primary text-foreground font-medium" : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {p.label}
          </Link>
        );
      })}
    </nav>
  );
}
