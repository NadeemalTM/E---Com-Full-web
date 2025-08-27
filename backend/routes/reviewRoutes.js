const express = require('express');
const {
  addReview,
  getProductReviews,
  updateReview,
  deleteReview,
  markReviewHelpful,
  reportReview,
  getAllReviews,
  updateReviewStatus
} = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');
const {
  validateReview,
  handleValidationErrors
} = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/products/:productId', getProductReviews);

// Protected routes
router.use(protect);

// User routes
router.post('/products/:productId', validateReview, handleValidationErrors, addReview);
router.put('/:id', validateReview, handleValidationErrors, updateReview);
router.delete('/:id', deleteReview);
router.put('/:id/helpful', markReviewHelpful);
router.put('/:id/report', reportReview);

// Admin routes
router.get('/admin/all', authorize('admin'), getAllReviews);
router.put('/:id/status', authorize('admin'), updateReviewStatus);

module.exports = router;
