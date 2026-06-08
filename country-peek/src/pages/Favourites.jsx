import { useEffect, useState } from 'react'
import CountryCard from '../components/CountryCard'
import { getFavourites, clearFavourites } from '../utils/favorites'

export default function Favourites() {
  const [codes, setCodes] = useState([])
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fav = getFavourites()
    setCodes(fav)
  }, [])

  useEffect(() => {
    if (!codes || codes.length === 0) return setCountries([])
    setLoading(true)
    fetch(`https://restcountries.com/v3.1/alpha?codes=${codes.join(',')}`)
      .then((res) => res.json())
      .then((data) => setCountries(Array.isArray(data) ? data : [data]))
      .catch(() => setCountries([]))
      .finally(() => setLoading(false))
  }, [codes])

  return (
    <section className="container">
      <h2>Favourites</h2>
      {loading && <p className="status-message">Loading...</p>}
      {!loading && countries.length === 0 && <p>No favourites yet. Add some countries to your favourites.</p>}

      <div className="results-grid">
        {countries.map((c) => (
          <CountryCard key={c.cca3} country={c} />
        ))}
      </div>

      {codes.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <button onClick={() => { clearFavourites(); setCodes([]) }} type="button">Clear favourites</button>
        </div>
      )}
    </section>
  )
}
