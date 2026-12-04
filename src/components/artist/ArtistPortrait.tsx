import type { Artist } from "@/types"
import { useState } from "react"
import { Skeleton } from "../ui/skeleton"

function getArtistImageUrl(artistId: number | string, size = "w_255"): string {
  return `https://res.cloudinary.com/funwebdev/image/upload/${size}/art/artists/${artistId}.jpg`
}

interface ArtistPortraitProps {
  artist: Artist
}

function ArtistPortrait({ artist }: ArtistPortraitProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const imageUrl = getArtistImageUrl(artist.artistId, "w_255")

  return (
    <div className="relative aspect-4/3 w-full overflow-hidden rounded-md border bg-muted">
      {!isLoaded && (
        <Skeleton className="absolute inset-0 h-full w-full rounded-none bg-muted-foreground/15" />
      )}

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
