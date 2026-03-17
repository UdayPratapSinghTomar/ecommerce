'use client'

import { useState } from 'react'
import { useSelector } from 'react-redux'
import API from '../../services/api'

const CheckoutPage = () => {
  const { items } = useSelector(state => state.cart)
  const { user } = useSelector(state => state.auth)
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('razorpay')

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const orderData = {
      products: items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      })),
      shippingAddress: address,
      paymentMethod,
    }

    try {
      if (paymentMethod === 'razorpay') {
        const response = await API.post('/orders', orderData)
        const { razorpayOrder } = response.data

        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
          name: 'Men\'s Clothing',
          description: 'Purchase',
          order_id: razorpayOrder.id,
          handler: async function (response) {
            await API.post('/orders/verify-payment', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })
            // Redirect to success page
            window.location.href = '/success'
          },
        }

        const rzp = new window.Razorpay(options)
        rzp.open()
      } else {
        // Handle COD
        await API.post('/orders', orderData)
        // Redirect to success page
        window.location.href = '/success'
      }
    } catch (error) {
      console.error('Order creation failed:', error)
    }
  }

  if (!user) {
    return <div className="text-center py-12">Please login to checkout.</div>
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Order Items */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Order Items</h2>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.productId} className="flex items-center border border-gray-200 rounded-lg p-4">
                <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded mr-4" />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-gray-600">${item.price} x {item.quantity}</p>
                </div>
                <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Checkout Form */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Shipping & Payment</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Shipping Address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                rows="3"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="stripe">Stripe</option>
                <option value="razorpay">Razorpay</option>
                <option value="cod">Cash on Delivery</option>
              </select>
            </div>
          </div>

          <div className="mt-6 bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>$10.00</span>
              </div>
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${(totalPrice + 10).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  )
}

export default CheckoutPage