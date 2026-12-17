import { expect, test } from 'vitest'
import { issScenarios } from '../../data/iss'
import { route } from '../../data/route'
import { closePassDistance, issAt } from './closePass'

test('uses the most recent fixture position without looking ahead', () => {
  expect(issAt(route[0].at - 1)).toBeUndefined()
  expect(issAt(issScenarios.clear - 1)).toEqual(issAt(issScenarios.closePass))
  expect(issAt(issScenarios.clear)).not.toEqual(issAt(issScenarios.closePass))
})

test('rounds a close pass for display and omits the alert when clear', () => {
  const km = closePassDistance(route[1], issAt(issScenarios.closePass))
  expect(km).toBe(993)
  expect(closePassDistance(route[2], issAt(issScenarios.clear))).toBeUndefined()
})
