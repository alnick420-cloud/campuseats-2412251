import { useEffect, useState } from 'react'

<<<<<<< HEAD
// Custom hook that hides the fetch / loading / error logic from Week 3 behind one call.
=======
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
export function useVendors() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch('/api/vendors.json', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(setVendors)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [reloadKey])

  const reload = () => setReloadKey((k) => k + 1)
<<<<<<< HEAD
  return { vendors, loading, error, reload }
}
=======

  return { vendors, loading, error, reload }
}
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
