import { useEffect, useState } from 'react'
import { loadRoute, offline, type LoadedRoute } from './google-route'

/** Returns `undefined` while loading. Add `?route=offline` to the URL to skip the network. */
export function useRoute(): LoadedRoute | undefined {
  const [loaded, setLoaded] = useState<LoadedRoute>()
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('route') === 'offline') {
      setLoaded(offline('Offline mode requested'))
      return
    }
    let active = true
    loadRoute().then(result => { if (active) setLoaded(result) })
    return () => { active = false }
  }, [])
  return loaded
}
