import React from 'react';
import { business, contactLinks, hasContactDetails } from '../lib/business';

// "Talk to us" section: direct WhatsApp / email / phone links instead of a contact form,
// so no third-party form service is needed and no messages are stored by the website.
const Contact = () => {
  const actions = [
    contactLinks.whatsapp && {
      href: contactLinks.whatsapp,
      icon: 'fab fa-whatsapp',
      label: 'Chat on WhatsApp',
      detail: 'Usually the quickest way to reach us',
      external: true,
    },
    contactLinks.email && {
      href: contactLinks.email,
      icon: 'fas fa-envelope',
      label: 'Email us',
      detail: business.email,
    },
    contactLinks.phone && {
      href: contactLinks.phone,
      icon: 'fas fa-phone-alt',
      label: 'Call us',
      detail: business.phoneDisplay,
    },
  ].filter(Boolean);

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Talk to Us</h2>
        <p className="text-gray-700 text-center max-w-2xl mx-auto mb-10">
          Questions about a piece, delivery or an order? Get in touch and our team will help.
        </p>

        {hasContactDetails ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {actions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                {...(a.external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="flex items-center gap-4 p-6 border border-gray-200 rounded-lg hover:border-gold-500 hover:shadow-md transition"
              >
                <i className={`${a.icon} text-2xl text-gold-700`} aria-hidden="true"></i>
                <span>
                  <span className="block font-semibold text-gray-900">{a.label}</span>
                  <span className="block text-sm text-gray-600">{a.detail}</span>
                </span>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">Contact details coming soon.</p>
        )}
      </div>
    </section>
  );
};

export default Contact;
