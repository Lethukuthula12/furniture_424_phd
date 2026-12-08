import React from 'react';
import { policies } from '../lib/business';

const Features = () => {
  const features = [
    {
      icon: 'fas fa-undo',
      title: 'Easy Returns',
      description: 'Hassle-Free Returns'
    },
    {
      icon: 'fas fa-truck',
      title: 'Free Delivery',
      description: `In Mbazwana & on KZN orders over ${policies.freeDeliveryThreshold}`
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Secure Payment',
      description: 'Your Peace of Mind Matters'
    },
    {
      icon: 'fas fa-award',
      title: 'Quality Assured',
      description: 'Elevating Your Expectations'
    }
  ];

  return (
    <section className="relative -mt-16 sm:-mt-20 z-20 px-4 sm:px-6">
      <div className="container mx-auto">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl p-6 sm:p-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="mb-3 sm:mb-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-ink ring-2 ring-gold-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <i className={`${feature.icon} text-lg sm:text-2xl text-gold-500`}></i>
                  </div>
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-1 sm:mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-tight">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
