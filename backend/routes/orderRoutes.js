const express = require('express');
const {
  createOrder,
  getMyOrders,
  getOrder,
  processPayment,
  updateOrderStatus,
  getAllOrders
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');
const {
  validateOrder,
  handleValidationErrors
} = require('../middleware/validation');

const router = express.Router();

// All routes are protected
router.use(protect);

// User routes
router.post('/', validateOrder, handleValidationErrors, createOrder);
router.get('/', getMyOrders);
router.get('/:id', getOrder);
router.post('/:id/payment', processPayment);

// Admin routes
router.get('/admin/all', authorize('admin'), getAllOrders);
router.put('/:id/status', authorize('admin'), updateOrderStatus);

module.exports = router;
