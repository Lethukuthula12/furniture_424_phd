import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ImageWithSkeleton from '../components/ImageWithSkeleton';

// Utility function to format price in ZAR with commas
const formatPrice = (price) => {
  const amount = price / 100; // Convert from cents to rands
  return `R${amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const ShopPage = ({ products, onAddToCart, loading = false, error = null }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();

  // Initialize filters from query params (category or q)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category');
    const qParam = params.get('q');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    if (qParam) {
      setSearchTerm(qParam);
    }
  }, [location.search]);

  const categories = ['All', 'Living Room', 'Dining Room', 'Bedroom', 'Office Furniture', 'Storage'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || 
      (product.category && product.category === selectedCategory) ||
      (product.name.toLowerCase().includes(selectedCategory.toLowerCase().replace(' ', '')));
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'price_low') return a.price - b.price;
    if (sortBy === 'price_high') return b.price - a.price;
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalfStar = (rating || 0) % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star text-amber-400"></i>);
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt text-amber-400"></i>);
    }

    const remainingStars = 5 - Math.ceil(rating || 0);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star text-gray-300"></i>);
    }

    return stars;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop Our Collection</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Discover premium furniture pieces crafted for modern living
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 rounded border border-red-200 bg-red-50 text-red-700">
            {String(error)}
          </div>
        )}
        {/* Filters and Search */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-1/3">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <i className="fas fa-search absolute right-3 top-3 text-gray-400"></i>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="name">Sort by Name</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mt-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-amber-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-amber-50 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading && sortedProducts.length === 0
            ? Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="w-full h-64 bg-gray-200 animate-pulse" />
                  <div className="p-4 space-y-2">
                    <div className="h-5 bg-gray-200 rounded w-3/4 animate-pulse" />
                    <div className="h-5 bg-gray-200 rounded w-1/2 animate-pulse" />
                    <div className="h-10 bg-gray-200 rounded w-full animate-pulse mt-4" />
                  </div>
                </div>
              ))
            : sortedProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
              <div className="relative">
                <Link to={`/product/${product.slug || product.id}`}>
                  <ImageWithSkeleton
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <Link 
                  to={`/product/${product.slug || product.id}`}
                  aria-label={`Quick view ${product.name}`}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-700 hover:text-amber-600 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <i className="fas fa-eye"></i>
                </Link>
              </div>
              
              <div className="p-4">
                 <Link to={`/product/${product.slug || product.id}`}>
                  <h3 className="font-semibold text-lg mb-2 text-gray-800 hover:text-amber-600 transition-colors">{product.name}</h3>
                </Link>
                
                {product.rating && (
                  <div className="flex items-center mb-2">
                    <div className="flex mr-2">
                      {renderStars(product.rating)}
                    </div>
                    {product.reviews && (
                      <span className="text-sm text-gray-600">({product.reviews} reviews)</span>
                    )}
                  </div>
                )}
                
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-xl text-gray-800">
                    {formatPrice(product.price)}
                  </span>
                </div>

                <button 
                  onClick={() => onAddToCart(product)}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <i className="fas fa-search text-4xl"></i>
            </div>
            <h3 className="text-xl text-gray-600 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
