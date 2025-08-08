import React from 'react';
import About from '../components/About';

const AboutPage = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b637?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'With over 15 years in furniture design, Sarah founded Luxury Living to bring premium, sustainable furniture to modern homes.'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Michael leads our design team with a passion for minimalist aesthetics and functional beauty in every piece.'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      role: 'Sustainability Director',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Emma ensures all our products meet the highest standards of environmental responsibility and ethical sourcing.'
    }
  ];

  const values = [
    {
      icon: 'fas fa-leaf',
      title: 'Sustainability',
      description: 'We prioritize eco-friendly materials and sustainable manufacturing processes in every product we create.'
    },
    {
      icon: 'fas fa-award',
      title: 'Quality',
      description: 'Each piece is crafted with meticulous attention to detail, ensuring durability and timeless appeal.'
    },
    {
      icon: 'fas fa-palette',
      title: 'Design Excellence',
      description: 'Our design team creates furniture that seamlessly blends form and function for modern living.'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Customer First',
      description: 'We build lasting relationships with our customers through exceptional service and support.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Luxury Living</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Crafting premium furniture for discerning homeowners since 2008
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Founded in 2008, Luxury Living began as a small workshop in Cape Town with a simple mission: 
                to create furniture that combines exceptional craftsmanship with contemporary design.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Over the years, we've grown into South Africa's premier furniture retailer, serving customers 
                across the country with our commitment to quality, sustainability, and design excellence.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Today, we continue to honor our founding principles while embracing innovation and 
                environmental responsibility in everything we do.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Our Workshop" 
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-6 rounded-lg shadow-lg">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Values</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(value => (
              <div key={value.title} className="text-center group">
                <div className="mb-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                    <i className={`${value.icon} text-2xl text-white`}></i>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Team */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Meet Our Team</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map(member => (
            <div key={member.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-amber-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Original About Component */}
      <About />
    </div>
  );
};

export default AboutPage;
