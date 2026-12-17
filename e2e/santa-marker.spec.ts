import { expect, test } from '@playwright/test'

test('shows exactly one named Santa marker alongside the existing route', async ({ page }) => {
  await page.goto('/')
  const map = page.getByRole('group', { name: 'World map' })
  await expect(map.getByRole('img', { name: /^Santa at .+/ })).toHaveCount(1)
  await expect(map.getByRole('img', { name: 'Start: Rovaniemi' })).toBeVisible()
})
