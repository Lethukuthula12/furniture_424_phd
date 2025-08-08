import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ImageWithSkeleton from './ImageWithSkeleton';

// Utility function to format price in ZAR with commas
const formatPrice = (price) => {
  const amount = price / 100; // Convert from cents to rands
  return `R${amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const FeaturedProducts = ({ products, onAddToCart }) => {
  const [wishlist, setWishlist] = useState(new Set());

  // hydrate wishlist from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('wishlist');
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) setWishlist(new Set(arr));
      }
    } catch {}
  }, []);

  // persist wishlist
  useEffect(() => {
    try {
      localStorage.setItem('wishlist', JSON.stringify(Array.from(wishlist)));
    } catch {}
  }, [wishlist]);

  const toggleWishlist = (productId) => {
    const newWishlist = new Set(wishlist);
    if (newWishlist.has(productId)) {
      newWishlist.delete(productId);
    } else {
      newWishlist.add(productId);
    }
    setWishlist(newWishlist);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star"></i>);
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt"></i>);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star"></i>);
    }

    return stars;
  };

  return (
    <section id="shop" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Link to="/shop" className="text-amber-600 hover:text-amber-700 font-medium">View All</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, 8).map((product) => (
            <div key={product.id} className="product-card bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 group hover:shadow-lg hover:-translate-y-1">
              <div className="relative overflow-hidden h-64">
                <Link to={`/product/${product.slug || product.id}`}>
                  <ImageWithSkeleton
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <div className="absolute top-2 right-2 flex gap-2">
                  <Link 
                    to={`/product/${product.id}`}
                    aria-label={`Quick view ${product.name}`}
                    className="bg-white/90 hover:bg-white text-gray-700 hover:text-amber-600 p-2 rounded-full shadow-lg transition-all duration-300"
                  >
                    <i className="fas fa-eye"></i>
                  </Link>
                  <button 
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={wishlist.has(product.id) ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                    className={`bg-white p-2 rounded-full shadow-md transition-colors ${
                      wishlist.has(product.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                    }`}
                  >
                    <i className={wishlist.has(product.id) ? 'fas fa-heart' : 'far fa-heart'}></i>
                  </button>
                </div>
              </div>
              <div className="p-4">
                <Link to={`/product/${product.slug || product.id}`}>
                  <h3 className="font-semibold text-lg mb-1 hover:text-amber-600 transition-colors">{product.name}</h3>
                </Link>
                <div className="flex items-center mb-2">
                  <div className="flex text-amber-400">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-gray-500 text-sm ml-2">({product.reviews} reviews)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">{formatPrice(product.price)}</span>
                  <button 
                    type="button"
                    aria-label={`Add ${product.name} to cart`}
                    onClick={() => onAddToCart(product)}
                    className="bg-amber-600 text-white px-3 py-1 rounded text-sm hover:bg-amber-700 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
