/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react"
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router"
import type {
  Artist,
  Gallery,
  Painting,
  ActiveModal,
  FavoritesList,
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

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ""

export function App() {
  const [galleries, setGalleries] = useState<Gallery[]>([])
  const [artists, setArtists] = useState<Artist[]>([])
  const [paintings, setPaintings] = useState<Painting[]>([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ;(async function loadData() {
      setLoading(true)
      setError(null)

      try {
        const [galleriesRes, artistsRes, paintingsRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/galleries`),
          fetch(`${API_BASE_URL}/api/artists`),
          fetch(`${API_BASE_URL}/api/paintings`),
        ])

        if (!galleriesRes.ok || !artistsRes.ok || !paintingsRes.ok) {
          throw new Error("One or more API requests Failed")
        }

        const [galleriesData, artistsData, paintingsData] = await Promise.all([
          galleriesRes.json() as Promise<Gallery[]>,
          artistsRes.json() as Promise<Artist[]>,
          paintingsRes.json() as Promise<Painting[]>,
        ])

        setGalleries(galleriesData)
        setArtists(artistsData)
        setPaintings(paintingsData)
      } catch (err) {
        setError("Failed to load data")
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  // Modal States and functions

  const [openModal, setOpenModal] = useState<ActiveModal>(null)
  const [selectedPainting, setSelectedPainting] = useState<Painting | null>(
    null
  )
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null)

  function changeModal(
    modal: ActiveModal,
    painting: Painting | null = null,
    imageUrl: string | null = null
  ) {
    setOpenModal(modal)
    setSelectedPainting(painting)
    setSelectedImageUrl(imageUrl)
  }

  function onOpenChange(open: boolean) {
    if (!open) {
      setOpenModal(null)
    }
  }

  //Gallery View State and Functions
  const [currentGalleryId, setCurrentGalleryId] = useState<string>("")

  function onGalleryClick(galleryId: string) {
    setCurrentGalleryId(galleryId)
  }

  const currentGalleryData =
    galleries.find((e) => e.galleryId == currentGalleryId) ?? galleries[0]

  const galleryPaintingData = paintings.filter(
    (e) => e.galleryID == currentGalleryData.galleryId
  )

  //Artist View State and Functions
  const [currentArtistId, setCurrentArtistId] = useState<string>("")

  function onArtistClick(artistId: string) {
    setCurrentArtistId(artistId)
  }

  const currentArtistData =
    artists.find((e) => e.artistId == currentArtistId) ?? artists[0]

  const artistPaintingData = paintings.filter(
    (e) => e.artistID == currentArtistData.artistId
  )

  // Favorites State and Functions

  const [favorites, setFavorites] = useState<FavoritesList>({
    galleries: [],
    artists: [],
    paintings: [],
  })

  function addToFavorites(item: Gallery | Artist | Painting) {
    const updatedFavorites: FavoritesList = {
      ...favorites,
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

  function removeFromFavorites(item: Gallery | Artist | Painting) {
    const updatedFavorites: FavoritesList = {
      ...favorites,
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

  function clearFavorites() {
    setFavorites({ galleries: [], artists: [], paintings: [] })
    toast.success("Favorites cleared successfully!")
  }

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

  //General Helpers

  function getPaintingImageUrl(
    imageFileName: number | string,
    size = "h_320",
    square = false
  ): string {
    const paddedFile = `${String(imageFileName).padStart(6, "0")}.jpg`
    const folder = square ? "art/paintings/square" : "art/paintings"
    return `https://res.cloudinary.com/funwebdev/image/upload/${size}/${folder}/${paddedFile}`
  }

  console.log(paintings)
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
        <Header
          changeModal={changeModal}
          favoritesExist={
            favorites.galleries.length > 0 ||
            favorites.artists.length > 0 ||
            favorites.paintings.length > 0
          }
        />
        <main className="min-h-0 flex-1 w-full px-6 py-4">
          {loading ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
              <div
                className="h-10 w-10 animate-spin rounded-full border-4 border-primary/25 border-t-primary"
                role="status"
                aria-label="Loading gallery collection"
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
