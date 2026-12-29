import { useEffect, useState, type MouseEvent } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { IMGS, LINKS, LOCATIONS, NAV } from '../data/site';
import { Shield, SOCIAL, WaIcon } from './icons';
import { BookingModal } from '../sections/Book';
import { useSite } from '../SiteContext';
import { useSeo } from '../seo';
import Img from './Img';

export function Social() {
  return (
    <div className="soc">
      {SOCIAL.map(s => (
        <a key={s.key} href={LINKS[s.key]} target="_blank" rel="noopener" aria-label={s.label}>
          <svg aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d={s.d} /></svg>
        </a>
      ))}
    </div>
  );
}

function Sidebar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [spy, setSpy] = useState('top');

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);

  // active nav (homepage scroll-spy)
  useEffect(() => {
    if (pathname !== '/') return;
    const onScroll = () => {
      let cur = 'top';
      NAV.forEach(n => {
        const s = document.getElementById(n.sec);
        if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = n.sec;
      });
      setSpy(cur);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [pathname]);

  const isOn = (n: (typeof NAV)[number]) => (pathname === '/' ? spy === n.sec : pathname === n.to);
  const close = () => setOpen(false);
  const homeClick = (e: MouseEvent) => {
    close();
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <aside className={'sb' + (open ? ' open' : '')} id="sb">
      <Link to="/" className="logo" onClick={homeClick}><Img src={IMGS.logo} alt="Majestic1 Carwash" sizes="260px" loading="eager" /></Link>
      <nav id="snav">
        {NAV.map(n => (
          <Link key={n.to} to={n.to} className={isOn(n) ? 'on' : undefined} onClick={n.to === '/' ? homeClick : close}>{n.label}</Link>
        ))}
      </nav>
      <div className="foot">
        <a href="#ceramic" className="sb-gq" onClick={close}><Shield sw={3} sw2={4} /><div><b>Gtechniq</b><span>Registered partner &amp;<br />accredited technicians</span></div></a>
        <a href="#book" className="bt" onClick={close}>Book a wash</a>
        <a className="wa-side" href={LINKS.whatsapp} target="_blank" rel="noopener"><WaIcon />WhatsApp us</a>
        <div className="meta"><b>Open 7 days</b>8am – 5pm<br />8 locations · NSW, QLD &amp; VIC</div>
        <Social />
      </div>
      <button className="burger" id="burger" aria-label="Menu" onClick={() => setOpen(o => !o)}><i></i><i></i><i></i></button>
    </aside>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="fg">
        <div><Img src={IMGS.logo} alt="Majestic1 Carwash" sizes="260px" style={{ width: 260, marginBottom: 30 }} /><p className="tag">Drive in.<br /><b>Drive out gleaming.</b></p><p className="gq-foot"><span>✓</span>Gtechniq registered partner<br />&amp; accredited technicians</p></div>
        <div><h3>Explore</h3><ul><li><a href="#about">About</a></li><li><a href="#packages">Packages</a></li><li><a href="#prices">Prices</a></li><li><a href="#gallery">Our work</a></li><li><a href="#blog">Blog</a></li><li><a href="#book">Book</a></li></ul></div>
        <div><h3>Hours</h3><ul><li>Mon–Sun · 8am–5pm</li><li>Greenhills Thu · to 7pm</li><li style={{ marginTop: 10 }}>Walk-ins welcome</li></ul>
          <h3 style={{ marginTop: 34 }}>Follow us</h3><Social />
          <a className="bt wab" href={LINKS.whatsapp} target="_blank" rel="noopener" style={{ marginTop: 22, height: 48, padding: '0 20px' }}><WaIcon />WhatsApp us</a></div>
        <div><h3>Call a location</h3><ul className="pl" id="fph">{LOCATIONS.map(l => <li key={l.name}>{l.name.replace(' Square', '')}<b>{l.phone}</b></li>)}</ul></div>
      </div>
      <div className="fb"><span>© 2026 Majestic1 Carwash · Johar Traders Pty Ltd · ABN 68 627 985 068</span><span>Service · Hand washed · Value · Enviro friendly</span>
        <a className="fb-credit" href="https://egeloma.com.au/" target="_blank" rel="noopener"><span>Designed and Developed by EG Eloma</span><img src="/assets/orig/eg-eloma-logo.webp" alt="" width={64} height={60} loading="lazy" decoding="async" /></a></div>
    </footer>
  );
}

/** Reveal-on-scroll (.rv -> .rv.in), re-scanned on every route change and DOM update */
function useReveal(pathname: string) {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    const seen = new WeakSet<Element>();
    const scan = () => document.querySelectorAll('.rv:not(.in)').forEach(el => {
      if (el.hasAttribute('data-rv-self') || seen.has(el)) return;
      seen.add(el);
      io.observe(el);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('root')!, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
}

/** Parallax on .par images */
function useParallax() {
  useEffect(() => {
    const f = () => document.querySelectorAll<HTMLElement>('.par').forEach(p => {
      const r = p.parentElement!.getBoundingClientRect();
      p.style.transform = `scale(1.15) translateY(${(r.top + r.height / 2 - innerHeight / 2) * -0.06}px)`;
    });
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { openBook, closeBook } = useSite();
  useReveal(pathname);
  useSeo(pathname);
  useEffect(() => closeBook(), [pathname, closeBook]);
  useParallax();

  // scroll to top / hash on route change
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      let tries = 0;
      let settle = 0;
      const t = setInterval(() => {
        const el = document.getElementById(id);
        if (el || ++tries > 20) {
          clearInterval(t);
          el?.scrollIntoView();
          // sections above may render at a different height than estimated (content-visibility): settle once more
          if (el) settle = window.setTimeout(() => el.scrollIntoView(), 350);
        }
      }, 50);
      return () => { clearInterval(t); clearTimeout(settle); };
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // In-page "#anchor" links: scroll if the section is on this page, otherwise open it on the homepage
  useEffect(() => {
    const onClick = (e: globalThis.MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute('href')!.slice(1);
      if (!id) return;
      // every "Book" link opens the booking popup
      if (id === 'book') {
        e.preventDefault();
        openBook();
        return;
      }
      if (!document.getElementById(id)) {
        e.preventDefault();
        const page = NAV.find(n => n.sec === id);
        navigate(page ? page.to : '/#' + id);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate, openBook]);

  return (
    <>
      <Sidebar />
      <main>
        <Outlet />
        <Footer />
      </main>
      <a href="#ceramic" className="gq-pill" title="Gtechniq registered partner and accredited technicians"><Shield sw={3} sw2={4} /><span><b>Gtechniq</b> accredited</span></a>
      <a className="wa" href={LINKS.whatsapp} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><WaIcon /><span>Chat with us</span></a>
      <BookingModal />
    </>
  );
}
