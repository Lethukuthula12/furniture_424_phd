// The shop's public contact details, used by the Contact page.
// Fill these in before launch. Anything left as null is simply not shown on the site,
// so no placeholder details are ever published.
//
// South African law (ECT Act s43) requires an online shop to show its physical address,
// phone number and email address, so all three should be set before going live.

export const business = {
  name: 'Studio 424',

  email: '424Furniture@gmail.com',

  // Phone as customers should see it, and in international format for the tap-to-call link.
  phoneDisplay: '063 958 8151',
  phoneInternational: '+27639588151',

  // WhatsApp number in international format, digits only (no +, spaces or leading 0).
  whatsapp: '27639588151',

  // Physical address, one line per entry. The law requires a physical address for the business.
  addressLines: ['Shop 10, 10 Main Road', 'Mbazwana, 3974'],

  hours: [
    { day: 'Monday – Friday', hours: '08:30 – 17:00' },
    { day: 'Saturday', hours: '08:30 – 13:00' },
    { day: 'Sunday', hours: 'Closed' },
  ],
};

export const contactLinks = {
  email: business.email ? `mailto:${business.email}` : null,
  phone: business.phoneInternational ? `tel:${business.phoneInternational}` : null,
  whatsapp: business.whatsapp
    ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`Hi ${business.name}, I have a question.`)}`
    : null,
  map: business.addressLines.length
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.addressLines.join(', '))}`
    : null,
};

export const hasContactDetails = Boolean(business.email || business.phoneInternational || business.whatsapp);
