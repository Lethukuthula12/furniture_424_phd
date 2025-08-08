import React from 'react';
import { Link } from 'react-router-dom';

const About = () => (
  <section id="about" className="py-16 bg-white">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Founded in 2010, Luxury Living began with a simple mission: to bring beautifully crafted, 
            high-quality furniture to homes across the country.
          </p>
          <p className="text-gray-700 mb-6">
            What started as a small workshop crafting custom pieces has grown into a premier furniture destination, 
            but our commitment to craftsmanship and customer satisfaction remains unchanged.
          </p>
          <Link to="/about" aria-label="Learn more about Luxury Living" className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-md font-medium transition-colors">
            Learn More
          </Link>
        </div>
        <div className="md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
            alt="Our Workshop" 
            loading="lazy"
            className="rounded-lg shadow-lg w-full"
          />
        </div>
      </div>
    </div>
  </section>
);

export default About;
