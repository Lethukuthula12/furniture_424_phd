import React from 'react';
import { Link } from 'react-router-dom';

const About = () => (
  <section id="about" className="py-16 bg-white">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Studio 424 was founded in 2024 by Lethukuthula Zikhali, a software engineer with a
            lifelong fascination for the architecture of a home. His uncle, Sibusiso Gift
            Mthombeni, runs operations alongside him.
          </p>
          <p className="text-gray-700 mb-6">
            Today it is a family business with one mission: furniture with the warmth of a
            classic home, ready for the smart home of tomorrow.
          </p>
          <Link to="/about" aria-label="Learn more about Studio 424" className="inline-block bg-gold-500 hover:bg-gold-600 text-ink px-6 py-3 rounded-md font-medium transition-colors">
            Read Our Story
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
