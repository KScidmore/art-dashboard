/**
 * TypeScript interfaces for art collection objects,
 * modals, filters, sorting options, and saved favorites
 */

// Active modal identifier
export type ActiveModal = "painting" | "favorites" | "about" | null

// Gallery structure returned by the API
export interface Gallery {
  galleryId: string
  galleryName: string
  galleryNativeName?: string | null
  galleryCity: string
  galleryAddress: string
  galleryCountry: string
  galleryWebSite: string
  latitude: number | string | null
  longitude: number | string | null
  flickrPlaceID?: string | null
  yahooWoeID?: number | string | null
  googlePlaceID?: string | null
}

// Artist structure returned by the API
export interface Artist {
  artistId: string
  firstName?: string | null
  lastName: string
  nationality: string | null
  gender: string | null
  yearOfBirth: number | string | null
  yearOfDeath: number | string | null
  details: string | null
  artistLink: string
}

// Color swatch data inside painting JSON annotations
export interface DominantColor {
  name: string
  hex?: string
  web?: string
  color?: { red: number; green: number; blue: number } | string
}

// JSON data attached to a painting record
export interface JsonAnnotations {
  dominantColors?: DominantColor[]
}

// Genre structure returned by the API
export interface Genre {
  genreID: number | string
  genreName: string
  eraID?: number | string | null
  description?: string | null
  wikiLink?: string | null
}

// Painting structure returned by the API
export interface Painting {
  paintingId: number | string
  title: string
  imageFileName: string | number
  yearOfWork?: number | string | null
  medium?: string | null
  width?: number | string | null
  height?: number | string | null
  copyrightText?: string | null
  description?: string | null
  museumLink?: string | null
  wikiLink?: string | null
  jsonAnnotations?: JsonAnnotations | null

  artistID?: number | string | null
  artistId?: number | string | null
  firstName?: string | null
  lastName?: string | null
  artistName?: string | null
  artists?: Artist | null

  galleryID?: number | string | null
  galleryId?: number | string | null
  galleryName?: string | null
  galleryCity?: string | null
  galleries?: Gallery | null

  genres?: Genre[] | null
  genreId?: number | string | null
  genreName?: string | null
}

// Collection of saved favorites
export interface FavoritesList {
  galleries: Gallery[]
  artists: Artist[]
  paintings: Painting[]
}

// Filter criteria used on the paintings view
export type PaintingFilter = {
  title: string
  artistId: string
  genreName: string
  galleryId: string
  yearFrom: string
  yearTo: string
}

// Painting sort fields and directions
export type SortField = "artist" | "title" | "year"
export type SortDirection = "asc" | "desc"
