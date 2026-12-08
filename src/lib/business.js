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
  addressLines: ['Shop 8, P466, 10 Main Road', 'Mbazwana, 3974'],

  hours: [
    { day: 'Monday – Friday', hours: '08:30 – 17:00' },
    { day: 'Saturday', hours: '08:30 – 13:00' },
    { day: 'Sunday', hours: 'Closed' },
  ],

  // Google Business Profile links. Leave as null until the profile is live.
  // googleReviewsUrl: the page where people can read your Google reviews.
  // googleWriteReviewUrl: the "Ask for reviews" link from your Google profile
  //   (looks like https://g.page/r/XXXXXXXX/review).
  googleReviewsUrl: null,
  googleWriteReviewUrl: null,

  // Social media pages, shown as icons in the footer. Set any to null to hide its icon.
  social: {
    facebook: 'https://www.facebook.com/p/Studio424-61570185746929/',
    instagram: 'https://www.instagram.com/istudio424/',
    tiktok: 'https://www.tiktok.com/@istudio424',
    x: 'https://x.com/istudio424',
  },
};

// Customer-facing terms, shown on the home page, product pages and the Contact page FAQ.
// Keep these in line with Shopify's shipping rates and the Refund policy in Shopify Admin.
export const policies = {
  freeDeliveryThreshold: 'R5,000',
  deliveryShort: 'Free delivery in Mbazwana & on KZN orders over R5,000',
  delivery:
    'Yes. Delivery is free in and around Mbazwana, and free anywhere in KwaZulu-Natal on orders over R5,000. ' +
    'For smaller KZN orders, and for all orders outside KZN, the delivery fee is shown at checkout ' +
    'before you pay.',
  returnsShort: '30-day return policy',
  returns:
    'We offer a 30-day return policy for all items in original condition. ' +
    'Custom-made items are non-returnable unless defective.',
  warrantyShort: '1-year warranty on all furniture',
  warranty: 'Yes. All our furniture comes with a 1-year warranty. Keep your proof of purchase and contact us if anything goes wrong.',
  assemblyShort: 'Easy self-assembly: instructions in the box + video guide',
  assembly:
    'We don’t offer an assembly service, but every piece is designed for easy self-assembly. ' +
    'Step-by-step instructions are included in the box, and each product has an assembly video on ' +
    'YouTube: search for the product code (SKU) printed on the package.',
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
