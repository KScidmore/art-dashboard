// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { ExternalLink, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Artist } from "@/types"
import ArtistPortrait from "./ArtistPortrait"

interface ArtistDetailsProps {
  artist: Artist
  addToFavorites?: (item: Artist) => void
  isFavorite: (item: Artist) => boolean
}

/**
 * Displays biography details, lifespan, reference link, favorite toggle, and
 * portrait for a selected artist.
 */
function ArtistDetails({
  artist,
  isFavorite,
  addToFavorites,
}: ArtistDetailsProps) {
  // Format birth and death/present range for display
  const lifespan = artist.yearOfDeath
    ? `${artist.yearOfBirth} – ${artist.yearOfDeath}`
    : `${artist.yearOfBirth} – Present`

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-12">
      {/* Artist metadata, bio, reference link, and favorite action */}
      <div className="flex min-w-0 flex-col md:col-span-8">
        {/* Section header */}
        <div className="shrink-0 border-b pb-1.5">
          <h2 className="text-sm font-semibold">Artist Details</h2>
        </div>

        <div className="mt-2.5 min-w-0 space-y-2">
          {/* Name and nationality */}
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold tracking-tight sm:text-lg">
              {artist.firstName} {artist.lastName}
            </h3>
            <p className="truncate text-xs text-muted-foreground">
              {artist.nationality}
            </p>
          </div>

          {/* Gender and lifespan summary */}
          <dl className="grid grid-cols-2 gap-2 border-t pt-2.5 text-xs sm:gap-3 sm:text-sm">
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Gender</dt>
              <dd className="truncate font-medium">{artist.gender}</dd>
            </div>

            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Years</dt>
              <dd className="truncate font-medium">{lifespan}</dd>
            </div>
          </dl>

          {/* Artist biography text */}
          <div className="max-h-24 overflow-y-auto border-t pt-2 pr-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <p>{artist.details}</p>
          </div>

          {/* External reference link */}
          <div className="pt-0.5">
            <a
              href={artist.artistLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline sm:text-sm"
            >
              <span>Artist Reference</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>

          {/* Favorite button */}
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

      {/* Artist portrait column */}
      <div className="mx-auto w-full max-w-48 md:col-span-4 md:mx-0 md:max-w-none">
        <ArtistPortrait key={artist.artistId} artist={artist} />
      </div>
    </div>
  )
}

export default ArtistDetails
