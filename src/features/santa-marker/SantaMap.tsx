import type { SantaPosition } from '../../contracts/position'
import { WorldMap, type MapMarker } from '../../map/WorldMap'

export function SantaMap({ position, markers }: { position: SantaPosition; markers: readonly MapMarker[] }) {
  const santa: MapMarker = {
    lat: position.lat,
    lon: position.lon,
    id: 'santa',
    kind: 'santa',
    label: `Santa at ${position.name}`,
    text: `Santa: ${position.name}`,
  }
  return <WorldMap markers={[...markers, santa]} />
}
