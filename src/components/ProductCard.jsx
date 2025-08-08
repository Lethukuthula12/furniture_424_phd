import React from 'react';
import { Link } from 'react-router-dom';
import ImageWithSkeleton from './ImageWithSkeleton';

// Utility function to format price in ZAR with commas
const formatPrice = (price) => {
  const amount = price / 100; // Convert from cents to rands
  return `R${amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const ProductCard = ({ product, onAddToCart }) => (
  <div className="bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
    <div className="relative overflow-hidden">
  <Link to={`/product/${product.slug || product.id}`} aria-label={`View details for ${product.name}`}>
        <ImageWithSkeleton src={product.image} alt={product.name} loading="lazy" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
      </Link>
      {/* Quick View Eye Icon */}
      <Link 
        to={`/product/${product.id}`}
        aria-label={`Quick view ${product.name}`}
        className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-700 hover:text-amber-600 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
      >
        <i className="fas fa-eye"></i>
      </Link>
    </div>
    <div className="p-4">
  <Link to={`/product/${product.slug || product.id}`}>
        <h3 className="font-semibold text-lg mb-2 hover:text-amber-600 transition-colors">{product.name}</h3>
      </Link>
      <p className="text-gray-600 text-sm mb-3">{product.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-xl font-bold text-gray-800">{formatPrice(product.price)}</span>
        <button 
          type="button"
          aria-label={`Add ${product.name} to cart`}
          onClick={() => onAddToCart && onAddToCart(product)}
          className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </div>
);

export default ProductCard;
