import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { LOCATIONS, SV, SVV, type AnyService, type Loc } from './data/site';

export interface BookingState {
  loc: string;
  vi: number; // vehicle index
  svc: AnyService | null;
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
  wa: string; // WhatsApp link for the confirmed booking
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

  /** Mirrors the original "#bkLoc change" handler */
  const setBookLoc = useCallback((value: string) => {
    setBState(b => {
      const list: AnyService[] = value === 'Craigieburn' ? SVV : SV;
      const svc = b.svc && list.some(s => s.id === b.svc!.id) ? b.svc : null;
      return { ...b, loc: value, time: null, svc, adds: [] };
    });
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
    const svc = SVV.find(s => s.id === id) || null;
    setB({ loc: 'Craigieburn', svc, vi: vi ?? priceVi, step: 1 });
    scrollToBook();
  }, [priceVi, setB, scrollToBook]);

  const pickStd = useCallback((id: string) => {
    const svc = SV.find(s => s.id === id) || null;
    setB(b => (b.loc === 'Craigieburn' ? { loc: '', adds: [], svc, step: 1 } : { svc, step: 1 }));
    scrollToBook();
  }, [setB, scrollToBook]);

  const apply = useCallback((lat: number, lng: number) => {
    const ds = LOCATIONS.map(l => ({ l, k: dist(lat, lng, l.lat, l.lng) })).sort((a, b) => a.k - b.k);
    const dists: Record<string, number> = {};
    ds.forEach(d => (dists[d.l.name] = d.k));
    setNear(n => ({ loading: false, msg: 'Stores sorted by distance from you.', dists, order: ds.map(d => d.l.name), nearest: ds[0], stamp: n.stamp + 1 }));
    if (!bRef.current.loc) setBookLoc(ds[0].l.name);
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
