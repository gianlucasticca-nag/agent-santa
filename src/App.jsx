import { useEffect, useState } from 'react'
import SantaMap from './SantaMap.jsx'
import NextStopButton from './NextStopButton.jsx'
import { usePlayback } from './usePlayback.js'
import {
  GOOGLE_SOURCE_URL,
  formatArrival,
  loadRoute as defaultLoadRoute,
  stopLabel,
} from './route.js'

const NO_STOPS = []

function SourceLine({ route }) {
  if (route.source === 'google') {
    return (
      <p className="source">
        Route:{' '}
        <a href={GOOGLE_SOURCE_URL} target="_blank" rel="noreferrer">
          Google Santa Tracker
        </a>
        , 2019 snapshot ({route.stops.length} of {route.total} stops). Not live.
      </p>
    )
  }
  return <p className="source">Route: offline demo fixture (Google route unavailable).</p>
}

export default function App({ loadRoute = defaultLoadRoute }) {
  const [route, setRoute] = useState(null)

  useEffect(() => {
    let active = true
    loadRoute({ search: window.location.search }).then((result) => {
      if (active) setRoute(result)
    })
    return () => {
      active = false
    }
  }, [loadRoute])

  const stops = route?.stops ?? NO_STOPS
  const playback = usePlayback(stops)

  return (
    <main>
      <h1>Where's Santa?</h1>
      <SantaMap stops={stops} santa={playback.position} />
      {route === null ? (
        <p role="status">Loading Santa's route…</p>
      ) : (
        <>
          <NextStopButton playback={playback} />
          <SourceLine route={route} />
          <h2>Santa's route</h2>
          <ol className="route" aria-label="Santa's route">
            {stops.map((stop, index) => (
              <li key={`${stop.id}-${index}`}>
                <strong>{stopLabel(index, stops.length)}</strong> {stop.name}{' '}
                <time dateTime={new Date(stop.arrival).toISOString()}>
                  {formatArrival(stop.arrival)}
                </time>
              </li>
            ))}
          </ol>
        </>
      )}
    </main>
  )
}
