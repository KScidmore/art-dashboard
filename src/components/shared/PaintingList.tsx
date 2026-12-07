import { useState } from "react"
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
  changeModal: (modal: ActiveModal, painting?: Painting) => void
  getPaintingImageUrl: (
    imageFileName: string | number,
    transformation: string,
    isThumbnail: boolean
  ) => string
}

function PaintingList({
  paintingData,
  changeModal,
  getPaintingImageUrl,
}: PaintingListProps) {
  const [sortField, setSortField] = useState<SortField>("title")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  const sortFieldChange = (field: SortField) => {
    setSortField(field)
  }

  const sortDirectionChange = (direction: SortDirection) => {
    setSortDirection(direction)
  }

  const sortedPaintings = [...paintingData].sort((a, b) => {
    let result = 0

    if (sortField === "title") {
      result = (a.title ?? "").localeCompare(b.title ?? "")
    } else if (sortField === "artist") {
      const aArtist =
        `${a.artists?.firstName ?? ""} ${a.artists?.lastName ?? ""}`.trim()
      const bArtist =
        `${b.artists?.firstName ?? ""} ${b.artists?.lastName ?? ""}`.trim()
      result = aArtist.localeCompare(bArtist)
    } else if (sortField === "year") {
      result = Number(a.yearOfWork ?? 0) - Number(b.yearOfWork ?? 0)
    }

    return sortDirection === "asc" ? result : -result
  })

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
        <div className="text-xs text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">
            {paintingData.length}
          </span>{" "}
          paintings
        </div>

        <div className="flex items-center gap-2">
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

      <div className="mt-3 grid min-h-0 flex-1 auto-rows-max grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3 lg:grid-cols-4">
        {sortedPaintings.map((painting) => (
          <PaintingCard
            key={painting.paintingId}
            painting={painting}
            imageUrl={getPaintingImageUrl?.(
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
