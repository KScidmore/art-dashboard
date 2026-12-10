// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { useEffect, useState } from "react"
import { ExternalLink, Heart } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import type { Painting, DominantColor, Genre } from "@/types"

interface PaintingDetailsProps {
  open: boolean
  painting: Painting | null
  imageUrl: string | null
  onOpenChange: (open: boolean) => void
  addToFavorites: (item: Painting) => void
  isFavorite: (item: Painting) => boolean
}

/**
 * Displays a modal dialog with details for a selected painting,
 * including image, painting details, genres, dominant color swatches,
 * external links, and a favorite toggle
 */
function PaintingDetails({
  open,
  painting,
  imageUrl,
  onOpenChange,
  addToFavorites,
  isFavorite,
}: PaintingDetailsProps) {
  // Tracks whether the painting image has finished loading
  const [isLoaded, setIsLoaded] = useState(false)

  // Reset load state when switching paintings or image URLs
  useEffect(() => {
    setIsLoaded(false)
  }, [painting?.paintingId, imageUrl])

  // Dont display dialog when no painting is selected
  if (!painting) {
    return null
  }

  const genres = painting.genres ?? []

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-5xl">
        {/* Painting title, artist name, and year */}
        <DialogHeader>
          <DialogTitle>{painting.title}</DialogTitle>
          <DialogDescription>
            {painting.artists?.firstName} {painting.artists?.lastName} ·{" "}
            {painting.yearOfWork}
          </DialogDescription>
        </DialogHeader>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-6 overflow-y-auto py-2 md:grid-cols-12">
          {/* Painting image with loading skeleton */}
          <div className="flex min-h-65 items-center justify-center rounded-md border bg-muted p-3 md:col-span-5">
            <div className="relative flex max-h-[65vh] w-full items-center justify-center overflow-hidden">
              {!isLoaded && (
                <Skeleton className="h-64 w-full bg-muted-foreground/15" />
              )}
              <img
                src={imageUrl ?? ""}
                alt={painting.title}
                onLoad={() => setIsLoaded(true)}
                onError={() => setIsLoaded(true)}
                className={`max-h-[60vh] max-w-full object-contain transition-opacity duration-200 ${
                  isLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </div>

          <div className="flex flex-col space-y-4 md:col-span-7">
            {/* Painting details */}
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Gallery</dt>
                <dd className="font-medium">
                  {painting.galleries?.galleryName} ·{" "}
                  {painting.galleries?.galleryCity},{" "}
                  {painting.galleries?.galleryCountry}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Medium</dt>
                <dd className="font-medium">{painting.medium}</dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Dimensions</dt>
                <dd className="font-medium">
                  {painting.width} × {painting.height}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Copyright</dt>
                <dd className="font-medium">{painting.copyrightText}</dd>
              </div>
            </dl>

            {/* Genres */}
            <div className="border-t pt-3">
              <div className="mb-2 text-xs text-muted-foreground">Genres</div>
              {genres.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {genres.map((genre: Genre) => (
                    <span
                      key={genre.genreID}
                      className="rounded-md border bg-muted/50 px-2 py-0.5 text-xs font-medium"
                    >
                      {genre.genreName}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">
                  No genres listed.
                </p>
              )}
            </div>

            {/* Dominant color swatches */}
            <div className="border-t pt-3">
              <div className="mb-2 text-xs text-muted-foreground">
                Dominant Colors
              </div>
              <div className="flex flex-wrap gap-2">
                {painting.jsonAnnotations?.dominantColors?.map(
                  (color: DominantColor, index: number) => (
                    <div
                      key={index}
                      title={color.name}
                      className="flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-sm border"
                        style={{ backgroundColor: color.web }}
                      />
                      <span>{color.name}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Painting description */}
            <div className="border-t pt-3">
              <div className="mb-1 text-xs text-muted-foreground">
                Description
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {painting.description
                  ? painting.description
                  : "No description available."}
              </p>
            </div>

            {/* Museum and Wikipedia links */}
            <div className="flex flex-wrap gap-4 pt-1 text-sm">
              {painting.museumLink && (
                <a
                  href={painting.museumLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>Museum Link</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {painting.wikiLink && (
                <a
                  href={painting.wikiLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>Wikipedia</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Footer for adding to favorites or closing the modal */}
        <DialogFooter className="flex-row items-center justify-between gap-2 border-t pt-3 sm:justify-between">
          <Button
            type="button"
            variant={isFavorite(painting) ? "secondary" : "outline"}
            size="lg"
            onClick={() => addToFavorites(painting)}
            className="gap-2"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                isFavorite(painting) ? "fill-current text-red-500" : ""
              }`}
            />
            {isFavorite(painting) ? "Favorited" : "Add to Favorites"}
          </Button>
          <Button type="button" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default PaintingDetails
