import { expect, test } from '@playwright/test'
import { serveSampleRoute } from './google-route'

test('shows exactly one named Santa marker without hiding the route stop beneath it', async ({ page }) => {
  await serveSampleRoute(page)
  await page.goto('/')
  const map = page.getByRole('group', { name: 'World map' })
  const santa = map.getByRole('img', { name: /^Santa at .+/ })
  await expect(santa).toHaveCount(1)
  const stopName = (await santa.getAttribute('aria-label'))!.replace('Santa at ', '')
  // A trial click fails if another element covers the stop marker.
  await map.getByRole('img', { name: new RegExp(`: ${stopName}$`) }).click({ trial: true, timeout: 2000 })
})
