/* ===== iWASH (Imagatec) booking data =====
 * Bookings are sent to iWASH through /api/booking (api/src/functions/booking.js).
 * Site names and product keys must match iWASH exactly; they are copied from the
 * live majestic1carwash.com booking form. Keep api/src/functions/booking.js in sync.
 */

/** Booking locations: exactly as named in iWASH */
export const IWASH_SITES = [
  'Bundaberg',
  'Dubbo',
  'East Maitland',
  'Forster',
  'Goulburn',
  'Hervey Bay',
  'Rooftop Carpark',
  'Salamander Bay',
  'Superior Carwash',
] as const;
export type IwashSite = (typeof IWASH_SITES)[number];

/** Store name used elsewhere on the site -> iWASH site (stores not in iWASH are left out) */
const LOC_TO_IWASH: Record<string, IwashSite> = {
  'Salamander Bay': 'Salamander Bay',
  Greenhills: 'East Maitland',
  Forster: 'Forster',
  Dubbo: 'Dubbo',
  'Goulburn Square': 'Goulburn',
  Bundaberg: 'Bundaberg',
  'Hervey Bay': 'Hervey Bay',
};

/** Accepts an iWASH site name or a store name from LOCATIONS; '' when it isn't bookable online */
export const toIwashSite = (name: string): IwashSite | '' =>
  (IWASH_SITES as readonly string[]).includes(name) ? (name as IwashSite) : LOC_TO_IWASH[name] ?? '';

/** Sites with late closing on Thursday (Greenhills / Stockland Green Hills) */
export const LATE_THURSDAY: string[] = ['East Maitland', 'Rooftop Carpark'];

export interface IwashService {
  id: string;
  n: string;
  g: 'Wash' | 'Detail' | 'Protect';
  tag?: string;
  /** iWASH ProductKey per vehicle: [Sedan, SUV (Wagon), 4WD / 7-Seater (4WD/Van)] */
  keys: [string, string, string];
  ps: [number, number, number];
  d: string;
  m: number; // minutes
}

/** Bookable services (iWASH product keys and prices from the live booking form) */
export const IWASH_MENU: IwashService[] = [
  { id: 'express', n: 'Express Wash', g: 'Wash', keys: ['2420', '2421', '2422'], ps: [35, 45, 55], d: '20–30 min', m: 30 },
  { id: 'top', n: 'Top Seller Wash', g: 'Wash', tag: 'Most popular', keys: ['2391', '2392', '2426'], ps: [75, 85, 95], d: '30–45 min', m: 45 },
  { id: 'polish', n: 'Hand Polish', g: 'Detail', keys: ['2403', '2403', '2403'], ps: [130, 145, 160], d: 'About 1.5 hrs', m: 90 },
  { id: 'mini', n: 'Mini Detail', g: 'Detail', keys: ['2412', '2413', '912'], ps: [149, 159, 169], d: 'About 1 hr', m: 60 },
  { id: 'interior', n: 'Interior Detail', g: 'Detail', keys: ['2401', '2401', '2401'], ps: [239, 269, 299], d: 'About 2 hrs', m: 120 },
  { id: 'showroom', n: 'Showroom Detail', g: 'Detail', tag: 'Best value', keys: ['2404', '2404', '2404'], ps: [350, 400, 450], d: '3+ hrs', m: 180 },
  { id: 'paint', n: 'Paint Protection', g: 'Protect', keys: ['2402', '2402', '2402'], ps: [329, 359, 399], d: 'About 3 hrs', m: 180 },
];

/** Price-list / compare ids (NSW & QLD and Craigieburn boards) -> bookable iWASH service id */
const TO_IWASH: Record<string, string> = {
  express: 'express', top: 'top', mini: 'mini', polish: 'polish', interior: 'interior', paint: 'paint', showroom: 'showroom',
  v_express: 'express', v_top: 'top', v_polish: 'polish', v_mini: 'mini', v_interior: 'interior', v_showroom: 'showroom', v_paint: 'paint',
};
export const iwashServiceFor = (id: string) => IWASH_MENU.find(s => s.id === TO_IWASH[id]) ?? null;

/** Australian phone number -> +61XXXXXXXXX, or '' if it isn't one */
export function auPhone(raw: string): string {
  const d = raw.replace(/\D/g, '');
  const national = d.startsWith('61') ? d.slice(2) : d.startsWith('0') ? d.slice(1) : '';
  return /^[2-478]\d{8}$/.test(national) ? '+61' + national : '';
}
