import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { fetchProductById, fetchProducts } from '@/lib/api'
import { ProductDetails } from '@/components/ProductDetails'

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const products = await fetchProducts()
  return products.map((product) => ({
    id: product.id.toString(),
  }))
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const productId = parseInt(id, 10)

  if (isNaN(productId)) {
    notFound()
  }

  try {
    const product = await fetchProductById(productId)
    return <ProductDetails product={product} />
  } catch (error) {
    notFound()
  }
}