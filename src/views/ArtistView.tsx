import { useState } from "react"
import ArtistList from "@/components/artist/ArtistList"
import ArtistDetails from "@/components/artist/ArtistDetails"
import PaintingList from "@/components/shared/PaintingList"
import { Card, CardContent } from "@/components/ui/card"
import type {Artist, Painting} from "@/types"
interface ArtistViewProps {
  artistData : Artist[];
  paintingData: Painting[];
}
function ArtistView({artistData, paintingData}: ArtistViewProps) {

  const [currentArtistId, setCurrentArtistId] = useState<string>("");

  function onArtistClick (artistId: string){
    setCurrentArtistId(artistId);
  }

  const currentArtistData = artistData.find((e) => e.artistId == currentArtistId) ?? artistData[0];

  const currentPaintingData = paintingData.filter((e) => e.artistID == currentArtistData.artistId);

  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="flex h-full min-h-0 flex-col overflow-hidden lg:col-span-3">
        <CardContent className="flex h-full min-h-0 flex-1 flex-col p-4">
          <ArtistList artistData={artistData} onArtistClick={onArtistClick} />
        </CardContent>
      </Card>
      <div className="flex h-full min-h-0 flex-col gap-6 lg:col-span-9">
        <Card className="flex shrink-0 flex-col overflow-hidden">
          <CardContent className="p-4">
            <ArtistDetails artist={currentArtistData} />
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

export default ArtistView