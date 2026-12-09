// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import GalleryList from "@/components/gallery/GalleryList"
import GalleryDetails from "@/components/gallery/GalleryDetails"
import PaintingList from "@/components/shared/PaintingList"
import { Card, CardContent } from "@/components/ui/card"
import type { Gallery, Painting, ActiveModal } from "@/types"
import type { RefObject } from "react"

interface GalleryViewProps {
  galleryData: Gallery[]
  currentGallery: Gallery
  paintingData: Painting[]
  listRef: RefObject<HTMLDivElement | null>
  resetScroll: () => void
  onGalleryClick: (galleryId: string) => void
  changeModal: (modal: ActiveModal, painting?: Painting) => void
  addtoFavorites: (item: Gallery) => void
  isFavorite: (item: Gallery) => boolean
  getPaintingImageUrl: (
    imageFileName: string | number,
    transformation: string,
    isThumbnail: boolean
  ) => string
}

/**
 * Displays the gallery browser view with a gallery list sidebar,
 * selected gallery details, and paintings in that gallery.
 */
function GalleryView({
  galleryData,
  currentGallery,
  onGalleryClick,
  paintingData,
  changeModal,
  addtoFavorites,
  isFavorite,
  getPaintingImageUrl,
  listRef,
  resetScroll,
}: GalleryViewProps) {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left sidebar listing all available galleries */}
      <Card className="flex h-full min-h-0 flex-col overflow-hidden lg:col-span-3">
        <CardContent className="flex h-full min-h-0 flex-1 flex-col p-4">
          <GalleryList
            galleryData={galleryData}
            currentGalleryId={currentGallery.galleryId}
            onGalleryClick={onGalleryClick}
          />
        </CardContent>
      </Card>

      {/* Main detail column for the active gallery and its paintings */}
      <div className="flex h-full min-h-0 flex-col gap-6 lg:col-span-9">
        {/* Selected gallery overview */}
        <Card className="flex shrink-0 flex-col overflow-hidden">
          <CardContent className="p-4">
            <GalleryDetails
              gallery={currentGallery}
              addtoFavorites={addtoFavorites}
              isFavorite={isFavorite}
            />
          </CardContent>
        </Card>

        {/* Scrollable list of paintings in the active gallery */}
        <Card className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <CardContent className="flex h-full min-h-0 flex-1 flex-col p-4">
            <PaintingList
              paintingData={paintingData}
              changeModal={changeModal}
              getPaintingImageUrl={getPaintingImageUrl}
              listRef={listRef}
              resetScroll={resetScroll}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default GalleryView
