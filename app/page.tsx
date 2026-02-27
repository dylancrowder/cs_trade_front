"use client"

import { useState } from "react"
import { Plus, Crosshair, Search, RefreshCw, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { StatsCards } from "@/components/stats-cards"
import { SkinTable } from "@/components/skin-table"
import { SkinDialog } from "@/components/skin-dialog"
import { useSkins } from "@/hooks/use-skins"
import type { Skin } from "@/lib/types"
import { toast } from "sonner"

export default function Home() {
  const {
    skins,
    isLoading,
    error,
    addSkin,
    updateSkin,
    deleteSkin,
    totalInvested,
    totalSellValue,
    totalProfit,
    refresh,
  } = useSkins()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSkin, setEditingSkin] = useState<Skin | null>(null)
  const [search, setSearch] = useState("")
  const [saving, setSaving] = useState(false)

  const filtered = skins.filter((skin) => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      skin.name.toLowerCase().includes(q) ||
      skin.weapon.toLowerCase().includes(q) ||
      skin.notes.toLowerCase().includes(q)
    )
  })

  const handleAdd = () => {
    setEditingSkin(null)
    setDialogOpen(true)
  }

  const handleEdit = (skin: Skin) => {
    setEditingSkin(skin)
    setDialogOpen(true)
  }

  const handleSave = async (skinData: Omit<Skin, "id">) => {
    setSaving(true)
    try {
      if (editingSkin) {
        await updateSkin(editingSkin.id, skinData)
        toast.success(`${skinData.weapon} | ${skinData.name} actualizado`)
      } else {
        await addSkin(skinData)
        toast.success(`${skinData.weapon} | ${skinData.name} agregado`)
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error al guardar la skin"
      )
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    const skin = skins.find((s) => s.id === id)
    try {
      await deleteSkin(id)
      if (skin) {
        toast.success(`${skin.weapon} | ${skin.name} eliminado`)
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error al eliminar la skin"
      )
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10">
              <Crosshair className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground tracking-tight">
                CS2 Skin Tracker
              </h1>
              <p className="text-xs text-muted-foreground">
                Inventario y Calculadora de Ganancias
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => refresh()}
              variant="outline"
              size="sm"
              title="Refrescar datos"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button onClick={handleAdd} size="sm" disabled={saving}>
              <Plus className="mr-1.5 h-4 w-4" />
              Agregar Skin
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          {error && (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
              <p className="text-sm text-destructive">
                Error al conectar con el backend:{" "}
                {error instanceof Error ? error.message : "Error desconocido"}.
                Asegurate de que tu servidor Express este corriendo y la URL sea
                correcta en <code className="font-mono text-xs">NEXT_PUBLIC_API_URL</code>.
              </p>
            </div>
          )}

          <StatsCards
            totalInvested={totalInvested}
            totalSellValue={totalSellValue}
            totalProfit={totalProfit}
            skinCount={skins.length}
          />

          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar skins..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            {search && (
              <span className="text-sm text-muted-foreground">
                {filtered.length} de {skins.length} skins
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center gap-2 py-20 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Cargando inventario...</span>
            </div>
          ) : (
            <SkinTable
              skins={filtered}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      <SkinDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSave}
        editSkin={editingSkin}
      />
    </main>
  )
}
