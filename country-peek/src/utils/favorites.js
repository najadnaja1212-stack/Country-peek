const KEY = 'countrypeek:favourites'

export function getFavourites() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}

export function isFavourite(code) {
  const fav = getFavourites()
  return fav.includes(code)
}

export function toggleFavourite(code) {
  const fav = getFavourites()
  const exists = fav.includes(code)
  const next = exists ? fav.filter((c) => c !== code) : [...fav, code]
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch (e) {
    // ignore
  }
  return next
}

export function clearFavourites() {
  try {
    localStorage.removeItem(KEY)
  } catch (e) {}
}

export default {
  getFavourites,
  isFavourite,
  toggleFavourite,
  clearFavourites,
}
