"use client"

import useSWR from "swr"
import { useCallback } from "react"
import type { Skin } from "@/lib/types"
import * as api from "@/lib/api"

export function useSkins() {
  const { data: skins = [], error, isLoading, mutate } = useSWR<Skin[]>(
    "skins",
    api.fetchSkins,
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  )

  const addSkin = useCallback(
    async (skinData: Omit<Skin, "id">) => {
      const newSkin = await api.createSkin(skinData)
      await mutate((prev) => [...(prev || []), newSkin], { revalidate: false })
      return newSkin
    },
    [mutate]
  )

  const updateSkin = useCallback(
    async (id: string, updates: Partial<Omit<Skin, "id">>) => {
      const updated = await api.updateSkin(id, updates)
      await mutate(
        (prev) => (prev || []).map((s) => (s.id === id ? updated : s)),
        { revalidate: false }
      )
      return updated
    },
    [mutate]
  )

  const deleteSkin = useCallback(
    async (id: string) => {
      await api.deleteSkin(id)
      await mutate(
        (prev) => (prev || []).filter((s) => s.id !== id),
        { revalidate: false }
      )
    },
    [mutate]
  )

  const totalInvested = skins.reduce((sum, s) => sum + s.purchasePrice, 0)
  const totalSellValue = skins.reduce(
    (sum, s) => sum + s.purchasePrice * (1 + s.profitMargin / 100),
    0
  )
  const totalProfit = totalSellValue - totalInvested

  return {
    skins,
    isLoading,
    error,
    addSkin,
    updateSkin,
    deleteSkin,
    totalInvested,
    totalSellValue,
    totalProfit,
    refresh: mutate,
  }
}
