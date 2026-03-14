import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import useFetchPhotos from '../hooks/useFetchPhotos'
import {
  FAVORITES_STORAGE_KEY,
  favoritesReducer,
  getInitialFavorites,
} from '../reducers/favoritesReducer'
import PhotoCard from './PhotoCard'

function Gallery() {
  const { photos, loading, error } = useFetchPhotos()
  const [searchTerm, setSearchTerm] = useState('')
  const [favoriteIds, dispatch] = useReducer(
    favoritesReducer,
    undefined,
    getInitialFavorites,
  )

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds))
  }, [favoriteIds])

  const handleSearchChange = useCallback((event) => {
    setSearchTerm(event.target.value)
  }, [])

  const handleToggleFavorite = useCallback((photoId) => {
    dispatch({ type: 'toggle_favorite', payload: photoId })
  }, [])

  const filteredPhotos = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase()

    if (!normalizedSearchTerm) {
      return photos
    }

    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(normalizedSearchTerm),
    )
  }, [photos, searchTerm])

  return (
    <main className="min-h-screen px-4 py-8 text-slate-200 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="overflow-hidden rounded-[2rem] border border-cyan-400/15 bg-slate-950/60 shadow-[0_30px_90px_-36px_rgba(8,145,178,0.4)] backdrop-blur-xl">
          <div className="border-b border-cyan-300/10 bg-[linear-gradient(135deg,rgba(8,15,29,0.95),rgba(17,24,39,0.9),rgba(12,20,38,0.95))] px-6 py-8 sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Photo Gallery Web App
            </p>
            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Browse Indian celebration moments and save your favourites.
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                  Wedding, dance-floor, and party shots are filtered locally by
                  author name, while favourites stay saved after refresh.
                </p>
              </div>
              <div className="grid gap-3 rounded-2xl border border-cyan-300/10 bg-slate-900/70 p-4 text-sm text-slate-300 shadow-sm sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                    Loaded
                  </span>
                  <span className="mt-1 block text-lg font-semibold text-white">
                    {photos.length}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                    Favourites
                  </span>
                  <span className="mt-1 block text-lg font-semibold text-white">
                    {favoriteIds.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <section className="px-6 py-6 sm:px-8">
            <label className="block" htmlFor="search">
              <span className="mb-2 block text-sm font-semibold text-slate-100">
                Search by author
              </span>
              <input
                className="w-full rounded-2xl border border-cyan-300/15 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-400/10"
                id="search"
                onChange={handleSearchChange}
                placeholder="Type Aditya, Rishabh, Gautham..."
                type="text"
                value={searchTerm}
              />
            </label>
          </section>

          <section className="px-6 pb-8 sm:px-8">
            {loading ? (
              <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-cyan-300/20 bg-slate-900/60">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-300/20 border-t-cyan-300" />
                <p className="text-sm font-medium text-slate-300">
                  Loading photos...
                </p>
              </div>
            ) : null}

            {!loading && error ? (
              <div className="rounded-3xl border border-rose-400/20 bg-rose-950/30 px-5 py-4 text-sm font-medium text-rose-200">
                {error}
              </div>
            ) : null}

            {!loading && !error && filteredPhotos.length === 0 ? (
              <div className="rounded-3xl border border-slate-700 bg-slate-900/70 px-5 py-10 text-center text-sm font-medium text-slate-300">
                No photos match your search.
              </div>
            ) : null}

            {!loading && !error && filteredPhotos.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {filteredPhotos.map((photo) => (
                  <PhotoCard
                    isFavorite={favoriteIds.includes(photo.id)}
                    key={photo.id}
                    onToggleFavorite={handleToggleFavorite}
                    photo={photo}
                  />
                ))}
              </div>
            ) : null}
          </section>
        </section>
      </div>
    </main>
  )
}

export default Gallery
