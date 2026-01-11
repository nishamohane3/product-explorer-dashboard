'use client'

import { useState, useEffect, useMemo } from 'react'
import { Product } from '@/types/product'
import { fetchProducts } from '@/lib/api'
import { getFavorites } from '@/lib/favorites'
import { ProductGrid } from '@/components/ProductGrid'
import { SearchBar } from '@/components/SearchBar'
import { CategoryFilter } from '@/components/CategoryFilter'
import { FavoritesFilter } from '@/components/FavoritesFilter'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'
import { ErrorMessage } from '@/components/ErrorMessage'

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])

  useEffect(() => {
    loadProducts()
    loadFavorites()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchProducts()
      setProducts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  const loadFavorites = () => {
    setFavorites(getFavorites())
  }

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(products.map((p) => p.category))
    ).sort()
    return uniqueCategories
  }, [products])

  const filteredProducts = useMemo(() => {
    let filtered = products

    // Filter by favorites
    if (showOnlyFavorites) {
      filtered = filtered.filter((p) => favorites.includes(p.id))
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [products, searchQuery, selectedCategory, showOnlyFavorites, favorites])

  if (loading) {
    return <LoadingSkeleton />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadProducts} />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Products</h2>
        <FavoritesFilter
          showOnlyFavorites={showOnlyFavorites}
          onToggle={setShowOnlyFavorites}
          favoritesCount={favorites.length}
        />
      </div>

      <div className="space-y-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      <div className="text-sm text-gray-600">
        Showing {filteredProducts.length} of {products.length} products
      </div>

      <ProductGrid
        products={filteredProducts}
        onFavoriteToggle={loadFavorites}
      />
    </div>
  )
}