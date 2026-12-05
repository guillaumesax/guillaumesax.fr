import type { Formule, TechnicalRequirement, Testimonial } from './types';

export const FORMULES: Formule[] = [
  {
    id: 'essentielle', name: 'Essential Package', price: '700', badge: 'Drinks reception',
    description: 'An elegant live soundtrack for your drinks reception.',
    inclusions: ['90 minutes of live saxophone during your drinks reception', 'Jazz, pop, soul or lounge, tailored to your tastes', 'A planning conversation before your wedding', 'Travel expenses are additional and confirmed in your quote'],
  },
  {
    id: 'signature', name: 'Signature Package', price: '1200', badge: 'Recommended', highlighted: true,
    description: 'From a relaxed drinks reception to an uplifting evening party.',
    inclusions: ['2 hours of live saxophone during your drinks reception', 'Evening party performance alongside your DJ', 'A personalised musical selection', 'Coordination with your DJ and venue', 'Travel expenses are additional and confirmed in your quote'],
  },
  {
    id: 'prestige', name: 'Prestige Package', price: '1500', badge: 'The full experience',
    description: 'Drinks reception, evening party and a special moment made yours.',
    inclusions: ['2 hours of live saxophone during your drinks reception', 'Evening party performance alongside your DJ', 'One key moment, such as your ceremony, entrance or first dance', 'Music planned around your wedding schedule', 'Coordination with your DJ, venue or wedding planner', 'Travel expenses are additional and confirmed in your quote'],
  },
];

export const CE_QUI_EST_INCLUS = [
  { title: 'Planning together', description: 'A conversation to understand your musical wishes and agree on the schedule.' },
  { title: 'Musical preparation', description: 'Careful preparation and rehearsal of your chosen repertoire.' },
  { title: 'Your kind of music', description: 'From classic jazz to modern pop favourites and uplifting house.' },
  { title: 'Supplier coordination', description: 'Direct coordination with your DJ, venue and wedding planner.' },
  { title: 'Professional setup', description: 'A discreet, carefully planned installation with professional equipment.' },
  { title: 'Liability insurance', description: 'Professional liability cover for peace of mind at your venue.' },
];

export const REQUIREMENTS: TechnicalRequirement[] = [
  { icon: 'MapPin', label: 'Access & parking', detail: 'Convenient unloading access and secure parking close to the performance area.' },
  { icon: 'UserCheck', label: 'On-site contact', detail: 'One contact, such as your planner or a wedding party member, available on arrival.' },
  { icon: 'Table', label: 'A stable surface', detail: 'A stable table of at least 50 × 50 cm to place my equipment on.' },
  { icon: 'CloudSun', label: 'Weather protection', detail: 'Outdoor performances require suitable shelter from the sun and rain. The saxophone cannot be played in the rain.' },
  { icon: 'Zap', label: 'Power supply', detail: 'A standard 16A power socket within 5 metres of the setup area.' },
  { icon: 'Coffee', label: 'Hospitality', detail: 'Fresh drinking water during setup, and a hot meal for performances continuing beyond 10 pm.' },
];

export const COMMENT_CA_SE_PASSE = [
  { step: '01', title: 'Tell me your plans', description: 'Share your date, venue, timings and musical wishes through the enquiry form.' },
  { step: '02', title: 'Plan the music', description: 'We will discuss the atmosphere and the right live music for each part of your day by phone or video call.' },
  { step: '03', title: 'Secure your date', description: 'Receive a personalised quote, including travel expenses. Your deposit confirms your booking.' },
];

export const TESTIMONIALS: Testimonial[] = [
  { quote: 'A wonderful atmosphere and excellent collaboration with the DJ! Guillaume exceeded our expectations.', author: 'Yannick & Chloé', location: 'May wedding • Domaine des Oliviers', stars: 5 },
  { quote: 'Thank you for such a high-quality performance. All our guests loved the combination of saxophone and the drinks reception.', author: 'Justine & Mathieu', location: 'August wedding • Château de Grignan', stars: 5 },
  { quote: 'Responsive, attentive, warm and very professional. He adapted perfectly to the wind and a last-minute schedule change.', author: 'Solène & Pierre', location: 'September wedding • Demeure en Provence', stars: 5 },
  { quote: 'A magical atmosphere and an incredible connection. Guillaume transformed our drinks reception under the pine trees.', author: 'Marion & Alexandre', location: "July wedding • Bastide de l'Adret", stars: 5 },
  { quote: 'A perfect performance with impeccable timing. Thank you for your professionalism, elegance and kindness!', author: 'Corentin & Sarah', location: 'June wedding • Domaine de Drôme Provençale', stars: 5 },
  { quote: 'The saxophone at the start of our drinks reception gave us goosebumps, and the live set with our DJ lit up the dancefloor. Unforgettable!', author: 'Sophie & Antoine', location: 'August wedding • Bastide des Souvenirs', stars: 5 },
];
