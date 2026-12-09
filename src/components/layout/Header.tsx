// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { useLocation, useNavigate } from "react-router"
import { Frame } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { ActiveModal } from "@/types"

/**
 * Navigation bar for switching between the three main dashboard views,
 * opening modals
 */
interface HeaderProps {
  changeModal: (modal: ActiveModal) => void
  favoritesExist?: boolean
}

function Header({ changeModal, favoritesExist }: HeaderProps) {
  // Router hooks for active route and navigation
  const { pathname } = useLocation()
  const navigate = useNavigate()

  // Active routes for navigation
  const onGallery = pathname === "/" || pathname.startsWith("/gallery")
  const onArtists = pathname.startsWith("/artists")
  const onPaintings = pathname.startsWith("/paintings")

  return (
    <header className="border-b bg-background">
      <div className="flex w-full items-center justify-between px-6 py-3">
        {/*  home button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="gap-2 font-semibold tracking-tight"
        >
          <Frame className="h-4 w-4 text-primary" />
          <span>Art Dashboard</span>
        </Button>

        {/* Primary view navigation links */}
        <nav className="flex items-center gap-2">
          <Button
            variant={onArtists ? "secondary" : "outline"}
            size="lg"
            disabled={onArtists}
            onClick={() => navigate("/artists")}
          >
            Artists
          </Button>

          <Button
            variant={onPaintings ? "secondary" : "outline"}
            size="lg"
            disabled={onPaintings}
            onClick={() => navigate("/paintings")}
          >
            Paintings
          </Button>

          <Button
            variant={onGallery ? "secondary" : "outline"}
            size="lg"
            disabled={onGallery}
            onClick={() => navigate("/")}
          >
            Galleries
          </Button>
        </nav>

        {/* Buttons for favorites modal and about modal */}
        <div className="flex items-center gap-2">
          <Button
            variant={!favoritesExist ? "ghost" : "outline"}
            disabled={!favoritesExist}
            size="lg"
            onClick={() => changeModal("favorites")}
          >
            Favorites
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => changeModal("about")}
          >
            About
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Header
