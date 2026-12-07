import { useState } from "react"
import PaintingsFilters from "@/components/paintings/PaintingFilters"
import PaintingList from "@/components/shared/PaintingList"

import type {
  Painting,
  ActiveModal,
  Gallery,
  Artist,
  PaintingFilter,
} from "@/types"

interface PaintingsViewProps {
  paintingData: Painting[]
  galleryData: Gallery[]
  artistData: Artist[]
  changeModal: (modal: ActiveModal, painting?: Painting) => void
  getPaintingImageUrl: (
    imageFileName: string | number,
    transformation: string,
    isThumbnail: boolean
  ) => string
}

function PaintingsView({
  paintingData,
  changeModal,
  getPaintingImageUrl,
  galleryData,
  artistData,
}: PaintingsViewProps) {
  const staringFilters: PaintingFilter = {
    title: "",
    artistId: "all",
    galleryId: "all",
    yearFrom: "",
    yearTo: "",
  }

  const [filters, setFilters] = useState<PaintingFilter>(staringFilters)

  const clearFilters = () => {
    setFilters(staringFilters)
  }

  const updateFilter = (value: string, type: string) => {
    let newFilters = { ...filters }

    if (type === "title") {
      newFilters.title = value
    } else if (type === "artistId") {
      newFilters.artistId = value
    } else if (type === "galleryId") {
      newFilters.galleryId = value
    } else if (type === "yearFrom") {
      newFilters.yearFrom = value
    } else if (type === "yearTo") {
      newFilters.yearTo = value
    }

    setFilters(newFilters)
  }

  const filteredPaintings = paintingData.filter((painting) => {
    if (filters.title !== "") {
      const searchTitle = filters.title.toLowerCase()
      const paintingTitle = painting.title.toLowerCase()
      if (!paintingTitle.startsWith(searchTitle)) {
        return false
      }
    }

    if (filters.artistId !== "all") {
      const artistId = painting.artists?.artistId
      if (artistId !== filters.artistId) {
        return false
      }
    }

    if (filters.galleryId !== "all") {
      const galleryId = painting.galleries?.galleryId
      if (galleryId !== filters.galleryId) {
        return false
      }
    }

    if (filters.yearFrom !== "") {
      if (Number(painting.yearOfWork) < Number(filters.yearFrom)) {
        return false
      }
    }

    if (filters.yearTo !== "") {
      if (Number(painting.yearOfWork) > Number(filters.yearTo)) {
        return false
      }
    }

    return true
  })
  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <PaintingsFilters
        galleryData={galleryData}
        artistData={artistData}
        clearFilters={clearFilters}
        updateFilter={updateFilter}
        filters={filters}
      />

      <div className="flex min-h-0 flex-1 flex-col rounded-md border bg-card p-4 text-card-foreground">
        <div className="min-h-0 overflow-y-auto">
          <PaintingList
            paintingData={filteredPaintings}
            changeModal={changeModal}
            getPaintingImageUrl={getPaintingImageUrl}
          />
        </div>
      </div>
    </div>
  )
}

export default PaintingsView
