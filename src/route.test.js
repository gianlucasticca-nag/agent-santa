import {
  OFFLINE_ROUTE,
  formatArrival,
  loadRoute,
  parseRoute,
  sampleStops,
  stopLabel,
} from './route.js'

// Synthetic Google-shaped response: `count` destinations interpolated along the
// offline route, ending with the return to the start.
function syntheticResponse(count = 100) {
  const segments = OFFLINE_ROUTE.length - 1
  const destinations = Array.from({ length: count - 1 }, (_, i) => {
    const t = (i / (count - 2)) * segments
    const a = OFFLINE_ROUTE[Math.min(Math.floor(t), segments - 1)]
    const b = OFFLINE_ROUTE[Math.min(Math.floor(t), segments - 1) + 1]
    const f = t - Math.min(Math.floor(t), segments - 1)
    return {
      id: `stop-${i}`,
      city: `City ${i}`,
      arrival: Math.round(a.arrival + (b.arrival - a.arrival) * f),
      location: { lat: a.lat + (b.lat - a.lat) * f, lng: a.lng + (b.lng - a.lng) * f },
      extra: 'ignored',
    }
  })
  const first = destinations[0]
  destinations.push({ ...first, id: 'return', arrival: first.arrival + 1e6 })
  return { destinations }
}

const okResponse = (body) => ({ ok: true, json: async () => body })

describe('parseRoute', () => {
  it('maps destinations and drops the return to the start', () => {
    const stops = parseRoute(syntheticResponse(10))
    expect(stops).toHaveLength(9)
    expect(stops[0]).toEqual({
      id: 'stop-0',
      name: 'City 0',
      lat: OFFLINE_ROUTE[0].lat,
      lng: OFFLINE_ROUTE[0].lng,
      arrival: OFFLINE_ROUTE[0].arrival,
    })
    expect(stops.at(-1).id).not.toBe('return')
  })

  it('skips invalid destinations', () => {
    const data = syntheticResponse(6)
    data.destinations.splice(
      1,
      0,
      null,
      { id: 'x', city: '', arrival: 1, location: { lat: 0, lng: 0 } },
      { id: 'x', city: 'A', arrival: 'soon', location: { lat: 0, lng: 0 } },
      { id: 'x', city: 'B', arrival: 1, location: { lat: 91, lng: 0 } },
      { id: 'x', city: 'C', arrival: 1, location: { lat: 0 } },
    )
    expect(parseRoute(data).map((s) => s.name)).toEqual([
      'City 0', 'City 1', 'City 2', 'City 3', 'City 4',
    ])
  })

  it('rejects data without enough valid stops', () => {
    expect(() => parseRoute({})).toThrow()
    expect(() => parseRoute({ destinations: [] })).toThrow()
  })
})

describe('sampleStops', () => {
  it('returns first, last and evenly spaced stops', () => {
    const stops = Array.from({ length: 101 }, (_, i) => i)
    const sample = sampleStops(stops, 12)
    expect(sample).toHaveLength(12)
    expect(sample[0]).toBe(0)
    expect(sample.at(-1)).toBe(100)
    expect(sample.slice(0, 3)).toEqual([0, 9, 18])
  })

  it('keeps short routes unchanged', () => {
    expect(sampleStops([1, 2, 3], 12)).toEqual([1, 2, 3])
  })
})

describe('loadRoute', () => {
  it('samples 12 stops from the Google route', async () => {
    const route = await loadRoute({ fetchFn: async () => okResponse(syntheticResponse(420)) })
    expect(route.source).toBe('google')
    expect(route.stops).toHaveLength(12)
    expect(route.total).toBe(419)
  })

  it('falls back on network error, HTTP error and invalid data', async () => {
    const failures = [
      async () => { throw new Error('offline') },
      async () => ({ ok: false, status: 503 }),
      async () => okResponse({ destinations: 'nope' }),
      async () => ({ ok: true, json: async () => { throw new SyntaxError('bad') } }),
    ]
    for (const fetchFn of failures) {
      const route = await loadRoute({ fetchFn })
      expect(route.source).toBe('offline')
      expect(route.stops).toEqual(OFFLINE_ROUTE)
    }
  })

  it('falls back after the timeout', async () => {
    const fetchFn = (_url, { signal }) =>
      new Promise((_resolve, reject) => {
        signal.addEventListener('abort', () => reject(new Error('aborted')))
      })
    const route = await loadRoute({ fetchFn, timeoutMs: 10 })
    expect(route.source).toBe('offline')
  })

  it('skips the network with ?route=offline', async () => {
    const fetchFn = vi.fn()
    const route = await loadRoute({ search: '?route=offline', fetchFn })
    expect(route.source).toBe('offline')
    expect(fetchFn).not.toHaveBeenCalled()
  })
})

describe('formatting', () => {
  it('formats arrival in UTC', () => {
    expect(formatArrival(Date.UTC(2019, 11, 24, 10, 0))).toBe('24 Dec 10:00 UTC')
  })

  it('labels start, numbered stops and end', () => {
    expect([0, 1, 2, 3].map((i) => stopLabel(i, 4))).toEqual(['Start', '1', '2', 'End'])
  })
})
