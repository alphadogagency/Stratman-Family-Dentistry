// Single source for practice facts, navigation and outbound destinations.
// Phone numbers are PROVISIONAL (current-site CallRail numbers). Change them here
// only; every page, tel: link and schema block reads from this file.

export const site = {
  name: 'Stratman Family Dentistry',
  url: 'https://www.mydentisttucson.com',
  email: 'office@mydentisttucson.com',
  payUrl: 'https://www.patientsreach.com/payment/portal/stratmanfamilydentistry/sign_in/',
  // Jotform (HIPAA) contact form. Notifications are set in Jotform, not here.
  contactForm: 'https://hipaa.jotform.com/263405356850054',
  formsPdf: '/wp-content/uploads/2025/05/np-forms.pdf',
  facebook: 'https://www.facebook.com/pg/stratmanfamilydentistry/',
  // Google Tag Manager container from Jordan (email, November 5, 2026). Tags are managed in GTM.
  gtmId: 'GTM-THFLHMVH',
};

export type Office = {
  id: 'oracle' | 'wilmot';
  name: string;
  area: string;
  fullName: string;
  path: string;
  address: string;
  city: string;
  region: string;
  postalCode: string;
  phone: string;
  tel: string;
  map: string;
  embed: string;
  geo: { lat: number; lng: number };
  hours: { days: string; time: string; schema: string[]; opens: string; closes: string }[];
};

// Oracle is always first.
export const offices: Office[] = [
  {
    id: 'oracle',
    name: 'Oracle',
    area: 'North Tucson',
    fullName: 'Stratman Family Dentistry – North Tucson',
    path: '/locations/north-tucson-dental-office/',
    address: '5577 N Oracle Rd',
    city: 'Tucson',
    region: 'AZ',
    postalCode: '85704',
    phone: '(520) 677-2357',
    tel: '+15206772357',
    map: 'https://maps.app.goo.gl/PE8eFegqS3zSMwiK7',
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3372.1665117957114!2d-110.98178592449369!3d32.307379973863476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86d673a62b62e393%3A0xfbba5e95a15bcbbe!2sStratman%20Family%20Dentistry%20-%20Dental%20Clinic%20in%20Tucson!5e0!3m2!1sen!2sus',
    geo: { lat: 32.30738, lng: -110.981786 },
    // Oracle hours per Ashley Hubers, December 9.
    hours: [
      { days: 'Monday – Thursday', time: '7:00 AM – 4:00 PM', schema: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '07:00', closes: '16:00' },
      { days: 'Friday', time: '8:00 AM – 12:00 PM', schema: ['Friday'], opens: '08:00', closes: '12:00' },
    ],
  },
  {
    id: 'wilmot',
    name: 'Wilmot',
    area: 'East Tucson',
    fullName: 'Stratman Family Dentistry – East Tucson',
    path: '/locations/east-tucson-dental-office/',
    address: '801 N Wilmot Rd, Suite D-1',
    city: 'Tucson',
    region: 'AZ',
    postalCode: '85711',
    phone: '(520) 727-6766',
    tel: '+15207276766',
    map: 'https://maps.app.goo.gl/NDKtZZvBdXiL9HBa9',
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3374.9869448101485!2d-110.85838799999999!3d32.231518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86d66fa62a30eb67%3A0x1ec789fd9e10f6bd!2sStratman%20Family%20Dentistry%20-%20Dental%20Clinic%20East%20Tucson!5e0!3m2!1sen!2sus',
    geo: { lat: 32.231518, lng: -110.858388 },
    hours: [
      { days: 'Monday – Thursday', time: '8:00 AM – 4:00 PM', schema: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '16:00' },
      { days: 'Friday', time: '8:00 AM – 3:00 PM', schema: ['Friday'], opens: '08:00', closes: '15:00' },
    ],
  },
];

export const officeById = (id: string) => offices.find(o => o.id === id)!;

