import Link from 'next/link'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, Star, ShoppingCart } from 'lucide-react'
import { toggleWishlistAsync } from '../context/wishlistSlice'
import { addToCart } from '../context/cartSlice'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const { items: wishlistItems } = useSelector((state) => state.wishlist)

  const hasDiscount = product.discountPrice && product.discountPrice < product.price
  const displayPrice = hasDiscount ? product.discountPrice : product.price

  const isWishlisted = wishlistItems.some((item) => item._id === product._id)

  const handleWishlistToggle = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(toggleWishlistAsync(product))
  }

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(addToCart({
      productId: product._id,
      title: product.title,
      price: displayPrice,
      image: imageUrl,
      quantity: 1,
    }))
  }

  const imageUrl =
    product?.images?.[0] ||
    'https://images.unsplash.com/photo-1520974735194-7960d699223c?auto=format&fit=crop&w=1200&q=80'

  return (
    <div className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
      <button
        type="button"
        onClick={handleWishlistToggle}
        className={
          'absolute right-3 top-3 z-10 rounded-full bg-white/80 p-2 text-gray-700 shadow transition hover:bg-white ' +
          (isWishlisted ? 'text-red-500' : 'text-gray-700')
        }
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart className="h-5 w-5" />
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
            onClick={handleAddToCart}
            className="inline-flex items-center justify-center rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-200 transition"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard