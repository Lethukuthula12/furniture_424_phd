import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-ink border-t-4 border-gold-500 text-white py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Link to="/" aria-label="Studio 424 home" className="inline-flex items-center gap-3 mb-4">
            <img src="/brand/studio424-mark.png" alt="" className="h-11 w-11" />
            <span className="font-display font-bold text-2xl tracking-tight text-white leading-none">
              Studio <span className="text-gold-500">424</span>
            </span>
          </Link>
          <p className="text-gray-400">Premium furniture for your home. Quality craftsmanship meets timeless design.</p>
        </div>
        
        <div>
          <h4 className="font-semibold text-lg mb-4 text-gold-500">Shop</h4>
          <ul className="space-y-2">
            <li><Link to="/shop" className="text-gray-400 hover:text-white transition-colors">Living Room</Link></li>
            <li><Link to="/shop" className="text-gray-400 hover:text-white transition-colors">Dining Room</Link></li>
            <li><Link to="/shop" className="text-gray-400 hover:text-white transition-colors">Bedroom</Link></li>
            <li><Link to="/shop" className="text-gray-400 hover:text-white transition-colors">Office</Link></li>
            <li><Link to="/shop" className="text-gray-400 hover:text-white transition-colors">Outdoor</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-lg mb-4 text-gold-500">Company</h4>
          <ul className="space-y-2">
            <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Press</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sustainability</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-lg mb-4 text-gold-500">Customer Service</h4>
          <ul className="space-y-2">
            <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQs</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Warranty</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Financing</a></li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-400 mb-4 md:mb-0">© {new Date().getFullYear()} Studio 424. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><i className="fab fa-twitter"></i></a>
          <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><i className="fab fa-instagram"></i></a>
          <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><i className="fab fa-pinterest"></i></a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
