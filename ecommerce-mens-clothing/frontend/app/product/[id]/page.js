'use client'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'next/navigation'
import { fetchProduct, fetchProducts } from '../../../context/productSlice'
import { addToCart } from '../../../context/cartSlice'
import ProductCard from '../../../components/ProductCard'
import { Star, Heart } from 'lucide-react'

const ProductDetailPage = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { product, products, isLoading, error } = useSelector((state) => state.product)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  useEffect(() => {
    if (product?._id) {
      setActiveImageIndex(0)
      setSelectedSize('')
      setSelectedColor('')
      setQuantity(1)
    }
  }, [product?._id])

  useEffect(() => {
    dispatch(fetchProduct(id))

    if (!products?.length) {
      dispatch(fetchProducts({ limit: 20, sort: 'popularity' }))
    }
  }, [dispatch, id, products?.length])

  const productImage =
    product?.images?.[0] ||
    'https://images.unsplash.com/photo-1520974735194-7960d699223c?auto=format&fit=crop&w=1200&q=80'

  const demoRelated = [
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
  ]

  const images = (product?.images?.length ? product.images : [productImage])
  const findRelated = (source) => {
    if (!product) return []

    const sameCategory = source.filter(
      (p) => p._id !== product._id && p.category === product.category
    )

    const sameBrand = source.filter(
      (p) => p._id !== product._id && p.brand === product.brand
    )

    const base = sameCategory.length ? sameCategory : sameBrand.length ? sameBrand : source.filter((p) => p._id !== product._id)

    return base.slice(0, 4)
  }

  const relatedProducts = products?.length > 0 ? findRelated(products) : demoRelated

  const handleAddToCart = () => {
    if (!product) return

    dispatch(
      addToCart({
        productId: product._id,
        title: product.title,
        price: product.discountPrice || product.price,
        image: images[activeImageIndex] || productImage,
        size: selectedSize,
        color: selectedColor,
        quantity,
      })
    )
  }

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-lg font-semibold text-gray-700">Unable to load the product.</p>
        <p className="text-gray-600 mt-2">Please check your connection or try again later.</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-lg font-semibold text-gray-700">Product not found.</p>
        <p className="text-gray-600 mt-2">Try returning to the shop and selecting another item.</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Product Images */}
        <div className="space-y-6">
          <div className="relative w-full overflow-hidden rounded-3xl bg-gray-100">
            <img
              src={images[activeImageIndex]}
              alt={`${product.title} image ${activeImageIndex + 1}`}
              className="w-full h-[420px] object-cover sm:h-[520px]"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {images.map((image, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImageIndex(idx)}
                className={`relative flex h-20 w-20 min-w-[5rem] items-center justify-center overflow-hidden rounded-2xl border transition focus:outline-none ${
                  idx === activeImageIndex ? 'border-blue-600 ring-2 ring-blue-400/30' : 'border-gray-200'
                }`}
              >
                <img src={image} alt={`${product.title} ${idx + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">{product.title}</h1>
            <div className="mt-3 flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < product.ratings ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-600">{product.ratings?.toFixed(1) || '0.0'} • {product.reviews?.length || 0} reviews</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-3xl font-bold text-gray-900">${product.discountPrice || product.price}</p>
            {product.discountPrice && (
              <p className="text-lg text-gray-500 line-through">${product.price}</p>
            )}
          </div>

          <p className="text-gray-700 leading-relaxed">{product.description}</p>

          <div className="grid gap-6 sm:grid-cols-2">
            {product.sizes?.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-700">Size</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                        selectedSize === size
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.colors?.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-700">Color</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                        selectedColor === color
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="sm:col-span-2">
              <h3 className="text-sm font-semibold text-gray-700">Quantity</h3>
              <div className="mt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-300 bg-white text-lg font-semibold text-gray-700 hover:border-gray-400"
                >
                  -
                </button>
                <span className="text-lg font-semibold text-gray-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-300 bg-white text-lg font-semibold text-gray-700 hover:border-gray-400"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3 text-sm font-semibold text-white shadow hover:opacity-95"
            >
              Add to Cart
            </button>
            <button
              type="button"
              className="flex-1 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Buy Now
            </button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            >
              <Heart className="h-5 w-5" />
            </button>
          </div>

          <p className="text-sm text-gray-600">
            Sold by: <span className="font-medium text-gray-900">{product.vendorId?.name || 'Shop.Co'}</span>
          </p>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-14">
        <h2 className="text-2xl font-bold text-gray-900">Reviews</h2>
        <div className="mt-6 space-y-4">
          {product.reviews?.length > 0 ? (
            product.reviews.map((review) => (
              <div key={review._id} className="rounded-2xl border border-gray-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                    <span className="text-sm font-medium text-gray-700">{review.userId?.name || 'Customer'}</span>
                  </div>
                  {review.createdAt && (
                    <span className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-gray-700">{review.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No reviews yet. Be the first to leave feedback!</p>
          )}
        </div>
      </div>

      {/* You Might Also Like */}
      <div className="mt-14">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">You might also like</h2>
          <a href="/products" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            View all
          </a>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item._id} product={item} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage