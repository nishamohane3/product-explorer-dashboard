'use client'

interface FavoritesFilterProps {
  showOnlyFavorites: boolean
  onToggle: (show: boolean) => void
  favoritesCount: number
}

export function FavoritesFilter({
  showOnlyFavorites,
  onToggle,
  favoritesCount,
}: FavoritesFilterProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={showOnlyFavorites}
        onChange={(e) => onToggle(e.target.checked)}
        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
      />
      <span className="text-gray-700 font-medium">
        Show Favorites Only ({favoritesCount})
      </span>
    </label>
  )
}