import { HashRouter, Navigate, Route, Routes } from "react-router";
import  Header from "./components/layout/Header";
import  GalleryView from "./views/GalleryView";


/**
 * Root SPA shell handling client-side routes for the three main views.
 */
export function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-6">
          <Routes>
            <Route path="/" element={<div>Gallery View (Home)</div>} />
            <Route path="/artists" element={<div>Artist View</div>} />
            <Route path="/paintings" element={<div>Paintings Filter View</div>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;