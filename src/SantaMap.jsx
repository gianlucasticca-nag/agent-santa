import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { stopLabel } from './route.js'

const kindOf = (index, total) =>
  index === 0 ? 'start' : index === total - 1 ? 'end' : 'stop'

// Hollow ring so a route stop underneath stays visible; the name is set as text.
function santaIcon(name) {
  const root = document.createElement('div')
  root.className = 'santa'
  const label = document.createElement('span')
  label.className = 'santa-label'
  label.textContent = name
  const ring = document.createElement('span')
  ring.className = 'santa-ring'
  root.append(label, ring)
  return L.divIcon({ className: 'santa-icon', html: root, iconSize: [64, 64], iconAnchor: [32, 32] })
}

export default function SantaMap({ stops, santa = null }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const layerRef = useRef(null)
  const santaRef = useRef(null)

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
      santaRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!santa) {
      santaRef.current?.remove()
      santaRef.current = null
      return
    }
    const latLng = [santa.lat, santa.lng]
    if (!santaRef.current) {
      santaRef.current = L.marker(latLng, { icon: santaIcon(santa.name), zIndexOffset: -1000 }).addTo(map)
    } else {
      santaRef.current.setLatLng(latLng)
      santaRef.current.setIcon(santaIcon(santa.name))
    }
    santaRef.current.getElement().setAttribute('aria-label', `Santa at ${santa.name}`)
  }, [santa])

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
