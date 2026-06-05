import { Link } from 'react-router-dom'
import './header.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <h1 className="brand">CountryPeek</h1>
        <nav>
          <ul className="nav-list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/favourites">Favourites</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
