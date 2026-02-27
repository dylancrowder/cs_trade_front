"use client"

import { Crosshair, DollarSign, TrendingUp } from "lucide-react"

interface StatsCardsProps {
  totalInvested: number
  totalSellValue: number
  totalProfit: number
  skinCount: number
}

export function StatsCards({
  totalInvested,
  totalSellValue,
  totalProfit,
  skinCount,
}: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
            <Crosshair className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Skins</p>
            <p className="text-2xl font-bold text-foreground">{skinCount}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-destructive/10">
            <DollarSign className="h-5 w-5 text-destructive" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Invertido</p>
            <p className="text-2xl font-bold text-foreground">
              ${totalInvested.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
            <DollarSign className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Valor de Venta</p>
            <p className="text-2xl font-bold text-foreground">
              ${totalSellValue.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-success/10">
            <TrendingUp className="h-5 w-5 text-success" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Ganancia Total</p>
            <p className="text-2xl font-bold text-success">
              +${totalProfit.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
