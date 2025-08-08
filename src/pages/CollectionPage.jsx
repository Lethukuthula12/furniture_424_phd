import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

// Utility to prettify slug -> Title Case
const prettyName = (slug) => slug
  .replace(/-/g, ' ')
  .replace(/\b\w/g, (c) => c.toUpperCase());

const CollectionPage = ({ products = [], onAddToCart }) => {
  const { slug } = useParams();
  const title = prettyName(slug);

  const items = products.filter(p => Array.isArray(p.collections) && p.collections.includes(slug));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4">
          <nav className="text-sm opacity-90 mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/collections" className="hover:underline">Collections</Link>
            <span className="mx-2">/</span>
            <span className="font-semibold">{title}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
          <p className="text-lg mt-2 opacity-90">Curated products for the {title} collection</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-3">No products found in this collection.</h2>
            <p className="text-gray-600 mb-6">Try browsing our full catalog.</p>
            <Link to="/shop" className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold">Go to Shop</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
