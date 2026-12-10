// Copy for the emergency / same-day Google Ads landing page (North Tucson, Oracle Rd).
// Ad group keywords: emergency dentist (near me / tucson), emergency dental care, urgent dental care,
// same day dentist / dental appointment, emergency tooth extraction, emergency toothache,
// broken tooth dentist, dentist open today, dentist open saturday.
// Left out on purpose: 24/7, walk-in and weekend-hours claims (the office is closed weekends),
// any star average, and pricing. Same-day wording follows the site: "whenever possible".
import { officeById } from './site';
import type { Review } from './landing';

export const office = officeById('oracle');
export const slug = 'ppc-emergency-north-tucson';
export const officeKey = 'north_tucson_emergency';
export const reviewsUrl = 'https://maps.app.goo.gl/WYPqZJyiWFDteMUh8';

export const metaTitle = 'Emergency Dentist In Tucson, AZ | Same-Day Dental Care | Stratman Family Dentistry';
export const metaDescription = 'Emergency dentist in North Tucson on Oracle Rd. Same-day appointments for toothaches, broken teeth and tooth extractions whenever possible. Call (520) 677-2357.';

// Optional headline match for the ad keyword (?kw=...). Whitelist only; the default is in the HTML.
export const headlines: Record<string, [string, string]> = {
  nearme: ['Emergency Dentist Near You', 'In North Tucson'],
  urgent: ['Urgent Dental Care In Tucson', 'Same-Day Appointments'],
  sameday: ['Same-Day Dentist In Tucson', 'Call To Be Seen Today'],
  toothache: ['Toothache Relief In Tucson', 'Same-Day Appointments'],
  extraction: ['Emergency Tooth Extraction', 'In Tucson, AZ'],
  broken: ['Broken Tooth Dentist In Tucson', 'Same-Day Repairs'],
  today: ['Dentist Open Today In Tucson', 'Same-Day Appointments'],
};

// Real Google reviews. Text is verbatim, including original spelling.
export const reviews: Review[] = [
  { name: 'Kathryn Arizmendi', text: 'I had a dental emergency and had to have a tooth extracted. I called this office and got in right away. The entire staff were very kind and supportive. The dentist was amazing! She explained the procedure thoroughly and helped to alleviate my fears about the extraction. The extraction itself was painless. They also explained upfront about how much everything would cost. This is definitely an A+ dental practice. They really care!' },
  { name: 'Chase H.', text: 'Just came from getting a tooth pulled, obviously not something you’re excited to do but the staff here are the kindest group of people it makes the situation so much easier. I was in a grip of pain and they got me in quick to have the extraction done, they did a great job. I’ve been using stratman for well over a decade and they have always taken great care of me, would always recommend to anybody!' },
  { name: 'Maryalice Serna', text: 'Stratman Family Dentistry is a wonderful office to have any dental work done. Dr Stratman is an amazing caring dentist 🦷 who does all procedures expertly and pain free! He explains all procedures to you as he’s doing them. He always makes sure you are not having any discomfort while he’s working on you. His office staff is very kind & friendly. They make you feel comfortable the minute you walk in the door. I have been seeing Dr Stratman for years & so are my family members. I highly recommend him & this office! Definitely a quality office! 5 star ⭐ rating. And more if I could! Sincerely Mary Serna 😊' },
  { name: 'Tara Roman', guide: true, text: 'I definitely recommend Dr. Stratman and his team! I came in with a complex issue involving a cracked implant abutment, and they handled it with incredible precision and care. They explained the risks of inflammation and bone loss clearly and got me on a treatment plan immediately. If you want a dentist who actually understands the mechanics of dental implants, this is the place.' },
  { name: 'Patti Gamez', text: 'Dr Stratman and everyone who works in his office are kind and always efficient. I am a very nervous patient and he is gentle and patient' },
];

