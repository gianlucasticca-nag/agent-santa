import { expect, test } from '@playwright/test'
import { isMockedRequest, serveSampleRoute } from './google-route'

test('opens the bundled map without page errors or unmocked remote requests', async ({ page }) => {
  const problems: string[] = []
  page.on('pageerror', error => problems.push(error.message))
  page.on('console', message => { if (message.type() === 'error') problems.push(message.text()) })
  page.on('requestfailed', request => problems.push(request.url()))
  page.on('response', response => { if (response.status() >= 400) problems.push(response.url()) })
  page.on('request', request => {
    if (new URL(request.url()).hostname !== '127.0.0.1' && !isMockedRequest(request.url())) problems.push(request.url())
  })
  await serveSampleRoute(page)
  await page.goto('/')
  await expect(page.getByRole('heading', { name: "Where's Santa?" })).toBeVisible()
  await expect(page.getByRole('group', { name: 'World map' })).toBeVisible()
  expect(problems).toEqual([])
})
