import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import './home.css'

export default function Home() {
  const [query, setQuery] = useState('')

  return (
    <section className="home container">
      <div className="search-wrap">
        <label htmlFor="search">Search countries</label>
        <input
          id="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a country name"
        />
      </div>

      <div className="hero">
        <img src={heroImg} className="base" width="170" height="179" alt="" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
      </div>

      <p className="hint">Search query: {query || <em>empty</em>}</p>
    </section>
  )
}
