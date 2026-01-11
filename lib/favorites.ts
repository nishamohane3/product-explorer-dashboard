const FAVORITES_STORAGE_KEY = 'product-favorites'

export function getFavorites(): number[] {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error reading favorites from localStorage:', error)
    return []
  }
}

export function toggleFavorite(productId: number): void {
  if (typeof window === 'undefined') return

  try {
    const favorites = getFavorites()
    const index = favorites.indexOf(productId)
    
    if (index > -1) {
      favorites.splice(index, 1)
    } else {
      favorites.push(productId)
    }
    
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
  } catch (error) {
    console.error('Error saving favorites to localStorage:', error)
  }
}

export function isFavorite(productId: number): boolean {
  const favorites = getFavorites()
  return favorites.includes(productId)
}