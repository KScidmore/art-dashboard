// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import type { Artist } from "@/types"

interface ArtistListProps {
  artistData: Artist[]
  currentArtistId: string
  onArtistClick: (artistId: string) => void
}

/**
 * Scrollable list of artists with their nationality
 */
function ArtistList({
  artistData,
  currentArtistId,
  onArtistClick,
}: ArtistListProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="shrink-0 border-b pb-2">
        <h2 className="text-sm font-semibold">Artists</h2>
      </div>

      {/* Artist selection list */}
      <ul className="mt-3 min-h-0 flex-1 space-y-1 overflow-y-auto">
        {artistData.map((artist) => {
          // Highlight the currently selected artist
          const isSelected = artist.artistId === currentArtistId

          return (
            <li key={artist.artistId}>
              {/* Artist selection button */}
              <button
                type="button"
                onClick={() => onArtistClick(artist.artistId)}
                className={`w-full rounded-md px-3 py-2 text-left transition-colors ${isSelected ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
              >
                <div className="text-sm font-medium">
                  {artist.firstName} {artist.lastName}
                </div>
                <div
                  className={`text-xs ${isSelected ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                >
                  {artist.nationality}
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default ArtistList
