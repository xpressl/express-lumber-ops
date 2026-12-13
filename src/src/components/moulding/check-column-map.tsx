"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ColumnMap, Field } from "@/lib/moulding/eagle-compare";

const FIELDS: { field: Field; label: string }[] = [
  { field: "sku", label: "SKU" },
  { field: "qoh", label: "QOH" },
  { field: "bin", label: "Bin" },
  { field: "lastPhys", label: "Last phys" },
];

/** One Select per field so the user can fix the detected column mapping. */
export function CheckColumnMap({ headers, columns, onChange }: { headers: string[]; columns: ColumnMap; onChange: (field: Field, header: string) => void }) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold">Columns found</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {FIELDS.map(({ field, label }) => (
          <div key={field} className="space-y-1">
            <p className="text-xs text-muted-foreground">{label}</p>
            <Select value={columns[field] ?? ""} onValueChange={(v) => v && onChange(field, v)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Pick column" />
              </SelectTrigger>
              <SelectContent>
                {headers.map((h) => (
                  <SelectItem key={h} value={h}>{h}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>
      {!columns.sku && (
        <p className="rounded-md bg-red-50 p-2 text-sm font-medium text-red-800">
          No SKU column found. Pick the SKU column above.
        </p>
      )}
    </div>
  );
}
