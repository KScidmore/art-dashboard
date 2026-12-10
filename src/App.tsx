// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { useState, useEffect, useRef } from "react"
import { HashRouter, Navigate, Route, Routes } from "react-router"
import type {
  Artist,
  Gallery,
  Painting,
  ActiveModal,
  FavoritesList,
  Genre,
} from "./types"
import Header from "./components/layout/Header"
import GalleryView from "./views/GalleryView"
import ArtistView from "./views/ArtistView"
import PaintingsView from "./views/PaintingsView"
import Footer from "./components/layout/Footer"
import About from "./components/modals/About"
import Favorites from "./components/modals/Favorites"
import PaintingDetails from "./components/modals/PaintingDetails"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import {
  getFavoritesStorage,
  saveFavoritesStorage,
  clearFavoritesStorage,
} from "@/utils/favoriteStorage"
import getPaintingImageUrl from "./utils/imageUrl"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ""

/**
 * Main app component. Manages art collection data, active modals,
 * selected gallery/artist views, favorites state, and routing
 */
export function App() {
  // Collection states and status states
  const [galleries, setGalleries] = useState<Gallery[]>([])
  const [artists, setArtists] = useState<Artist[]>([])
  const [paintings, setPaintings] = useState<Painting[]>([])
  const [genres, setGenres] = useState<Genre[]>([])

  //Loading and error states for fetching
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // IIF to Fetch galleries, artists, genres and paintings
  useEffect(() => {
    ;(async function loadData() {
      setLoading(true)
      setError(null)

      try {
        const [galleriesRes, artistsRes, paintingsRes, genresRes] =
          await Promise.all([
            fetch(`${API_BASE_URL}/api/galleries`),
            fetch(`${API_BASE_URL}/api/artists`),
            fetch(`${API_BASE_URL}/api/paintings`),
            fetch(`${API_BASE_URL}/api/genres`),
          ])

        if (
          !galleriesRes.ok ||
          !artistsRes.ok ||
          !paintingsRes.ok ||
          !genresRes.ok
        ) {
          throw new Error("One or more API requests Failed")
        }

        const [galleriesData, artistsData, paintingsData, genresData] =
          await Promise.all([
            galleriesRes.json() as Promise<Gallery[]>,
            artistsRes.json() as Promise<Artist[]>,
            paintingsRes.json() as Promise<Painting[]>,
            genresRes.json() as Promise<Genre[]>,
          ])

        setGalleries(galleriesData)
        setArtists(artistsData)
        setPaintings(paintingsData)
        setGenres(genresData)
      } catch (err) {
        setError("Failed to load data")
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  //Div reference to reset scroll bars
  const listRef = useRef<HTMLDivElement | null>(null)

  //Helper to reset scrollbar in PaintingsList on sort or filter change
  //Note: Does not seem to work when sorting by artist but only in Gallery and Artist views
  function resetScroll() {
    if (listRef.current) {
      listRef.current.scrollTop = 0
    }
  }

  // Modal state and handlers
  const [openModal, setOpenModal] = useState<ActiveModal>(null)
  const [selectedPainting, setSelectedPainting] = useState<Painting | null>(
    null
  )
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null)

  // Opens a modal, sets the active painting and finds the image URL if the modal is for painting details
  function changeModal(
    modal: ActiveModal,
    painting: Painting | null = null,
    imageUrl: string | null = null
  ) {
    setOpenModal(modal)
    setSelectedPainting(painting)
    setSelectedImageUrl(imageUrl)
  }

  //Closes the open modal when a dialogs state changes to false
  function onOpenChange(open: boolean) {
    if (!open) {
      setOpenModal(null)
    }
  }

  // Gallery view state
  const [currentGalleryId, setCurrentGalleryId] = useState<string>("")

  //Updates the current gallery ID when a gallery is selected
  function onGalleryClick(galleryId: string) {
    setCurrentGalleryId(galleryId)
    resetScroll()
  }

  //Find current gallery data and filter paintings to be passed down
  const currentGalleryData =
    galleries.find((e) => e.galleryId == currentGalleryId) ?? galleries[0]

  const galleryPaintingData = currentGalleryData
    ? paintings.filter((e) => e.galleryID == currentGalleryData.galleryId)
    : []

  // Artist view state
  const [currentArtistId, setCurrentArtistId] = useState<string>("")

  //Updates the current artist ID when an artist is selected
  function onArtistClick(artistId: string) {
    setCurrentArtistId(artistId)
    resetScroll()
  }

  //Find current artist data and filter paintings to be passed down
  const currentArtistData =
    artists.find((e) => e.artistId == currentArtistId) ?? artists[0]

  const artistPaintingData = currentArtistData
    ? paintings.filter((e) => e.artistID == currentArtistData.artistId)
    : []

  // Favorites state, mutations, and localStorage synchronization
  const [favorites, setFavorites] = useState<FavoritesList>(getFavoritesStorage)

  // Adds an item to favorites.
  function addToFavorites(item: Gallery | Artist | Painting) {
    const updatedFavorites: FavoritesList = {
      galleries: [...favorites.galleries],
      artists: [...favorites.artists],
      paintings: [...favorites.paintings],
    }

    if ("paintingId" in item) {
      if (
        !updatedFavorites.paintings.some(
          (p) => p.paintingId === item.paintingId
        )
      ) {
        updatedFavorites.paintings.push(item)
        toast.success("Item added to favorites!")
      }
    } else if ("artistId" in item) {
      if (!updatedFavorites.artists.some((a) => a.artistId === item.artistId)) {
        updatedFavorites.artists.push(item)
        toast.success("Item added to favorites!")
      }
    } else if ("galleryId" in item) {
      if (
        !updatedFavorites.galleries.some((g) => g.galleryId === item.galleryId)
      ) {
        updatedFavorites.galleries.push(item)
        toast.success("Item added to favorites!")
      }
    }

    setFavorites(updatedFavorites)
  }

  //Removes an item from favorites
  function removeFromFavorites(item: Gallery | Artist | Painting) {
    const updatedFavorites: FavoritesList = {
      galleries: [...favorites.galleries],
      artists: [...favorites.artists],
      paintings: [...favorites.paintings],
    }

    if ("paintingId" in item) {
      updatedFavorites.paintings = updatedFavorites.paintings.filter(
        (p) => p.paintingId !== item.paintingId
      )
      toast.success("Item removed from favorites!")
    } else if ("artistId" in item) {
      updatedFavorites.artists = updatedFavorites.artists.filter(
        (a) => a.artistId !== item.artistId
      )
      toast.success("Item removed from favorites!")
    } else if ("galleryId" in item) {
      updatedFavorites.galleries = updatedFavorites.galleries.filter(
        (g) => g.galleryId !== item.galleryId
      )
      toast.success("Item removed from favorites!")
    }

    setFavorites(updatedFavorites)
  }

  //Clears all items from favorites
  function clearFavorites() {
    setFavorites({ galleries: [], artists: [], paintings: [] })
    toast.success("Favorites cleared successfully!")
  }

  // Returns true if the gallery, artist, or painting is in favorites
  function isFavorite(item: Gallery | Artist | Painting): boolean {
    if ("paintingId" in item) {
      return favorites.paintings.some((p) => p.paintingId === item.paintingId)
    } else if ("artistId" in item) {
      return favorites.artists.some((a) => a.artistId === item.artistId)
    } else if ("galleryId" in item) {
      return favorites.galleries.some((g) => g.galleryId === item.galleryId)
    }
    return false
  }

  // Add favorites to localStorage or remove when empty
  useEffect(() => {
    const favsEmpty =
      favorites.galleries.length === 0 &&
      favorites.artists.length === 0 &&
      favorites.paintings.length === 0

    if (favsEmpty) {
      clearFavoritesStorage()
    } else {
      saveFavoritesStorage(favorites)
    }
  }, [favorites])

  const hasFavorites =
    favorites.galleries.length > 0 ||
    favorites.artists.length > 0 ||
    favorites.paintings.length > 0

  return (
    <HashRouter>
      <About open={openModal === "about"} onOpenChange={onOpenChange} />
      <Favorites
        open={openModal === "favorites"}
        onOpenChange={onOpenChange}
        clearFavorites={clearFavorites}
        favorites={favorites}
        removeFromFavorites={removeFromFavorites}
        changeModal={changeModal}
        getPaintingImageUrl={getPaintingImageUrl}
        onGalleryClick={onGalleryClick}
        onArtistClick={onArtistClick}
      />
      <PaintingDetails
        open={openModal === "painting"}
        onOpenChange={onOpenChange}
        painting={selectedPainting}
        imageUrl={selectedImageUrl}
        addToFavorites={addToFavorites}
        isFavorite={isFavorite}
      />
      <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
        <Header changeModal={changeModal} favoritesExist={hasFavorites} />
        <main className="min-h-0 flex-1 w-full px-6 py-4">
          {loading ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
              <div
                className="h-10 w-10 animate-spin rounded-full border-4 border-primary/25 border-t-primary"
                role="status"
              />
              <p className="text-sm font-medium">Loading collection...</p>
            </div>
          ) : error ? (
            <div className="flex h-full items-center justify-center">
              <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </div>
            </div>
          ) : (
            <Routes>
              <Route
                path="/"
                element={
                  <GalleryView
                    galleryData={galleries}
                    currentGallery={currentGalleryData}
                    changeModal={changeModal}
                    onGalleryClick={onGalleryClick}
                    paintingData={galleryPaintingData}
                    addtoFavorites={addToFavorites}
                    isFavorite={isFavorite}
                    getPaintingImageUrl={getPaintingImageUrl}
                    listRef={listRef}
                    resetScroll={resetScroll}
                  />
                }
              />
              <Route
                path="/artists"
                element={
                  <ArtistView
                    artistData={artists}
                    currentArtist={currentArtistData}
                    changeModal={changeModal}
                    onArtistClick={onArtistClick}
                    paintingData={artistPaintingData}
                    addtoFavorites={addToFavorites}
                    isFavorite={isFavorite}
                    getPaintingImageUrl={getPaintingImageUrl}
                    listRef={listRef}
                    resetScroll={resetScroll}
                  />
                }
              />
              <Route
                path="/paintings"
                element={
                  <PaintingsView
                    paintingData={paintings}
                    changeModal={changeModal}
                    getPaintingImageUrl={getPaintingImageUrl}
                    artistData={artists}
                    galleryData={galleries}
                    genreData={genres}
                    listRef={listRef}
                    resetScroll={resetScroll}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </main>
        <Footer />
      </div>
      <Toaster richColors position="bottom-right" />
    </HashRouter>
  )
}

export default App
