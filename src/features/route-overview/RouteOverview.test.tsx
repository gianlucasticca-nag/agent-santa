import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { route } from '../../data/route'
import { RouteOverview, routeMarkers, utcArrival } from './RouteOverview'

test('uses the supplied route for ordered labels and markers', () => {
  const stops = [route[0], { ...route[1], stopId: 'extra', name: 'Extra stop' }, route[3]]
  render(<RouteOverview stops={stops} />)
  expect(screen.getAllByRole('listitem').map(item => item.textContent))
    .toEqual(['Start: Rovaniemi 24 Dec 18:00 UTC', '1: Extra stop 24 Dec 19:00 UTC', 'End: Cape Town 24 Dec 21:00 UTC'])
  expect(routeMarkers(stops).map(marker => [marker.kind, marker.label])).toEqual([
    ['start', 'Start: Rovaniemi'], ['stop', '1: Extra stop'], ['end', 'End: Cape Town'],
  ])
})

test('shows the arrival day because the route crosses midnight UTC', () => {
  expect(utcArrival(Date.UTC(2019, 11, 25, 1, 5))).toBe('25 Dec 01:05 UTC')
})
