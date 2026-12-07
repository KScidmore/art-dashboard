import type { FavoritesList } from "@/types"

const storageKey = "artDashboardFavorites"

export function getFavoritesStorage(): FavoritesList {
  const favorites = localStorage.getItem(storageKey)
  return favorites
    ? JSON.parse(favorites)
    : { galleries: [], artists: [], paintings: [] }
}

export function saveFavoritesStorage(favorites: FavoritesList): void {
  localStorage.setItem(storageKey, JSON.stringify(favorites))
}

export function clearFavoritesStorage(): void {
  localStorage.removeItem(storageKey)
}
