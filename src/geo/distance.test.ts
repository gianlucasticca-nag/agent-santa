import { expect, test } from 'vitest'
import { groundDistanceKm } from './distance'

test('measures ground distance in kilometres', () => {
  expect(groundDistanceKm({ lat: 0, lon: 0 }, { lat: 0, lon: 0 })).toBe(0)
  expect(groundDistanceKm({ lat: 0, lon: 0 }, { lat: 8, lon: 0 })).toBeCloseTo(889.6, 0)
})
