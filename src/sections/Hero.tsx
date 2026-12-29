import { useEffect, useRef, useState } from 'react';
import { IMGS, LINKS } from '../data/site';
import { Pin, Shield, WaIcon } from '../components/icons';
import { useSite } from '../SiteContext';
import Img from '../components/Img';

const SLIDES = [
  { cap: 'Foam & hand wash', src: IMGS.p_foam, alt: 'Car being hand washed' },
  { cap: 'Pressure rinse', src: IMGS.p_rinse, alt: 'Pressure rinsing a car' },
  { cap: 'Showroom finish', src: IMGS.p_bmw, alt: 'Freshly washed car' },
  { cap: 'New store · Craigieburn, VIC', src: IMGS.craigieburnSign, alt: 'Majestic1 Carwash sign and red canopy at the new Craigieburn store', pos: '8% 40%' },
];

export default function Hero() {
  const { locate } = useSite();
  const [si, setSi] = useState(0);
  const [tick, setTick] = useState(0); // restarts the progress-bar animations
  const tm = useRef<number>(0);
  // Only the first slide's photo loads up front; the others load once the page has finished loading
  const [rest, setRest] = useState(false);
  useEffect(() => {
    const later = () => setTimeout(() => setRest(true), 1200);
    if (document.readyState === 'complete') { const t = later(); return () => clearTimeout(t); }
    addEventListener('load', later, { once: true });
    return () => removeEventListener('load', later);
  }, []);

  const go = (n: number) => {
    setSi((n + SLIDES.length) % SLIDES.length);
    setTick(t => t + 1);
  };
  useEffect(() => {
    clearTimeout(tm.current);
    tm.current = window.setTimeout(() => go(si + 1), 6000);
    return () => clearTimeout(tm.current);
  }, [si, tick]);

  return (
    <header className="hero" id="top">
      {SLIDES.map((s, i) => (
        <div key={i} className={'slide' + (i === si ? ' on' : '')} data-cap={s.cap}>
          {(i === 0 || rest) && <Img className="ph" priority={i === 0} loading="eager" style={s.pos ? { objectPosition: s.pos } : undefined} src={s.src} alt={s.alt} />}
        </div>
      ))}
      <a href="#locations" className="newtag"><b>New</b>New store: Craigieburn, VIC</a>
      <div className="hc">
        <div className="k">Hand car wash &amp; detailing</div>
        <h1 className="T">The <b>Majestic</b><br />finish.</h1>
        <p>Washed by hand, never by brushes. Drive in while you shop and drive out gleaming, at 8 locations across NSW, QLD and VIC.</p>
        <div className="row"><a href="#book" className="bt r">Book a wash</a><a href={LINKS.whatsapp} target="_blank" rel="noopener" className="bt wab"><WaIcon />WhatsApp</a><a href="#prices" className="bt w">See prices</a></div>
        <a href="#locations" className="hero-near" id="heroNear" onClick={e => {
          e.preventDefault();
          document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' });
          locate();
        }}><Pin /><span>Find my nearest car wash</span></a>
        <a href="#ceramic" className="gq-badge hb"><Shield /><div><b>Gtechniq</b><span>Registered partner<br />&amp; accredited technicians</span></div></a>
      </div>
      <div className="hnav">
        <div className="cnt"><b id="cur">{String(si + 1).padStart(2, '0')}</b> / 04</div>
        <div className="cap" id="cap">{SLIDES[si].cap}</div>
        <div className="bars" id="bars">
          {SLIDES.map((_, i) => <button key={i} className={i === si ? 'on' : undefined} onClick={() => go(i)} aria-label={`Show slide ${i + 1}: ${SLIDES[i].cap}`} aria-current={i === si ? 'true' : undefined}><i key={tick}></i></button>)}
        </div>
      </div>
    </header>
  );
}
