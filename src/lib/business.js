// The shop's public contact details, used by the Contact page.
// Fill these in before launch. Anything left as null is simply not shown on the site,
// so no placeholder details are ever published.
//
// South African law (ECT Act s43) requires an online shop to show its physical address,
// phone number and email address, so all three should be set before going live.

export const business = {
  name: 'Studio 424',

  email: null, // e.g. 'hello@studio424.co.za'

  // Phone as customers should see it, and in international format for the tap-to-call link.
  phoneDisplay: null, // e.g. '021 123 4567'
  phoneInternational: null, // e.g. '+27211234567'

  // WhatsApp number in international format, digits only (no +, spaces or leading 0).
  whatsapp: null, // e.g. '27821234567'

  // Physical address, one line per entry. Leave empty if there is no showroom to visit,
  // but the law still requires a physical address for the business.
  addressLines: [], // e.g. ['12 Example Street', 'Woodstock', 'Cape Town, 7925']

  hours: [], // e.g. [{ day: 'Monday – Friday', hours: '09:00 – 17:00' }]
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
