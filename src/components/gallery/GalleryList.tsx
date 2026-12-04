import type { Gallery } from "@/types"

interface GalleryListProps {
  galleryData: Gallery[]
  currentGalleryId: string
  onGalleryClick: (galleryId: string) => void
}

function GalleryList({
  galleryData,
  currentGalleryId,
  onGalleryClick,
}: GalleryListProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="shrink-0 border-b pb-2">
        <h2 className="text-sm font-semibold">Galleries</h2>
      </div>

      <ul className="mt-3 min-h-0 flex-1 space-y-1 overflow-y-auto">
        {galleryData.map((gallery) => {
          const isSelected = gallery.galleryId === currentGalleryId

          return (
            <li key={gallery.galleryId}>
              <button
                type="button"
                onClick={() => onGalleryClick(gallery.galleryId)}
                className={`w-full rounded-md px-3 py-2 text-left transition-colors ${isSelected ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
              >
                <div className="text-sm font-medium">{gallery.galleryName}</div>
                <div
                  className={`text-xs ${isSelected ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                >
                  {gallery.galleryCity}, {gallery.galleryCountry}
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default GalleryList
