import { useState } from "react"
import { ExternalLink, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import type { Artist } from "@/types"

interface ArtistDetailsProps {
  artist: Artist
  isFavorite?: boolean
  onToggleFavorite?: (artist: Artist) => void
}

function getArtistImageUrl(artistId: number | string, size = "w_255"): string {
  return `https://res.cloudinary.com/funwebdev/image/upload/${size}/art/artists/${artistId}.jpg`
}

interface ArtistPortraitProps {
  artist: Artist
}

function ArtistPortrait({ artist }: ArtistPortraitProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const imageUrl = getArtistImageUrl(artist.artistId, "w_255")

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border bg-muted">
      {!isLoaded && !hasError && (
        <Skeleton className="absolute inset-0 h-full w-full rounded-none bg-muted-foreground/15" />
      )}

      {hasError ? (
        <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-muted-foreground">
          No portrait available
        </div>
      ) : (
        <img
          src={imageUrl}
          alt={`${artist.firstName} ${artist.lastName}`}
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setHasError(true)
            setIsLoaded(true)
          }}
          className={`h-full w-full object-contain object-center transition-opacity duration-200 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  )
}

function ArtistDetails({
  artist,
  isFavorite = false,
  onToggleFavorite,
}: ArtistDetailsProps) {
  const lifespan = artist.yearOfDeath
    ? `${artist.yearOfBirth} – ${artist.yearOfDeath}`
    : `${artist.yearOfBirth} – Present`

  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-4 md:grid-cols-12">
      <div className="flex min-h-0 flex-col overflow-y-auto md:col-span-7">
        <div className="shrink-0 border-b pb-2">
          <h2 className="text-sm font-semibold">Artist Details</h2>
        </div>

        <div className="mt-3 space-y-4">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              {artist.firstName} {artist.lastName}
            </h3>
            <p className="text-xs text-muted-foreground">
              {artist.nationality} · {lifespan}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 border-t pt-3 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Gender</dt>
              <dd className="font-medium">{artist.gender}</dd>
            </div>

            <div>
              <dt className="text-xs text-muted-foreground">Years</dt>
              <dd className="font-medium">{lifespan}</dd>
            </div>
          </dl>

          <p className="border-t pt-3 text-sm leading-relaxed text-muted-foreground">
            {artist.details}
          </p>

          <div className="pt-1">
            <a
              href={artist.artistLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <span>Artist Reference</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Button
              type="button"
              variant={isFavorite ? "secondary" : "outline"}
              size="lg"
              onClick={() => onToggleFavorite?.(artist)}
              className="gap-2"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  isFavorite ? "fill-current text-red-500" : ""
                }`}
              />
              {isFavorite ? "Favorited" : "Add to Favorites"}
            </Button>
          </div>
        </div>
      </div>

      <div className="md:col-span-5">
        <ArtistPortrait key={artist.artistId} artist={artist} />
      </div>
    </div>
  )
}

export default ArtistDetails