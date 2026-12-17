import type { SantaPosition } from '../contracts/position'
import { route as offlineRoute } from './route'

// Google Santa Tracker's static route file, as used by its fallback tracker:
// https://github.com/google/santa-tracker-web/blob/main/static/scenes/routedev/README.md
// It is a 2019 snapshot, not live data. Its usage terms are not published, so it is
// fetched at runtime only and never copied into this repository.
export const GOOGLE_ROUTE_URL =
  'https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b'

export const ROUTE_SAMPLE_SIZE = 12
const TIMEOUT_MS = 5000

export type LoadedRoute =
  | { source: 'google-2019'; stops: readonly SantaPosition[]; totalStops: number }
  | { source: 'offline-fixture'; stops: readonly SantaPosition[]; problem: string }

function isNumberIn(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max
}

/** Reads only `id`, `city`, `arrival` and `location.lat`/`lng`; other fields are ignored. */
export function parseGoogleRoute(json: unknown): SantaPosition[] {
  const destinations = (json as { destinations?: unknown } | null)?.destinations
  if (!Array.isArray(destinations)) throw new Error('Response has no destinations list')
  const stops: SantaPosition[] = []
  for (const item of destinations) {
    const { id, city, arrival, location } = (item ?? {}) as Record<string, unknown>
    const { lat, lng } = (location ?? {}) as Record<string, unknown>
    if (typeof id !== 'string' || typeof city !== 'string' || !city) continue
    if (!isNumberIn(arrival, 0, Number.MAX_SAFE_INTEGER) || !isNumberIn(lat, -90, 90) || !isNumberIn(lng, -180, 180)) continue
    stops.push({ stopId: id, name: city, lat, lon: lng, at: arrival })
  }
  stops.sort((a, b) => a.at - b.at)
  // The route ends back at the start; drop that return so the end marker doesn't hide the start.
  const first = stops[0]
  const last = stops[stops.length - 1]
  if (stops.length > 2 && first.lat === last.lat && first.lon === last.lon) stops.pop()
  if (stops.length < 2) throw new Error('Response has fewer than two valid stops')
  return stops
}

/** Keeps the first and last stop and evenly spaced stops between them. */
export function sampleStops<T>(stops: readonly T[], size = ROUTE_SAMPLE_SIZE): T[] {
  if (stops.length <= size) return [...stops]
  return Array.from({ length: size }, (_, i) => stops[Math.round(i * (stops.length - 1) / (size - 1))])
}

export function offline(problem: string): LoadedRoute {
  return { source: 'offline-fixture', stops: offlineRoute, problem }
}

/** Never rejects: any network, HTTP or data problem returns the offline fixture route. */
export async function loadRoute(fetchRoute: typeof fetch = fetch): Promise<LoadedRoute> {
  const abort = new AbortController()
  const timer = setTimeout(() => abort.abort(), TIMEOUT_MS)
  try {
    const response = await fetchRoute(GOOGLE_ROUTE_URL, { signal: abort.signal })
    if (!response.ok) return offline(`HTTP ${response.status}`)
    const stops = parseGoogleRoute(await response.json())
    return { source: 'google-2019', stops: sampleStops(stops), totalStops: stops.length }
  } catch (error) {
    return offline(error instanceof Error ? error.message : String(error))
  } finally {
    clearTimeout(timer)
  }
}
