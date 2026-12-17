import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { App } from './App'
import { sampleGoogleResponse } from './data/google-route.sample'

afterEach(() => vi.unstubAllGlobals())

test('raises the fictional close-pass alert at the second stop and clears it at the third', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json(sampleGoogleResponse)))
  render(<App />)
  const next = await screen.findByRole('button', { name: 'Next stop' })
  const status = screen.getByRole('status')
  expect(status.textContent).toBe('')
  fireEvent.click(next)
  expect(status.textContent).toBe('Close pass (fictional ISS demo): ISS is 890 km from Santa')
  fireEvent.click(next)
  expect(status.textContent).toBe('')
})
