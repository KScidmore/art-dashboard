import PaintingFilters from "@/components/paintings/PaintingFilters"
import PaintingList from "@/components/shared/PaintingList"
import { Card, CardContent } from "@/components/ui/card"

function PaintingsView() {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="lg:col-span-3 flex flex-col overflow-hidden">
        <CardContent className="p-4 overflow-y-auto flex-1">
          <PaintingFilters />
        </CardContent>
      </Card>

      <Card className="lg:col-span-9 flex flex-col overflow-hidden">
        <CardContent className="p-4 overflow-y-auto flex-1">
          <PaintingList />
        </CardContent>
      </Card>
    </div>
  )
}

export default PaintingsView