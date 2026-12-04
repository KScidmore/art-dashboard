import { useEffect } from "react"
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet"

interface RecenterMapProps {
  lat: number
  lng: number
}

function RecenterMap({ lat, lng }: RecenterMapProps) {
  const map = useMap()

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

function GalleryMap({ lat, lng, label }: GalleryMapProps) {
  return (
    <MapContainer center={[lat, lng]} zoom={14} className="z-0 h-full w-full">
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <RecenterMap lat={lat} lng={lng} />
      <Marker position={[lat, lng]}>
        <Popup>{label}</Popup>
      </Marker>
    </MapContainer>
  )
}

export default GalleryMap
