import { expect, test, type Page } from '@playwright/test'
import { failGoogleRoute, serveSampleRoute } from './google-route'

const routeItems = (page: Page) => page.getByRole('region', { name: "Santa's route" }).getByRole('listitem')

test('names Google as the source when its route loads', async ({ page }) => {
  await serveSampleRoute(page)
  await page.goto('/')
  await expect(page.getByText('Route: Google Santa Tracker, 2019 snapshot (4 of 4 stops). Not live.')).toBeVisible()
  await expect(routeItems(page)).toHaveCount(4)
})

test('falls back to the offline route when Google is unreachable', async ({ page }) => {
  await failGoogleRoute(page)
  await page.goto('/')
  await expect(page.getByText('Route: offline demo fixture (Google route unavailable).')).toBeVisible()
  await expect(routeItems(page).first()).toHaveText('Start: Rovaniemi 24 Dec 18:00 UTC')
})

test('skips the network with ?route=offline', async ({ page }) => {
  const remote: string[] = []
  page.on('request', request => { if (!request.url().startsWith('http://127.0.0.1')) remote.push(request.url()) })
  await page.goto('/?route=offline')
  await expect(page.getByText('Route: offline demo fixture (Google route unavailable).')).toBeVisible()
  expect(remote).toEqual([])
})
