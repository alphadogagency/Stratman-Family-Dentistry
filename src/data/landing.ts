// Copy for the Google Ads landing pages, from Jordan's build briefs (email, November 5, 2026).
// Left out on purpose: the $19 specials (no discounts on the new site), any star average,
// walk-in claims, and emergency wording in the hero. Hours, phones and addresses come from site.ts.
import { officeById, type Office } from './site';

export type Review = { name: string; guide?: boolean; text: string };
export type Landing = {
  slug: string;
  office: Office;
  officeKey: string;
  heroImage: { src: string; small?: string; alt: string; width: number; height: number };
  subhead: string;
  metaDescription: string;
  reviews: Review[];
  reviewsUrl: string;
  familyQuote: { text: string; name: string };
  visitQuote?: { text: string; name: string };
  soonBody: string;
  emergencyCard: string;
  alsoOffering: string;
  locationTitle: string;
  nearby: string;
  neighborhoods: string;
  nervousAnswer: string;
  whereAnswer: string;
};

// Real Google reviews supplied with the briefs. Text is verbatim, including original spelling.
const eastReviews: Review[] = [
  { name: 'Susie Burruel', text: 'The staff and dentists at Stratman Family Dentistry are kind and helpful. We came in for an initial exam and they were able to fit in my two children for the exams and cleanings same day. My daughter who is scared of the dentist had a wonderful experience and asked when was her next appointment. They were through and professional. This will be our new family dentistry. 💗' },
  { name: 'Kipp Metzger', guide: true, text: 'Really nice people! Kind and caring. And the costs were so reasonable. Clean and efficient office. This is the place!' },
  { name: 'Ashley', text: 'Holy cannoli I am never going to a different dentist! Dr. Matthew Stratman is incredible. Few minutes to get Numb, wisdom tooth out in less than 30 seconds. No joke. I been to a lot of dentists. Yolanda is a sweetheart! She calmed my anxiety and went out of her way to make sure I was ok. Cannot recommend enough! God bless you guys!' },
  { name: 'Frank FrankB', text: 'Several years ago I had the good fortune to receive a referral to Stratman Family Dentistry. I have since had implants, bridges and other incidental dental work performed by Dr. Stratman. All this work was performed to the highest current standards in Dentistry. Although he is extremely busy most of the time, he has spent the time with me to understand procedures. Furthermore, his staff has been great! Randy and the other folks in the front office have been very courteous and great to work with. I would also like to recognize dental assistant, Yolanda, and hygienist, Jodie. These gals were great and I look forward to seeing them again.' },
];
const northReviews: Review[] = [
  { name: 'Charles Wade', guide: true, text: 'I’ve been going to Stratman for quiet some time, maybe since they opened. My whole family has. They do a good job, follow up, and are very caring. We all need a dentist, this one is great.' },
  { name: 'Patti Gamez', text: 'Dr Stratman and everyone who works in his office are kind and always efficient. I am a very nervous patient and he is gentle and patient' },
  { name: 'John Pickett', text: 'I’ve been a patient here since he opened his practice. I’ve seen his skills with many different procedures and I’m always happy with the results. He’s always kind, honest and devoted to my comfort. His assistants are the best as well. Strongly recommended!' },
  { name: 'Kyoko Staley', text: 'The office has a lot of rooms, spacious and clean. I’ve been client for more than 25 years. Professional dental work and friendly, care about how we feel. I am confident for their good work, thank you.' },
  { name: 'Tara Roman', guide: true, text: 'I definitely recommend Dr. Stratman and his team! I came in with a complex issue involving a cracked implant abutment, and they handled it with incredible precision and care. They explained the risks of inflammation and bone loss clearly and got me on a treatment plan immediately. If you want a dentist who actually understands the mechanics of dental implants, this is the place.' },
];

