import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { route } from '../../data/route'
import { NextStop, positionAt, usePlayback } from './playback'

test.each([
  [route[0].at - 1, 'Rovaniemi'],
  [route[1].at, 'Oslo'],
  [route[2].at - 1, 'Oslo'],
  [route[3].at + 1, 'Cape Town'],
] as const)('resolves fixture time %s to %s', (at, stop) => {
  expect(positionAt(route, at).name).toBe(stop)
})

test('advances to the next arrival and stops at the end', () => {
  function Demo() {
    const clock = usePlayback(route)
    return <><output>{clock.position.name}</output><NextStop {...clock} /></>
  }
  render(<Demo />)
  const button = screen.getByRole<HTMLButtonElement>('button', { name: 'Next stop' })
  expect(screen.getByText('Rovaniemi')).toBeTruthy()
  for (const name of ['Oslo', 'Cairo', 'Cape Town']) {
    fireEvent.click(button)
    expect(screen.getByText(name)).toBeTruthy()
  }
  expect(button.disabled).toBe(true)
})
