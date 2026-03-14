const FAVORITES_STORAGE_KEY = 'favorite-photo-ids'

function getInitialFavorites() {
  try {
    const storedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY)

    return storedFavorites ? JSON.parse(storedFavorites) : []
  } catch {
    return []
  }
}

function favoritesReducer(state, action) {
  switch (action.type) {
    case 'toggle_favorite':
      return state.includes(action.payload)
        ? state.filter((photoId) => photoId !== action.payload)
        : [...state, action.payload]
    default:
      return state
  }
}

export { FAVORITES_STORAGE_KEY, getInitialFavorites, favoritesReducer }
