// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import type { Artist } from "@/types"
import { useState } from "react"
import { Skeleton } from "../ui/skeleton"

//Helper for building a URL to retrieve the artist's image
function getArtistImageUrl(artistId: number | string, size = "w_255"): string {
  return `https://res.cloudinary.com/funwebdev/image/upload/${size}/art/artists/${artistId}.jpg`
}

interface ArtistPortraitProps {
  artist: Artist
}

/**
 * Renders an artist's portrait with aloading skeleton
 */
function ArtistPortrait({ artist }: ArtistPortraitProps) {
  // Tracks whether image loading has completed
  const [isLoaded, setIsLoaded] = useState(false)

  // Get portrait URL
  const imageUrl = getArtistImageUrl(artist.artistId, "w_255")

  return (
    <div className="relative aspect-4/3 w-full overflow-hidden rounded-md border bg-muted">
      {/* Skeleton while image is loading */}
      {!isLoaded && (
        <Skeleton className="absolute inset-0 h-full w-full rounded-none bg-muted-foreground/15" />
      )}

      {/* Artist portrait image */}
      <img
        src={imageUrl}
        alt={`${artist.firstName} ${artist.lastName}`}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setIsLoaded(true)
        }}
        className={`h-full w-full object-contain object-center transition-opacity duration-200 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  )
}

export default ArtistPortrait
