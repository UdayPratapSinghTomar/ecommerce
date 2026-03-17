'use client'

import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { Heart, Star, ShoppingCart, X } from 'lucide-react'
import { toggleWishlistAsync } from '../../context/wishlistSlice'
import { addToCart } from '../../context/cartSlice'

const WishlistPage = () => {
  const dispatch = useDispatch()
  const { items } = useSelector((state) => state.wishlist)

  const handleRemoveFromWishlist = (product) => {
    dispatch(toggleWishlistAsync(product))
  }

  const handleAddToCart = (product) => {
    const displayPrice = product.discountPrice && product.discountPrice < product.price
      ? product.discountPrice
      : product.price

    dispatch(addToCart({
      productId: product._id,
      title: product.title,
      price: displayPrice,
      image: product?.images?.[0] || 'https://images.unsplash.com/photo-1520974735194-7960d699223c?auto=format&fit=crop&w=1200&q=80',
      quantity: 1,
    }))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold mb-6">Your Wishlist</h1>
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-gray-700">Your wishlist is empty.</p>
          <p className="mt-2 text-gray-600">Add your favorite products to see them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => {
            const hasDiscount = product.discountPrice && product.discountPrice < product.price
            const displayPrice = hasDiscount ? product.discountPrice : product.price
            const imageUrl = product?.images?.[0] ||
              'https://images.unsplash.com/photo-1520974735194-7960d699223c?auto=format&fit=crop&w=1200&q=80'

            return (
              <div key={product._id} className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
                <button
                  type="button"
                  onClick={() => handleRemoveFromWishlist(product)}
                  className="absolute right-3 top-3 z-10 rounded-full bg-red-500 text-white p-2 shadow transition hover:bg-red-600"
                  aria-label="Remove from wishlist"
                >
                  <X className="h-4 w-4" />
                </button>

                <img src={imageUrl} alt={product.title} className="w-full h-64 object-cover" />
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2">{product.title}</h3>
                  <div className="flex items-center mb-3">
                    <Star className="h-4 w-4 text-yellow-400" />
                    <span className="ml-1 text-sm text-gray-600">{product.ratings || '0.0'}</span>
                  </div>
                  <div className="mb-4 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-gray-900">${displayPrice}</span>
                    {hasDiscount && (
                      <span className="text-sm text-gray-500 line-through">${product.price}</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/product/${product._id}`}
                      className="flex-1 inline-flex items-center justify-center rounded-full bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-gray-900 transition"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="inline-flex items-center justify-center rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-200 transition"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default WishlistPage
