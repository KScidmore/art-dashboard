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

interface PaintingDetailsProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function PaintingDetails({ open, onOpenChange }: PaintingDetailsProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Painting Title</DialogTitle>
          <DialogDescription>
            Artist Name · Year of Work
          </DialogDescription>
        </DialogHeader>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-6 overflow-y-auto py-2 md:grid-cols-12">

          <div className="flex items-center justify-center rounded-md border bg-muted p-3 md:col-span-5">
            <div className="flex aspect-[3/4] w-full max-w-64 items-center justify-center rounded border bg-background text-xs text-muted-foreground">
              Painting Image
            </div>
          </div>

          <div className="flex flex-col space-y-4 md:col-span-7">
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Gallery</dt>
                <dd className="font-medium">Gallery Name</dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Medium</dt>
                <dd className="font-medium">Oil on canvas</dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Dimensions</dt>
                <dd className="font-medium">73.7 cm × 92.1 cm</dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Copyright</dt>
                <dd className="font-medium">Public Domain</dd>
              </div>
            </dl>

            <div className="border-t pt-3">
              <div className="mb-2 text-xs text-muted-foreground">Dominant Colors</div>
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs">
                  <span className="h-3.5 w-3.5 rounded-sm border bg-slate-800" />
                  <span>#1E293B</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs">
                  <span className="h-3.5 w-3.5 rounded-sm border bg-amber-400" />
                  <span>#FBBF24</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs">
                  <span className="h-3.5 w-3.5 rounded-sm border bg-sky-700" />
                  <span>#0369A1</span>
                </div>
              </div>
            </div>

            <div className="border-t pt-3">
              <div className="mb-1 text-xs text-muted-foreground">Description</div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Painting description and historical notes go here.
              </p>
            </div>


            <div className="flex flex-wrap gap-4 pt-1 text-sm">
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
              >
                <span>Museum Link</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
              >
                <span>Wikipedia</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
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