import { render, screen } from '@testing-library/react'
import SantaMap from './SantaMap.jsx'

const stops = [
  { id: 'a', name: 'Oslo', lat: 59.9, lng: 10.7, arrival: 1 },
  { id: 'b', name: 'Lima', lat: -12.0, lng: -77.0, arrival: 2 },
  { id: 'c', name: 'Perth', lat: -31.9, lng: 115.8, arrival: 3 },
]

describe('Santa marker', () => {
  it('shows one marker with a label and an accessible name', () => {
    const { container } = render(<SantaMap stops={stops} santa={stops[1]} />)
    expect(screen.getByRole('button', { name: 'Santa at Lima' })).toBeTruthy()
    expect(container.querySelectorAll('.santa-icon')).toHaveLength(1)
    expect(container.querySelector('.santa-label').textContent).toBe('Lima')
  })

  it('moves the same marker and changes the label for a new position', () => {
    const { container, rerender } = render(<SantaMap stops={stops} santa={stops[0]} />)
    const before = container.querySelector('.santa-icon')
    const beforeTransform = before.style.transform
    rerender(<SantaMap stops={stops} santa={stops[2]} />)
    expect(container.querySelectorAll('.santa-icon')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Santa at Perth' })).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Santa at Oslo' })).toBeNull()
    expect(container.querySelector('.santa-label').textContent).toBe('Perth')
    expect(container.querySelector('.santa-icon').style.transform).not.toBe(beforeTransform)
  })

  it('keeps the route stop markers when Santa stands on a stop', () => {
    const { container } = render(<SantaMap stops={stops} santa={stops[1]} />)
    expect(container.querySelectorAll('.marker')).toHaveLength(3)
  })

  it('renders the stop name as text, not HTML', () => {
    const evil = { ...stops[0], name: '<img src=x onerror=alert(1)>' }
    const { container } = render(<SantaMap stops={stops} santa={evil} />)
    expect(container.querySelector('.santa-label img')).toBeNull()
    expect(container.querySelector('.santa-label').textContent).toBe(evil.name)
  })

  it('shows no Santa marker without a position', () => {
    const { container } = render(<SantaMap stops={stops} santa={null} />)
    expect(container.querySelectorAll('.santa-icon')).toHaveLength(0)
  })
})
