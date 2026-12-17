import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { route } from '../data/route'
import { WorldMap } from './WorldMap'

test('draws Santa as an unfilled ring so a stop at the same position stays visible', () => {
  const stop = route[0]
  render(<WorldMap markers={[
    { ...stop, id: 'start', kind: 'start', label: 'Start' },
    { ...stop, id: 'santa', kind: 'santa', label: 'Santa' },
  ]} />)
  const santa = screen.getByRole('img', { name: 'Santa' })
  expect(santa.querySelector('circle')?.getAttribute('fill')).toBe('none')
  expect(screen.getByRole('img', { name: 'Start' }).getAttribute('transform')).toBe(santa.getAttribute('transform'))
})
