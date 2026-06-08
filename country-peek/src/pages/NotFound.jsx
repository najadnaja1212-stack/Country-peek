import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container">
      <h2>404 — Page not found</h2>
      <p>We couldn't find that page.</p>
      <p>
        <Link to="/">Go back home</Link>
      </p>
    </section>
  )
}
