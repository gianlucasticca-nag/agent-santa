import type { SantaPosition } from '../../contracts/position'
import { GOOGLE_ROUTE_URL, type LoadedRoute } from '../../data/google-route'
import type { MapMarker } from '../../map/WorldMap'

function stopLabel(index: number, length: number) {
  if (index === 0) return 'Start'
  if (index === length - 1) return 'End'
  return String(index)
}

export function routeMarkers(stops: readonly SantaPosition[]): MapMarker[] {
  return stops.map((stop, index) => ({
    ...stop,
    id: stop.stopId,
    kind: index === 0 ? 'start' : index === stops.length - 1 ? 'end' : 'stop',
    label: `${stopLabel(index, stops.length)}: ${stop.name}`,
  }))
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const pad = (value: number) => String(value).padStart(2, '0')

// The route crosses midnight UTC, so the day is part of the arrival.
export function utcArrival(at: number) {
  const date = new Date(at)
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`
}

export function RouteSource({ loaded }: { loaded: LoadedRoute }) {
  if (loaded.source === 'offline-fixture') return <p>Route: offline demo fixture (Google route unavailable).</p>
  return (
    <p>
      Route: <a href={GOOGLE_ROUTE_URL}>Google Santa Tracker</a>, 2019 snapshot
      ({loaded.stops.length} of {loaded.totalStops} stops). Not live.
    </p>
  )
}

export function RouteOverview({ stops }: { stops: readonly SantaPosition[] }) {
  return (
    <section aria-labelledby="route-title">
      <h2 id="route-title">Santa's route</h2>
      <ul>
        {stops.map((stop, index) => (
          <li key={stop.stopId}>
            <strong>{stopLabel(index, stops.length)}:</strong> {stop.name}{' '}
            <time dateTime={new Date(stop.at).toISOString()}>{utcArrival(stop.at)}</time>
          </li>
        ))}
      </ul>
    </section>
  )
}
