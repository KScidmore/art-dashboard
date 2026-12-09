// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { Link } from "react-router"
import { ExternalLink } from "lucide-react"

/**
 * Displays a footer with quick view links,
 * the Art API repository link, and developer/course attribution.
 */
function Footer() {
  return (
    <footer className="border-t bg-background text-xs text-muted-foreground">
      <div className="flex w-full flex-wrap items-center justify-between gap-3 px-6 py-2.5">
        {/*app title, developer, and course info */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-foreground">Art Dashboard</span>
          <span>·</span>
          <span>Kyle Scidmore</span>
          <span>·</span>
          <span>COMP 4513</span>
        </div>

        {/* quick links and API link */}
        <div className="flex flex-wrap items-center gap-4">
          <nav className="flex items-center gap-3">
            <Link
              to="/"
              className="transition-colors hover:text-foreground hover:underline"
            >
              Galleries
            </Link>
            <Link
              to="/artists"
              className="transition-colors hover:text-foreground hover:underline"
            >
              Artists
            </Link>
            <Link
              to="/paintings"
              className="transition-colors hover:text-foreground hover:underline"
            >
              Paintings
            </Link>
          </nav>

          <span>·</span>

          <a
            href="https://github.com/KScidmore/Art-API"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground hover:underline"
          >
            <span>Art API</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
