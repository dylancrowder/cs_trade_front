"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { MoreHorizontal, Pencil, Trash2, ArrowUpDown } from "lucide-react"
import type { Skin } from "@/lib/types"
import { calculateSellPrice, calculateProfit } from "@/lib/types"
import { ConditionBadge } from "@/components/condition-badge"
import { FloatBar } from "@/components/float-bar"

type SortField = "weapon" | "purchasePrice" | "sellPrice" | "profit" | "float"
type SortDirection = "asc" | "desc"

interface SkinTableProps {
  skins: Skin[]
  onEdit: (skin: Skin) => void
  onDelete: (id: string) => void
}

export function SkinTable({ skins, onEdit, onDelete }: SkinTableProps) {
  const [sortField, setSortField] = useState<SortField>("weapon")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const sorted = [...skins].sort((a, b) => {
    const dir = sortDirection === "asc" ? 1 : -1
    switch (sortField) {
      case "weapon":
        return dir * `${a.weapon} ${a.name}`.localeCompare(`${b.weapon} ${b.name}`)
      case "purchasePrice":
        return dir * (a.purchasePrice - b.purchasePrice)
      case "sellPrice":
        return (
          dir *
          (calculateSellPrice(a.purchasePrice, a.profitMargin) -
            calculateSellPrice(b.purchasePrice, b.profitMargin))
        )
      case "profit":
        return (
          dir *
          (calculateProfit(a.purchasePrice, a.profitMargin) -
            calculateProfit(b.purchasePrice, b.profitMargin))
        )
      case "float":
        return dir * (a.float - b.float)
      default:
        return 0
    }
  })

  const skinToDelete = skins.find((s) => s.id === deleteId)

  return (
    <>
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="w-[250px]">
                <button
                  onClick={() => handleSort("weapon")}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  Skin
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </TableHead>
              <TableHead>Condicion</TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("float")}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  Float
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </TableHead>
              <TableHead className="text-right">
                <button
                  onClick={() => handleSort("purchasePrice")}
                  className="flex items-center gap-1 justify-end text-muted-foreground hover:text-foreground transition-colors ml-auto"
                >
                  Compra
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </TableHead>
              <TableHead className="text-right">Margen</TableHead>
              <TableHead className="text-right">
                <button
                  onClick={() => handleSort("sellPrice")}
                  className="flex items-center gap-1 justify-end text-muted-foreground hover:text-foreground transition-colors ml-auto"
                >
                  Venta
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </TableHead>
              <TableHead className="text-right">
                <button
                  onClick={() => handleSort("profit")}
                  className="flex items-center gap-1 justify-end text-muted-foreground hover:text-foreground transition-colors ml-auto"
                >
                  Ganancia
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </TableHead>
              <TableHead className="w-10">
                <span className="sr-only">Acciones</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="h-32 text-center text-muted-foreground"
                >
                  No hay skins en tu inventario. Agrega una para comenzar.
                </TableCell>
              </TableRow>
            ) : (
              sorted.map((skin) => {
                const sellPrice = calculateSellPrice(
                  skin.purchasePrice,
                  skin.profitMargin
                )
                const profit = calculateProfit(
                  skin.purchasePrice,
                  skin.profitMargin
                )

                return (
                  <TableRow key={skin.id} className="border-border">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">
                          {skin.weapon}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {skin.name}
                          {skin.notes && (
                            <span className="ml-1 text-xs text-primary/70">
                              ({skin.notes})
                            </span>
                          )}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <ConditionBadge condition={skin.condition} />
                    </TableCell>
                    <TableCell>
                      <FloatBar value={skin.float} />
                    </TableCell>
                    <TableCell className="text-right font-mono text-foreground">
                      ${skin.purchasePrice.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-muted-foreground">
                      {skin.profitMargin}%
                    </TableCell>
                    <TableCell className="text-right font-mono font-medium text-primary">
                      ${sellPrice.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right font-mono font-medium text-success">
                      +${profit.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Acciones</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onEdit(skin)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => setDeleteId(skin.id)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>

      <AlertDialog
        open={deleteId !== null}
        onOpenChange={() => setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar skin</AlertDialogTitle>
            <AlertDialogDescription>
              {skinToDelete
                ? `Seguro que quieres eliminar "${skinToDelete.weapon} | ${skinToDelete.name}"? Esta accion no se puede deshacer.`
                : "Esta accion no se puede deshacer."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleteId) onDelete(deleteId)
                setDeleteId(null)
              }}
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
