// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import ArtistList from "@/components/artist/ArtistList"
import ArtistDetails from "@/components/artist/ArtistDetails"
import PaintingList from "@/components/shared/PaintingList"
import { Card, CardContent } from "@/components/ui/card"
import type { Artist, Painting, ActiveModal } from "@/types"
import type { RefObject } from "react"

interface ArtistViewProps {
  artistData: Artist[]
  currentArtist: Artist
  onArtistClick: (artistId: string) => void
  paintingData: Painting[]
  listRef: RefObject<HTMLDivElement | null>
  resetScroll: () => void
  changeModal: (modal: ActiveModal, painting?: Painting) => void
  addtoFavorites: (item: Artist) => void
  isFavorite: (item: Artist) => boolean
  getPaintingImageUrl: (
    imageFileName: string | number,
    transformation: string,
    isThumbnail: boolean
  ) => string
}

/**
 * Displays the artist browser view with an artist list sidebar,
 * selected artist details, and paintings by that artist.
 */
function ArtistView({
  artistData,
  currentArtist,
  onArtistClick,
  paintingData,
  changeModal,
  addtoFavorites,
  isFavorite,
  getPaintingImageUrl,
  resetScroll,
  listRef,
}: ArtistViewProps) {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left sidebar listing all available artists */}
      <Card className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden lg:col-span-3">
        <CardContent className="flex h-full min-h-0 flex-1 flex-col p-4">
          <ArtistList
            artistData={artistData}
            currentArtistId={currentArtist.artistId}
            onArtistClick={onArtistClick}
          />
        </CardContent>
      </Card>

      {/* Main detail column for the active artist and their paintings */}
      <div className="flex h-full min-h-0 min-w-0 flex-col gap-6 lg:col-span-9">
        {/* Selected artist details */}
        <Card className="flex min-w-0 shrink-0 flex-col overflow-hidden">
          <CardContent className="min-w-0 p-3 sm:p-4">
            <ArtistDetails
              artist={currentArtist}
              addToFavorites={addtoFavorites}
              isFavorite={isFavorite}
            />
          </CardContent>
        </Card>

        {/* Scrollable list of paintings by the active artist */}
        <Card className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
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

export default ArtistView
