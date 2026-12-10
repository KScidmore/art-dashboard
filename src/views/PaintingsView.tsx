// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { useState, type RefObject } from "react"
import PaintingsFilters from "@/components/paintings/PaintingFilters"
import PaintingList from "@/components/shared/PaintingList"

import type {
  Painting,
  ActiveModal,
  Gallery,
  Artist,
  PaintingFilter,
  Genre,
} from "@/types"

interface PaintingsViewProps {
  paintingData: Painting[]
  galleryData: Gallery[]
  artistData: Artist[]
  genreData: Genre[]
  listRef: RefObject<HTMLDivElement | null>
  resetScroll: () => void
  changeModal: (modal: ActiveModal, painting?: Painting) => void
  getPaintingImageUrl: (
    imageFileName: string | number,
    size: string,
    square: boolean
  ) => string
}

/**
 * Displays the searchable and filterable paintings view with
 * filter controls and a filtered painting list
 */
function PaintingsView({
  paintingData,
  changeModal,
  getPaintingImageUrl,
  galleryData,
  artistData,
  genreData,
  resetScroll,
  listRef,
}: PaintingsViewProps) {
  // Default filter state values
  const staringFilters: PaintingFilter = {
    title: "",
    artistId: "all",
    galleryId: "all",
    genreName: "all",
    yearFrom: "",
    yearTo: "",
  }

  // Active filter state
  const [filters, setFilters] = useState<PaintingFilter>(staringFilters)

  // Resets all active filters back to default
  const clearFilters = () => {
    setFilters(staringFilters)
    resetScroll()
  }

  // Updates a filter field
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
    } else if (type === "genreName") {
      newFilters.genreName = value
    }

    setFilters(newFilters)
    resetScroll()
  }

  // Filters paintings by title, artist, gallery, genre and year range
  const filteredPaintings = paintingData.filter((painting) => {
    // Match title prefix
    if (filters.title !== "") {
      const searchTitle = filters.title.toLowerCase()
      const paintingTitle = painting.title.toLowerCase()
      if (!paintingTitle.startsWith(searchTitle)) {
        return false
      }
    }

    // Match selected artist
    if (filters.artistId !== "all") {
      const artistId = painting.artists?.artistId
      if (artistId !== filters.artistId) {
        return false
      }
    }

    // Match selected gallery
    if (filters.galleryId !== "all") {
      const galleryId = painting.galleries?.galleryId
      if (galleryId !== filters.galleryId) {
        return false
      }
    }

    // Exclude paintings created before yearFrom
    if (filters.yearFrom !== "") {
      if (Number(painting.yearOfWork) < Number(filters.yearFrom)) {
        return false
      }
    }

    // Exclude paintings created after yearTo
    if (filters.yearTo !== "") {
      if (Number(painting.yearOfWork) > Number(filters.yearTo)) {
        return false
      }
    }
    // Match selected genre
    if (filters.genreName !== "all") {
      const hasGenre = painting.genres?.some(
        (genre) => genre.genreName === filters.genreName
      )
      if (!hasGenre) {
        return false
      }
    }

    return true
  })

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      {/*Top filter panel*/}
      <PaintingsFilters
        galleryData={galleryData}
        artistData={artistData}
        genreData={genreData}
        clearFilters={clearFilters}
        updateFilter={updateFilter}
        filters={filters}
      />

      <div className="flex min-h-0 flex-1 flex-col rounded-md border bg-card p-4 text-card-foreground">
        <div className="min-h-0 overflow-y-auto">
          {/* Scrollable list of paintings based on active filters */}
          <PaintingList
            paintingData={filteredPaintings}
            changeModal={changeModal}
            getPaintingImageUrl={getPaintingImageUrl}
            listRef={listRef}
            resetScroll={resetScroll}
          />
        </div>
      </div>
    </div>
  )
}

export default PaintingsView
