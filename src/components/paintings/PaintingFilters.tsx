// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { RotateCcw, SlidersHorizontal } from "lucide-react"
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

import type { Artist, Gallery, PaintingFilter, Genre } from "@/types"

interface PaintingsFiltersProps {
  filters: PaintingFilter
  artistData: Artist[]
  genreData: Genre[]
  galleryData?: Gallery[]
  clearFilters?: () => void
  updateFilter?: (value: string, type: string) => void
}

/**
 * Filter controls for searching paintings by title, artist, genre, gallery,
 * and year. Chose to do full filtering instead of mutually exclusive
 * so left full artist, gallery and genre selection instead of sensible sorted
 * content as per the specs
 */
function PaintingsFilters({
  filters,
  clearFilters,
  updateFilter,
  artistData,
  genreData,
  galleryData,
}: PaintingsFiltersProps) {
  return (
    <section className="rounded-md border bg-card p-4 text-card-foreground">
      {/* Header and clear-filters button */}
      <div className="mb-3 flex items-center justify-between border-b pb-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-semibold">Filter Paintings</h2>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => clearFilters?.()}
          className="h-7 gap-1.5 text-xs text-muted-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Clear</span>
        </Button>
      </div>

      {/* Filter inputs for title, artist, genre, gallery, and year */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
        {/* Title search input */}
        <div className="min-w-0 space-y-1.5 lg:col-span-2">
          <Label htmlFor="filter-title" className="text-xs">
            Title
          </Label>
          <Input
            id="filter-title"
            type="text"
            placeholder="Search by painting title..."
            value={filters.title}
            onChange={(e) => updateFilter?.(e.target.value, "title")}
          />
        </div>

        {/* Artist dropdown filter */}
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="filter-artist" className="text-xs">
            Artist
          </Label>
          <Select
            value={filters.artistId}
            onValueChange={(value) => updateFilter?.(value, "artistId")}
          >
            <SelectTrigger id="filter-artist" className="w-full">
              <SelectValue placeholder="All artists" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Artists</SelectItem>
              {artistData?.map((artist) => (
                <SelectItem key={artist.artistId} value={artist.artistId}>
                  {artist.firstName} {artist.lastName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Genre dropdown filter */}
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="filter-genre" className="text-xs">
            Genre
          </Label>
          <Select
            value={filters.genreName ?? "all"}
            onValueChange={(value) => updateFilter?.(value, "genreName")}
          >
            <SelectTrigger id="filter-genre" className="w-full">
              <SelectValue placeholder="All genres" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Genres</SelectItem>
              {genreData?.map((genre) => (
                <SelectItem key={genre.genreID} value={genre.genreName}>
                  {genre.genreName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Gallery dropdown filter */}
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="filter-gallery" className="text-xs">
            Gallery
          </Label>
          <Select
            value={filters.galleryId}
            onValueChange={(value) => updateFilter?.(value, "galleryId")}
          >
            <SelectTrigger id="filter-gallery" className="w-full">
              <SelectValue placeholder="All galleries" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Galleries</SelectItem>
              {galleryData?.map((gallery) => (
                <SelectItem key={gallery.galleryId} value={gallery.galleryId}>
                  {gallery.galleryName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Start and end year inputs */}
        <div className="grid min-w-0 grid-cols-2 gap-2 lg:col-span-2">
          <div className="min-w-0 space-y-1.5">
            <Label htmlFor="filter-year-from" className="text-xs">
              From Year
            </Label>
            <Input
              id="filter-year-from"
              type="number"
              placeholder="1310"
              value={filters.yearFrom}
              onChange={(e) => updateFilter?.(e.target.value, "yearFrom")}
            />
          </div>

          <div className="min-w-0 space-y-1.5">
            <Label htmlFor="filter-year-to" className="text-xs">
              To Year
            </Label>
            <Input
              id="filter-year-to"
              type="number"
              placeholder="1942"
              value={filters.yearTo}
              onChange={(e) => updateFilter?.(e.target.value, "yearTo")}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default PaintingsFilters
