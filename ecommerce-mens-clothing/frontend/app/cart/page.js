'use client'

import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity } from '../../context/cartSlice'
import Link from 'next/link'
import { Trash2 } from 'lucide-react'

const CartPage = () => {
  const { items } = useSelector((state) => state.cart)
  const dispatch = useDispatch()

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId))
  }

  const handleQuantityChange = (productId, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ productId, quantity }))
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-gray-700">Your cart is empty.</p>
          <p className="mt-2 text-gray-600">Add something nice to get started!</p>
          <div className="mt-6">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-900 transition"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Your Cart</h1>
          <p className="mt-1 text-gray-600">{itemCount} item{itemCount === 1 ? '' : 's'} in your cart</p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center justify-center rounded-full bg-black px-6 py-2 text-sm font-semibold text-white hover:bg-gray-900 transition"
        >
          Continue Shopping
        </Link>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 w-24 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-snug line-clamp-2">{item.title}</h3>
                    <div className="mt-1 text-sm text-gray-600">
                      <span className="font-medium text-gray-900">${item.price.toFixed(2)}</span>
                      {item.size && <span className="ml-3">Size: {item.size}</span>}
                      {item.color && <span className="ml-3">Color: {item.color}</span>}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:items-end">
                  <div className="flex items-center gap-2 rounded-full bg-gray-100 px-2 py-1">
                    <button
                      onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                      className="h-8 w-8 rounded-full bg-white text-gray-700 shadow-sm hover:bg-gray-50"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                      className="h-8 w-8 rounded-full bg-white text-gray-700 shadow-sm hover:bg-gray-50"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => handleRemove(item.productId)}
                    className="inline-flex items-center justify-center rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold">Order Summary</h2>
              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span>$10.00</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-4 text-base font-semibold">
                  <span>Total</span>
                  <span>${(totalPrice + 10).toFixed(2)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 block w-full rounded-full bg-black px-5 py-3 text-center text-sm font-semibold text-white hover:bg-gray-900 transition"
              >
                Proceed to Checkout
              </Link>

              <div className="mt-4 flex flex-col gap-2 text-sm">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-4 py-2 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Continue Shopping
                </Link>
                <p className="text-center text-sm text-gray-500">
                  Free shipping on orders over $150
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage