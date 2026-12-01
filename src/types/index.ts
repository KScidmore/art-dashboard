
export type ViewName = "gallery" | "artist" | "paintings";

export type ActiveModal = "painting" | "favorites" | "about" | null;

export interface Gallery {
  galleryId: number | string;
  galleryName: string;
  galleryNativeName?: string | null;
  galleryCity?: string | null;
  galleryAddress?: string | null;
  galleryCountry?: string | null;
  galleryWebSite?: string | null;
  latitude?: number | string | null;
  longitude?: number | string | null;
  flickrPlaceID?: string | null;
  yahooWoeID?: number | string | null;
  googlePlaceID?: string | null;
}

export interface Artist {
  artistId: number | string;
  firstName?: string | null;
  lastName: string;
  nationality?: string | null;
  gender?: string | null;
  yearOfBirth?: number | string | null;
  yearOfDeath?: number | string | null;
  details?: string | null;
  artistLink?: string | null;
}

export interface DominantColor {
  name: string;
  hex?: string;
  web?: string;
  color?: { red: number; green: number; blue: number } | string;
}

export interface Genre {
  genreID?: number | string;
  genreId?: number | string;
  genreName: string;
  eraID?: number | string | null;
  description?: string | null;
  wikiLink?: string | null;
}

export interface JsonAnnotations {
  dominantColors?: DominantColor[];
  [key: string]: unknown;
}

export interface Painting {
  paintingId: number | string;
  title: string;
  imageFileName: string | number;
  yearOfWork?: number | string | null;
  medium?: string | null;
  width?: number | string | null;
  height?: number | string | null;
  copyrightText?: string | null;
  description?: string | null;
  museumLink?: string | null;
  wikiLink?: string | null;
  jsonAnnotations?: JsonAnnotations | string | null;

  artistID?: number | string | null;
  artistId?: number | string | null;
  firstName?: string | null;
  lastName?: string | null;
  artistName?: string | null;
  artists?: Artist | null;

  galleryID?: number | string | null;
  galleryId?: number | string | null;
  galleryName?: string | null;
  galleryCity?: string | null;
  galleries?: Gallery | null;

  genres?: Genre[];
  genreId?: number | string | null;
  genreName?: string | null;
}

export interface Genre {
  genreId?: number | string;
  genreName: string;
}

export interface FavoritesCollection {
  galleries: Gallery[];
  artists: Artist[];
  paintings: Painting[];
}

export type PaintingFilterType =
  | "none"
  | "title"
  | "artist"
  | "gallery"
  | "genre"
  | "year";

export interface PaintingFilterCriteria {
  type: PaintingFilterType;
  title?: string;
  artistId?: string;
  galleryId?: string;
  genreName?: string;
  yearLess?: string;
  yearGreater?: string;
}

export type GallerySortField = "artist" | "title" | "year";
export type ArtistSortField = "title" | "year";
export type PaintingsViewSortField = "artist" | "title" | "gallery" | "year";
export type SortDirection = "asc" | "desc";