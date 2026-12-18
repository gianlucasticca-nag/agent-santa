import { render, screen, fireEvent, within } from '@testing-library/react'
import App from './App.jsx'

const stop = (id, name, hour) => ({
  id,
  name,
  lat: id * 10,
  lng: id * 20,
  arrival: Date.UTC(2019, 11, 25, hour, 5),
})

const stubRoute = (route) => () => Promise.resolve(route)

describe('App', () => {
  it("shows the main heading \"Where's Santa?\" and the map", async () => {
    render(<App loadRoute={stubRoute({ source: 'offline', stops: [], total: 0 })} />)
    expect(
      screen.getByRole('heading', { level: 1, name: "Where's Santa?" }),
    ).toBeTruthy()
    expect(screen.getByRole('region', { name: 'World map' })).toBeTruthy()
    await screen.findByText(/offline demo fixture/)
  })

  it('shows a loading message until the route arrives', async () => {
    render(<App loadRoute={() => new Promise(() => {})} />)
    expect(screen.getByText("Loading Santa's route…")).toBeTruthy()
  })

  it('lists any set of stops with Start, numbers and End', async () => {
    const stops = [stop(1, 'Oslo', 9), stop(2, 'Lima', 11), stop(3, 'Perth', 13), stop(4, 'Fiji', 23)]
    render(<App loadRoute={stubRoute({ source: 'google', stops, total: 400 })} />)
    const list = await screen.findByRole('list', { name: "Santa's route" })
    const items = within(list).getAllByRole('listitem').map((li) => li.textContent)
    expect(items).toEqual([
      'Start Oslo 25 Dec 09:05 UTC',
      '1 Lima 25 Dec 11:05 UTC',
      '2 Perth 25 Dec 13:05 UTC',
      'End Fiji 25 Dec 23:05 UTC',
    ])
    expect(screen.getByText(/2019 snapshot \(4 of 400 stops\)\. Not live\./)).toBeTruthy()
    expect(
      screen.getByRole('link', { name: 'Google Santa Tracker' }).getAttribute('href'),
    ).toMatch(/^https:\/\/github\.com\/google\/santa-tracker-web/)
  })

  it('renders one marker per stop with distinct start and end markers', async () => {
    const stops = [stop(1, 'Oslo', 9), stop(2, 'Lima', 11), stop(3, 'Fiji', 13)]
    const { container } = render(
      <App loadRoute={stubRoute({ source: 'google', stops, total: 3 })} />,
    )
    await screen.findByRole('list', { name: "Santa's route" })
    expect(container.querySelectorAll('.marker')).toHaveLength(3)
    expect(container.querySelectorAll('.marker-start')).toHaveLength(1)
    expect(container.querySelectorAll('.marker-end')).toHaveLength(1)
  })

  it('moves Santa along the route with the Next stop control', async () => {
    const stops = [stop(1, 'Oslo', 9), stop(2, 'Lima', 11), stop(3, 'Fiji', 13)]
    render(<App loadRoute={stubRoute({ source: 'offline', stops, total: 3 })} />)
    const next = await screen.findByRole('button', { name: 'Next stop' })
    expect(screen.getByRole('button', { name: 'Santa at Oslo' })).toBeTruthy()
    fireEvent.click(next)
    expect(screen.getByRole('button', { name: 'Santa at Lima' })).toBeTruthy()
    fireEvent.click(next)
    expect(screen.getByRole('button', { name: 'Santa at Fiji' })).toBeTruthy()
    expect(next.disabled).toBe(true)
  })

  it('shows the offline source line', async () => {
    const stops = [stop(1, 'A', 1), stop(2, 'B', 2)]
    render(<App loadRoute={stubRoute({ source: 'offline', stops, total: 2 })} />)
    expect(
      await screen.findByText('Route: offline demo fixture (Google route unavailable).'),
    ).toBeTruthy()
  })
})
