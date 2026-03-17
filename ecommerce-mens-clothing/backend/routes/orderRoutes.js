const express = require('express');
const {
  createOrder,
  getUserOrders,
  getVendorOrders,
  getAllOrders,
  updateOrderStatus,
  verifyPayment,
} = require('../controllers/orderController');
const { protect, vendorOnly, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createOrder);
router.post('/verify-payment', protect, verifyPayment);
router.get('/user', protect, getUserOrders);
router.get('/vendor', protect, vendorOnly, getVendorOrders);
router.get('/admin', protect, adminOnly, getAllOrders);
router.put('/:id/status', protect, updateOrderStatus);

module.exports = router;