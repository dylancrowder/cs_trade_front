import type { Skin } from "@/lib/types"

/**
 * Base URL de tu backend Express.
 * Configura la variable de entorno NEXT_PUBLIC_API_URL con la URL de tu backend.
 * Ejemplo: NEXT_PUBLIC_API_URL=http://localhost:4000/api
 */
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8085/api"

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  })

  if (!res.ok) {
    const body = await res.text()
    throw new Error(`API Error ${res.status}: ${body}`)
  }

  return res.json()
}

// ─── GET /skins ───────────────────────────────────────────────
// Devuelve todas las skins del inventario.
// Response esperado: Skin[]
export async function fetchSkins(): Promise<Skin[]> {
  return request<Skin[]>("/skins")
}

// ─── GET /skins/:id ───────────────────────────────────────────
// Devuelve una skin por su ID.
// Response esperado: Skin
export async function fetchSkin(id: string): Promise<Skin> {
  return request<Skin>(`/skins/${id}`)
}

// ─── POST /skins ──────────────────────────────────────────────
// Crea una nueva skin. El backend genera el ID.
// Body: Omit<Skin, "id">
// Response esperado: Skin (con el id generado)
export async function createSkin(data: Omit<Skin, "id">): Promise<Skin> {
  return request<Skin>("/skins", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

// ─── PUT /skins/:id ──────────────────────────────────────────
// Actualiza una skin existente.
// Body: Partial<Omit<Skin, "id">>
// Response esperado: Skin (actualizada)
export async function updateSkin(
  id: string,
  data: Partial<Omit<Skin, "id">>
): Promise<Skin> {
  return request<Skin>(`/skins/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  })
}

// ─── DELETE /skins/:id ────────────────────────────────────────
// Elimina una skin del inventario.
// Response esperado: { message: string }
export async function deleteSkin(id: string): Promise<{ message: string }> {
  return request<{ message: string }>(`/skins/${id}`, {
    method: "DELETE",
  })
}
