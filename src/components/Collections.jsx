import React from 'react';
import { Link } from 'react-router-dom';
import ImageWithSkeleton from './ImageWithSkeleton';
import { getCollections } from '../lib/api';

const Collections = () => {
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

  const items = collections.slice(0, 2);

  return (
    <section id="collections" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12">Our Collections</h2>
        {error && (<div className="text-red-600 mb-4">{error}</div>)}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loading && items.length === 0 ? (
            Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="h-96 bg-gray-200 animate-pulse rounded-lg" />
            ))
          ) : (
            items.map((collection, index) => (
              <Link key={index} to={`/collections/${collection.slug}`} aria-label={`Explore ${collection.name} collection`} className="block group">
                <div className="relative rounded-lg overflow-hidden shadow-lg h-96">
                  <ImageWithSkeleton
                    src={collection.image}
                    alt={collection.name}
                    loading="lazy"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-8 z-10">
                    <div>
                      <h3 className="text-white text-2xl font-bold mb-2">{collection.name}</h3>
                      <p className="text-gray-200 mb-4">{collection.description}</p>
                      <span className="text-white border-b border-white pb-1 group-hover:text-amber-300 group-hover:border-amber-300 transition-colors">
                        Explore Collection
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Collections;
