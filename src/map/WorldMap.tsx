import { geoEqualEarth, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import atlas from 'world-atlas/land-110m.json'
import type { Coordinates } from '../contracts/position'

export interface MapMarker extends Coordinates {
  id: string
  kind: 'start' | 'stop' | 'end' | 'santa' | 'iss'
  label: string
  text?: string
}

const shape = atlas as Topology<{ land: GeometryCollection }>
const land = feature(shape, shape.objects.land)
const projection = geoEqualEarth().fitExtent([[12, 12], [948, 468]], { type: 'Sphere' })
const landPath = geoPath(projection)(land) ?? ''
const fills = { start: '#166534', stop: '#475569', end: '#713f12', santa: '#b91c1c', iss: '#3730a3' }

export function WorldMap({ markers }: { markers: readonly MapMarker[] }) {
  return (
    <svg viewBox="0 0 960 480" role="group" aria-label="World map">
      <rect width="960" height="480" fill="#dbeaf2" />
      <path d={landPath} fill="#b9cbbf" stroke="#799386" strokeWidth="0.5" />
      {markers.map(marker => {
        const point = projection([marker.lon, marker.lat])
        if (!point) return null
        const [x, y] = point
        return (
          <g key={marker.id} transform={`translate(${x} ${y})`} role="img" aria-label={marker.label}>
            {marker.kind === 'end' || marker.kind === 'iss'
              ? <rect x="-7" y="-7" width="14" height="14" fill={fills[marker.kind]} stroke="white" transform={marker.kind === 'iss' ? 'rotate(45)' : undefined} />
              : marker.kind === 'santa'
                // A ring, so the route marker at the same position stays visible underneath.
                ? <circle r="12" fill="none" stroke={fills.santa} strokeWidth="4" />
                : <circle r={marker.kind === 'stop' ? 5 : 8} fill={fills[marker.kind]} stroke="white" />}
            {marker.text && <text x="16" y="5" fontSize="18" fontWeight="bold" fill="#172c35" stroke="white" strokeWidth="4" paintOrder="stroke">{marker.text}</text>}
          </g>
        )
      })}
    </svg>
  )
}
