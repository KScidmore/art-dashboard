// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import type { Painting, ActiveModal } from "@/types"
import getPaintingImageUrl from "@/utils/imageUrl"

interface PaintingCardProps {
  painting: Painting
  changeModal: (
    modal: ActiveModal,
    painting: Painting,
    imageUrl: string
  ) => void
  getPaintingImageUrl: (
    imageFileName: string | number,
    size: string,
    square: boolean
  ) => string
}

/**
 * Displays a clickable painting card with a skeleton
 * placeholder for image loading, title, artist and year
 */
function PaintingCard({ painting, changeModal }: PaintingCardProps) {
  // Tracks whether the painting image has finished loading
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <button
      type="button"
      onClick={() =>
        changeModal(
          "painting",
          painting,
          getPaintingImageUrl(painting.imageFileName, "h_900", false)
        )
      }
      className="flex min-w-0 flex-col overflow-hidden rounded-md border text-left transition-colors hover:bg-muted"
    >
      {/* Image with loading placeholder */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
        {!isLoaded && (
          <Skeleton className="absolute inset-0 h-full w-full rounded-none bg-muted-foreground/15" />
        )}
        <img
          src={getPaintingImageUrl(painting.imageFileName, "h_500", true)}
          alt={painting.title}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-200 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      {/* Painting title and artist name */}
      <div className="min-w-0 p-2">
        <div className="truncate text-sm font-medium">{painting.title}</div>
        <div className="truncate text-xs text-muted-foreground">
          {painting.artists?.firstName} {painting.artists?.lastName} ·{" "}
          {painting.yearOfWork}
        </div>
      </div>
    </button>
  )
}

export default PaintingCard
