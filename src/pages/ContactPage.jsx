import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Contact from '../components/Contact';
import { business, contactLinks, policies } from '../lib/business';

const ContactPage = () => {
  // Footer links such as "Delivery & Returns" point to /contact#faq: jump to that section.
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  // Built from src/lib/business.js; cards without details are left out.
  const contactInfo = [
    business.addressLines.length > 0 && {
      icon: 'fas fa-map-marker-alt',
      title: 'Visit Our Showroom',
      lines: business.addressLines.map((text) => ({ text })),
    },
    (business.phoneDisplay || business.whatsapp) && {
      icon: 'fas fa-phone',
      title: 'Call or WhatsApp',
      lines: [
        business.phoneDisplay && { text: business.phoneDisplay, href: contactLinks.phone },
        business.whatsapp && { text: 'Chat on WhatsApp', href: contactLinks.whatsapp, external: true },
      ].filter(Boolean),
    },
    business.email && {
      icon: 'fas fa-envelope',
      title: 'Email Us',
      lines: [{ text: business.email, href: contactLinks.email }],
    },
  ].filter(Boolean);

  const storeHours = business.hours;

  const faqs = [
    {
      question: 'Do you offer delivery services?',
      answer: policies.delivery
    },
    {
      question: 'What is your return policy?',
      answer: policies.returns
    },
    {
      question: 'Do you provide assembly services?',
      answer: policies.assembly
    },
    {
      question: 'Is there a warranty?',
      answer: policies.warranty
    },
    {
      question: 'Can I customize furniture pieces?',
      answer: 'Absolutely! We offer customization options including fabric choices, colors, and dimensions. Contact us for a consultation.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-ink border-b-4 border-gold-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            We're here to help you create the perfect living space. Contact us today!
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="container mx-auto px-4 py-16">
        {contactInfo.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((contact) => (
            <div key={contact.title} className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="mb-4">
                <div className="w-16 h-16 mx-auto bg-ink ring-2 ring-gold-500 rounded-full flex items-center justify-center shadow-lg">
                  <i className={`${contact.icon} text-2xl text-gold-500`} aria-hidden="true"></i>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{contact.title}</h3>
              {contact.lines.map((line) => (
                <p key={line.text} className="text-gray-600 mb-1">
                  {line.href ? (
                    <a
                      href={line.href}
                      className="text-gold-700 hover:text-gold-800 underline-offset-2 hover:underline"
                      {...(line.external && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      {line.text}
                    </a>
                  ) : (
                    line.text
                  )}
                </p>
              ))}
            </div>
          ))}
        </div>
        )}

        <div className={`grid grid-cols-1 gap-12 ${storeHours.length > 0 ? 'lg:grid-cols-2' : ''}`}>
          {/* Store Hours */}
          {storeHours.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              <i className="fas fa-clock mr-3 text-gold-700"></i>Store Hours
            </h3>
            <div className="space-y-4">
              {storeHours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <span className="font-medium text-gray-700">{schedule.day}</span>
                  <span className="text-gold-700 font-semibold">{schedule.hours}</span>
                </div>
              ))}
            </div>
          </div>
          )}

          {/* FAQ Section */}
          <div id="faq" className="bg-white rounded-lg shadow-lg p-8 scroll-mt-24">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              <i className="fas fa-question-circle mr-3 text-gold-700"></i>Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="border-b border-gray-100 last:border-b-0 pb-4">
                  <summary className="font-semibold text-gray-700 cursor-pointer hover:text-gold-700 transition-colors">
                    {faq.question}
                  </summary>
                  <p className="text-gray-600 mt-2 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Directions (only when an address is set) */}
      {contactLinks.map && (
        <div className="bg-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Find Our Showroom</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
            <p className="text-gray-600 mb-6">{business.addressLines.join(', ')}</p>
            <a
              href={contactLinks.map}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-ink px-6 py-3 rounded-md font-medium transition-colors"
            >
              <i className="fas fa-map-marked-alt" aria-hidden="true"></i> Get directions
            </a>
          </div>
        </div>
      )}

      {/* WhatsApp / email / phone links */}
      <Contact />
    </div>
  );
};

export default ContactPage;
