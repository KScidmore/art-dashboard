// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import type { Gallery } from "@/types"

interface GalleryListProps {
  galleryData: Gallery[]
  currentGalleryId: string
  onGalleryClick: (galleryId: string) => void
}

/**
 * A scrollable list of galleries with city and country details,
 */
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

      {/* Scrollable gallery list */}
      <ul className="mt-3 min-h-0 flex-1 space-y-1 overflow-y-auto">
        {galleryData.map((gallery) => {
          // Highlight the currently active gallery
          const isSelected = gallery.galleryId === currentGalleryId

          return (
            <li key={gallery.galleryId}>
              {/* Gallery selection button */}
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
