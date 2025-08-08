import React from 'react';
import Contact from '../components/Contact';

const ContactPage = () => {
  const contactInfo = [
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Visit Our Showroom',
      info: ['123 Furniture Street', 'Cape Town, 8001', 'South Africa']
    },
    {
      icon: 'fas fa-phone',
      title: 'Call Us',
      info: ['+27 21 123 4567', '+27 21 123 4568', 'Mon-Sat: 9AM-6PM']
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email Us',
      info: ['info@luxuryliving.co.za', 'sales@luxuryliving.co.za', 'support@luxuryliving.co.za']
    }
  ];

  const storeHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '9:00 AM - 5:00 PM' },
    { day: 'Sunday', hours: '10:00 AM - 4:00 PM' },
    { day: 'Public Holidays', hours: '10:00 AM - 3:00 PM' }
  ];

  const faqs = [
    {
      question: 'Do you offer delivery services?',
      answer: 'Yes, we offer free delivery within 50km of Cape Town. For areas beyond this range, delivery fees apply based on distance.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for all items in original condition. Custom-made items are non-returnable unless defective.'
    },
    {
      question: 'Do you provide assembly services?',
      answer: 'Yes, we offer professional assembly services for all furniture purchases. This service is included free with deliveries over R5,000.'
    },
    {
      question: 'Can I customize furniture pieces?',
      answer: 'Absolutely! We offer customization options including fabric choices, colors, and dimensions. Contact us for a consultation.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            We're here to help you create the perfect living space. Contact us today!
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((contact, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="mb-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <i className={`${contact.icon} text-2xl text-white`}></i>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{contact.title}</h3>
              {contact.info.map((line, idx) => (
                <p key={idx} className="text-gray-600 mb-1">{line}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Store Hours */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              <i className="fas fa-clock mr-3 text-amber-600"></i>Store Hours
            </h3>
            <div className="space-y-4">
              {storeHours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <span className="font-medium text-gray-700">{schedule.day}</span>
                  <span className="text-amber-600 font-semibold">{schedule.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              <i className="fas fa-question-circle mr-3 text-amber-600"></i>Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="border-b border-gray-100 last:border-b-0 pb-4">
                  <summary className="font-semibold text-gray-700 cursor-pointer hover:text-amber-600 transition-colors">
                    {faq.question}
                  </summary>
                  <p className="text-gray-600 mt-2 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Find Our Showroom</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          </div>
          
          <div className="bg-gray-300 h-96 rounded-lg shadow-lg flex items-center justify-center">
            <div className="text-center">
              <i className="fas fa-map text-4xl text-gray-500 mb-4"></i>
              <p className="text-gray-600">Interactive Map Coming Soon</p>
              <p className="text-sm text-gray-500 mt-2">123 Furniture Street, Cape Town, 8001</p>
            </div>
          </div>
        </div>
      </div>

      {/* Original Contact Component */}
      <Contact />
    </div>
  );
};

export default ContactPage;
