import { expect, test, vi } from 'vitest'
import { GOOGLE_ROUTE_URL, loadRoute, parseGoogleRoute, sampleStops } from './google-route'
import { sampleGoogleResponse } from './google-route.sample'
import { route } from './route'

const respond = (body: unknown, status = 200) =>
  vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch

test('maps id, city, arrival and location to the position contract', () => {
  expect(parseGoogleRoute(sampleGoogleResponse)).toEqual(route)
})

test('skips invalid destinations, sorts by arrival and drops the return to the start', () => {
  const [a, b, c] = sampleGoogleResponse.destinations
  const backHome = { ...a, id: 'landing', arrival: c.arrival + 1 }
  const broken = { id: 'x', city: 'Nowhere', arrival: 'soon', location: { lat: 0, lng: 0 } }
  expect(parseGoogleRoute({ destinations: [c, broken, a, b, backHome] }).map(stop => stop.stopId))
    .toEqual([a.id, b.id, c.id])
  expect(() => parseGoogleRoute({ destinations: [a] })).toThrow()
  expect(() => parseGoogleRoute('not json')).toThrow()
})

test('samples first, last and evenly spaced stops', () => {
  expect(sampleStops(Array.from({ length: 420 }, (_, i) => i), 12))
    .toEqual([0, 38, 76, 114, 152, 190, 229, 267, 305, 343, 381, 419])
  expect(sampleStops([1, 2, 3], 12)).toEqual([1, 2, 3])
})

test('loads the Google route', async () => {
  const fetchRoute = respond(sampleGoogleResponse)
  expect(await loadRoute(fetchRoute)).toEqual({ source: 'google-2019', stops: route, totalStops: 4 })
  expect(fetchRoute).toHaveBeenCalledWith(GOOGLE_ROUTE_URL, expect.anything())
})

test('falls back to the offline fixture on network, HTTP or data problems', async () => {
  const failures = [
    vi.fn(async () => { throw new TypeError('Failed to fetch') }) as unknown as typeof fetch,
    respond({}, 503),
    respond({ destinations: 'none' }),
  ]
  for (const fetchRoute of failures) {
    expect(await loadRoute(fetchRoute)).toMatchObject({ source: 'offline-fixture', stops: route })
  }
})
