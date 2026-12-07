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

import type { Painting, Artist, Gallery, PaintingFilter } from "@/types"

interface PaintingsFiltersProps {
  filters: PaintingFilter
  artistData?: Artist[]
  galleryData?: Gallery[]
  clearFilters?: () => void
  updateFilter?: (value: string, type: string) => void
}

function PaintingsFilters({
  filters,
  clearFilters,
  updateFilter,
  artistData,
  galleryData,
}: PaintingsFiltersProps) {
  return (
    <section className="rounded-md border bg-card p-4 text-card-foreground">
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

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-1.5 lg:col-span-2">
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

        <div className="space-y-1.5">
          <Label htmlFor="filter-artist" className="text-xs">
            Artist
          </Label>
          <Select
            value={filters.artistId}
            onValueChange={(value) => updateFilter?.(value, "artistId")}
          >
            <SelectTrigger id="filter-artist">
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

        <div className="space-y-1.5">
          <Label htmlFor="filter-gallery" className="text-xs">
            Gallery
          </Label>
          <Select
            value={filters.galleryId}
            onValueChange={(value) => updateFilter?.(value, "galleryId")}
          >
            <SelectTrigger id="filter-gallery">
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

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1.5">
            <Label htmlFor="filter-year-from" className="text-xs">
              From Year
            </Label>
            <Input
              id="filter-year-from"
              type="number"
              placeholder="1500"
              value={filters.yearFrom}
              onChange={(e) => updateFilter?.(e.target.value, "yearFrom")}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="filter-year-to" className="text-xs">
              To Year
            </Label>
            <Input
              id="filter-year-to"
              type="number"
              placeholder="1900"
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
