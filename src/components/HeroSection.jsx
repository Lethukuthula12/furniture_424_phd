import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ImageWithSkeleton from './ImageWithSkeleton';

const slides = [
  {
    id: 1,
    image: 'https://plus.unsplash.com/premium_photo-1683141389818-77fd3485334b?q=80&w=2138&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Modern Living',
    subtitle: 'New Collection',
    description: 'Premium furniture for contemporary homes',
    price: 'Starting at R5,999',
    cta: 'Shop Now'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1652190455129-6d97f8d7a75b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Dining Elegance',
    subtitle: 'Handcrafted Design',
    description: 'Where style meets functionality',
    price: 'From R3,999',
    cta: 'Explore'
  },
  {
    id: 3,
    image: 'https://plus.unsplash.com/premium_photo-1675615949743-6ec930d87410?q=80&w=845&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Bedroom Sanctuary',
    subtitle: 'Comfort Redefined',
    description: 'Your perfect retreat awaits',
    price: 'Sets from R3,999',
    cta: 'Discover'
  }
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Safeguard to ensure currentSlide stays within bounds
  useEffect(() => {
    if (currentSlide >= slides.length) {
      setCurrentSlide(0);
    }
  }, [currentSlide]);

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        // Ensure we stay within bounds of our 3 slides
        const nextIndex = prev >= slides.length - 1 ? 0 : prev + 1;
        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => prev >= slides.length - 1 ? 0 : prev + 1);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => prev <= 0 ? slides.length - 1 : prev - 1);
  };

  const goToSlide = (index) => {
    // Ensure index is within valid range
    if (index >= 0 && index < slides.length) {
      setCurrentSlide(index);
    }
  };

  return (
    <section className="relative h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-screen overflow-hidden bg-gray-900">
      {/* Slides */}
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;
        
        // Only render if within valid range
        if (index >= slides.length) return null;
        
        return (
          <div
            key={`slide-${slide.id}`}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              isActive ? 'opacity-100 visible z-10' : 'opacity-0 invisible z-0'
            }`}
          >
            {/* Background Image with skeleton */}
            <div className="absolute inset-0">
              <ImageWithSkeleton
                src={slide.image}
                alt={slide.title}
                loading={index <= 1 ? 'eager' : 'lazy'}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
            </div>

            {/* Content */}
            <div className="relative z-20 h-full flex items-center justify-center px-4 sm:px-6">
              <div className="text-center max-w-4xl mx-auto">
                <div className="space-y-4 sm:space-y-6">
                  <span className="inline-block bg-amber-500/90 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium uppercase tracking-wider shadow-lg">
                    {slide.subtitle}
                  </span>
                  <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed max-w-lg sm:max-w-2xl mx-auto drop-shadow-md">
                    {slide.description}
                  </p>
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-amber-400 drop-shadow-md">
                    {slide.price}
                  </div>
                </div>
                
                <div className="pt-6 sm:pt-8">
                  <Link 
                    to={slide.cta === 'Shop Now' ? '/shop' : slide.cta === 'Explore' ? '/collections' : '/shop'}
                    className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      }).filter(Boolean)} {/* Filter out any null values */}

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-2 sm:left-4 md:left-6 top-1/2 transform -translate-y-1/2 z-30 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full transition-all duration-300 opacity-80 hover:opacity-100"
      >
        <i className="fas fa-chevron-left text-sm sm:text-lg"></i>
      </button>
      <button 
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-2 sm:right-4 md:right-6 top-1/2 transform -translate-y-1/2 z-30 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full transition-all duration-300 opacity-80 hover:opacity-100"
      >
        <i className="fas fa-chevron-right text-sm sm:text-lg"></i>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex space-x-2 sm:space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-amber-500 w-8' 
                  : 'bg-white/50 hover:bg-white/70 w-6'
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
