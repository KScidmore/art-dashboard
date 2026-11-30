import ArtistList from "@/components/artist/ArtistList"
import ArtistDetails from "@/components/artist/ArtistDetails"
import PaintingList from "@/components/shared/PaintingList"
import { Card, CardContent } from "@/components/ui/card"

function ArtistView() {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="lg:col-span-3 flex flex-col overflow-hidden">
        <CardContent className="p-4 overflow-y-auto flex-1">
          <ArtistList />
        </CardContent>
      </Card>

      <Card className="lg:col-span-6 flex flex-col overflow-hidden">
        <CardContent className="p-6 overflow-y-auto flex-1">
          <ArtistDetails />
        </CardContent>
      </Card>

      <Card className="lg:col-span-3 flex flex-col overflow-hidden">
        <CardContent className="p-4 overflow-y-auto flex-1">
          <PaintingList />
        </CardContent>
      </Card>
    </div>
  )
}

export default ArtistView