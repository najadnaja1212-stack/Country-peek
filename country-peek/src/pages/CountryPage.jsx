import { useNavigate, useParams } from 'react-router-dom'
import useCountry from '../hooks/useCountry'
import './home.css'

export default function CountryPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const { country, loading, error } = useCountry(code)

  if (loading) return <section className="container"><p className="status-message">Loading...</p></section>
  if (error) return <section className="container"><p className="status-message status-message--error">{error}</p></section>
  if (!country) return null

  const {
    flags,
    name,
    population,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders,
  } = country

  const languageList = languages ? Object.values(languages).join(', ') : 'N/A'
  const currencyList = currencies
    ? Object.values(currencies)
        .map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`)
        .join(', ')
    : 'N/A'

  return (
    <section className="container country-detail">
      <button onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>
        &larr; Back
      </button>

      <div className="results-grid">
        <div>
          <img src={flags?.png ?? flags?.svg ?? ''} alt={`Flag of ${name?.common}`} style={{ width: '100%', borderRadius: 10 }} />
        </div>

        <div>
          <h2>{name?.common}</h2>
          <p><strong>Official name:</strong> {name?.official ?? 'N/A'}</p>
          <p><strong>Population:</strong> {population?.toLocaleString() ?? 'N/A'}</p>
          <p><strong>Region:</strong> {region ?? 'N/A'}</p>
          <p><strong>Subregion:</strong> {subregion ?? 'N/A'}</p>
          <p><strong>Capital:</strong> {capital?.[0] ?? 'N/A'}</p>
          <p><strong>Languages:</strong> {languageList}</p>
          <p><strong>Currencies:</strong> {currencyList}</p>
          <p><strong>Borders:</strong> {borders?.length ? borders.join(', ') : 'None'}</p>
        </div>
      </div>
    </section>
  )
}
