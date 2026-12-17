import { expect, test } from '@playwright/test'
import { serveSampleRoute } from './google-route'

test('shows and clears the fictional ISS alert while Santa keeps moving', async ({ page }) => {
  await serveSampleRoute(page)
  await page.goto('/')
  const map = page.getByRole('group', { name: 'World map' })
  const status = page.getByRole('status')
  const next = page.getByRole('button', { name: 'Next stop' })
  await expect(map.getByRole('img', { name: 'ISS (fictional demo)' })).toBeVisible()
  await expect(status).toBeEmpty()
  await next.click()
  await expect(map.getByRole('img', { name: 'Santa at Oslo' })).toBeVisible()
  await expect(status).toHaveText('Close pass (fictional ISS demo): ISS is 890 km from Santa')
  await next.click()
  await expect(map.getByRole('img', { name: 'Santa at Cairo' })).toBeVisible()
  await expect(status).toBeEmpty()
})
