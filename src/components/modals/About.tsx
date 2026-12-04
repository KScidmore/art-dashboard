import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface AboutProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function About({ open, onOpenChange }: AboutProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>About Art Gallery Browser</DialogTitle>
          <DialogDescription>COMP 4513 — Web 3 Assignment</DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-2 text-sm text-muted-foreground">
          <p>
            Browse galleries, artists, and paintings from around the world,
            inspect artwork details, and save your favorite pieces.
          </p>

          <div className="rounded-md border bg-muted/40 p-3 text-xs">
            <div className="font-medium text-foreground">Built With</div>
            <div className="mt-1 flex flex-wrap gap-1.5">
              <span className="rounded border bg-background px-2 py-0.5">
                React
              </span>
              <span className="rounded border bg-background px-2 py-0.5">
                TypeScript
              </span>
              <span className="rounded border bg-background px-2 py-0.5">
                Tailwind CSS
              </span>
              <span className="rounded border bg-background px-2 py-0.5">
                shadcn/ui
              </span>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button type="button" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default About
