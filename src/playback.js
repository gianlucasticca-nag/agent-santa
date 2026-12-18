// Playback works on stops in travel order (ascending `arrival`, UTC ms) and
// only ever uses the demo time it is given, never the computer's clock.

// Index of the most recent stop reached at `time`; the start before the first arrival.
export function stopIndexAt(stops, time) {
  let index = 0
  for (let i = 0; i < stops.length; i += 1) {
    if (stops[i].arrival <= time) index = i
    else break
  }
  return index
}

export function stopAt(stops, time) {
  return stops.length === 0 ? null : stops[stopIndexAt(stops, time)]
}

// The first arrival after `time`, or null once the end is reached.
export function nextArrival(stops, time) {
  const next = stops.find((stop) => stop.arrival > time)
  return next ? next.arrival : null
}
