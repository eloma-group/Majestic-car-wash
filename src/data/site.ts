/* ===== SITE LINKS — replace with Majestic1 Carwash's real details ===== */
export const LINKS = {
  whatsappNumber: '61400000000', // WhatsApp Business number, country code + number, no spaces or +
  whatsappMessage: "Hi Majestic1 Carwash, I'd like to book a car wash.",
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
  tiktok: 'https://www.tiktok.com/',
  youtube: 'https://www.youtube.com/',
  x: 'https://x.com/',
  google: 'https://www.google.com/maps', // Google Business Profile
  googleReviews: 'https://www.google.com/maps',
  googleWrite: 'https://www.google.com/maps',
  trustpilot: 'https://www.trustpilot.com/',
  trustpilotWrite: 'https://www.trustpilot.com/',
  whatsapp: '',
};
LINKS.whatsapp = 'https://wa.me/' + LINKS.whatsappNumber + '?text=' + encodeURIComponent(LINKS.whatsappMessage);

export const waLink = (text: string) => 'https://wa.me/' + LINKS.whatsappNumber + '?text=' + encodeURIComponent(text);

const O = '/assets/orig/';
export const IMGS = {
  p_bmw: O + 'p_bmw.jpg',
  p_foam: O + 'p_foam.jpg',
  p_hand: O + 'p_hand.jpg',
  p_interior: O + 'p_interior.jpg',
  p_rinse: O + 'p_rinse.jpg',
  p_steam: O + 'p_steam.jpg',
  p_wheelwash: O + 'p_wheelwash.jpg',
  logo: O + 'logo.png',
  craigieburnSign: O + 'craigieburn-sign.jpg',
  craigieburnStore: O + 'craigieburn-store.jpg',
  engineBefore: O + 'engine-before.jpg',
  engineAfter: O + 'engine-after.jpg',
};

export const VIDEOS: Record<string, { src: string; poster: string }> = {
  foam: { src: O + 'foam.mp4', poster: O + 'poster-foam.jpg' },
  wheels: { src: O + 'wheels.mp4', poster: O + 'poster-wheels.jpg' },
  enginefoam: { src: O + 'enginefoam.mp4', poster: O + 'poster-enginefoam.jpg' },
  engineclean: { src: O + 'engineclean.mp4', poster: O + 'poster-engineclean.jpg' },
};

/** Sidebar menu: each tab has its own page. `sec` is the matching section id on the homepage (for scroll-spy). */
export const NAV: { label: string; to: string; sec: string }[] = [
  { label: 'Home', to: '/', sec: 'top' },
  { label: 'About', to: '/about', sec: 'about' },
  { label: 'Packages', to: '/packages', sec: 'packages' },
  { label: 'Prices', to: '/prices', sec: 'prices' },
  { label: 'Compare', to: '/compare', sec: 'compare' },
  { label: 'Ceramic', to: '/ceramic', sec: 'ceramic' },
  { label: 'Reviews', to: '/reviews', sec: 'reviews' },
  { label: 'Our work', to: '/our-work', sec: 'gallery' },
  { label: 'Locations', to: '/locations', sec: 'locations' },
  { label: 'Blog', to: '/blog', sec: 'blog' },
  { label: 'FAQ', to: '/faq', sec: 'faq' },
];

