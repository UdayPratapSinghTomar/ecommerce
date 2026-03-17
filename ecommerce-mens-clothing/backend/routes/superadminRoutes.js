const express = require('express');
const {
  getVendors,
  getVendorAnalytics,
  updateVendorStatus,
  getRealtimeStats,
  createSuperAdmin,
  getAllProductsByVendors,
} = require('../controllers/superadminController');
const { protect, superAdminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/vendors', protect, superAdminOnly, getVendors);
router.get('/vendors/:id', protect, superAdminOnly, getVendorAnalytics);
router.put('/vendors/:id/status', protect, superAdminOnly, updateVendorStatus);
router.get('/analytics', protect, superAdminOnly, getRealtimeStats);
router.post('/superadmins', protect, superAdminOnly, createSuperAdmin);
router.get('/products', protect, superAdminOnly, getAllProductsByVendors);

module.exports = router;
