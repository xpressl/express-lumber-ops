"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Issue } from "@/lib/moulding/types";

export const PRIORITY_STYLE: Record<string, string> = {
  High: "bg-red-100 text-red-800 border-red-300",
  Medium: "bg-amber-100 text-amber-900 border-amber-300",
  Low: "bg-gray-100 text-gray-700 border-gray-300",
  Info: "bg-sky-100 text-sky-800 border-sky-300",
};

/** Small colored priority badge. */
export function PriorityBadge({ priority }: { priority: string }) {
  return (
    <Badge variant="outline" className={cn(PRIORITY_STYLE[priority] ?? PRIORITY_STYLE["Low"])}>
      {priority}
    </Badge>
  );
}

/** Compact card for one issue. */
export function IssueCard({ issue }: { issue: Issue }) {
  return (
    <Card>
      <CardContent className="space-y-1.5 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold">#{issue.id}</span>
          <PriorityBadge priority={issue.priority} />
          <span className="text-sm text-muted-foreground">{issue.area}</span>
          {issue.status === "fixed" && (
            <Badge className="ml-auto bg-green-600 text-white">Fixed 12/13</Badge>
          )}
        </div>
        {issue.skus && <p className="break-words font-mono text-xs text-muted-foreground">{issue.skus}</p>}
        <p className="text-sm">{issue.finding}</p>
        <p className="text-sm">
          <b>Do:</b> {issue.action}
        </p>
        {issue.status === "fixed" && issue.statusNote && <p className="text-xs text-green-700">{issue.statusNote}</p>}
      </CardContent>
    </Card>
  );
}