export const emergencies = [
  { title: 'Severe Toothache', text: 'Throbbing or constant tooth pain, pain when biting, or sensitivity that won’t go away.', cta: 'Call About A Toothache' },
  { title: 'Broken, Chipped Or Cracked Tooth', text: 'A tooth that broke on something hard, a sharp edge or a crack that hurts when you chew.', cta: 'Call About A Broken Tooth' },
  { title: 'Emergency Tooth Extraction', text: 'A badly damaged or infected tooth that needs to come out, done gently with numbing and comfort options.', cta: 'Call About An Extraction' },
  { title: 'Swelling Or Abscess', text: 'A swollen face or gums, a bump on the gum, or a bad taste that could mean infection.', cta: 'Call About Swelling' },
  { title: 'Lost Filling Or Crown', text: 'A filling or crown that fell out and left the tooth exposed or sensitive.', cta: 'Call About A Lost Crown' },
  { title: 'Knocked-Out Tooth', text: 'Keep the tooth moist in milk or saliva, hold it by the top, not the root, and call right away.', cta: 'Call About A Knocked-Out Tooth' },
];

export const steps = [
  { title: 'Call The Office', text: 'Tell our front desk what’s going on. We’ll find the soonest time to see you, often the same day.' },
  { title: 'Get Seen And Get Relief', text: 'Your dentist examines the tooth, takes digital X-rays and gets you out of pain first.' },
  { title: 'A Clear Plan, Upfront Costs', text: 'You’ll know your options and what everything costs before treatment starts. No surprises.' },
];

export const comfort = [
  'Gentle numbing before any treatment',
  'Nitrous oxide (laughing gas) and oral conscious sedation',
  'Blankets, pillows and TV in the treatment rooms',
  'Honest, judgment-free care, even if it’s been a while',
];

export const doctor = { name: 'Dr. Matthew Stratman', image: '/assets/landing/dr-matthew-stratman.webp', text: 'A University of Arizona graduate, Dr. Stratman has cared for Tucson patients for more than 20 years, from routine checkups to emergency extractions and dental implants. His low-pressure, judgment-free office is built for people who don’t love the dentist, especially when they’re hurting.' };

export const neighborhoods = 'Proudly serving all of Greater Tucson, including Casas Adobes, Oro Valley, Marana, Catalina Foothills, Flowing Wells, Amphitheater and the Oracle Road corridor.';

const hoursText = office.hours.map(h => `${h.days} ${h.time}`).join(', ');

export const faqs = [
  { q: 'Can I Get A Same-Day Emergency Dental Appointment?', a: `Yes, we offer same-day emergency appointments whenever possible. Call ${office.phone} as early in the day as you can and our team will work to see you quickly.` },
  { q: 'What Counts As A Dental Emergency?', a: 'Severe tooth pain, a broken or cracked tooth, swelling or signs of infection, a knocked-out tooth, a lost filling or crown, and bleeding that won’t stop are all reasons to call right away.' },
  { q: 'Do You Do Emergency Tooth Extractions?', a: 'Yes. When a tooth can’t be saved, we can often remove it the same day. We numb the area thoroughly and offer laughing gas and oral sedation to keep you comfortable.' },
  { q: 'Do I Need To Be An Existing Patient?', a: `No. New patients with dental emergencies are welcome. Just call ${office.phone} and tell us what’s happening.` },
  { q: 'Is Your Office Open Today? Are You Open On Saturday?', a: `Our North Tucson office is open ${hoursText}. We are closed on Saturday and Sunday. If you’re in pain on a weekend, call first thing Monday morning and we’ll work to see you that day.` },
  { q: 'Do You Accept My Dental Insurance?', a: 'We accept most dental insurance plans and offer financing through CareCredit and Sunbit. We do not accept Medicaid, Medicare or HMO plans. Call and we’ll check your benefits.' },
  { q: 'When Should I Go To The ER Instead?', a: 'If swelling is affecting your breathing or swallowing, you have a high fever with facial swelling, or you have a jaw injury or bleeding you can’t control, call 911 or go to the nearest emergency room.' },
];
