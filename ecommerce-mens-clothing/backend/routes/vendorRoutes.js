const express = require('express');
const {
  getVendorProducts,
  getVendorAnalytics,
  createProduct,
  updateProduct,
  deleteProduct,
  getVendorOrders,
  getVendorProduct,
} = require('../controllers/vendorController');
const { protect, vendorOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/products', protect, vendorOnly, getVendorProducts);
router.get('/products/:id', protect, vendorOnly, getVendorProduct);
router.post('/products', protect, vendorOnly, createProduct);
router.put('/products/:id', protect, vendorOnly, updateProduct);
router.delete('/products/:id', protect, vendorOnly, deleteProduct);
router.get('/analytics', protect, vendorOnly, getVendorAnalytics);
router.get('/orders', protect, vendorOnly, getVendorOrders);

module.exports = router;