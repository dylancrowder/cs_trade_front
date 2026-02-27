"use client"

import type { SkinCondition } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const conditionStyles: Record<SkinCondition, string> = {
  "Factory New": "bg-primary/15 text-primary border-primary/30",
  "Minimal Wear": "bg-success/15 text-success border-success/30",
  "Field-Tested": "bg-warning/15 text-warning border-warning/30",
  "Well-Worn": "bg-chart-5/15 text-chart-5 border-chart-5/30",
  "Battle-Scarred": "bg-destructive/15 text-destructive border-destructive/30",
}

const conditionShort: Record<SkinCondition, string> = {
  "Factory New": "FN",
  "Minimal Wear": "MW",
  "Field-Tested": "FT",
  "Well-Worn": "WW",
  "Battle-Scarred": "BS",
}

interface ConditionBadgeProps {
  condition: SkinCondition
}

export function ConditionBadge({ condition }: ConditionBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("text-xs font-mono", conditionStyles[condition])}
    >
      {conditionShort[condition]}
    </Badge>
  )
}
