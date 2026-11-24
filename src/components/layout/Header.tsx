import { useLocation, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";

/**
 * Navigation bar for switching between the three main dashboard views.
 */
function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const onGallery = pathname === "/" || pathname.startsWith("/gallery");
  const onArtists = pathname.startsWith("/artists");
  const onPaintings = pathname.startsWith("/paintings");

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="font-semibold tracking-tight"
        >
          Art Dashboard
        </button>

        <nav className="flex items-center gap-2">
          <Button
            variant={onArtists ? "secondary" : "outline"}
            size="sm"
            disabled={onArtists}
            onClick={() => navigate("/artists")}
          >
            Artists
          </Button>
          <Button
            variant={onPaintings ? "secondary" : "outline"}
            size="sm"
            disabled={onPaintings}
            onClick={() => navigate("/paintings")}
          >
            Paintings
          </Button>
          <Button
            variant={onGallery ? "secondary" : "outline"}
            size="sm"
            disabled={onGallery}
            onClick={() => navigate("/")}
          >
            Galleries
          </Button>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Favorites
          </Button>
          <Button variant="ghost" size="sm">
            About
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;