// ===== LOCATIONS =====
export interface Loc {
  name: string;
  state: 'NSW' | 'QLD' | 'VIC';
  phone: string;
  isNew: boolean;
  address: string;
  note: string;
  lat: number;
  lng: number;
}
const loc = (name: string, state: Loc['state'], phone: string, isNew: number, address: string, note: string, lat: number, lng: number): Loc => ({ name, state, phone, isNew: !!isNew, address, note, lat, lng });
export const LOCATIONS: Loc[] = [
  loc('Craigieburn', 'VIC', '0480 002 839', 1, '', '', -37.599, 144.942),
  loc('Salamander Bay', 'NSW', '02 4062 7403', 0, '2 Town Centre Cct, Salamander Bay NSW 2317', '', -32.723, 152.077),
  loc('Greenhills', 'NSW', '02 4062 7401', 0, 'Padsite 5, 1 Molly Morgan Dr, East Maitland NSW 2323', 'Rooftop & ground carparks', -32.748, 151.585),
  loc('Forster', 'NSW', '02 5502 6001', 0, 'Stockland Forster (next to Bunnings), 3-17 Breese Pde, Forster NSW 2428', '', -32.185, 152.514),
  loc('Orange', 'NSW', '02 5341 0000', 0, '190 Anson St, Orange NSW 2800', '', -33.284, 149.101),
  loc('Dubbo', 'NSW', '02 5809 8171', 0, '177 Macquarie St (entry via Bultje St), Dubbo NSW 2830', '', -32.247, 148.604),
  loc('Goulburn Square', 'NSW', '02 3815 3000', 0, '217 Auburn St, Goulburn NSW 2580', '', -34.754, 149.719),
  loc('Bundaberg', 'QLD', '07 4351 1005', 0, 'Shop 425/119 Takalvan St, Avoca QLD 4670', '', -24.881, 152.329),
  loc('Hervey Bay', 'QLD', '07 4141 3006', 0, '6 Central Ave, Pialba QLD 4655', '', -25.288, 152.841),
  loc('Carseldine', 'QLD', '07 3610 0004', 0, '', '', -27.348, 153.019),
];
export const telHref = (phone: string) => 'tel:+61' + phone.replace(/\s/g, '').slice(1);
export const locHours = (l: Loc) => (l.isNew ? 'New store · call for details' : l.name === 'Greenhills' ? 'Daily 8–5 · Thu to 7pm' : 'Daily 8am – 5pm');
export const locAddr = (l: Loc) => (l.address ? l.address + (l.note ? ' · ' + l.note : '') : l.isNew ? 'Craigieburn, VIC · address coming soon' : 'Call for directions');
export const mapHref = (l: Loc) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Majestic1 Carwash ' + l.address)}`;

// ===== CRAIGIEBURN (VIC) PRICE BOARD =====
export interface VicService {
  id: string;
  n: string;
  tag?: string;
  ps: number[] | null;
  gtq?: number;
  d: string;
  m: number;
  inc: string[];
}
export interface VicGroup { g: string; items: VicService[] }
export const VIC: VicGroup[] = [
  { g: 'Wash & shine', items: [
    { id: 'v_express', n: 'Express Wash', ps: [35, 45, 55], d: '20–30 min', m: 30, inc: ['High-pressure rinse', 'Shampoo wash', 'Exterior windows cleaned', 'Wheel wash', 'Apply tyre shine'] },
    { id: 'v_top', n: 'Top Seller Wash', tag: 'Most popular', ps: [75, 85, 95], d: '30–45 min', m: 45, inc: ['Express wash', 'Vacuum interior mats & carpet', 'Vacuum seats & boot', 'Clean door & boot jambs', 'Interior windows & mirrors cleaned', 'Dashboard & console wipe only'] },
    { id: 'v_polish', n: 'Hand Polish', ps: [130, 145, 165], d: 'About 1.5 hrs', m: 90, inc: ['Hybrid liquid polish', 'Clay bar treatment', 'Remove contaminants, tar & bugs', 'Apply tyre shine', 'Protective hand-applied finish'] }] },
  { g: 'The ultimate premium detail', items: [
    { id: 'v_mini', n: 'Mini Detail', ps: [149, 159, 169], d: 'About 1 hr', m: 60, inc: ['Top Seller Wash + foam wash', 'Protective spray wax sealant', 'Condition dashboard & door trims', 'Deep clean mats only'] },
    { id: 'v_interior', n: 'Interior Detail', ps: [239, 269, 299], d: 'About 2 hrs', m: 120, inc: ['Clean & condition leather seats', 'Carpet extraction & fabric seat shampoo', 'Clean & condition dashboard & internal trims', 'Console & door surfaces detailed'] },
    { id: 'v_showroom', n: 'Showroom Detail', tag: 'Best value', ps: [350, 400, 450], d: '3+ hrs', m: 180, inc: ['Top Seller Wash + foam wash', 'Hybrid liquid polish & clay bar treatment', 'Full interior detail', 'Wheel detailing included', 'Condition exterior trims'] }] },
  { g: 'Protect', items: [
    { id: 'v_paint', n: 'Paint Protection', ps: [329, 359, 399], d: 'About 3 hrs', m: 180, inc: ['Clay bar treatment', 'Scratch & swirl mark reduction', 'Spot buffing (as required)', 'Hybrid compound polish', 'Alloy wheel detailing'] },
    { id: 'v_ceramic', n: 'Ceramic Coating', ps: null, gtq: 1, d: 'Full day · by quote', m: 240, inc: ['Foam wash, decontamination & clay bar', 'Machine polishing & paint correction', 'Panel prep wipe (IPA)', '9H ceramic coating on paint & wheels', 'Long-lasting gloss & hydrophobic shield', 'Up to 5 years of protection'] }] },
];
export const VIC_UPG: [string, number | null][] = [['Headlight restoration', 60], ['Machine cut & polish', 199], ['Clay bar treatment', 59], ['Seat or mat deep clean (each)', 40], ['Leather conditioning', 75], ['Hand wax & clay bar', 55], ['Wheel detail (each)', 25], ['Mud removal (heavy soiling)', null], ['Sand extraction / pet hair removal', null]];

