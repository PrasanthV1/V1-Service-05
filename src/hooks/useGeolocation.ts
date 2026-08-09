import { useEffect, useState } from 'react'

interface GeoCoords {
  latitude: number
  longitude: number
}

interface GeolocationState {
  coords: GeoCoords | null
  status: 'idle' | 'loading' | 'success' | 'denied' | 'unavailable'
}

/**
 * Requests the browser's geolocation once on mount. Never throws —
 * callers should branch on `status` and fall back to a manual address
 * entry (see Checkout, Phase 7) when it's 'denied' or 'unavailable'.
 */
export function useGeolocation(): GeolocationState {
  const [state, setState] = useState<GeolocationState>({ coords: null, status: 'idle' })

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setState({ coords: null, status: 'unavailable' })
      return
    }

    setState((prev) => ({ ...prev, status: 'loading' }))

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          coords: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
          status: 'success',
        })
      },
      () => {
        setState({ coords: null, status: 'denied' })
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 5 * 60 * 1000 }
    )
  }, [])

  return state
}
