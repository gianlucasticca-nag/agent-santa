import { expect, test } from 'vitest'
import { issDemoFor } from '../../data/iss'
import { route } from '../../data/route'
import { closePassDistance, issAt } from './closePass'

const demo = issDemoFor(route)

test('uses the most recent track position without looking ahead', () => {
  expect(issAt(demo.track, route[0].at - 1)).toBeUndefined()
  expect(issAt(demo.track, demo.clear - 1)).toEqual(issAt(demo.track, demo.closePass))
  expect(issAt(demo.track, demo.clear)).not.toEqual(issAt(demo.track, demo.closePass))
})

test('rounds a close pass for display and omits the alert when clear', () => {
  expect(closePassDistance(route[1], issAt(demo.track, demo.closePass))).toBe(890)
  expect(closePassDistance(route[2], issAt(demo.track, demo.clear))).toBeUndefined()
})