// ===== NSW & QLD SERVICES (booking) =====
export interface StdService { id: string; n: string; g: string; p: number; k?: number; d: string; m: number }
export const SV: StdService[] = [
  { id: 'express', n: 'Express', g: 'Wash', p: 35, k: 1, d: '20–30 min', m: 30 },
  { id: 'signature', n: 'Signature', g: 'Wash', p: 55, k: 1, d: '20–30 min', m: 30 },
  { id: 'top', n: 'Top Seller', g: 'Wash', p: 70, k: 1, d: '30–45 min', m: 45 },
  { id: 'mini', n: 'Mini Detail', g: 'Detail', p: 150, k: 1, d: 'About 1 hr', m: 60 },
  { id: 'polish', n: 'Perfect Polish', g: 'Detail', p: 130, d: 'About 1.5 hrs', m: 90 },
  { id: 'interior', n: 'Interior Detail', g: 'Detail', p: 250, d: 'About 2 hrs', m: 120 },
  { id: 'paint', n: 'Paint Restoring', g: 'Detail', p: 300, d: 'About 3 hrs', m: 180 },
  { id: 'deluxe', n: 'Detail Deluxe', g: 'Detail', p: 320, d: 'About 3 hrs', m: 180 },
  { id: 'showroom', n: 'Showroom', g: 'Detail', p: 450, d: '3+ hrs', m: 180 },
];
export type BookVicService = VicService & { g: string };
export const SVV: BookVicService[] = VIC.flatMap(g => g.items.map(s => ({ ...s, g: g.g.split(' ').pop() === 'shine' ? 'Wash' : g.g === 'Protect' ? 'Protect' : 'Detail' })));
export type AnyService = StdService | BookVicService;
export const isVicSvc = (s: AnyService): s is BookVicService => (s as BookVicService).ps !== undefined;

// NSW & QLD price list (homepage menu)
export interface MenuItem { n: string; tag?: string; base?: number; price: string; d: string }
export const STD_MENU: { g: string; items: MenuItem[] }[] = [
  { g: 'Hand washes', items: [
    { n: 'Express', base: 35, price: '$35', d: 'Hand wash, wheels cleaned, chamois dry' },
    { n: 'Signature', base: 55, price: '$55', d: 'Express + full vacuum, windows, tyre shine' },
    { n: 'Top Seller', tag: 'Popular', base: 70, price: '$70', d: 'Signature + bug, sand & mud removal, door jambs, wax' },
    { n: 'Mini Detail', base: 150, price: '$150', d: 'Signature + spray polish, interior dressing' }] },
  { g: 'Polish & detailing', items: [
    { n: 'Perfect Polish', price: '$130', d: 'Top Seller + clay treatment, tar removal, hand polish' },
    { n: 'Interior Detail', price: '$250', d: 'Steam-cleaned seats, mats & carpets, stain removal, leather conditioning' },
    { n: 'Paint Restoring', price: '$300', d: 'Top Seller + scratch removal, machine polish' },
    { n: 'Detail Deluxe', price: '$320', d: 'Perfect hand polish, interior detail, wheel polish' },
    { n: 'Showroom', tag: 'The works', price: '$450', d: 'Paint restoring, detail deluxe, engine clean' }] },
];

