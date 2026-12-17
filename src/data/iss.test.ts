import { expect, test } from 'vitest'
import { groundDistanceKm } from '../geo/distance'
import { issDemoFor } from './iss'
import { route } from './route'

test('builds a fictional close pass at the second stop and a clear pass at the third', () => {
  const demo = issDemoFor(route)
  const issAt = (at: number) => demo.track.find(point => point.at === at)!
  expect(groundDistanceKm(issAt(demo.closePass), route[1])).toBeLessThan(1000)
  expect(groundDistanceKm(issAt(demo.clear), route[2])).toBeGreaterThan(1000)
  expect(() => issDemoFor(route.slice(0, 2))).toThrow()
})
