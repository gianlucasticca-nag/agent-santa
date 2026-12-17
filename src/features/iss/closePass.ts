import type { Coordinates } from '../../contracts/position'
import { issTrack } from '../../data/iss'
import { groundDistanceKm } from '../../geo/distance'
import type { MapMarker } from '../../map/WorldMap'

export function issAt(at: number): MapMarker | undefined {
  for (let index = issTrack.length - 1; index >= 0; index--) {
    const position = issTrack[index]
    if (position.at <= at) return { ...position, id: 'iss', kind: 'iss', label: 'ISS', text: 'ISS' }
  }
}

export function closePassDistance(santa: Coordinates, iss?: Coordinates): number | undefined {
  if (!iss) return undefined
  const km = groundDistanceKm(santa, iss)
  return km <= 1000 ? Math.round(km) : undefined
}