export const VEHICLES = [
  { label: 'Sedan', add: 0, name: 'Sedan / Hatch' },
  { label: 'SUV', add: 10, name: 'SUV / Wagon' },
  { label: '4WD / 7-Seater', add: 20, name: '4WD / 7-Seater' },
];

export const REVIEWS = [
  { q: 'I was really impressed with this car wash.', who: 'Renu Pandey', av: 'RP' },
  { q: 'Definitely the best wash I’ve had in a long time.', who: 'Jackson Owen', av: 'JO' },
  { q: 'Amazing service always willing to make space for our car even when they are busy.', who: 'Tammy Fouche', av: 'TF' },
  { q: 'Majestic Car Wash delivers every time.', who: 'Puneet Kumar', av: 'PK' },
  { q: 'Their customer service and attention to detail is second to none.', who: 'Sumit Malhotra', av: 'SM' },
];

export const FAQS: [string, string][] = [
  ['What services do you offer?', 'Exterior and interior hand washes, full detailing, hand waxing and polishing, vacuuming and shampooing, engine cleaning, paint protection, and ceramic coating at select locations.'],
  ['Do I need to book?', 'Walk-ins are welcome for washes. For detailing and specialty services we recommend booking ahead so we can set aside the time.'],
  ['How long will it take?', 'A standard wash takes about 20–30 minutes. Detailing takes between 1 and 3 hours depending on the package and vehicle.'],
  ['What vehicles do you wash?', 'Most vehicles, including sedans, hatches, SUVs, wagons, 4WDs, 7-seaters, trucks and vans. For oversized vehicles, please call your location first to check size limits or any extra charges.'],
  ['Do you offer ceramic coating?', 'Yes. Majestic1 Carwash is a registered Gtechniq partner and our ceramic coatings are applied by Gtechniq-accredited technicians, with up to 5 years of protection. Available at select locations, including Craigieburn. Ask our team for a quote.'],
  ['Is it eco-friendly?', 'We use water-saving technology and biodegradable cleaners across our sites.'],
  ['Do you have memberships or loyalty rewards?', 'Yes. We offer monthly plans for unlimited washes, plus loyalty punch cards and discounts for frequent customers. Ask our team at any location.'],
  ['What if I’m not happy with my wash?', 'Every service is backed by our 100% Happiness Guarantee. If you’re not completely satisfied, let us know before you leave and we’ll make it right.'],
];

export type ImgKey = keyof typeof IMGS;
export interface HomeBlogCard { href: string; img: ImgKey; cat: string; title: string }
export const HOME_BLOG: HomeBlogCard[] = [
  { href: 'https://www.majestic1carwash.com/car-wash-near-me/', img: 'p_foam', cat: 'Guide', title: 'Car Wash Near Me: The Complete Guide to Finding the Best Wash for Your Car' },
  { href: 'https://www.majestic1carwash.com/what-does-a-full-car-detail-actually-include/', img: 'p_interior', cat: 'Detailing', title: 'What Does a Full Car Detail Actually Include?' },
  { href: 'https://www.majestic1carwash.com/how-to-remove-scratches-from-car-paint-without-making-it-worse/', img: 'p_hand', cat: 'Paint care', title: 'How to Remove Scratches from Car Paint (Without Making It Worse)' },
  { href: 'https://www.majestic1carwash.com/paint-restoration-services-in-australia/', img: 'p_bmw', cat: 'Paint care', title: 'Paint Restoration Services: The Complete Guide' },
  { href: 'https://www.majestic1carwash.com/autumn-car-care-dealing-with-leaves-sap-and-falling-debris/', img: 'p_rinse', cat: 'Seasonal', title: 'Autumn Car Care: Dealing with Leaves, Sap and Falling Debris' },
  { href: 'https://www.majestic1carwash.com/car-wash-goulburn-square-local-guide-prices/', img: 'p_wheelwash', cat: 'Local guide', title: 'Car Wash Goulburn Square: Local Guide & Prices' },
];
