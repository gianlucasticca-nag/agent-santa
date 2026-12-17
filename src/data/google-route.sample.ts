import { route } from './route'

// A synthetic response in the shape of Google's route file, built from the fictional
// offline route. Tests use it so they never depend on the network or copy Google's data.
export const sampleGoogleResponse = {
  destinations: route.map(stop => ({
    id: stop.stopId,
    city: stop.name,
    region: 'Demo',
    arrival: stop.at,
    location: { lat: stop.lat, lng: stop.lon },
  })),
}
