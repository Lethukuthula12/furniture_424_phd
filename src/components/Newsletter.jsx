import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
    alert('Thank you for subscribing!');
  };

  return (
    <section className="py-16 bg-ink text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Subscribe to our newsletter for exclusive offers, new arrivals, and design inspiration.
        </p>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex">
          <input 
            type="email" 
            placeholder="Your email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="grow px-4 py-3 rounded-l focus:outline-hidden text-gray-900"
          />
          <button 
            type="submit" 
            aria-label="Subscribe to newsletter"
            className="bg-gold-500 hover:bg-gold-600 text-ink px-6 py-3 rounded-r font-medium transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
