import { Heart, Trash2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface FavoritesProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function Favorites({ open, onOpenChange }: FavoritesProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="h-4 w-4 fill-current text-red-500" />
            <span>Favorites</span>
          </DialogTitle>
          <DialogDescription>
            Select any item to view its details, or remove items from your saved
            list.
          </DialogDescription>
        </DialogHeader>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto py-2 md:grid-cols-3">
          <section className="flex flex-col rounded-md border p-3">
            <div className="mb-2 flex items-center justify-between border-b pb-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Galleries
              </h3>
              <span className="text-xs text-muted-foreground">2</span>
            </div>

            <ul className="space-y-1.5 text-sm">
              <li className="flex items-center justify-between gap-1 rounded-md px-2 py-1.5 transition-colors hover:bg-muted">
                <button
                  type="button"
                  className="min-w-0 flex-1 truncate text-left font-medium"
                >
                  Louvre Museum
                </button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              </li>
            </ul>
          </section>

          <section className="flex flex-col rounded-md border p-3">
            <div className="mb-2 flex items-center justify-between border-b pb-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Artists
              </h3>
              <span className="text-xs text-muted-foreground">1</span>
            </div>

            <ul className="space-y-1.5 text-sm">
              <li className="flex items-center justify-between gap-1 rounded-md px-2 py-1.5 transition-colors hover:bg-muted">
                <button
                  type="button"
                  className="min-w-0 flex-1 truncate text-left font-medium"
                >
                  Vincent van Gogh
                </button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              </li>
            </ul>
          </section>

          <section className="flex flex-col rounded-md border p-3">
            <div className="mb-2 flex items-center justify-between border-b pb-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Paintings
              </h3>
              <span className="text-xs text-muted-foreground">1</span>
            </div>

            <ul className="space-y-1.5 text-sm">
              <li className="flex items-center justify-between gap-1 rounded-md px-2 py-1.5 transition-colors hover:bg-muted">
                <button
                  type="button"
                  className="min-w-0 flex-1 truncate text-left font-medium"
                >
                  The Starry Night
                </button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              </li>
            </ul>
          </section>
        </div>

        <DialogFooter className="flex-row items-center justify-between gap-2 border-t pt-3 sm:justify-between">
          <Button type="button" variant="destructive" size="sm">
            Empty Favorites
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default Favorites
