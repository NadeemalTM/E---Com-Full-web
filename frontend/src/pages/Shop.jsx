import React, { useState, useEffect } from 'react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    search: ''
  });

  useEffect(() => {
    // Placeholder for fetching products
    setTimeout(() => {
      setProducts([
        { id: 1, name: 'Running Shoes', price: 129.99, category: 'Footwear', image: '/placeholder.jpg' },
        { id: 2, name: 'Yoga Mat', price: 39.99, category: 'Fitness', image: '/placeholder.jpg' },
        { id: 3, name: 'Basketball', price: 29.99, category: 'Sports', image: '/placeholder.jpg' },
        { id: 4, name: 'Dumbbells Set', price: 199.99, category: 'Weights', image: '/placeholder.jpg' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const categories = ['All', 'Footwear', 'Fitness', 'Sports', 'Weights'];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8">Shop</h1>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-lg border ${
                  filters.category === category || (category === 'All' && !filters.category)
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => setFilters(prev => ({ ...prev, category: category === 'All' ? '' : category }))}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search products..."
              className="input"
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card card-hover">
              <div className="h-48 bg-gray-200 rounded-t-xl"></div>
              <div className="p-6">
                <h3 className="font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-2">{product.category}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-primary-600">${product.price}</span>
                  <button className="btn btn-primary btn-sm">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
