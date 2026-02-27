"use client"

interface FloatBarProps {
  value: number
}

export function FloatBar({ value }: FloatBarProps) {
  const percentage = Math.min(value * 100, 100)

  const getColor = (v: number) => {
    if (v <= 0.07) return "bg-primary"
    if (v <= 0.15) return "bg-success"
    if (v <= 0.38) return "bg-warning"
    if (v <= 0.45) return "bg-chart-5"
    return "bg-destructive"
  }

  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
        <div
          className={`h-full rounded-full transition-all ${getColor(value)}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-xs font-mono text-muted-foreground">
        {value.toFixed(8)}
      </span>
    </div>
  )
}
