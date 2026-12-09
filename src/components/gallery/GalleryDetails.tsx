// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import GalleryMap from "@/components/gallery/GalleryMap"
import type { Gallery } from "@/types"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

interface GalleryDetailsProps {
  gallery: Gallery
  addtoFavorites: (item: Gallery) => void
  isFavorite: (item: Gallery) => boolean
}

/**
 * Displays detailed information for a selected gallery with an
 * interactive map
 */
function GalleryDetails({
  gallery,
  addtoFavorites,
  isFavorite,
}: GalleryDetailsProps) {
  const lat = Number(gallery.latitude) || 0
  const lng = Number(gallery.longitude) || 0

  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-4 md:grid-cols-12">
      {/* Left column: gallery metadata and favorite control */}
      <div className="flex min-h-0 flex-col overflow-y-auto md:col-span-7">
        {/* Section header */}
        <div className="shrink-0 border-b pb-2">
          <h2 className="text-sm font-semibold">Gallery Details</h2>
        </div>

        <div className="mt-3 space-y-2">
          {/* Primary and native gallery names */}
          <div>
            <h3 className="text-base font-semibold">{gallery.galleryName}</h3>
            <p className="text-xs text-muted-foreground">
              {gallery.galleryNativeName}
            </p>
          </div>

          {/* Address and website details */}
          <dl className="space-y-2 border-t pt-3 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Location</dt>
              <dd>
                {gallery.galleryAddress +
                  ", " +
                  gallery.galleryCity +
                  ", " +
                  gallery.galleryCountry}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-muted-foreground">Website</dt>
              <dd>
                <a
                  href={gallery.galleryWebSite}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-primary underline-offset-4 hover:underline"
                >
                  {gallery.galleryWebSite}
                </a>
              </dd>
            </div>
          </dl>

          {/* Favorite toggle*/}
          <div className="flex items-center gap-3 pt-1">
            <Button
              type="button"
              variant={isFavorite(gallery) ? "secondary" : "outline"}
              size="lg"
              onClick={() => addtoFavorites?.(gallery)}
              className="gap-2"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  isFavorite(gallery) ? "fill-current text-red-500" : ""
                }`}
              />
              {isFavorite(gallery) ? "Favorited" : "Add to Favorites"}
            </Button>
          </div>
        </div>
      </div>

      {/* Embedded location map */}
      <div className="min-h-48 w-full overflow-hidden rounded-md border bg-muted md:col-span-5">
        <GalleryMap lat={lat} lng={lng} label={gallery.galleryName} />
      </div>
    </div>
  )
}

export default GalleryDetails
