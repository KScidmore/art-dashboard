import GalleryList from "@/components/gallery/GalleryList"
import GalleryDetails from "@/components/gallery/GalleryDetails"
import PaintingList from "@/components/shared/PaintingList"
import { Card, CardContent } from "@/components/ui/card"
import type { Gallery, Painting, ActiveModal } from "@/types"

interface GalleryViewProps {
  galleryData: Gallery[]
  currentGallery: Gallery
  paintingData: Painting[]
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

function GalleryView({
  galleryData,
  currentGallery,
  onGalleryClick,
  paintingData,
  changeModal,
  addtoFavorites,
  isFavorite,
  getPaintingImageUrl,
}: GalleryViewProps) {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="flex h-full min-h-0 flex-col overflow-hidden lg:col-span-3">
        <CardContent className="flex h-full min-h-0 flex-1 flex-col p-4">
          <GalleryList
            galleryData={galleryData}
            currentGalleryId={currentGallery.galleryId}
            onGalleryClick={onGalleryClick}
          />
        </CardContent>
      </Card>

      <div className="flex h-full min-h-0 flex-col gap-6 lg:col-span-9">
        <Card className="flex shrink-0 flex-col overflow-hidden">
          <CardContent className="p-4">
            <GalleryDetails
              gallery={currentGallery}
              addtoFavorites={addtoFavorites}
              isFavorite={isFavorite}
            />
          </CardContent>
        </Card>

        <Card className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <CardContent className="flex h-full min-h-0 flex-1 flex-col p-4">
            <PaintingList
              paintingData={paintingData}
              changeModal={changeModal}
              getPaintingImageUrl={getPaintingImageUrl}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default GalleryView
