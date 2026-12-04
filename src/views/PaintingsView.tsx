import { useState } from "react"
import { ArrowUpDown } from "lucide-react"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import PaintingsFilters from "@/components/paintings/PaintingFilters"
import PaintingList from "@/components/shared/PaintingList"

import type { Painting, ActiveModal } from "@/types"

export type PaintingSortKey = "title" | "artist" | "year"

interface PaintingsViewProps {
  paintingData: Painting[]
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
}: PaintingsViewProps) {
  const [sortBy, setSortBy] = useState<PaintingSortKey>("title")

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <PaintingsFilters />

      <div className="flex min-h-0 flex-1 flex-col rounded-md border bg-card p-4 text-card-foreground">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
          <div className="text-xs text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {paintingData.length}
            </span>{" "}
            paintings
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
            <Label
              htmlFor="sort-paintings"
              className="text-xs text-muted-foreground"
            >
              Sort by
            </Label>
            <Select
              value={sortBy}
              onValueChange={(value) => setSortBy(value as PaintingSortKey)}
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
        <div className="min-h-0 overflow-y-auto">
          <PaintingList
            paintingData={paintingData}
            changeModal={changeModal}
            getPaintingImageUrl={getPaintingImageUrl}
          />
        </div>
      </div>
    </div>
  )
}

export default PaintingsView
