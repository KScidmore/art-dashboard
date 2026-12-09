/**
 * Helper functions for reading, saving, and clearing user favorites in localStorage.
 */
import type { FavoritesList } from "@/types"

// localStorage key for saved favorites
const storageKey = "artDashboardFavorites"

// Reads saved favorites from localStorage, returning empty lists if none exist
export function getFavoritesStorage(): FavoritesList {
  const favorites = localStorage.getItem(storageKey)
  return favorites
    ? JSON.parse(favorites)
    : { galleries: [], artists: [], paintings: [] }
}

// Saves the current favorites list to localStorage
export function saveFavoritesStorage(favorites: FavoritesList): void {
  localStorage.setItem(storageKey, JSON.stringify(favorites))
}

// Removes the favorites entry from localStorage
export function clearFavoritesStorage(): void {
  localStorage.removeItem(storageKey)
}
