import React from 'react';
import HeroSection from '../components/HeroSection';
import Features from '../components/Features';
import FeaturedCategories from '../components/FeaturedCategories';
import FeaturedProducts from '../components/FeaturedProducts';
import NewArrivals from '../components/NewArrivals';
import Collections from '../components/Collections';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import About from '../components/About';

const HomePage = ({ products, onAddToCart }) => {
  return (
    <div>
      <HeroSection />
      <Features />
      <FeaturedCategories />
      <FeaturedProducts products={products} onAddToCart={onAddToCart} />
      <Newsletter />
  <NewArrivals products={products} onAddToCart={onAddToCart} />
      <Collections />
      <Testimonials />
      <About />
    </div>
  );
};

export default HomePage;
