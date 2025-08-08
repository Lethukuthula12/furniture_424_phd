import React from 'react';

const testimonials = [
  {
    rating: 5.0,
    text: "The quality of the sofa exceeded my expectations. It's comfortable, stylish, and the delivery was prompt. Will definitely shop here again!",
    name: "Sarah J.",
    verified: true,
    avatar: "https://randomuser.me/api/portraits/women/32.jpg"
  },
  {
    rating: 4.5,
    text: "Beautiful dining table that has become the centerpiece of our home. The assembly was straightforward and the wood finish is gorgeous.",
    name: "Michael T.",
    verified: true,
    avatar: "https://randomuser.me/api/portraits/men/45.jpg"
  },
  {
    rating: 5.0,
    text: "The office chair is incredibly comfortable even after long hours of work. The adjustable features make it perfect for my home office setup.",
    name: "Jennifer L.",
    verified: true,
    avatar: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

const Testimonials = () => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star"></i>);
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt"></i>);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star"></i>);
    }

    return stars;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12">What Our Customers Say</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-amber-400 mr-2">
                  {renderStars(testimonial.rating)}
                </div>
                <span className="text-gray-500">{testimonial.rating}/5</span>
              </div>
              <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 overflow-hidden">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  {testimonial.verified && (
                    <p className="text-gray-500 text-sm">Verified Buyer</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
