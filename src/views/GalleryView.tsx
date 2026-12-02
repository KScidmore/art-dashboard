import GalleryList from "@/components/gallery/GalleryList"
import GalleryDetails from "@/components/gallery/GalleryDetails"
import PaintingList from "@/components/shared/PaintingList"
import { Card, CardContent } from "@/components/ui/card"
import type {Gallery} from "@/types"

interface GalleryViewProps {
  galleryData: Gallery[]
}

function GalleryView({galleryData}: GalleryViewProps) {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="lg:col-span-3 flex flex-col overflow-hidden">
        <CardContent className="p-4 overflow-y-auto flex-1">
          <GalleryList galleryData={galleryData}/>
        </CardContent>
      </Card>

      <Card className="lg:col-span-4 flex flex-col overflow-hidden">
        <CardContent className="p-4 overflow-y-auto flex-1">
          <GalleryDetails />
        </CardContent>
      </Card>

      <Card className="lg:col-span-5 flex flex-col overflow-hidden">
        <CardContent className="p-4 overflow-y-auto flex-1">
          <PaintingList />
        </CardContent>
      </Card>
    </div>
  )
}

export default GalleryView