import { useState } from 'react'
import type { SantaPosition } from '../../contracts/position'

export function positionAt(stops: readonly SantaPosition[], at: number): SantaPosition {
  if (!stops.length) throw new Error('Playback requires at least one route stop')
  for (let index = stops.length - 1; index >= 0; index--) {
    if (stops[index].at <= at) return stops[index]
  }
  return stops[0]
}

export function usePlayback(stops: readonly SantaPosition[]) {
  const [index, setIndex] = useState(0)
  const stop = stops[index]
  if (!stop) throw new Error('Playback requires a fixed, non-empty route')
  return {
    position: positionAt(stops, stop.at),
    at: stop.at,
    atEnd: index === stops.length - 1,
    next: () => setIndex(current => Math.min(current + 1, stops.length - 1)),
  }
}

export function NextStop({ atEnd, next }: { atEnd: boolean; next: () => void }) {
  return <button type="button" disabled={atEnd} onClick={next}>Next stop</button>
}
