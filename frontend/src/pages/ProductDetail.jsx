import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // Placeholder for fetching product details
    setTimeout(() => {
      setProduct({
        id: id,
        name: 'Premium Running Shoes',
        price: 129.99,
        description: 'High-quality running shoes designed for comfort and performance. Features advanced cushioning technology and breathable mesh upper.',
        images: ['/placeholder.jpg', '/placeholder.jpg', '/placeholder.jpg'],
        category: 'Footwear',
        brand: 'SportsFit',
        sizes: ['7', '8', '9', '10', '11', '12'],
        colors: ['Black', 'White', 'Blue', 'Red'],
        inStock: true,
        rating: 4.5,
        reviews: 128
      });
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="mb-4">
              <div className="h-96 bg-gray-200 rounded-lg"></div>
            </div>
            <div className="flex gap-2">
              {product.images.map((_, index) => (
                <button
                  key={index}
                  className={`w-20 h-20 bg-gray-200 rounded-lg border-2 ${
                    selectedImage === index ? 'border-primary-600' : 'border-gray-300'
                  }`}
                  onClick={() => setSelectedImage(index)}
                ></button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-primary-600">${product.price}</span>
              <div className="flex items-center gap-2">
                <span className="text-yellow-500">★★★★★</span>
                <span className="text-gray-600">({product.reviews} reviews)</span>
              </div>
            </div>
            
            <p className="text-gray-700 mb-6">{product.description}</p>

            {/* Size Selection */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Size</h3>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:border-primary-600"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Color</h3>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:border-primary-600"
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Quantity</h3>
              <div className="flex items-center gap-2">
                <button
                  className="px-3 py-1 border border-gray-300 rounded"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <span className="px-4 py-1 border border-gray-300 rounded">{quantity}</span>
                <button
                  className="px-3 py-1 border border-gray-300 rounded"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4">
              <button className="btn btn-primary flex-1">Add to Cart</button>
              <button className="btn btn-outline">Add to Wishlist</button>
            </div>

            {/* Product Details */}
            <div className="mt-8">
              <h3 className="font-semibold mb-2">Product Details</h3>
              <ul className="text-gray-700 space-y-1">
                <li>Brand: {product.brand}</li>
                <li>Category: {product.category}</li>
                <li>Material: Premium synthetic and mesh</li>
                <li>Weight: 250g per shoe</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
