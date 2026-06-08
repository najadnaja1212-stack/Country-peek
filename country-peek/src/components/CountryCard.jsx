import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { isFavourite, toggleFavourite } from '../utils/favorites'

export default function CountryCard({ country }) {
  const { flags, name, population, region, capital, cca3 } = country
  const [fav, setFav] = useState(false)

  useEffect(() => {
    setFav(isFavourite(cca3))
  }, [cca3])

  function handleToggle(e) {
    e.preventDefault()
    const next = toggleFavourite(cca3)
    setFav(next.includes(cca3))
  }

  return (
    <Link to={`/country/${cca3}`} className="country-card__link" aria-label={`Open details for ${name?.common ?? 'country'}`}>
      <article className="country-card">
        <img
          className="country-card__flag"
          src={flags?.png ?? flags?.svg ?? ''}
          alt={`Flag of ${name?.common ?? 'Country'}`}
        />
        <div className="country-card__body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>{name?.common ?? 'Unknown Country'}</h3>
            <button
              className="fav-btn"
              onClick={handleToggle}
              aria-pressed={fav}
              aria-label={fav ? `Remove ${name?.common} from favourites` : `Add ${name?.common} to favourites`}
              type="button"
            >
              {fav ? '★' : '☆'}
            </button>
          </div>
          <p>
            <strong>Population:</strong> {population?.toLocaleString() ?? 'N/A'}
          </p>
          <p>
            <strong>Region:</strong> {region ?? 'N/A'}
          </p>
          <p>
            <strong>Capital:</strong> {capital?.[0] ?? 'N/A'}
          </p>
        </div>
      </article>
    </Link>
  )
}
