import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/wishlist'

const getToken = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return user?.token
}

// Async thunks for backend sync
export const fetchWishlist = createAsyncThunk('wishlist/fetchWishlist', async (_, thunkAPI) => {
  try {
    const token = getToken()
    if (!token) return []

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await axios.get(API_URL, config)
    return response.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch wishlist')
  }
})

export const addToWishlistAsync = createAsyncThunk('wishlist/addToWishlistAsync', async (productId, thunkAPI) => {
  try {
    const token = getToken()
    if (!token) throw new Error('Not authenticated')

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await axios.post(`${API_URL}/${productId}`, {}, config)
    return response.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to add to wishlist')
  }
})

export const removeFromWishlistAsync = createAsyncThunk('wishlist/removeFromWishlistAsync', async (productId, thunkAPI) => {
  try {
    const token = getToken()
    if (!token) throw new Error('Not authenticated')

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await axios.delete(`${API_URL}/${productId}`, config)
    return response.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to remove from wishlist')
  }
})

export const toggleWishlistAsync = createAsyncThunk('wishlist/toggleWishlistAsync', async (product, thunkAPI) => {
  try {
    const token = getToken()
    const state = thunkAPI.getState()
    const isInWishlist = state.wishlist.items.some((x) => x._id === product._id)

    if (token) {
      if (isInWishlist) {
        await axios.delete(`${API_URL}/${product._id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
      } else {
        await axios.post(`${API_URL}/${product._id}`, {}, {
          headers: { Authorization: `Bearer ${token}` },
        })
      }
      // Fetch updated wishlist
      const response = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      })
      return response.data
    } else {
      // Local storage fallback
      return isInWishlist ? 
        state.wishlist.items.filter((x) => x._id !== product._id) : 
        [...state.wishlist.items, product]
    }
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to toggle wishlist')
  }
})

const wishlistFromStorage = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('wishlist')) : []

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: wishlistFromStorage || [],
    isLoading: false,
    error: null,
  },
  reducers: {
    addToWishlist: (state, action) => {
      const item = action.payload
      const exists = state.items.some((x) => x._id === item._id)
      if (!exists) {
        state.items.push(item)
        localStorage.setItem('wishlist', JSON.stringify(state.items))
      }
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter((x) => x._id !== action.payload)
      localStorage.setItem('wishlist', JSON.stringify(state.items))
    },
    toggleWishlist: (state, action) => {
      const item = action.payload
      const exists = state.items.some((x) => x._id === item._id)
      if (exists) {
        state.items = state.items.filter((x) => x._id !== item._id)
      } else {
        state.items.push(item)
      }
      localStorage.setItem('wishlist', JSON.stringify(state.items))
    },
    clearWishlist: (state) => {
      state.items = []
      localStorage.removeItem('wishlist')
    },
    setWishlist: (state, action) => {
      state.items = action.payload
      localStorage.setItem('wishlist', JSON.stringify(state.items))
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload
        localStorage.setItem('wishlist', JSON.stringify(state.items))
        state.error = null
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      .addCase(addToWishlistAsync.fulfilled, (state, action) => {
        state.items = action.payload
        localStorage.setItem('wishlist', JSON.stringify(state.items))
      })
      .addCase(removeFromWishlistAsync.fulfilled, (state, action) => {
        state.items = action.payload
        localStorage.setItem('wishlist', JSON.stringify(state.items))
      })
      .addCase(toggleWishlistAsync.fulfilled, (state, action) => {
        state.items = action.payload
        localStorage.setItem('wishlist', JSON.stringify(state.items))
      })
  },
})

export const { addToWishlist, removeFromWishlist, toggleWishlist, clearWishlist, setWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
