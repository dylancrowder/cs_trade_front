"use client"

import { useState, useEffect, useCallback } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Skin, SkinCondition } from "@/lib/types"
import {
  CONDITIONS,
  CONDITION_LABELS_ES,
  CONDITION_RANGES,
  getConditionFromFloat,
  calculateSellPrice,
} from "@/lib/types"

interface SkinDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (skin: Omit<Skin, "id">) => void
  editSkin?: Skin | null
}

export function SkinDialog({
  open,
  onOpenChange,
  onSave,
  editSkin,
}: SkinDialogProps) {
  const [name, setName] = useState("")
  const [weapon, setWeapon] = useState("")
  const [condition, setCondition] = useState<SkinCondition>("Field-Tested")
  const [float, setFloat] = useState("0.15")
  const [purchasePrice, setPurchasePrice] = useState("")
  const [profitMargin, setProfitMargin] = useState("30")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    if (editSkin) {
      setName(editSkin.name)
      setWeapon(editSkin.weapon)
      setCondition(editSkin.condition)
      setFloat(editSkin.float.toString())
      setPurchasePrice(editSkin.purchasePrice.toString())
      setProfitMargin(editSkin.profitMargin.toString())
      setNotes(editSkin.notes)
    } else {
      setName("")
      setWeapon("")
      setCondition("Field-Tested")
      setFloat("0.15")
      setPurchasePrice("")
      setProfitMargin("30")
      setNotes("")
    }
  }, [editSkin, open])

  const handleFloatChange = useCallback((value: string) => {
    setFloat(value)
    const numFloat = parseFloat(value)
    if (!isNaN(numFloat) && numFloat >= 0 && numFloat <= 1) {
      setCondition(getConditionFromFloat(numFloat))
    }
  }, [])

  const handleConditionChange = useCallback((value: SkinCondition) => {
    setCondition(value)
    const range = CONDITION_RANGES[value]
    setFloat(range.min.toFixed(4))
  }, [])

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const floatVal = parseFloat(float)
      const priceVal = parseFloat(purchasePrice)
      const marginVal = parseFloat(profitMargin)

      if (!name.trim() || !weapon.trim() || isNaN(priceVal) || isNaN(floatVal)) {
        return
      }

      onSave({
        name: name.trim(),
        weapon: weapon.trim(),
        condition,
        float: floatVal,
        purchasePrice: priceVal,
        profitMargin: isNaN(marginVal) ? 30 : marginVal,
        notes: notes.trim(),
      })
      onOpenChange(false)
    },
    [name, weapon, condition, float, purchasePrice, profitMargin, notes, onSave, onOpenChange]
  )

  const priceNum = parseFloat(purchasePrice) || 0
  const marginNum = parseFloat(profitMargin) || 30
  const sellPrice = calculateSellPrice(priceNum, marginNum)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {editSkin ? "Editar Skin" : "Agregar Skin"}
          </DialogTitle>
          <DialogDescription>
            {editSkin
              ? "Modifica los datos de tu skin."
              : "Agrega una nueva skin a tu inventario."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="weapon" className="text-muted-foreground">
                Arma
              </Label>
              <Input
                id="weapon"
                placeholder="AK-47, M4A4, AWP..."
                value={weapon}
                onChange={(e) => setWeapon(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name" className="text-muted-foreground">
                Nombre del Skin
              </Label>
              <Input
                id="name"
                placeholder="Asiimov, Hyper Beast..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="condition" className="text-muted-foreground">
                Condicion
              </Label>
              <Select
                value={condition}
                onValueChange={(v) => handleConditionChange(v as SkinCondition)}
              >
                <SelectTrigger id="condition">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CONDITIONS.map((c) => (
                    <SelectItem key={c} value={c}>
                      {CONDITION_LABELS_ES[c]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="float" className="text-muted-foreground">
                Float Value
              </Label>
              <Input
                id="float"
                type="number"
                step="0.00000001"
                min="0"
                max="1"
                placeholder="0.15000000"
                value={float}
                onChange={(e) => handleFloatChange(e.target.value)}
                className="font-mono"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="price" className="text-muted-foreground">
                Precio de Compra (USD)
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                placeholder="25.50"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="margin" className="text-muted-foreground">
                Margen de Ganancia (%)
              </Label>
              <Input
                id="margin"
                type="number"
                step="1"
                min="0"
                max="1000"
                value={profitMargin}
                onChange={(e) => setProfitMargin(e.target.value)}
              />
            </div>
          </div>

          {priceNum > 0 && (
            <div className="rounded-md border border-primary/20 bg-primary/5 p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Precio de venta sugerido:
                </span>
                <span className="text-lg font-bold text-primary">
                  ${sellPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Ganancia:</span>
                <span className="font-medium text-success">
                  +${(sellPrice - priceNum).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="notes" className="text-muted-foreground">
              Notas (opcional)
            </Label>
            <Input
              id="notes"
              placeholder="StatTrak, Stickers..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit">{editSkin ? "Guardar" : "Agregar"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
