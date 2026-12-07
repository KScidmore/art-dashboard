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
import type {
  Artist,
  FavoritesList,
  Gallery,
  Painting,
  ActiveModal,
} from "@/types"
import { useNavigate } from "react-router"

interface FavoritesProps {
  open: boolean
  favorites: FavoritesList
  onOpenChange: (open: boolean) => void
  clearFavorites: () => void
  removeFromFavorites?: (item: Gallery | Artist | Painting) => void
  changeModal?: (modal: ActiveModal, item: Painting, imageUrl?: string) => void
  getPaintingImageUrl: (
    imageFileName: string | number,
    transformation: string,
    isThumbnail: boolean
  ) => string
  onArtistClick: (artistId: string) => void
  onGalleryClick: (galleryId: string) => void
}

function Favorites({
  open,
  onOpenChange,
  clearFavorites,
  favorites,
  removeFromFavorites,
  changeModal,
  getPaintingImageUrl,
  onArtistClick,
  onGalleryClick,
}: FavoritesProps) {
  const navigate = useNavigate()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-4xl">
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
              <span className="text-xs text-muted-foreground">
                {favorites.galleries.length}
              </span>
            </div>

            <ul className="space-y-1.5 text-sm">
              {favorites.galleries.map((gallery, index) => {
                return (
                  <li
                    key={index}
                    className="flex items-center justify-between gap-1 rounded-md px-2 py-1.5 transition-colors hover:bg-muted"
                  >
                    <button
                      type="button"
                      className="min-w-0 flex-1 wrap-break-word text-left font-medium"
                      onClick={() => {
                        onGalleryClick(gallery.galleryId)
                        navigate("/")
                        onOpenChange(false)
                      }}
                    >
                      {gallery.galleryName}
                    </button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0"
                      onClick={() => removeFromFavorites?.(gallery)}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="flex flex-col rounded-md border p-3">
            <div className="mb-2 flex items-center justify-between border-b pb-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Artists
              </h3>
              <span className="text-xs text-muted-foreground">
                {favorites.artists.length}
              </span>
            </div>

            <ul className="space-y-1.5 text-sm">
              {favorites.artists.map((artist, index) => {
                return (
                  <li
                    key={index}
                    className="flex items-center justify-between gap-1 rounded-md px-2 py-1.5 transition-colors hover:bg-muted"
                  >
                    <button
                      type="button"
                      className="min-w-0 flex-1 wrap-break-word text-left font-medium"
                      onClick={() => {
                        onArtistClick(artist.artistId)
                        navigate("/artists")
                        onOpenChange(false)
                      }}
                    >
                      {artist.firstName} {artist.lastName}
                    </button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0"
                      onClick={() => removeFromFavorites?.(artist)}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="flex flex-col rounded-md border p-3">
            <div className="mb-2 flex items-center justify-between border-b pb-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Paintings
              </h3>
              <span className="text-xs text-muted-foreground">
                {favorites.paintings.length}
              </span>
            </div>

            <ul className="space-y-1.5 text-sm">
              {favorites.paintings.map((painting, index) => {
                return (
                  <li
                    key={index}
                    className="flex items-center justify-between gap-1 rounded-md px-2 py-1.5 transition-colors hover:bg-muted"
                  >
                    <button
                      type="button"
                      className="min-w-0 flex-1 wrap-break-word text-left font-medium"
                      onClick={() =>
                        changeModal?.(
                          "painting",
                          painting,
                          getPaintingImageUrl(
                            painting.imageFileName,
                            "h_320",
                            false
                          )
                        )
                      }
                    >
                      {painting.title}
                    </button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0"
                      onClick={() => removeFromFavorites?.(painting)}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </li>
                )
              })}
            </ul>
          </section>
        </div>

        <DialogFooter className="flex-row items-center justify-between gap-2 border-t pt-3 sm:justify-between">
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={clearFavorites}
          >
            Empty Favorites
          </Button>
          <Button type="button" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default Favorites
