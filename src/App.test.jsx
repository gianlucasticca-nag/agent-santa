import { render, screen } from '@testing-library/react'
import App from './App.jsx'

describe('App', () => {
  it("shows the main heading \"Where's Santa?\"", () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { level: 1, name: "Where's Santa?" }),
    ).toBeTruthy()
  })
})
