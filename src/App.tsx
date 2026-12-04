/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react"
import { HashRouter, Navigate, Route, Routes } from "react-router"
import type { Artist, Gallery, Painting, ActiveModal } from "./types"
import Header from "./components/layout/Header"
import GalleryView from "./views/GalleryView"
import ArtistView from "./views/ArtistView"
import PaintingsView from "./views/PaintingsView"
import Footer from "./components/layout/Footer"
import About from "./components/modals/About"
import Favorites from "./components/modals/Favorites"
import PaintingDetails from "./components/modals/PaintingDetails"

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(
  /\/+$/,
  ""
)

/**
 * Root SPA shell handling client-side routes for the three main views.
 */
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

  function changeModal(modal: ActiveModal, painting: Painting | null = null) {
    setOpenModal(modal)
    setSelectedPainting(painting)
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

  console.log(paintings)
  return (
    <HashRouter>
      <About open={openModal === "about"} onOpenChange={onOpenChange} />
      <Favorites open={openModal === "favorites"} onOpenChange={onOpenChange} />
      <PaintingDetails
        open={openModal === "painting"}
        onOpenChange={onOpenChange}
        painting={selectedPainting}
      />
      <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
        <Header changeModal={changeModal} />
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
                  />
                }
              />
              <Route
                path="/paintings"
                element={
                  <PaintingsView
                    paintingData={paintings}
                    changeModal={changeModal}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}

export default App
