import { MENU } from './site';

/* ===== iWASH (Imagatec) booking data =====
 * Bookings are sent to iWASH through /api/booking (api/src/functions/booking.js).
 * Site names and product keys must match iWASH exactly; they are copied from the
 * live majestic1carwash.com booking form. Keep api/src/functions/booking.js in sync.
 */

/** Booking locations: exactly as named in iWASH */
export const IWASH_SITES = [
  'Birtinya',
  'Bundaberg',
  'Craigieburn',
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
  Craigieburn: 'Craigieburn',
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
  keys: [string, string, string];
  ps: [number, number, number];
  d: string;
  m: number; // minutes
}

/** iWASH ProductKey per service and vehicle [Sedan, SUV (Wagon), 4WD / 7-Seater (4WD/Van)] */
const KEYS: Record<string, [string, string, string]> = {
  express: ['2420', '2421', '2422'],
  top: ['2391', '2392', '2426'],
  polish: ['2403', '2403', '2403'],
  mini: ['2412', '2413', '912'],
  interior: ['2401', '2401', '2401'],
  showroom: ['2404', '2404', '2404'],
  paint: ['2402', '2402', '2402'],
};

/** Bookable services: the price list (data/site.ts MENU) items that have iWASH product keys */
export const IWASH_MENU: IwashService[] = MENU.flatMap(g => g.items
  .filter(s => KEYS[s.id] && s.ps)
  .map(s => ({ id: s.id, n: s.n, g: g.short, tag: s.tag, keys: KEYS[s.id], ps: s.ps as [number, number, number], d: s.d, m: s.m })));

export const iwashServiceFor = (id: string) => IWASH_MENU.find(s => s.id === id) ?? null;

/** Australian phone number -> +61XXXXXXXXX, or '' if it isn't one */
export function auPhone(raw: string): string {
  const d = raw.replace(/\D/g, '');
  const national = d.startsWith('61') ? d.slice(2) : d.startsWith('0') ? d.slice(1) : '';
  return /^[2-478]\d{8}$/.test(national) ? '+61' + national : '';
}
