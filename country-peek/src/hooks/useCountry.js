import { useEffect, useState } from 'react'

export default function useCountry(code) {
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!code) return

    let cancelled = false
    setLoading(true)
    setError('')

    fetch(`https://restcountries.com/v3.1/alpha/${encodeURIComponent(code)}`)
      .then((res) => {
        if (!res.ok) throw new Error('Country not found')
        return res.json()
      })
      .then((data) => {
        if (cancelled) return
        // API returns an array for the alpha endpoint
        setCountry(Array.isArray(data) ? data[0] : data)
      })
      .catch((err) => {
        if (cancelled) return
        setCountry(null)
        setError(err.message || 'Failed to load country')
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [code])

  return { country, loading, error }
}
