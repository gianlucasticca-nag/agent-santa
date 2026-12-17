import { samplePosition } from './data/sample-position'
import { useRoute } from './data/use-route'
import { RouteOverview, RouteSource, routeMarkers } from './features/route-overview/RouteOverview'
import { SantaMap } from './features/santa-marker/SantaMap'
import { WorldMap } from './map/WorldMap'

export function App() {
  const loaded = useRoute()
  return (
    <main>
      <h1>Where's Santa?</h1>
      <p>Workshop demo with a bundled offline map.</p>
      {loaded ? (
        <>
          <RouteSource loaded={loaded} />
          <SantaMap markers={routeMarkers(loaded.stops)} position={samplePosition} />
          <RouteOverview stops={loaded.stops} />
        </>
      ) : (
        <>
          <p>Loading Santa's route…</p>
          <WorldMap markers={[]} />
        </>
      )}
    </main>
  )
}
