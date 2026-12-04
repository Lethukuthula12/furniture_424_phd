import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const iconButton =
  'bg-transparent border-0 p-2 text-gray-300 hover:text-gold-500 transition-colors';

const Header = ({ cartCount, onCartClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-ink border-b border-gold-500/40 shadow-xs sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" aria-label="Studio 424 home" className="flex items-center gap-3 shrink-0 group">
          <img
            src="/brand/studio424-mark.png"
            alt=""
            className="h-10 w-10 sm:h-11 sm:w-11"
          />
          <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white leading-none">
            Studio <span className="text-gold-500">424</span>
          </span>
        </Link>

        <nav className="hidden md:flex space-x-8" aria-label="Main">
          {NAV_ITEMS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              aria-current={isActive(to) ? 'page' : undefined}
              className={`nav-link font-medium tracking-wide transition-colors ${
                isActive(to) ? 'text-gold-500' : 'text-gray-200 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Toggle search"
            className={iconButton}
          >
            <i className="fas fa-search"></i>
          </button>
          <button
            onClick={onCartClick}
            aria-label={`Open cart${cartCount > 0 ? ` with ${cartCount} items` : ''}`}
            className={`${iconButton} relative`}
          >
            <i className="fas fa-shopping-cart"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold-500 text-ink text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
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
            className={`${iconButton} md:hidden`}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav className="md:hidden bg-ink border-t border-white/10 py-2 px-4" aria-label="Mobile">
          {NAV_ITEMS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-2 ${
                isActive(to) ? 'text-gold-500 font-semibold' : 'text-gray-200 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="bg-ink border-t border-white/10 py-3 px-4">
          <div className="container mx-auto flex">
            <input
              type="text"
              placeholder="Search for furniture..."
              aria-label="Search for furniture"
              className="grow px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-l focus:outline-hidden focus:ring-2 focus:ring-gold-500"
            />
            <button className="bg-gold-500 text-ink px-4 py-2 rounded-l-none rounded-r hover:bg-gold-600">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
