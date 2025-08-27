const express = require('express');
const multer = require('multer');
const path = require('path');



const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
  getRelatedProducts,
  getLatestProducts
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const {
  validateProduct,
  handleValidationErrors
} = require('../middleware/validation');

const router = express.Router();

// Configure multer for product image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, `product-${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 5 // 5MB limit per file
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Public routes
router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/latest', getLatestProducts);
router.get('/:id', getProduct);
router.get('/:id/related', getRelatedProducts);

// Protected admin routes
router.use(protect);
router.use(authorize('admin'));

router.post('/', upload.array('images', 5), validateProduct, handleValidationErrors, createProduct);
router.put('/:id', upload.array('images', 5), validateProduct, handleValidationErrors, updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
