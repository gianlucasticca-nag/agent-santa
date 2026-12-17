import type { Coordinates, SantaPosition } from '../contracts/position'

export interface IssDemo {
  closePass: number
  clear: number
  track: readonly (Coordinates & { at: number })[]
}

/**
 * A fictional ISS track built around Santa's stops, so the demo works with either route
 * source. It is not a real ISS pass. Needs at least three stops.
 * - At the second stop's arrival (`closePass`) the ISS is 8° of latitude, about 890 km, nearer the equator.
 * - At the first and third stops' arrivals (`clear` is the third) it is on the opposite side of the Earth.
 */
export function issDemoFor(stops: readonly SantaPosition[]): IssDemo {
  if (stops.length < 3) throw new Error('The ISS demo needs at least three route stops')
  const opposite = ({ lat, lon, at }: SantaPosition) => ({ at, lat: -lat, lon: lon > 0 ? lon - 180 : lon + 180 })
  const near = stops[1]
  return {
    closePass: near.at,
    clear: stops[2].at,
    track: [
      opposite(stops[0]),
      { at: near.at, lat: near.lat - 8 * Math.sign(near.lat || 1), lon: near.lon },
      opposite(stops[2]),
    ],
  }
}
