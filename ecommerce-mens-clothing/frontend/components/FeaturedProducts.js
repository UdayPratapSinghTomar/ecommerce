'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../context/productSlice'
import ProductCard from './ProductCard'

const FeaturedProducts = ({
  id,
  title = 'Featured Products',
  subtitle,
  limit = 4,
  sort = 'newest',
  showViewAll = false,
  viewAllHref = '/products',
}) => {
  const dispatch = useDispatch()
  const { products, isLoading, error } = useSelector((state) => state.product)

  useEffect(() => {
    dispatch(fetchProducts({ limit, sort }))
  }, [dispatch, limit, sort])

  const dummyProducts = [
    {
      _id: 'demo-1',
      title: 'Retro Fit Denim Jacket',
      price: 120,
      discountPrice: 90,
      ratings: 4.8,
      images: [
        'https://images.unsplash.com/photo-1575320181285-d7dfcd38a96a?auto=format&fit=crop&w=1200&q=80',
      ],
    },
    {
      _id: 'demo-2',
      title: 'Classic White Tee',
      price: 35,
      discountPrice: 25,
      ratings: 4.7,
      images: [
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
      ],
    },
    {
      _id: 'demo-3',
      title: 'Modern Cargo Pants',
      price: 70,
      discountPrice: 55,
      ratings: 4.6,
      images: [
        'https://images.unsplash.com/photo-1618354692560-97a74b0ac99f?auto=format&fit=crop&w=1200&q=80',
      ],
    },
    {
      _id: 'demo-4',
      title: 'Everyday Knit Hoodie',
      price: 80,
      discountPrice: 60,
      ratings: 4.9,
      images: [
        'https://images.unsplash.com/photo-1536246721515-6f7f1aafed39?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  ]

  const productsToShow = !isLoading && (error || products.length === 0) ? dummyProducts : products
  const mergedProducts = [...productsToShow, ...dummyProducts].slice(0, limit)

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <section id={id} className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">{title}</h2>
            {subtitle && <p className="text-gray-600 mt-2 max-w-xl">{subtitle}</p>}
          </div>
          {showViewAll && (
            <a
              href={viewAllHref}
              className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
            >
              View All
            </a>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mergedProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
