export interface Skin {
  id: string
  name: string
  weapon: string
  condition: SkinCondition
  float: number
  purchasePrice: number
  profitMargin: number
  notes: string
}

export type SkinCondition =
  | "Factory New"
  | "Minimal Wear"
  | "Field-Tested"
  | "Well-Worn"
  | "Battle-Scarred"

export const CONDITIONS: SkinCondition[] = [
  "Factory New",
  "Minimal Wear",
  "Field-Tested",
  "Well-Worn",
  "Battle-Scarred",
]

export const CONDITION_RANGES: Record<SkinCondition, { min: number; max: number }> = {
  "Factory New": { min: 0, max: 0.07 },
  "Minimal Wear": { min: 0.07, max: 0.15 },
  "Field-Tested": { min: 0.15, max: 0.38 },
  "Well-Worn": { min: 0.38, max: 0.45 },
  "Battle-Scarred": { min: 0.45, max: 1.0 },
}

export const CONDITION_LABELS_ES: Record<SkinCondition, string> = {
  "Factory New": "Factory New (FN)",
  "Minimal Wear": "Minimal Wear (MW)",
  "Field-Tested": "Field-Tested (FT)",
  "Well-Worn": "Well-Worn (WW)",
  "Battle-Scarred": "Battle-Scarred (BS)",
}

export function getConditionFromFloat(float: number): SkinCondition {
  if (float <= 0.07) return "Factory New"
  if (float <= 0.15) return "Minimal Wear"
  if (float <= 0.38) return "Field-Tested"
  if (float <= 0.45) return "Well-Worn"
  return "Battle-Scarred"
}

export function calculateSellPrice(purchasePrice: number, marginPercent: number): number {
  return purchasePrice * (1 + marginPercent / 100)
}

export function calculateProfit(purchasePrice: number, marginPercent: number): number {
  return purchasePrice * (marginPercent / 100)
}
