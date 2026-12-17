import { route } from './data/route'
import { samplePosition } from './data/sample-position'
import { RouteOverview, routeMarkers } from './features/route-overview/RouteOverview'
import { SantaMap } from './features/santa-marker/SantaMap'

export function App() {
  return (
    <main>
      <h1>Where's Santa?</h1>
      <p>Workshop demo with fictional positions and an offline map.</p>
      <SantaMap markers={routeMarkers(route)} position={samplePosition} />
      <RouteOverview stops={route} />
    </main>
  )
}
