import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { route } from '../../data/route'
import { samplePosition } from '../../data/sample-position'
import { SantaMap } from './SantaMap'

test('moves the existing marker and updates its visible and accessible names', () => {
  const { rerender } = render(<SantaMap markers={[]} position={samplePosition} />)
  const marker = screen.getByRole('img', { name: 'Santa at Oslo' })
  const firstPosition = marker.getAttribute('transform')
  expect(screen.getByText('Santa: Oslo')).toBeTruthy()
  rerender(<SantaMap markers={[]} position={route[2]} />)
  expect(screen.getAllByRole('img')).toEqual([marker])
  expect(screen.getByRole('img', { name: 'Santa at Cairo' })).toBe(marker)
  expect(marker.getAttribute('transform')).not.toBe(firstPosition)
  expect(screen.getByText('Santa: Cairo')).toBeTruthy()
})

test('places Santa exactly on the route stop he is visiting', () => {
  render(<SantaMap markers={[{ ...route[1], id: 'oslo', kind: 'stop', label: '1: Oslo' }]} position={route[1]} />)
  expect(screen.getByRole('img', { name: 'Santa at Oslo' }).getAttribute('transform'))
    .toBe(screen.getByRole('img', { name: '1: Oslo' }).getAttribute('transform'))
})
