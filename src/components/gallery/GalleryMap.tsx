// AI and tool use Use Disclosure: Generative AI and tools such as prettier were used to assist with general styling,
// formatting, and code organization. All code logic, structure, and functionality were implemented by me.
import { useEffect } from "react"
import {
  MapContainer,
  CircleMarker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet"
import "leaflet/dist/leaflet.css"

interface RecenterMapProps {
  lat: number
  lng: number
}

/**
 * Helper component that updates the map whenever the
 * latitude or longitude change
 */
function RecenterMap({ lat, lng }: RecenterMapProps) {
  const map = useMap()

  // Recenter the map view when coordinates change
  useEffect(() => {
    map.setView([lat, lng])
  }, [lat, lng, map])

  return null
}

interface GalleryMapProps {
  lat: number
  lng: number
  label: string
}

/**
 * Renders a Leaflet map centered on a gallery location with
 * OpenStreetMap, recentering, and a labeled marker
 */
function GalleryMap({ lat, lng, label }: GalleryMapProps) {
  return (
    <MapContainer center={[lat, lng]} zoom={14} className="z-0 h-full w-full">
      {/* OpenStreetMap tile layer */}
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Keep map centered on selected coordinates */}
      <RecenterMap lat={lat} lng={lng} />

      {/* Location pin and popup label for the gallery */}
      <CircleMarker center={[lat, lng]} radius={8}>
        <Popup>{label}</Popup>
      </CircleMarker>
    </MapContainer>
  )
}

export default GalleryMap
