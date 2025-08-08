import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    name: 'Sofas',
    image: 'https://images.unsplash.com/photo-1491926626787-62db157af940?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    name: 'Dining',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80'
  },
  {
    name: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  },
  {
    name: 'Office',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2058&q=80'
  }
];

const FeaturedCategories = () => (
  <section className="pt-16 sm:pt-20 lg:pt-24 pb-16 bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-12">Shop By Category</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category, index) => {
          // Build destination with default filter via query params
          let to = '/shop';
          switch (category.name) {
            case 'Sofas':
              to = `/shop?q=${encodeURIComponent('sofa')}`;
              break;
            case 'Dining':
              to = `/shop?category=${encodeURIComponent('Dining Room')}`;
              break;
            case 'Bedroom':
              to = `/shop?category=${encodeURIComponent('Bedroom')}`;
              break;
            case 'Office':
              to = `/shop?category=${encodeURIComponent('Office Furniture')}`;
              break;
            default:
              to = '/shop';
          }
          return (
            <Link key={index} to={to} aria-label={`Browse ${category.name}`} className="group relative overflow-hidden rounded-lg shadow-md h-64">
            <img 
              src={category.image} 
              alt={category.name} 
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
              <h3 className="text-white text-2xl font-bold">{category.name}</h3>
            </div>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);

export default FeaturedCategories;
