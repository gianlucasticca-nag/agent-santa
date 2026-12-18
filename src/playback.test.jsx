import { render, screen, fireEvent } from '@testing-library/react'
import { OFFLINE_ROUTE } from './route.js'
import { nextArrival, stopAt, stopIndexAt } from './playback.js'
import { usePlayback } from './usePlayback.js'
import NextStopButton from './NextStopButton.jsx'

const stops = OFFLINE_ROUTE
const HOUR = 3600 * 1000

describe('playback', () => {
  it('returns the stop whose arrival equals the demo time', () => {
    stops.forEach((stop) => expect(stopAt(stops, stop.arrival)).toBe(stop))
  })

  it('returns the most recent stop between arrivals, without interpolation', () => {
    const between = stops[1].arrival + (stops[2].arrival - stops[1].arrival) / 2
    expect(stopAt(stops, between)).toBe(stops[1])
    expect(stopAt(stops, stops[2].arrival - 1)).toBe(stops[1])
  })

  it('returns the start before the first arrival and the end after the last', () => {
    expect(stopAt(stops, stops[0].arrival - 10 * HOUR)).toBe(stops[0])
    expect(stopAt(stops, stops.at(-1).arrival + 10 * HOUR)).toBe(stops.at(-1))
    expect(stopIndexAt(stops, Infinity)).toBe(stops.length - 1)
  })

  it('handles an empty route', () => {
    expect(stopAt([], 0)).toBeNull()
  })

  it('finds the next arrival and ends with null', () => {
    expect(nextArrival(stops, stops[0].arrival)).toBe(stops[1].arrival)
    expect(nextArrival(stops, stops[0].arrival + 1)).toBe(stops[1].arrival)
    expect(nextArrival(stops, stops.at(-1).arrival)).toBeNull()
  })

  it('does not depend on the computer clock', () => {
    const results = ['2000-01-01T00:00:00Z', '2099-06-15T12:00:00Z'].map((now) => {
      vi.useFakeTimers({ now: new Date(now) })
      try {
        return stopAt(stops, stops[3].arrival + 1).id
      } finally {
        vi.useRealTimers()
      }
    })
    expect(results).toEqual([stops[3].id, stops[3].id])
  })
})

function Harness({ list }) {
  const playback = usePlayback(list)
  return (
    <>
      <p data-testid="position">{playback.position?.name ?? 'none'}</p>
      <NextStopButton playback={playback} />
    </>
  )
}

describe('NextStopButton', () => {
  it('advances the demo clock stop by stop and is disabled at the end', () => {
    render(<Harness list={stops} />)
    const button = screen.getByRole('button', { name: 'Next stop' })
    expect(screen.getByTestId('position').textContent).toBe(stops[0].name)
    for (let i = 1; i < stops.length; i += 1) {
      expect(button.disabled).toBe(false)
      fireEvent.click(button)
      expect(screen.getByTestId('position').textContent).toBe(stops[i].name)
    }
    expect(button.disabled).toBe(true)
  })

  it('is disabled without stops', () => {
    render(<Harness list={[]} />)
    expect(screen.getByRole('button', { name: 'Next stop' }).disabled).toBe(true)
  })
})
