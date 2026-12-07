import { useLocation, useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import type { ActiveModal } from "@/types"

/**
 * Navigation bar for switching between the three main dashboard views.
 */

interface HeaderProps {
  changeModal: (modal: ActiveModal) => void
  favoritesExist?: boolean
}

function Header({ changeModal, favoritesExist }: HeaderProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const onGallery = pathname === "/" || pathname.startsWith("/gallery")
  const onArtists = pathname.startsWith("/artists")
  const onPaintings = pathname.startsWith("/paintings")

  return (
    <header className="border-b bg-background">
      <div className="flex w-full items-center justify-between px-6 py-3">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="font-semibold tracking-tight"
        >
          Art Dashboard
        </Button>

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
