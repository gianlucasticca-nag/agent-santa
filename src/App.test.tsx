import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { App } from './App'

test('raises the close-pass alert at Oslo and clears it at Cairo', () => {
  render(<App />)
  const status = screen.getByRole('status')
  const next = screen.getByRole('button', { name: 'Next stop' })
  expect(status.textContent).toBe('')
  fireEvent.click(next)
  expect(status.textContent).toBe('Close pass: ISS is 993 km from Santa')
  fireEvent.click(next)
  expect(status.textContent).toBe('')
})
