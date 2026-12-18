import { useCallback, useState } from 'react'
import { nextArrival, stopAt } from './playback.js'

// Demo clock over `stops`. It (re)starts at the first arrival whenever a new
// `stops` array is given, so playback begins once the route has loaded.
export function usePlayback(stops) {
  const [clock, setClock] = useState({ stops: null, time: null })
  const time = clock.stops === stops ? clock.time : (stops[0]?.arrival ?? null)

  const next = useCallback(() => {
    const arrival = nextArrival(stops, time)
    if (arrival !== null) setClock({ stops, time: arrival })
  }, [stops, time])

  return {
    time,
    position: time === null ? null : stopAt(stops, time),
    hasNext: time !== null && nextArrival(stops, time) !== null,
    next,
  }
}
