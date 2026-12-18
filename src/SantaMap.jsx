import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { stopLabel } from './route.js'

const kindOf = (index, total) =>
  index === 0 ? 'start' : index === total - 1 ? 'end' : 'stop'

export default function SantaMap({ stops }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const layerRef = useRef(null)

  useEffect(() => {
    const map = L.map(containerRef.current, { worldCopyJump: true }).setView([20, 0], 1)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)
    mapRef.current = map
    layerRef.current = L.layerGroup().addTo(map)
    return () => {
      map.remove()
      mapRef.current = null
      layerRef.current = null
    }
  }, [])

  useEffect(() => {
    const layer = layerRef.current
    layer.clearLayers()
    stops.forEach((stop, index) => {
      const label = stopLabel(index, stops.length)
      const icon = L.divIcon({
        className: '',
        html: `<span class="marker marker-${kindOf(index, stops.length)}">${label}</span>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      })
      L.marker([stop.lat, stop.lng], { icon, title: `${label}: ${stop.name}` }).addTo(layer)
    })
    if (stops.length > 0) {
      mapRef.current.fitBounds(L.latLngBounds(stops.map((s) => [s.lat, s.lng])), {
        padding: [30, 30],
        maxZoom: 4,
      })
    }
  }, [stops])

  return <div ref={containerRef} className="map" role="region" aria-label="World map" />
}
