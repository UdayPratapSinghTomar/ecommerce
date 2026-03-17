'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchWishlist } from '../context/wishlistSlice'

const WishlistInitializer = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  useEffect(() => {
    if (user) {
      dispatch(fetchWishlist())
    }
  }, [user, dispatch])

  return null
}

export default WishlistInitializer