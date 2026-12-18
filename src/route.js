export const GOOGLE_ROUTE_URL =
  'https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b'
export const GOOGLE_SOURCE_URL =
  'https://github.com/google/santa-tracker-web/blob/main/static/scenes/routedev/README.md'
export const SAMPLE_SIZE = 12
export const TIMEOUT_MS = 5000

// Fictional route; all times are UTC milliseconds on 24 Dec 2019.
const at = (hour, minute = 0) => Date.UTC(2019, 11, 24, hour, minute)

export const OFFLINE_ROUTE = [
  { id: 'north-pole', name: 'Santa’s Village', lat: 68.1, lng: 21.3, arrival: at(8) },
  { id: 'reykjavik', name: 'Reykjavik', lat: 64.15, lng: -21.94, arrival: at(10) },
  { id: 'new-york', name: 'New York', lat: 40.71, lng: -74.0, arrival: at(12, 30) },
  { id: 'rio', name: 'Rio de Janeiro', lat: -22.9, lng: -43.17, arrival: at(15) },
  { id: 'cape-town', name: 'Cape Town', lat: -33.92, lng: 18.42, arrival: at(18, 15) },
  { id: 'sydney', name: 'Sydney', lat: -33.87, lng: 151.21, arrival: at(21, 45) },
]

const isNumber = (value) => typeof value === 'number' && Number.isFinite(value)

function toStop(destination) {
  if (!destination || typeof destination !== 'object') return null
  const { id, city, arrival, location } = destination
  const lat = location?.lat
  const lng = location?.lng
  if (typeof city !== 'string' || city.trim() === '') return null
  if (!isNumber(arrival)) return null
  if (!isNumber(lat) || lat < -90 || lat > 90) return null
  if (!isNumber(lng) || lng < -180 || lng > 180) return null
  return { id: String(id ?? city), name: city.trim(), lat, lng, arrival }
}

export function parseRoute(data) {
  const destinations = data?.destinations
  if (!Array.isArray(destinations)) throw new Error('Invalid route data')
  const stops = destinations.map(toStop).filter(Boolean)
  const first = stops[0]
  const last = stops[stops.length - 1]
  if (
    stops.length > 1 &&
    last.name === first.name &&
    last.lat === first.lat &&
    last.lng === first.lng
  ) {
    stops.pop()
  }
  if (stops.length < 2) throw new Error('Route has too few valid stops')
  return stops
}

// First, last and evenly spaced stops in between.
export function sampleStops(stops, count = SAMPLE_SIZE) {
  if (stops.length <= count) return stops
  return Array.from({ length: count }, (_, i) =>
    stops[Math.round((i * (stops.length - 1)) / (count - 1))],
  )
}

const offlineRoute = () => ({
  source: 'offline',
  stops: OFFLINE_ROUTE,
  total: OFFLINE_ROUTE.length,
})

export async function loadRoute({
  search = '',
  fetchFn = globalThis.fetch,
  timeoutMs = TIMEOUT_MS,
} = {}) {
  if (new URLSearchParams(search).get('route') === 'offline') return offlineRoute()

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetchFn(GOOGLE_ROUTE_URL, { signal: controller.signal })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const all = parseRoute(await response.json())
    return { source: 'google', stops: sampleStops(all), total: all.length }
  } catch {
    return offlineRoute()
  } finally {
    clearTimeout(timer)
  }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatArrival(ms) {
  const d = new Date(ms)
  const hh = String(d.getUTCHours()).padStart(2, '0')
  const mm = String(d.getUTCMinutes()).padStart(2, '0')
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${hh}:${mm} UTC`
}

export function stopLabel(index, total) {
  if (index === 0) return 'Start'
  if (index === total - 1) return 'End'
  return String(index)
}
