import React from 'react';

const AboutPage = () => {
  const founders = [
    {
      name: 'Mr Lethukuthula Zikhali',
      initials: 'LZ',
      role: 'Founder',
      bio: 'A former software engineer with a lifelong fascination for home architecture. He founded Studio 424 in 2024 to design furniture for the AI-ready homes of the future.'
    },
    {
      name: 'Mr Sibusiso Gift Mthombeni',
      initials: 'SM',
      role: 'Operations Manager',
      bio: 'Lethukuthula’s uncle, who joined him to help build Studio 424 from the ground up.'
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
      <div className="bg-ink border-b-4 border-gold-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Studio 424</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Furniture for the homes of today, and the homes of tomorrow
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Studio 424 began as a side project. Our founder, Mr Lethukuthula Zikhali, was
                working full time as a software engineer, but he had always been fascinated by the
                architecture of a home, and by what homes might look like as artificial
                intelligence becomes part of everyday life.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Working in tech, he saw early that AI would change the world of work, and that
                roles like his own could be among the first affected. So in 2024 he founded
                424 Furniture, trading as Studio 424, and built it alongside his day job.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                He didn&apos;t build it alone. He invited his uncle, Mr Sibusiso Gift Mthombeni,
                to join him. At the time, Sibusiso was working as a security guard and earning
                less than minimum wage. Studio 424 became a chance for both of them to build
                something better, together, and it has been a family business ever since.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                In 2026 Lethukuthula&apos;s foresight proved right: he was in the first group
                retrenched at his company as it turned to AI. Rather than an ending, it became the
                push to commit to Studio 424 full time.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Today, our mission is to furnish the homes of the future: pieces with the warmth
                and timeless style of a classic home, ready for the smart, AI-connected home that
                is on its way. We bring the two together carefully, so that technology serves the
                home, never the other way round.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Our Workshop" 
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-gold-500 text-ink p-6 rounded-lg shadow-lg">
                <div className="text-sm">Est.</div>
                <div className="text-3xl font-bold">2024</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meet the Team */}
      <div className="container mx-auto px-4 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Meet the Team</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {founders.map(person => (
            <div key={person.name} className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div
                aria-hidden="true"
                className="w-24 h-24 mx-auto mb-5 rounded-full bg-ink ring-2 ring-gold-500 flex items-center justify-center text-3xl font-bold text-gold-500"
              >
                {person.initials}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{person.name}</h3>
              <p className="text-gold-700 font-semibold mb-3">{person.role}</p>
              <p className="text-gray-600 leading-relaxed">{person.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Values */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Values</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(value => (
              <div key={value.title} className="text-center group">
                <div className="mb-4">
                  <div className="w-16 h-16 mx-auto bg-ink ring-2 ring-gold-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                    <i className={`${value.icon} text-2xl text-gold-500`}></i>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default AboutPage;
