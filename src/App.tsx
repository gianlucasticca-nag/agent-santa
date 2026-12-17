import { route } from './data/route'
import { RouteOverview, routeMarkers } from './features/route-overview/RouteOverview'
import { WorldMap } from './map/WorldMap'

export function App() {
  return (
    <main>
      <h1>Where's Santa?</h1>
      <p>Workshop demo with fictional positions and an offline map.</p>
      <WorldMap markers={routeMarkers(route)} />
      <RouteOverview stops={route} />
    </main>
  )
}
