import { createSlice } from '@reduxjs/toolkit'

const cartFromStorage = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('cart')) : []

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: cartFromStorage || [],
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload
      const existItem = state.items.find(x => x.productId === item.productId)
      if (existItem) {
        existItem.quantity += item.quantity
      } else {
        state.items.push(item)
      }
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(x => x.productId !== action.payload)
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload
      const item = state.items.find(x => x.productId === productId)
      if (item) {
        item.quantity = quantity
      }
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    clearCart: (state) => {
      state.items = []
      localStorage.removeItem('cart')
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer