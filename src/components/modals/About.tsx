// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { ExternalLink } from "lucide-react"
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

/**
 * Displays a modal dialog describing the Art Dashboard
 * application, its key features, API repository link, core technologies,
 * and documentation resources used.
 */
function About({ open, onOpenChange }: AboutProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-md">
        {/* Modal title, course context, and author credit */}
        <DialogHeader>
          <DialogTitle>About Art Gallery Browser</DialogTitle>
          <DialogDescription>
            COMP 4513 — Web 3 Assignment · Kyle Scidmore
          </DialogDescription>
        </DialogHeader>

        {/* Overview, persistence and API notes, tech stack, and resources */}
        <div className="space-y-3 overflow-y-auto py-2 text-sm text-muted-foreground">
          <p>
            Browse galleries, artists, and paintings from around the world,
            filter and sort works, inspect artwork details, and save favorites
            locally in your browser.
          </p>

          {/* Local storage, custom API, and AI disclosure notes */}
          <div className="space-y-1.5 rounded-md border bg-muted/40 p-3 text-xs">
            <div>
              <span className="font-medium text-foreground">Favorites: </span>
              Persisted in browser localStorage across sessions.
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <span className="font-medium text-foreground">API:</span>
              <a
                href="https://github.com/KScidmore/Art-API"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
              >
                <span>KScidmore/Art-API</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div>
              <span className="font-medium text-foreground">
                AI and tool use Use:
              </span>
              <span>
                {" "}
                Generative AI and tools such as prettier were used to assist
                with general styling, formatting, and code organization. All
                code logic, structure, and functionality were implemented by the
                developer.
              </span>
            </div>
          </div>

          {/* Built with box */}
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
              <span className="rounded border bg-background px-2 py-0.5">
                React Leaflet
              </span>
              <span className="rounded border bg-background px-2 py-0.5">
                Lucide Icons
              </span>
            </div>
          </div>

          {/* Additional resources used */}
          <div className="rounded-md border bg-muted/40 p-3 text-xs">
            <div className="font-medium text-foreground">
              Resources & Documentation
            </div>
            <ul className="mt-1.5 space-y-1">
              <li>
                <a
                  href="https://ui.shadcn.com/docs"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>shadcn/ui Documentation</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://tailwindcss.com/docs"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>Tailwind CSS Documentation</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://react.dev"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>React Documentation</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://react-leaflet.js.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>React Leaflet Documentation</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.typescriptlang.org/docs/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>TypeScript Documentation</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://lucide.dev"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span>Lucide Icons</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer close action */}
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
