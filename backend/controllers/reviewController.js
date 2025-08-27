const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');

// @desc    Add product review
// @route   POST /api/products/:productId/reviews
// @access  Private
exports.addReview = async (req, res) => {
  try {
    const { rating, comment, title, pros, cons, size, color } = req.body;
    const productId = req.params.productId;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    // Check if user has already reviewed this product
    const existingReview = await Review.findOne({
      user: req.user.id,
      product: productId
    });

    if (existingReview) {
      return res.status(400).json({
        status: 'error',
        message: 'You have already reviewed this product'
      });
    }

    // Check if user has purchased this product (optional verification)
    const hasPurchased = await Order.findOne({
      user: req.user.id,
      'orderItems.product': productId,
      'paymentInfo.paymentStatus': 'paid'
    });

    const review = await Review.create({
      user: req.user.id,
      product: productId,
      rating,
      comment,
      title,
      pros: pros || [],
      cons: cons || [],
      size,
      color,
      purchaseVerified: !!hasPurchased
    });

    // Populate user info for response
    await review.populate('user', 'name avatar');

    res.status(201).json({
      status: 'success',
      data: {
        review
      }
    });
  } catch (error) {
    console.error('Add review error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while adding review'
    });
  }
};

// @desc    Get product reviews
// @route   GET /api/products/:productId/reviews
// @access  Public
exports.getProductReviews = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    let query = {
      product: req.params.productId,
      status: 'approved'
    };

    // Filter by rating
    if (req.query.rating) {
      query.rating = Number(req.query.rating);
    }

    // Sorting
    let sortBy = {};
    switch (req.query.sortBy) {
      case 'rating_desc':
        sortBy.rating = -1;
        break;
      case 'rating_asc':
        sortBy.rating = 1;
        break;
      case 'helpful':
        sortBy.helpful = -1;
        break;
      case 'newest':
        sortBy.createdAt = -1;
        break;
      case 'oldest':
        sortBy.createdAt = 1;
        break;
      default:
        sortBy.createdAt = -1;
    }

    const reviews = await Review.find(query)
      .populate('user', 'name avatar')
      .sort(sortBy)
      .skip(skip)
      .limit(limit);

    const total = await Review.countDocuments(query);

    // Get rating distribution
    const ratingStats = await Review.aggregate([
      {
        $match: {
          product: req.params.productId,
          status: 'approved'
        }
      },
      {
        $group: {
          _id: '$rating',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: -1 }
      }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        reviews,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        },
        ratingStats
      }
    });
  } catch (error) {
    console.error('Get product reviews error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while fetching reviews'
    });
  }
};

// @desc    Update review
// @route   PUT /api/reviews/:id
// @access  Private
exports.updateReview = async (req, res) => {
  try {
    let review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found'
      });
    }

    // Make sure user owns the review
    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this review'
      });
    }

    const { rating, comment, title, pros, cons } = req.body;

    review = await Review.findByIdAndUpdate(
      req.params.id,
      {
        rating,
        comment,
        title,
        pros: pros || [],
        cons: cons || []
      },
      {
        new: true,
        runValidators: true
      }
    ).populate('user', 'name avatar');

    res.status(200).json({
      status: 'success',
      data: {
        review
      }
    });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while updating review'
    });
  }
};

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found'
      });
    }

    // Make sure user owns the review or is admin
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this review'
      });
    }

    await Review.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Review deleted successfully'
    });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while deleting review'
    });
  }
};

// @desc    Mark review as helpful
// @route   PUT /api/reviews/:id/helpful
// @access  Private
exports.markReviewHelpful = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found'
      });
    }

    // Check if user has already marked this review as helpful
    if (review.helpfulBy.includes(req.user.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'You have already marked this review as helpful'
      });
    }

    review.helpfulBy.push(req.user.id);
    review.helpful = review.helpfulBy.length;
    await review.save();

    res.status(200).json({
      status: 'success',
      data: {
        helpful: review.helpful
      }
    });
  } catch (error) {
    console.error('Mark review helpful error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error'
    });
  }
};

// @desc    Report review
// @route   PUT /api/reviews/:id/report
// @access  Private
exports.reportReview = async (req, res) => {
  try {
    const { reason } = req.body;
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found'
      });
    }

    // Check if user has already reported this review
    const alreadyReported = review.reportedBy.some(
      report => report.user.toString() === req.user.id
    );

    if (alreadyReported) {
      return res.status(400).json({
        status: 'error',
        message: 'You have already reported this review'
      });
    }

    review.reportedBy.push({
      user: req.user.id,
      reason: reason || 'Inappropriate content'
    });

    review.reported = true;
    await review.save();

    res.status(200).json({
      status: 'success',
      message: 'Review reported successfully'
    });
  } catch (error) {
    console.error('Report review error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while reporting review'
    });
  }
};

// @desc    Get all reviews (Admin)
// @route   GET /api/reviews/admin/all
// @access  Private/Admin
exports.getAllReviews = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    let query = {};

    // Filter by status
    if (req.query.status) {
      query.status = req.query.status;
    }

    // Filter by reported
    if (req.query.reported === 'true') {
      query.reported = true;
    }

    const reviews = await Review.find(query)
      .populate('user', 'name email avatar')
      .populate('product', 'name images')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Review.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        reviews,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all reviews error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while fetching reviews'
    });
  }
};

// @desc    Update review status (Admin)
// @route   PUT /api/reviews/:id/status
// @access  Private/Admin
exports.updateReviewStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('user', 'name avatar');

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        review
      }
    });
  } catch (error) {
    console.error('Update review status error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while updating review status'
    });
  }
};