// Service menu, mirroring the current site's hierarchy. Paths are unchanged.
const s = (title: string, slug: string) => ({ title, path: `/services/${slug}/` });
export const serviceGroups = [
  {
    ...s('General Dentistry', 'tucson-general-dentistry'),
    items: [
      s('Dental Cleaning And Exams', 'tucson-dental-cleaning-and-exams'),
      s('Dental Examinations And Consultations', 'tucson-dental-examinations-and-consultations'),
      s('Tooth Fillings', 'tucson-tooth-fillings'),
      s('Children Dental Cleanings', 'tucson-children-dental-cleanings'),
      s('Pediatric Dental Exams', 'tucson-pediatric-dental-exams'),
      s('Dental Sealants', 'tucson-dental-sealants'),
      s('Fluoride Treatments', 'tucson-fluoride-treatments-for-children'),
      s('Space Maintainers', 'tucson-space-maintainers'),
      s('Digital X-Rays', 'tucson-digital-x-rays'),
      s('Oral Cancer Screening', 'tucson-oral-cancer-screening'),
      s('Periodontal Gum Disease Treatment', 'tucson-periodontal-gum-disease-treatment'),
      s('Scaling And Root Planing', 'tucson-scaling-and-root-planing'),
      s('Bone Grafting', 'tucson-bone-grafting'),
      s('Wisdom Teeth Removal', 'tucson-wisdom-teeth-removal'),
    ],
  },
  {
    ...s('Restorative Dentistry', 'tucson-restorative-dentistry'),
    items: [
      s('Dental Implants', 'tucson-dental-implants'),
      s('Dental Implant Surgery', 'tucson-dental-implant-surgery'),
      s('Dental Implants And Restorations', 'tucson-dental-implants-and-restorations'),
      s('Dentures', 'tucson-dentures'),
      s('Root Canal Therapy', 'tucson-root-canal-therapy'),
      s('Root Canal Treatment', 'tucson-root-canal-treatment'),
      s('Orthodontic Consultations', 'tucson-orthodontic-consultations'),
      s('Orthodontic Evaluations For Adults', 'tucson-orthodontic-evaluations-for-adults'),
      s('Orthodontic Evaluations For Children And Teens', 'tucson-orthodontic-evaluations-for-children-and-teens'),
      s('Retainers', 'tucson-retainers'),
    ],
  },
  {
    ...s('Cosmetic Dentistry', 'tucson-cosmetic-dentistry'),
    items: [
      s('Dental Crowns', 'tucson-dental-crowns'),
      s('Dental Bridges', 'tucson-dental-bridges'),
      s('Dental Veneers', 'tucson-dental-veneers'),
      s('Cosmetic Tooth Bonding', 'tucson-cosmetic-tooth-bonding'),
      s('Teeth Whitening', 'tucson-teeth-whitening'),
      s('Invisalign', 'tucson-invisalign'),
      s('Gum Contouring', 'tucson-gum-contouring'),
    ],
  },
  {
    title: 'More Care',
    path: '/services/',
    items: [
      s('Sedation Dentistry', 'tucson-sedation-dentistry'),
      s('Tooth Extractions', 'tucson-tooth-extractions'),
      s('Emergency Dentistry', 'tucson-emergency-dentistry'),
    ],
  },
];

export const implantsPath = '/services/tucson-dental-implants/';

export const nav = [
  {
    title: 'Our Practice',
    links: [
      { title: 'About', path: '/about/' },
      { title: 'Meet Our Team', path: '/about/meet-our-team/' },
      { title: 'Technology', path: '/technology/' },
      { title: 'Blog', path: '/blog/' },
    ],
  },
  { title: 'Dental Care', mega: true },
  { title: 'Dental Implants', path: implantsPath },
  {
    title: 'Locations',
    links: offices.map(o => ({ title: `${o.name} · ${o.area}`, path: o.path })),
  },
  {
    title: 'Patients',
    links: [
      { title: 'Patient Forms', path: '/patient-forms/' },
      { title: 'Financing', path: '/financing/' },
      { title: 'CareCredit', path: '/carecredit-financing/' },
      { title: 'Sunbit', path: '/sunbit-financing/' },
      { title: 'Pay Now', path: site.payUrl, external: true },
    ],
  },
  { title: 'Contact', path: '/contact/' },
] as const;
