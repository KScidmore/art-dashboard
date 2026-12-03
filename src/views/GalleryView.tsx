import { useState } from "react"
import GalleryList from "@/components/gallery/GalleryList"
import GalleryDetails from "@/components/gallery/GalleryDetails"
import PaintingList from "@/components/shared/PaintingList"
import { Card, CardContent } from "@/components/ui/card"
import type {Gallery, Painting} from "@/types"

interface GalleryViewProps {
  galleryData: Gallery[]
  paintingData: Painting[]
}

function GalleryView({galleryData, paintingData}: GalleryViewProps) {

  const [currentGalleryId, setCurrentGalleryId] = useState<string>("");

  function onGalleryClick (galleryId: string){

    setCurrentGalleryId(galleryId);

  }

  const currentGalleryData = galleryData.find((e) => e.galleryId == currentGalleryId) ?? galleryData[0];

  const currentPaintingData = paintingData.filter((e) => e.galleryID == currentGalleryData.galleryId);
  
 
  return (
<div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-12">
  <Card className="flex h-full min-h-0 flex-col overflow-hidden lg:col-span-3">
    <CardContent className="flex h-full min-h-0 flex-1 flex-col p-4">
      <GalleryList galleryData={galleryData} onGalleryClick={onGalleryClick} />
    </CardContent>
  </Card>

  <div className="flex h-full min-h-0 flex-col gap-6 lg:col-span-9">
    <Card className="flex shrink-0 flex-col overflow-hidden">
      <CardContent className="p-4">
        <GalleryDetails gallery={currentGalleryData} />
      </CardContent>
    </Card>

    <Card className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <CardContent className="flex h-full min-h-0 flex-1 flex-col p-4">
        <PaintingList paintingData={currentPaintingData} />
      </CardContent>
    </Card>
  </div>
</div>
  )
}

export default GalleryView