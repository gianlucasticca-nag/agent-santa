import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { route } from '../../data/route'
import { RouteOverview, routeMarkers } from './RouteOverview'

test('uses the supplied route for ordered labels and markers', () => {
  const stops = [route[0], { ...route[1], stopId: 'extra', name: 'Extra stop' }, route[3]]
  render(<RouteOverview stops={stops} />)
  expect(screen.getAllByRole('listitem').map(item => item.textContent))
    .toEqual(['Start: Rovaniemi 18:00 UTC', '1: Extra stop 19:00 UTC', 'End: Cape Town 21:00 UTC'])
  expect(routeMarkers(stops).map(marker => [marker.kind, marker.label])).toEqual([
    ['start', 'Start: Rovaniemi'], ['stop', '1: Extra stop'], ['end', 'End: Cape Town'],
  ])
})
