import { useState, useEffect } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router";
import type { Artist, Gallery, Painting } from "./types";
import Header from "./components/layout/Header";
import GalleryView from "./views/GalleryView";
import ArtistView from "./views/ArtistView";
import PaintingsView from "./views/PaintingsView";
import Footer from "./components/layout/Footer";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");

/**
 * Root SPA shell handling client-side routes for the three main views.
 */
export function App() {

  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [paintings, setPaintings] =useState<Painting[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() =>{

    (async function loadData() {

      setLoading(true);
      setError(null);

      try{

        const [galleriesRes, artistsRes, paintingsRes] = await Promise.all([fetch(`${API_BASE_URL}/api/galleries`), fetch(`${API_BASE_URL}/api/artists`), fetch(`${API_BASE_URL}/api/paintings`)]);
        
        if (!galleriesRes.ok || !artistsRes.ok || !paintingsRes.ok){
          throw new Error("One or more API requests Failed");
        }

        const [galleriesData, artistsData, paintingsData] = await Promise.all([galleriesRes.json() as Promise<Gallery[]>, artistsRes.json() as Promise<Artist[]>, paintingsRes.json() as Promise<Painting[]>]);

        setGalleries(galleriesData);
        setArtists(artistsData);
        setPaintings(paintingsData);
        
      }catch(err){

        setError("Failed to load data");

      }finally{
        setLoading(false);
      }
      
    })();
  }, []);



  return (
    <HashRouter>
      <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
        <Header />
        <main className="min-h-0 flex-1 w-full px-6 py-4">
          <Routes>
            <Route path="/" element={<GalleryView />} />
            <Route path="/artists" element={<ArtistView />} />
            <Route path="/paintings" element={<PaintingsView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;