export type ActiveModal = "painting" | "favorites" | "about" | null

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

export interface DominantColor {
  name: string
  hex?: string
  web?: string
  color?: { red: number; green: number; blue: number } | string
}

export interface JsonAnnotations {
  dominantColors?: DominantColor[]
}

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

  genreId?: number | string | null
  genreName?: string | null
}

export interface FavoritesList {
  galleries: Gallery[]
  artists: Artist[]
  paintings: Painting[]
}

export type PaintingFilter = {
  title: string
  artistId: string
  galleryId: string
  yearFrom: string
  yearTo: string
}

export type SortField = "artist" | "title" | "year"
export type SortDirection = "asc" | "desc"
