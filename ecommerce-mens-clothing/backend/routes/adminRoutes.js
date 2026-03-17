const express = require('express');
const {
  getUsers,
  updateUser,
  getAllProducts,
  deleteProduct,
  getAllOrders,
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/users', protect, adminOnly, getUsers);
router.put('/users/:id', protect, adminOnly, updateUser);
router.get('/products', protect, adminOnly, getAllProducts);
router.delete('/products/:id', protect, adminOnly, deleteProduct);
router.get('/orders', protect, adminOnly, getAllOrders);
router.post('/categories', protect, adminOnly, createCategory);
router.get('/categories', getCategories);
router.put('/categories/:id', protect, adminOnly, updateCategory);
router.delete('/categories/:id', protect, adminOnly, deleteCategory);

module.exports = router;