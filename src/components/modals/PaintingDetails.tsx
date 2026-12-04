import { ExternalLink, Heart } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { Painting, DominantColor } from "@/types"

interface PaintingDetailsProps {
  open: boolean
  painting: Painting | null
  onOpenChange: (open: boolean) => void
}

function PaintingDetails({
  open,
  painting,
  onOpenChange,
}: PaintingDetailsProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>{painting?.title}</DialogTitle>
          <DialogDescription>
            {painting?.artists?.firstName} {painting?.artists?.lastName} ·{" "}
            {painting?.yearOfWork}
          </DialogDescription>
        </DialogHeader>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-6 overflow-y-auto py-2 md:grid-cols-12">
          <div className="flex items-center justify-center rounded-md border bg-muted p-3 md:col-span-5">
            <div className="flex aspect-3/4 w-full max-w-64 items-center justify-center rounded border bg-background text-xs text-muted-foreground">
              Painting Image
            </div>
          </div>

          <div className="flex flex-col space-y-4 md:col-span-7">
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Gallery</dt>
                <dd className="font-medium">
                  {painting?.galleries?.galleryName}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Medium</dt>
                <dd className="font-medium">{painting?.medium}</dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Dimensions</dt>
                <dd className="font-medium">
                  {painting?.width} × {painting?.height}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Copyright</dt>
                <dd className="font-medium">{painting?.copyrightText}</dd>
              </div>
            </dl>

            <div className="border-t pt-3">
              <div className="mb-2 text-xs text-muted-foreground">
                Dominant Colors
              </div>
              <div className="flex flex-wrap gap-2">
                {painting?.jsonAnnotations?.dominantColors?.map(
                  (color: DominantColor, index: number) => (
                    <div
                      key={index}
                      className="flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-sm border"
                        style={{ backgroundColor: color.web }}
                      />
                      <span>{color.name}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="border-t pt-3">
              <div className="mb-1 text-xs text-muted-foreground">
                Description
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {painting?.description
                  ? painting?.description
                  : "No description available."}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-1 text-sm">
              {painting?.museumLink && (
                <a
                  href={painting.museumLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>Museum Link</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {painting?.wikiLink && (
                <a
                  href={painting.wikiLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>Wikipedia</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        <DialogFooter className="flex-row items-center justify-between gap-2 border-t pt-3 sm:justify-between">
          <Button type="button" variant="outline" className="gap-2">
            <Heart className="h-4 w-4" />
            <span>Add to Favorites</span>
          </Button>
          <Button type="button" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default PaintingDetails
