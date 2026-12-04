import { useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import type { Painting, ActiveModal } from "@/types"

interface PaintingCardProps {
  painting: Painting
  imageUrl: string
  changeModal: (
    modal: ActiveModal,
    painting: Painting,
    imageUrl: string
  ) => void
}

function PaintingCard({ painting, imageUrl, changeModal }: PaintingCardProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <button
      type="button"
      onClick={() => changeModal("painting", painting, imageUrl)}
      className="flex min-w-0 flex-col overflow-hidden rounded-md border text-left transition-colors hover:bg-muted"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
        {!isLoaded && (
          <Skeleton className="absolute inset-0 h-full w-full rounded-none bg-muted-foreground/15" />
        )}
        <img
          src={imageUrl}
          alt={painting.title}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-200 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      <div className="min-w-0 p-2">
        <div className="truncate text-sm font-medium">{painting.title}</div>
        <div className="truncate text-xs text-muted-foreground">
          {painting.artistName}
        </div>
      </div>
    </button>
  )
}

export default PaintingCard
