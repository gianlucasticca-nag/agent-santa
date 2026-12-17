import { expect, test } from '@playwright/test'

test('shows and clears the ISS alert while Santa keeps moving', async ({ page }) => {
  await page.goto('/')
  const map = page.getByRole('group', { name: 'World map' })
  const status = page.getByRole('status')
  const next = page.getByRole('button', { name: 'Next stop' })
  await expect(map.getByRole('img', { name: 'ISS', exact: true })).toBeVisible()
  await expect(status).toBeEmpty()
  await next.click()
  await expect(map.getByRole('img', { name: 'Santa at Oslo' })).toBeVisible()
  await expect(status).toHaveText('Close pass: ISS is 993 km from Santa')
  await next.click()
  await expect(map.getByRole('img', { name: 'Santa at Cairo' })).toBeVisible()
  await expect(status).toBeEmpty()
  await expect(map.getByRole('img', { name: 'ISS', exact: true })).toBeVisible()
})
