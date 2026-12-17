import type { Coordinates } from '../../contracts/position'
import type { IssDemo } from '../../data/iss'
import { groundDistanceKm } from '../../geo/distance'
import type { MapMarker } from '../../map/WorldMap'

export function issAt(track: IssDemo['track'], at: number): MapMarker | undefined {
  for (let index = track.length - 1; index >= 0; index--) {
    const position = track[index]
    if (position.at <= at) return { ...position, id: 'iss', kind: 'iss', label: 'ISS (fictional demo)', text: 'ISS demo' }
  }
}

export function closePassDistance(santa: Coordinates, iss?: Coordinates): number | undefined {
  if (!iss) return undefined
  const km = groundDistanceKm(santa, iss)
  return km <= 1000 ? Math.round(km) : undefined
}