export const landings: Record<'north' | 'east', Landing> = {
  north: {
    slug: 'ppc-general-north-tucson',
    office: officeById('oracle'),
    officeKey: 'north_tucson',
    heroImage: { src: '/assets/oracle-reception.webp', small: '/assets/landing/oracle-reception-800.webp', alt: 'Waiting room at Stratman Family Dentistry’s North Tucson office on Oracle Road', width: 1199, height: 797 },
    subhead: 'Gentle cleanings and checkups for kids, adults and seniors on Oracle Road. Honest, judgment-free dentistry from a Tucson team families have trusted for 20+ years.',
    metaDescription: 'Trusted family dentist in North Tucson on Oracle Road, accepting new patients. Dental cleanings, checkups and kids’ dentistry. Call (520) 677-2357.',
    reviews: northReviews,
    reviewsUrl: 'https://maps.app.goo.gl/WYPqZJyiWFDteMUh8',
    familyQuote: { text: 'My whole family has. They do a good job, follow up, and are very caring.', name: 'Charles Wade' },
    visitQuote: { text: 'I am a very nervous patient and he is gentle and patient', name: 'Patti Gamez' },
    soonBody: 'Tooth pain, swelling or a broken tooth? Call our North Tucson dental office on Oracle Road. Same-day emergency appointments are offered whenever possible.',
    emergencyCard: 'Tooth pain, swelling or a broken tooth? Call the office to ask about a same-day emergency appointment.',
    alsoOffering: 'Also offering crowns, bridges, root canals, extractions, bone grafting, dental implants, dentures, Invisalign, veneers and whitening.',
    locationTitle: 'Conveniently Located Dentist Office On Oracle Road In North Tucson',
    nearby: 'On the Oracle Road corridor in North Tucson.',
    neighborhoods: 'Proudly serving Casas Adobes, Flowing Wells, Amphitheater, the Oracle Road corridor and families across the entire Tucson area.',
    nervousAnswer: 'Yes. Our office is low-pressure and judgment-free, and we offer nitrous oxide (laughing gas) and oral conscious sedation to help you relax.',
    whereAnswer: '5577 N Oracle Rd, Tucson, AZ 85704, on the Oracle Road corridor, convenient to Casas Adobes, Flowing Wells and Amphitheater.',
  },
  east: {
    slug: 'ppc-general-east-tucson',
    office: officeById('wilmot'),
    officeKey: 'east_tucson',
    heroImage: { src: '/assets/landing/wilmot-waiting-room.webp', alt: 'Waiting room at Stratman Family Dentistry’s East Tucson office', width: 600, height: 450 },
    subhead: 'Gentle cleanings and checkups for kids, adults and seniors. Honest, judgment-free dentistry from a Tucson team families have trusted for 20+ years.',
    metaDescription: 'Trusted family dentist in East Tucson accepting new patients. Dental cleanings, checkups and kids’ dentistry. Call (520) 727-6766.',
    reviews: eastReviews,
    reviewsUrl: 'https://maps.app.goo.gl/NDKtZZvBdXiL9HBa9',
    familyQuote: { text: 'My daughter who is scared of the dentist had a wonderful experience and asked when was her next appointment.', name: 'Susie Burruel' },
    soonBody: 'Toothache, chipped tooth or lost filling? Call our East Tucson dental office. Same-day emergency appointments are offered whenever possible.',
    emergencyCard: 'Toothache, broken tooth or lost crown? Call the office to ask about a same-day emergency appointment.',
    alsoOffering: 'Also offering crowns, bridges, root canals, extractions, dental implants, dentures, Invisalign, veneers and whitening.',
    locationTitle: 'Conveniently Located Dentist Office In East Tucson',
    nearby: 'Near N Wilmot Rd and E 5th St, minutes from Park Place Mall and Davis-Monthan AFB.',
    neighborhoods: 'Proudly serving Eastside, Broadway Pantano East, Terra Del Sol, Davis-Monthan and families across the entire Tucson area.',
    nervousAnswer: 'Yes. Our office is low-pressure and judgment-free, and we offer nitrous oxide (laughing gas) to help you relax.',
    whereAnswer: '801 N Wilmot Rd, Suite D-1, Tucson, AZ 85711, near N Wilmot Rd and E 5th St, close to Park Place Mall and Davis-Monthan AFB.',
  },
};

// Optional headline match for the ad keyword (?kw=...). Whitelist only; the default is in the HTML.
export const headlines: Record<string, [string, string]> = {
  family: ['Your Family Dentist Near You', 'In Tucson, AZ'],
  kids: ['A Gentle Dentist For Kids And Parents', 'In Tucson, AZ'],
  cleaning: ['Gentle Dental Cleanings In Tucson, AZ', 'New Patients Welcome'],
  newpatients: ['Tucson, AZ Dentist', 'Accepting New Patients'],
  general: ['Experienced General Dentist', 'In Tucson, AZ'],
};

