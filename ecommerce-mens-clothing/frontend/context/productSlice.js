import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/products'

const DUMMY_PRODUCTS = [
  {
    _id: 'demo-1',
    title: 'Retro Fit Denim Jacket',
    description:
      'A timeless denim jacket with a modern fit. Perfect for layering over tees or sweaters.',
    price: 120,
    discountPrice: 90,
    category: 'Casual',
    brand: 'DenimCo',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Black'],
    images: [
      'https://images.unsplash.com/photo-1575320181285-d7dfcd38a96a?auto=format&fit=crop&w=1200&q=80',
    ],
    stock: 10,
    vendorId: { name: 'Shop.Co' },
    ratings: 4.8,
    reviews: [],
  },
  {
    _id: 'demo-2',
    title: 'Classic White Tee',
    description: 'Soft, breathable cotton tee—your go-to for everyday comfort.',
    price: 35,
    discountPrice: 25,
    category: 'Casual',
    brand: 'Everyday',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Gray'],
    images: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    ],
    stock: 25,
    vendorId: { name: 'Shop.Co' },
    ratings: 4.7,
    reviews: [],
  },
  {
    _id: 'demo-3',
    title: 'Modern Cargo Pants',
    description: 'Utility-style cargo pants with a tailored silhouette.',
    price: 70,
    discountPrice: 55,
    category: 'Street',
    brand: 'Urban Threads',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Olive', 'Black'],
    images: [
      'https://images.unsplash.com/photo-1618354692560-97a74b0ac99f?auto=format&fit=crop&w=1200&q=80',
    ],
    stock: 18,
    vendorId: { name: 'Shop.Co' },
    ratings: 4.6,
    reviews: [],
  },
  {
    _id: 'demo-4',
    title: 'Everyday Knit Hoodie',
    description:
      'Cozy knit hoodie with a relaxed fit and a soft interior for all-day comfort.',
    price: 80,
    discountPrice: 60,
    category: 'Casual',
    brand: 'ComfortLab',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Charcoal'],
    images: [
      'https://images.unsplash.com/photo-1536246721515-6f7f1aafed39?auto=format&fit=crop&w=1200&q=80',
    ],
    stock: 15,
    vendorId: { name: 'Shop.Co' },
    ratings: 4.9,
    reviews: [],
  },
]

export const fetchProducts = createAsyncThunk('product/fetchProducts', async (params, thunkAPI) => {
  try {
    const response = await axios.get(API_URL, { params })
    return response.data
  } catch (error) {
    // Fall back to dummy data when the backend isn't available
    return {
      products: DUMMY_PRODUCTS,
      totalPages: 1,
      currentPage: 1,
    }
  }
})

export const fetchProduct = createAsyncThunk('product/fetchProduct', async (id, thunkAPI) => {
  // Serve demo products without hitting the backend to keep the UI consistent
  const demoProduct = DUMMY_PRODUCTS.find((item) => item._id === id)
  if (demoProduct) {
    return demoProduct
  }

  try {
    const response = await axios.get(`${API_URL}/${id}`)
    return response.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Unable to load product')
  }
})

const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: [],
    product: null,
    isLoading: false,
    error: null,
    totalPages: 0,
    currentPage: 1,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false
        state.products = action.payload.products
        state.totalPages = action.payload.totalPages
        state.currentPage = action.payload.currentPage
        state.error = null
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      .addCase(fetchProduct.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.isLoading = false
        state.product = action.payload
        state.error = null
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export default productSlice.reducer