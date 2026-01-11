'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types/product'
import { isFavorite, toggleFavorite } from '@/lib/favorites'
import { useState, useEffect } from 'react'

interface ProductCardProps {
  product: Product
  onFavoriteToggle?: () => void
}

export function ProductCard({ product, onFavoriteToggle }: ProductCardProps) {
  const [favorited, setFavorited] = useState(false)

  useEffect(() => {
    setFavorited(isFavorite(product.id))
  }, [product.id])

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(product.id)
    setFavorited(!favorited)
    onFavoriteToggle?.()
  }

  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="relative h-48 w-full bg-gray-100">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-4"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 flex-grow">
              {product.title}
            </h3>
            <button
              onClick={handleFavoriteClick}
              className="ml-2 flex-shrink-0"
              aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              <svg
                className={`w-6 h-6 ${
                  favorited ? 'fill-red-500' : 'fill-gray-300'
                } hover:fill-red-500 transition-colors`}
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
          </div>
          <p className="text-sm text-gray-500 mb-2 capitalize">{product.category}</p>
          <p className="text-2xl font-bold text-blue-600 mt-auto">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </div>
    </Link>
  )
}