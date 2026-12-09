// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { useState, type RefObject } from "react"
import PaintingCard from "@/components/shared/PaintingCard"
import type { ActiveModal, Painting, SortField, SortDirection } from "@/types"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowUpDown } from "lucide-react"
import { Label } from "../ui/label"
import { Button } from "../ui/button"

interface PaintingListProps {
  paintingData: Painting[]
  listRef: RefObject<HTMLDivElement | null>
  resetScroll: () => void
  changeModal: (modal: ActiveModal, painting?: Painting) => void
  getPaintingImageUrl: (
    imageFileName: string | number,
    transformation: string,
    isThumbnail: boolean
  ) => string
}

/**
 * Displays a sortable grid of painting cards along with a result counter
 * and sort field/direction controls.
 */
function PaintingList({
  paintingData,
  changeModal,
  getPaintingImageUrl,
  listRef,
  resetScroll,
}: PaintingListProps) {
  // Active sort field and direction state
  const [sortField, setSortField] = useState<SortField>("title")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  // Updates the field used to sort paintings
  const sortFieldChange = (field: SortField) => {
    setSortField(field)
    resetScroll()
  }

  // Updates whether sorting is ascending or descending
  const sortDirectionChange = (direction: SortDirection) => {
    setSortDirection(direction)
    resetScroll()
  }

  // Create a copy
  const sortedPaintings = [...paintingData]

  //Sort paintings based on given parameters
  sortedPaintings.sort((a, b) => {
    let result = 0

    // Compare by painting title
    if (sortField === "title") {
      result = (a.title ?? "").localeCompare(b.title ?? "")
    } else if (sortField === "artist") {
      // Compare by artist full name
      const aArtist =
        `${a.artists?.firstName ?? ""} ${a.artists?.lastName ?? ""}`.trim()
      const bArtist =
        `${b.artists?.firstName ?? ""} ${b.artists?.lastName ?? ""}`.trim()
      result = aArtist.localeCompare(bArtist)
    } else if (sortField === "year") {
      // Compare by year of work
      result = Number(a.yearOfWork ?? 0) - Number(b.yearOfWork ?? 0)
    }

    return sortDirection === "asc" ? result : -result
  })

  return (
    <div className="flex h-full flex-col">
      {/* Header bar with result count and sorting controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
        <div className="text-xs text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">
            {paintingData.length}
          </span>{" "}
          paintings
        </div>

        <div className="flex items-center gap-2">
          {/* Toggle between ascending and descending order */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            className={`rounded-md border p-1.5 transition-colors ${
              sortDirection === "desc"
                ? "border-primary bg-primary/10 text-primary"
                : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
            onClick={() =>
              sortDirectionChange(sortDirection === "asc" ? "desc" : "asc")
            }
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
          <Label
            htmlFor="sort-paintings"
            className="text-xs text-muted-foreground"
          >
            Sort by
          </Label>
          <Select
            value={sortField}
            onValueChange={(value) => sortFieldChange(value as SortField)}
          >
            <SelectTrigger id="sort-paintings" className="h-8 w-36 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="title">Title</SelectItem>
              <SelectItem value="artist">Artist</SelectItem>
              <SelectItem value="year">Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Grid of painting cards */}
      <div
        ref={listRef}
        className="mt-3 grid min-h-0 flex-1 auto-rows-max grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3 lg:grid-cols-4"
      >
        {sortedPaintings.length === 0 ? (
          <div className="col-span-full text-center text-muted-foreground">
            No paintings found
          </div>
        ) : (
          sortedPaintings.map((painting) => (
            <PaintingCard
              key={painting.paintingId}
              painting={painting}
              imageUrl={getPaintingImageUrl?.(
                painting.imageFileName,
                "h_320",
                true
              )}
              changeModal={changeModal}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default PaintingList
