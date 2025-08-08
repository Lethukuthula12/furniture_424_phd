import React from 'react';
import { Link } from 'react-router-dom';
import ImageWithSkeleton from './ImageWithSkeleton';

// Utility function to format price in ZAR with commas
const formatPrice = (price) => {
  const amount = price / 100; // Convert from cents to rands
  return `R${amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const NewArrivals = ({ products = [], onAddToCart }) => {

  const getBadgeStyle = (badge) => {
    switch (badge) {
      case 'New':
        return 'bg-green-500 text-white';
      case 'Sale':
        return 'bg-red-500 text-white';
      case 'Popular':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const handleAddToCart = (product) => {
    if (onAddToCart) onAddToCart(product);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* New Arrivals Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              New Arrivals
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our latest collection of premium furniture pieces designed to elevate your living spaces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.filter(product => product.badge === 'New').slice(0, 4).map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <Link to={`/product/${product.slug || product.id}`} aria-label={`View details for ${product.name}`}>
                    <ImageWithSkeleton
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </Link>
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeStyle(product.badge)}`}>
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link 
                      to={`/product/${product.id}`}
                      aria-label={`Quick view ${product.name}`}
                      className="bg-white/90 hover:bg-white text-gray-700 hover:text-amber-600 p-2 rounded-full shadow-lg block"
                    >
                      <i className="fas fa-eye"></i>
                    </Link>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-2">
                    <span className="text-sm text-amber-600 font-medium">{product.category}</span>
                  </div>
                  <Link to={`/product/${product.slug || product.id}`}>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2 hover:text-amber-600 transition-colors">{product.name}</h3>
                  </Link>
                  
                  <div className="flex items-center mb-3">
                    <div className="flex text-amber-400 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-300'}`}></i>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.rating})</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-gray-800">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex">
                    <button 
                      type="button"
                      aria-label={`Add ${product.name} to cart`}
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* On Sale Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              On Sale
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Limited time offers on selected premium furniture pieces - don't miss out!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.filter(product => product.badge === 'Sale').slice(0, 4).map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <Link to={`/product/${product.slug || product.id}`} aria-label={`View details for ${product.name}`}>
                    <ImageWithSkeleton
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </Link>
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeStyle(product.badge)}`}>
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link 
                      to={`/product/${product.id}`}
                      aria-label={`Quick view ${product.name}`}
                      className="bg-white/90 hover:bg-white text-gray-700 hover:text-amber-600 p-2 rounded-full shadow-lg block"
                    >
                      <i className="fas fa-eye"></i>
                    </Link>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-2">
                    <span className="text-sm text-amber-600 font-medium">{product.category}</span>
                  </div>
                  <Link to={`/product/${product.slug || product.id}`}>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2 hover:text-amber-600 transition-colors">{product.name}</h3>
                  </Link>
                  
                  <div className="flex items-center mb-3">
                    <div className="flex text-amber-400 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-300'}`}></i>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.rating})</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-gray-800">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex">
                    <button 
                      type="button"
                      aria-label={`Add ${product.name} to cart`}
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link to="/shop" className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
