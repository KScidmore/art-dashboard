import { ExternalLink, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Artist } from "@/types"
import ArtistPortrait from "./ArtistPortrait"

interface ArtistDetailsProps {
  artist: Artist
  addToFavorites?: (item: Artist) => void
  isFavorite: (item: Artist) => boolean
}

function ArtistDetails({
  artist,
  isFavorite,
  addToFavorites,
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
              variant={isFavorite(artist) ? "secondary" : "outline"}
              size="lg"
              onClick={() => addToFavorites?.(artist)}
              className="gap-2"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  isFavorite(artist) ? "fill-current text-red-500" : ""
                }`}
              />
              {isFavorite(artist) ? "Favorited" : "Add to Favorites"}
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
