import type { SantaPosition } from '../contracts/position'

// Fictional offline route: the fallback when Google's route can't be loaded, and the test fixture.
// All fixture times are UTC milliseconds since the Unix epoch.
export const route: readonly SantaPosition[] = [
  { stopId: 'rovaniemi', name: 'Rovaniemi', lat: 66.5, lon: 25.7, at: Date.UTC(2026, 11, 24, 18) },
  { stopId: 'oslo', name: 'Oslo', lat: 59.9, lon: 10.7, at: Date.UTC(2026, 11, 24, 19) },
  { stopId: 'cairo', name: 'Cairo', lat: 30, lon: 31.2, at: Date.UTC(2026, 11, 24, 20) },
  { stopId: 'cape-town', name: 'Cape Town', lat: -33.9, lon: 18.4, at: Date.UTC(2026, 11, 24, 21) },
]
