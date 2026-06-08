import { useEffect, useState } from 'react'
import CountryCard from '../components/CountryCard'
import './home.css'

export default function Home() {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      setCountries([])
      setError('')
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')

    const timer = setTimeout(() => {
      fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(trimmedQuery)}`)
        .then((response) => {
          if (!response.ok) {
            throw new Error('No countries found')
          }
          return response.json()
        })
        .then((data) => {
          setCountries(data)
          setError('')
        })
        .catch(() => {
          setCountries([])
          setError('No countries match your search')
        })
        .finally(() => {
          setLoading(false)
        })
    }, 400)

    return () => {
      clearTimeout(timer)
    }
  }, [query])

  return (
    <section className="home container">
      <div className="search-wrap">
        <label htmlFor="search">Search countries</label>
        <input
          id="search"
          aria-label="Search countries"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Type a country name"
        />
      </div>

      {loading && <p className="status-message" role="status">Loading...</p>}
      {!loading && error && <p className="status-message status-message--error" role="alert">{error}</p>}
      {!loading && !error && query.trim() && countries.length === 0 && (
        <p className="status-message" role="status">No results found.</p>
      )}

      <div className="results-grid">
        {countries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </section>
  )
}