export const values = [
  { title: 'Prompt, Personalized Care', text: 'Appointments that fit your schedule and a team that takes time to listen.' },
  { title: 'Honest, Judgment-Free Dentistry', text: 'Clear options and straight answers. No pressure and no lectures, just the care you actually need.' },
  { title: 'A Gentle, Comfortable Experience', text: 'Modern digital technology, laughing gas for nervous patients, and blankets, pillows and TV in the treatment rooms.' },
];

export const family = {
  body: 'Looking for a kids’ dentist near you who’s also great with grown-ups? At Stratman Family Dentistry, children, teens, parents and grandparents can all see the same caring team. We offer pediatric dental exams, children’s cleanings, fluoride treatments, sealants and space maintainers in a relaxed, judgment-free office, and we make it easy to book back-to-back family appointments.',
  bullets: ['Pediatric dental exams and children’s cleanings', 'Fluoride treatments and dental sealants', 'Gentle care for anxious kids and adults', 'Back-to-back family appointments'],
};

export const doctors = [
  { name: 'Dr. Matthew Stratman', image: '/assets/landing/dr-matthew-stratman.webp', text: 'A University of Arizona graduate, Dr. Stratman knows most people don’t look forward to the dentist, so he’s built a low-pressure, judgment-free office where patients of all ages feel at home. Fun fact: he’s a huge U of A sports fan and has rescued over 190 cats.' },
  { name: 'Dr. Saghar Kadir', image: '/assets/landing/dr-saghar-kadir.webp', text: 'A Virginia Tech graduate with a master’s in biomedical sciences, Dr. Kadir earned his dental degree at Tufts University in Boston. He is a strong advocate of our no-judgment approach and makes every patient feel comfortable.' },
];

export const steps = [
  { title: 'Call Us', text: 'A friendly team member finds a time that works for you and checks your insurance.' },
  { title: 'Get Comfortable', text: 'Relax in a spacious, clean office with blankets, pillows and TV.' },
  { title: 'Exam, X-Rays And A Clear Plan', text: 'Your dentist explains everything honestly, with no pressure.' },
];

export const services = (l: Landing) => [
  { title: 'Dental Cleanings & Exams', text: 'Thorough, gentle cleanings and checkups every six months to keep your smile healthy.' },
  { title: 'Kids’ Dentistry', text: 'Friendly children’s exams, cleanings, fluoride and sealants that help kids love the dentist.' },
  { title: 'Digital X-Rays', text: 'Fast, low-radiation imaging for an accurate diagnosis.' },
  { title: 'Tooth-Colored Fillings', text: 'Natural-looking repairs for cavities, done quickly and comfortably.' },
  { title: 'Gum Disease Treatment', text: 'Scaling, root planing and periodontal care to protect your gums and bone.' },
  { title: 'Emergency Dental Care', text: l.emergencyCard },
];

export const faqs = (l: Landing) => [
  { q: 'Are You Accepting New Patients?', a: `Yes! We’re welcoming new patients of all ages at our ${l.office.area} office. Call ${l.office.phone} to book.` },
  { q: 'Do You See Kids?', a: 'Absolutely. We’re a family dentist, providing pediatric dental exams, children’s cleanings, fluoride and sealants. Many families book back-to-back appointments.' },
  { q: 'Can I Get A Same-Day Appointment?', a: `We offer same-day emergency appointments whenever possible. Call ${l.office.phone} and we’ll work to see you quickly.` },
  { q: 'Do You Accept My Dental Insurance?', a: 'We accept most dental insurance plans. We do not accept Medicaid, Medicare or HMO plans. Call and we’ll verify your benefits.' },
  { q: 'How Often Should I Get A Dental Cleaning?', a: 'Most people should have a cleaning every six months. Some patients need more frequent visits, which your dentist will recommend.' },
  { q: 'I’m Nervous About The Dentist. Can You Help?', a: l.nervousAnswer },
  { q: `Where Is Your ${l.office.area} Office?`, a: l.whereAnswer },
];
