import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ cartCount, onCartClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/" className="text-2xl font-bold text-gray-800 flex items-center">
            <i className="fas fa-couch mr-2 text-amber-600"></i>
            Luxury Living
          </Link>
        </div>
        
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className={`nav-link transition-colors ${isActive('/') ? 'text-amber-600' : 'text-gray-700 hover:text-gray-900'}`}>
            Home
          </Link>
          <Link to="/shop" className={`nav-link transition-colors ${isActive('/shop') ? 'text-amber-600' : 'text-gray-700 hover:text-gray-900'}`}>
            Shop
          </Link>
          <Link to="/collections" className={`nav-link transition-colors ${isActive('/collections') ? 'text-amber-600' : 'text-gray-700 hover:text-gray-900'}`}>
            Collections
          </Link>
          <Link to="/about" className={`nav-link transition-colors ${isActive('/about') ? 'text-amber-600' : 'text-gray-700 hover:text-gray-900'}`}>
            About
          </Link>
          <Link to="/contact" className={`nav-link transition-colors ${isActive('/contact') ? 'text-amber-600' : 'text-gray-700 hover:text-gray-900'}`}>
            Contact
          </Link>
        </nav>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Toggle search"
            className="text-gray-600 hover:text-gray-900"
          >
            <i className="fas fa-search"></i>
          </button>
          <button 
            onClick={onCartClick}
            aria-label={`Open cart${cartCount > 0 ? ` with ${cartCount} items` : ''}`}
            className="text-gray-600 hover:text-gray-900 relative"
          >
            <i className="fas fa-shopping-cart"></i>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
            {/* SR live region for updates */}
            <span className="sr-only" aria-live="polite" aria-atomic="true">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} in cart
            </span>
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            className="md:hidden text-gray-600 hover:text-gray-900"
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white py-2 px-4 shadow-lg">
          <Link to="/" className={`block py-2 hover:text-gray-900 ${
            location.pathname === '/' ? 'text-black font-semibold' : 'text-gray-700'
          }`} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/shop" className={`block py-2 hover:text-gray-900 ${
            location.pathname === '/shop' ? 'text-black font-semibold' : 'text-gray-700'
          }`} onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
          <Link to="/collections" className={`block py-2 hover:text-gray-900 ${
            location.pathname === '/collections' ? 'text-black font-semibold' : 'text-gray-700'
          }`} onClick={() => setIsMobileMenuOpen(false)}>Collections</Link>
          <Link to="/about" className={`block py-2 hover:text-gray-900 ${
            location.pathname === '/about' ? 'text-black font-semibold' : 'text-gray-700'
          }`} onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link to="/contact" className={`block py-2 hover:text-gray-900 ${
            location.pathname === '/contact' ? 'text-black font-semibold' : 'text-gray-700'
          }`} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
        </div>
      )}
      
      {/* Search Bar */}
      {isSearchOpen && (
        <div className="bg-white py-3 px-4 shadow-md">
          <div className="container mx-auto flex">
            <input 
              type="text" 
              placeholder="Search for furniture..." 
              aria-label="Search for furniture"
              className="flex-grow px-4 py-2 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button className="bg-amber-600 text-white px-4 py-2 rounded-r hover:bg-amber-700">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
