import PaintingCard from "@/components/shared/PaintingCard"
import type { ActiveModal, Painting } from "@/types"

interface PaintingListProps {
  paintingData: Painting[]
  changeModal: (modal: ActiveModal, painting?: Painting) => void
}

function getPaintingImageUrl(
  imageFileName: string | number,
  size = "h_320",
  square = false
): string {
  const paddedFile = `${String(imageFileName).padStart(6, "0")}.jpg`
  const folder = square ? "art/paintings/square" : "art/paintings"
  return `https://res.cloudinary.com/funwebdev/image/upload/${size}/${folder}/${paddedFile}`
}

function PaintingList({ paintingData, changeModal }: PaintingListProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="shrink-0 border-b pb-2">
        <h2 className="text-sm font-semibold">Paintings</h2>
      </div>

      <div className="mt-3 grid min-h-0 flex-1 auto-rows-max grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3 lg:grid-cols-4">
        {paintingData.map((painting) => (
          <PaintingCard
            key={painting.paintingId}
            painting={painting}
            imageUrl={getPaintingImageUrl(
              painting.imageFileName,
              "h_320",
              false
            )}
            changeModal={changeModal}
          />
        ))}
      </div>
    </div>
  )
}

export default PaintingList
