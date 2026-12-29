import { useEffect, useRef, useState, type FormEvent } from 'react';
import { IMGS, LOCATIONS, locAddr, locHours, mapHref, telHref, waLink, type Loc } from '../data/site';
import { Arrow, Pin, WaIcon } from '../components/icons';
import { useSite } from '../SiteContext';
import Img from '../components/Img';

const fmt = (k: number) => (k < 10 ? k.toFixed(1) + ' km' : Math.round(k).toLocaleString('en-AU') + ' km');

/** .rv element whose className is React-controlled: reveal state is kept in React */
function useSelfReveal<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setIn(true); io.disconnect(); } }), { threshold: 0.12 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

function Row({ l, hide, km, near }: { l: Loc; hide: boolean; km?: number; near: boolean }) {
  const [ref, inView] = useSelfReveal<HTMLDivElement>();
  const cls = ['lr', 'rv', inView && 'in', l.isNew && 'new', hide && 'hide', km !== undefined && 'has-km', near && 'near'].filter(Boolean).join(' ');
  return (
    <div ref={ref} className={cls} data-rv-self="" data-s={l.state} data-n={l.name}>
      <span className="st">{l.state}</span>
      <div><span className="nm">{l.name}{l.isNew && <em>New</em>}</span><span className="km">{km !== undefined ? fmt(km) + ' away' : ''}</span><span className="ad">{locAddr(l)}</span></div>
      <a className="tel" href={telHref(l.phone)}>{l.phone}<small>{locHours(l)}</small></a>
      {l.address ? <a className="dir" target="_blank" rel="noopener" href={mapHref(l)}>Directions <Arrow /></a> : <span></span>}
    </div>
  );
}

function Enquiry() {
  const [f, setF] = useState({ name: '', phone: '', email: '', loc: '', msg: '' });
  const [err, setErr] = useState('');
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n = f.name.trim(), p = f.phone.trim(), m = f.msg.trim();
    if (!n || p.replace(/\D/g, '').length < 8 || !m) { setErr('Please add your name, mobile and a message.'); setTimeout(() => setErr(''), 3500); return; }
    const txt = `Hi Majestic1 Carwash, I have an enquiry.\nName: ${n}\nMobile: ${p}${f.email.trim() ? '\nEmail: ' + f.email.trim() : ''}${f.loc ? '\nStore: ' + f.loc : ''}\n\n${m}`;
    window.open(waLink(txt), '_blank', 'noopener');
  };
  return (
    <div className="enq rv">
      <div><span className="num">General enquiries</span><h3 className="T">Send us a<br /><b>message</b></h3><p>Fleet and business vehicles, gift ideas, a quote for a tricky clean, or anything else. Drop us a line and our team will get back to you.</p></div>
      <form id="enqF" noValidate onSubmit={submit}>
        <div className="two"><div className="fl"><label htmlFor="eName">Name</label><input id="eName" value={f.name} onChange={set('name')} /></div><div className="fl"><label htmlFor="ePhone">Mobile</label><input id="ePhone" type="tel" value={f.phone} onChange={set('phone')} /></div></div>
        <div className="two"><div className="fl"><label htmlFor="eEmail">Email (optional)</label><input id="eEmail" type="email" value={f.email} onChange={set('email')} /></div><div className="fl"><label htmlFor="eLoc">Nearest store</label>
          <select id="eLoc" value={f.loc} onChange={set('loc')}><option value="">Select a store</option>{LOCATIONS.map(l => <option key={l.name}>{l.name}</option>)}</select></div></div>
        <div className="fl"><label htmlFor="eMsg">Message</label><input id="eMsg" value={f.msg} onChange={set('msg')} /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}><button className="bt wab" type="submit" style={{ cursor: 'pointer' }}><WaIcon />Send via WhatsApp</button><span className="bk-err" id="eErr" style={{ textAlign: 'left' }}>{err}</span></div>
      </form>
    </div>
  );
}

export default function Locations({ showSpot = true, showEnquiry = true }: { showSpot?: boolean; showEnquiry?: boolean }) {
  const { near, locate, setBookLoc } = useSite();
  const [filt, setFilt] = useState('all');
  useEffect(() => { if (near.stamp) setFilt('all'); }, [near.stamp]);

  const order = near.order ? near.order.map(n => LOCATIONS.find(l => l.name === n)!) : LOCATIONS;
  const n = near.nearest;
  const far = n ? n.k > 150 : false;

  return (
    <section className="sec" id="locations">
      <div className="hd"><div><span className="num">08 — Locations</span><h2 className="T">Find your<br /><b>nearest</b></h2></div><p>Hand car wash and detailing near you in Salamander Bay (Port Stephens), East Maitland, Forster, Dubbo, Goulburn, Bundaberg, Hervey Bay and Craigieburn. Open 7 days, 8am to 5pm (Greenhills until 7pm Thursdays).</p></div>
      {showSpot && (
        <div className="spot rv">
          <div className="spot-im"><Img className="ph" sizes="(max-width: 900px) 100vw, 60vw" src={IMGS.craigieburnStore} alt="The new Majestic1 Carwash in Craigieburn" /><span className="spot-tag">New store</span></div>
          <div className="spot-tx"><span className="num">Craigieburn, VIC</span><h3 className="T">New to <b>Melbourne's north</b></h3>
            <p>Our first Victorian store brings the full Majestic1 Carwash range to Craigieburn: hand washes, premium detailing, paint protection and Gtechniq ceramic coating.</p>
            <div className="spot-acts"><a className="bt r" href="tel:+61480002839">Call 0480 002 839</a><a className="bt d" href="#prices" id="spotPrices">See prices</a></div></div>
        </div>
      )}
      <div className="near-bar"><button className={'bt r near-btn' + (near.loading ? ' ld' : '')} id="nearBtn" type="button" onClick={locate}><Pin />Find my nearest</button><span className="near-msg" id="nearMsg">{near.msg}</span></div>
      <div className="near-res" id="nearRes" hidden={!n}>
        {n && <>
          <div className="ic"><Pin /></div>
          <div><small>{far ? 'Closest store to you' : 'Your nearest Majestic1 Carwash'}</small><b>{n.l.name}</b><span>{fmt(n.k)} away · {n.l.address ? n.l.address : n.l.state}</span></div>
          <div className="acts"><a className="p" href="#book" id="nearBook" onClick={() => setBookLoc(n.l.name)}>Book here</a><a href={telHref(n.l.phone)}>Call {n.l.phone}</a></div>
        </>}
      </div>
      <div className="filt" id="filt">{['all', 'NSW', 'QLD', 'VIC'].map(s => <button key={s} className={filt === s ? 'on' : undefined} onClick={() => setFilt(s)}>{s === 'all' ? 'All' : s}</button>)}</div>
      <div className="locs" id="locs">
        {order.map(l => <Row key={l.name} l={l} hide={filt !== 'all' && l.state !== filt} km={near.dists?.[l.name]} near={n?.l.name === l.name} />)}
      </div>
      {showEnquiry && <Enquiry />}
    </section>
  );
}
