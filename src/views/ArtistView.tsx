import ArtistList from "@/components/artist/ArtistList"
import ArtistDetails from "@/components/artist/ArtistDetails"
import PaintingList from "@/components/shared/PaintingList"
import { Card, CardContent } from "@/components/ui/card"
import type { Artist, Painting, ActiveModal, FavoritesList } from "@/types"
interface ArtistViewProps {
  artistData: Artist[]
  currentArtist: Artist
  onArtistClick: (artistId: string) => void
  paintingData: Painting[]
  changeModal: (modal: ActiveModal, painting?: Painting) => void
  addtoFavorites: (item: Artist) => void
  isFavorite: (item: Artist) => boolean
  getPaintingImageUrl: (
    imageFileName: string | number,
    transformation: string,
    isThumbnail: boolean
  ) => string
}
function ArtistView({
  artistData,
  currentArtist,
  onArtistClick,
  paintingData,
  changeModal,
  addtoFavorites,
  isFavorite,
  getPaintingImageUrl,
}: ArtistViewProps) {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="flex h-full min-h-0 flex-col overflow-hidden lg:col-span-3">
        <CardContent className="flex h-full min-h-0 flex-1 flex-col p-4">
          <ArtistList
            artistData={artistData}
            currentArtistId={currentArtist.artistId}
            onArtistClick={onArtistClick}
          />
        </CardContent>
      </Card>
      <div className="flex h-full min-h-0 flex-col gap-6 lg:col-span-9">
        <Card className="flex shrink-0 flex-col overflow-hidden">
          <CardContent className="p-4">
            <ArtistDetails
              artist={currentArtist}
              addToFavorites={addtoFavorites}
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

export default ArtistView
