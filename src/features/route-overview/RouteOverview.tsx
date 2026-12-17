import type { SantaPosition } from '../../contracts/position'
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

const utcTime = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', timeZone: 'UTC', timeZoneName: 'short',
})

export function RouteOverview({ stops }: { stops: readonly SantaPosition[] }) {
  return (
    <section aria-labelledby="route-title">
      <h2 id="route-title">Santa's route</h2>
      <ul>
        {stops.map((stop, index) => (
          <li key={stop.stopId}>
            <strong>{stopLabel(index, stops.length)}:</strong> {stop.name}{' '}
            <time dateTime={new Date(stop.at).toISOString()}>{utcTime.format(stop.at)}</time>
          </li>
        ))}
      </ul>
    </section>
  )
}
