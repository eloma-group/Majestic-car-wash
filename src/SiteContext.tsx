import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { LOCATIONS, waLink, type Loc } from './data/site';
import { iwashServiceFor, toIwashSite, type IwashService } from './data/iwash';

export interface BookingState {
  loc: string; // iWASH site name
  vi: number; // vehicle index
  svc: IwashService | null;
  date: Date | null;
  time: number | null;
  adds: number[];
  step: number;
  fName: string;
  fPhone: string;
  fEmail: string;
  fRego: string;
  fNotes: string;
  ref: string; // booking reference (set on confirm)
  wa: string; // WhatsApp link with the booking details (fallback / follow-up)
}

export interface NearState {
  loading: boolean;
  msg: string;
  dists: Record<string, number> | null; // km by location name
  order: string[] | null;
  nearest: { l: Loc; k: number } | null;
  stamp: number;
}

interface Ctx {
  // price list store tab + vehicle (shared with compare / booking)
  menuMode: 'std' | 'vic';
  setMenuMode: (m: 'std' | 'vic') => void;
  priceVi: number;
  setPriceVi: (i: number) => void;
  // booking
  B: BookingState;
  setB: (patch: Partial<BookingState> | ((b: BookingState) => Partial<BookingState>)) => void;
  setBookLoc: (loc: string) => void;
  bookStep: (n: number) => void;
  /** Opens the booking popup */
  scrollToBook: () => void;
  bookOpen: boolean;
  openBook: () => void;
  closeBook: () => void;
  /** Same as clicking a Craigieburn price-list item */
  pickVic: (id: string, vi?: number) => void;
  /** Same as clicking a NSW & QLD price-list item */
  pickStd: (id: string) => void;
  // nearest store
  near: NearState;
  locate: () => void;
}

const SiteCtx = createContext<Ctx | null>(null);
export const useSite = () => useContext(SiteCtx)!;

const emptyBooking: BookingState = { loc: '', vi: 0, svc: null, date: null, time: null, adds: [], step: 1, fName: '', fPhone: '', fEmail: '', fRego: '', fNotes: '', ref: '', wa: '' };

const rad = (x: number) => (x * Math.PI) / 180;
const dist = (a: number, b: number, c: number, d: number) => {
  const R = 6371, dl = rad(c - a), dn = rad(d - b);
  const h = Math.sin(dl / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(dn / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

export function SiteProvider({ children }: { children: ReactNode }) {
  const [menuMode, setMenuMode] = useState<'std' | 'vic'>('std');
  const [priceVi, setPriceVi] = useState(0);
  const [B, setBState] = useState<BookingState>(emptyBooking);
  const bRef = useRef(B);
  bRef.current = B;
  const [near, setNear] = useState<NearState>({ loading: false, msg: 'Share your location to sort stores by distance.', dists: null, order: null, nearest: null, stamp: 0 });

  const setB = useCallback<Ctx['setB']>(patch => {
    setBState(b => {
      const p = typeof patch === 'function' ? patch(b) : patch;
      return { ...b, ...p };
    });
  }, []);

  /** Accepts an iWASH site or a store name from LOCATIONS (stores not in iWASH clear the choice) */
  const setBookLoc = useCallback((value: string) => {
    setBState(b => ({ ...b, loc: toIwashSite(value), time: null }));
  }, []);

  const [bookOpen, setBookOpen] = useState(false);
  const openRef = useRef(false);
  openRef.current = bookOpen;
  const openBook = useCallback(() => setBookOpen(true), []);
  const closeBook = useCallback(() => setBookOpen(false), []);

  const scrollIfAbove = () => {
    requestAnimationFrame(() => {
      if (openRef.current) {
        document.querySelector('.bk-modal .book')?.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById('bk');
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top < 0) window.scrollBy({ top: r.top - 80, behavior: 'smooth' });
    });
  };

  const bookStep = useCallback((n: number) => {
    setB({ step: n });
    scrollIfAbove();
  }, [setB]);

  const scrollToBook = openBook;

  const pickVic = useCallback((id: string, vi?: number) => {
    // Ceramic coating is quoted by the team, not booked in iWASH
    if (id === 'v_ceramic') {
      window.open(waLink("Hi Majestic1 Carwash, I'd like a quote for Gtechniq ceramic coating."), '_blank', 'noopener');
      return;
    }
    setB({ svc: iwashServiceFor(id), vi: vi ?? priceVi, time: null, step: 1 });
    scrollToBook();
  }, [priceVi, setB, scrollToBook]);

  const pickStd = useCallback((id: string) => {
    setB({ svc: iwashServiceFor(id), time: null, step: 1 });
    scrollToBook();
  }, [setB, scrollToBook]);

  const apply = useCallback((lat: number, lng: number) => {
    const ds = LOCATIONS.map(l => ({ l, k: dist(lat, lng, l.lat, l.lng) })).sort((a, b) => a.k - b.k);
    const dists: Record<string, number> = {};
    ds.forEach(d => (dists[d.l.name] = d.k));
    setNear(n => ({ loading: false, msg: 'Stores sorted by distance from you.', dists, order: ds.map(d => d.l.name), nearest: ds[0], stamp: n.stamp + 1 }));
    const bookable = ds.find(d => toIwashSite(d.l.name));
    if (!bRef.current.loc && bookable) setBookLoc(bookable.l.name);
  }, [setBookLoc]);

  const locate = useCallback(() => {
    if (!navigator.geolocation) {
      setNear(n => ({ ...n, msg: 'Location isn’t available in this browser. Choose your state below.' }));
      return;
    }
    setNear(n => ({ ...n, loading: true, msg: 'Finding your location…' }));
    navigator.geolocation.getCurrentPosition(
      p => apply(p.coords.latitude, p.coords.longitude),
      () => setNear(n => ({ ...n, loading: false, msg: 'We couldn’t get your location. Choose your state below instead.' })),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 },
    );
  }, [apply]);

  // for testing / integrations
  (window as unknown as { M1_nearest: typeof apply }).M1_nearest = apply;

  const value = useMemo<Ctx>(() => ({
    menuMode, setMenuMode, priceVi, setPriceVi, B, setB, setBookLoc, bookStep, scrollToBook, bookOpen, openBook, closeBook, pickVic, pickStd, near, locate,
  }), [menuMode, priceVi, B, setB, setBookLoc, bookStep, scrollToBook, bookOpen, openBook, closeBook, pickVic, pickStd, near, locate]);

  return <SiteCtx.Provider value={value}>{children}</SiteCtx.Provider>;
}
