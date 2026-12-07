// Real customer testimonials shown on the home page ("What Our Customers Say").
// The section stays hidden until there is at least one entry here
// (or a Google review link is set in business.js), so nothing fake is ever shown.
//
// Only add someone after they have agreed to appear on the website (POPIA).
// Use their first name and area, never their surname or phone number.
//
// Three kinds of entry:
//
// 1. Video: upload it to YouTube as "Unlisted", then copy the 11-character ID
//    from the link (https://youtu.be/<ID>). Set portrait: true for upright phone videos.
//    { type: 'video', youtubeId: 'dQw4w9WgXcQ', portrait: true,
//      name: 'Thandi', area: 'Jozini', product: '3-seater sofa',
//      quote: 'Optional short line from the video, shown under it.' }
//
// 2. Voice note: save it as .mp3 or .m4a in public/testimonials/ and point to it.
//    WhatsApp voice notes (.opus) need converting first; ask Claude to do it.
//    { type: 'audio', src: '/testimonials/thandi.mp3',
//      name: 'Thandi', area: 'Jozini', product: '3-seater sofa',
//      quote: 'A short written summary of what they said (for people who cannot play audio).' }
//
// 3. Google review: copy it word for word from your Google Business Profile.
//    { type: 'google', rating: 5, name: 'Thandi M.', date: '2027-01',
//      quote: 'The exact text of the review.' }

export const testimonials = [];
