import { Link } from 'react-router-dom'

export default function CountryCard({ country }) {
  const { flags, name, population, region, capital, cca3 } = country

  return (
    <Link to={`/country/${cca3}`} className="country-card__link">
      <article className="country-card">
        <img
          className="country-card__flag"
          src={flags?.png ?? flags?.svg ?? ''}
          alt={`Flag of ${name?.common ?? 'Country'}`}
        />
        <div className="country-card__body">
          <h3>{name?.common ?? 'Unknown Country'}</h3>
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
