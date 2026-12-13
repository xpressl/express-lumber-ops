import { cn } from "@/lib/utils";

const COLORS: Record<string, string> = {
  White: "#ffffff",
  Yellow: "#facc15",
  Orange: "#f97316",
  Red: "#dc2626",
  Blue: "#2563eb",
  Green: "#16a34a",
  Black: "#111111",
};

/**
 * Crayon mark for a stick length, e.g. "Blue + White" draws a blue chip with a white stripe.
 * Renders nothing when the length has no crayon color.
 */
export function CrayonSwatch({ crayon, showLabel = true, className }: { crayon: string | null; showLabel?: boolean; className?: string }) {
  if (!crayon) return <span className="text-muted-foreground/50">—</span>;
  const [base, stripe] = crayon.split("+").map((s) => s.trim());
  const bg = COLORS[base ?? ""] ?? "#999";
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        aria-hidden
        className="inline-block h-3.5 w-6 rounded-sm border border-black/30 print:[print-color-adjust:exact]"
        style={{
          background: stripe
            ? `linear-gradient(180deg, ${bg} 0 60%, ${COLORS[stripe] ?? "#fff"} 60% 100%)`
            : bg,
        }}
      />
      {showLabel && <span className="text-xs">{crayon}</span>}
    </span>
  );
}
