import React from 'react';
import { Link } from 'react-router-dom';
import Collections from '../components/Collections';
import { getCollections } from '../lib/api';

const CollectionsPage = ({ products = [] }) => {
  const [collections, setCollections] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getCollections();
        if (mounted) {
          setCollections(Array.isArray(data) ? data : []);
        }
      } catch (e) {
        console.error('Failed to load collections:', e);
        setError(e?.message || 'Failed to load collections');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Collections</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Curated furniture collections designed to inspire and transform your living spaces
          </p>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="container mx-auto px-4 py-16">
        {error && (
          <div className="mb-6 p-4 rounded border border-red-200 bg-red-50 text-red-700">{String(error)}</div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading && collections.length === 0
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="w-full h-64 bg-gray-200 animate-pulse" />
                  <div className="p-6 space-y-3">
                    <div className="h-6 bg-gray-200 rounded w-2/3 animate-pulse" />
                    <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
                    <div className="h-10 bg-gray-200 rounded w-full animate-pulse" />
                  </div>
                </div>
              ))
            : collections.map(collection => (
                <div key={collection.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <div className="relative overflow-hidden">
                    <img 
                      src={collection.image} 
                      alt={collection.name}
                      className="w-full h-64 object-cover hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Link to={`/collections/${collection.slug}`} className="bg-white text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-amber-100 transition-colors">
                        View Collection
                      </Link>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{collection.name}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{collection.description}</p>
                    
                    <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                      <span><i className="fas fa-cube mr-1"></i>{collection.count ?? 0} Products</span>
                    </div>

                    <Link to={`/collections/${collection.slug}`} className="block w-full bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300 text-center">
                      Explore Collection
                    </Link>
                  </div>
                </div>
              ))}
        </div>
      </div>

      {/* Original Collections Component */}
      <Collections />
    </div>
  );
};

export default CollectionsPage;
