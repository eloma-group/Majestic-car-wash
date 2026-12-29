import { useRef, useState } from 'react';
import { FAQS, HOME_BLOG, IMGS, LINKS, REVIEWS } from '../data/site';
import { Arrow, ArrowL, GOOGLE_PATH, Shield, TRUSTPILOT_PATH } from '../components/icons';
import { Link } from 'react-router-dom';
import { useSite } from '../SiteContext';
import Img from '../components/Img';

export function About() {
  return (
    <section className="sec" id="about">
      <div className="intro">
        <div className="stick rv">
          <span className="num">01 — About us</span>
          <h2 className="T">Care you can<br /><b>see</b> and feel.</h2>
          <p className="lead">At Majestic1 Carwash, every car is washed and dried by hand by our team of 50+ trained technicians. We use premium products and water-wise methods, and we keep our prices fair, so looking after your car never feels like a chore.</p>
          <div className="vals"><div><span>01</span><b>Service</b></div><div><span>02</span><b>Hand washed</b></div><div><span>03</span><b>Value</b></div><div><span>04</span><b>Enviro friendly</b></div></div>
          <div className="guar"><div className="gb"><b>100%</b><span>Happiness<br />guarantee</span></div><p>If you’re not completely satisfied with your wash or detail, let us know and we’ll make it right.</p></div>
          <a href="#packages" className="lnk">Explore packages <i></i></a>
        </div>
        <div className="pics">
          <div className="p1 rv"><Img sizes="(max-width: 900px) 100vw, 50vw" className="ph par" src={IMGS.p_wheelwash} alt="Hand washing wheels" /></div>
          <div className="cap2"><span>Wheels &amp; tyres, by hand</span><span>01</span></div>
          <div className="p2 rv"><Img sizes="(max-width: 900px) 100vw, 50vw" className="ph par" src={IMGS.p_hand} alt="Hand detailing a classic car" /></div>
          <div className="cap2" style={{ width: '78%', alignSelf: 'flex-end' }}><span>Detailing</span><span>02</span></div>
        </div>
      </div>
    </section>
  );
}

const PANELS = [
  { img: IMGS.p_rinse, n: '01', from: 35, t: 'Wash', p: "Fast, thorough hand washes. Walk in with no booking and you're done in 20–45 minutes.", li: ['Express Wash', 'Top Seller Wash', 'Hand Polish'] },
  { img: IMGS.p_interior, n: '02', from: 149, t: 'Refresh', p: 'Bring back the gloss outside, or deep-clean the cabin with carpet extraction, shampoo and leather care.', li: ['Mini Detail', 'Interior Detail', 'Showroom Detail'] },
  { img: IMGS.p_steam, n: '03', from: 329, t: 'Restore', p: 'Paint correction and long-term protection that make it feel like the day you bought it. Allow 3 hours to a full day.', li: ['Paint Protection', 'Ceramic Coating'] },
];

export function Packages() {
  const [on, setOn] = useState(0);
  return (
    <section id="packages" style={{ padding: '0 0 140px' }}>
      <div className="hd sec" style={{ paddingTop: 0, paddingBottom: 0 }}><div><span className="num">02 — Packages</span><h2 className="T">Three ways<br />to <b>shine</b></h2></div><p>Hover or tap a panel to open it. Every package builds on the one before it.</p></div>
      <div className="acc" id="acc">
        {PANELS.map((p, i) => (
          <div key={i} className={'pn' + (on === i ? ' on' : '')} onMouseEnter={() => { if (matchMedia('(hover:hover)').matches) setOn(i); }} onClick={() => setOn(i)}>
            <Img className="ph" src={p.img} alt="" sizes="(max-width: 900px) 100vw, 60vw" /><div className="in"><div className="top"><span>{p.n}</span><span>FROM ${p.from}</span></div><h3 className="T v">{p.t}</h3>
              <div className="body"><h4 className="T">{p.t}</h4><p>{p.p}</p><ul>{p.li.map(l => <li key={l}>{l}</li>)}</ul><div className="from">From<b>${p.from}</b></div></div></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Ceramic() {
  const { pickService } = useSite();
  return (
    <section className="gtq-s" id="ceramic">
      <div className="gq-im"><Img sizes="(max-width: 900px) 100vw, 50vw" className="ph" src={IMGS.p_bmw} alt="Gloss finish after ceramic coating" /><div className="gq-badge"><Shield /><div><b>Gtechniq</b><span>Registered partner<br />&amp; accredited technicians</span></div></div></div>
      <div className="gq-tx rv">
        <span className="num">Ceramic coating</span>
        <h2 className="T">Gtechniq<br /><b>accredited</b></h2>
        <p className="lead2">Majestic1 Carwash is a registered Gtechniq partner, and our coatings are applied by Gtechniq-accredited technicians. That matters: Gtechniq's manufacturer guarantee only applies when the coating is installed by an accredited detailer.</p>
        <ol className="gq-steps">
          <li><b>Prep &amp; correct</b><span>Foam wash, decontamination, clay bar, then machine polishing and paint correction.</span></li>
          <li><b>Coat</b><span>Panels prepped with an IPA wipe, then a 9H Gtechniq ceramic coating on paint and wheels.</span></li>
          <li><b>Guaranteed</b><span>Up to 5 years of protection. Register and check your coating guarantee on the Gtechniq Australia guarantee site.</span></li>
        </ol>
        <div className="gq-acts"><a className="bt r" href="#book" id="gqBook" onClick={e => { e.preventDefault(); pickService('ceramic'); }}>Book a ceramic quote</a><a className="bt w" href="https://www.guarantee.gtechniq.com.au/" target="_blank" rel="noopener">Gtechniq guarantee site ↗</a></div>
        <p className="gq-note">Guarantee terms, including care and inspection requirements, are set by Gtechniq and vary by coating. Ask our team for details.</p>
      </div>
    </section>
  );
}

export function Band() {
  return (
    <div className="band">
      <div className="rv"><b>5,000+</b><span>Happy customers</span></div>
      <div className="rv"><b>20–30</b><span>Minute wash</span></div>
      <div className="rv"><b>50+</b><span>Technicians</span></div>
      <div className="rv"><b>8</b><span>Locations</span></div>
    </div>
  );
}

export function Reviews({ extra }: { extra?: { q: string; who: string; av: string; src?: string }[] }) {
  const rt = useRef<HTMLDivElement>(null);
  const by = (d: number) => rt.current?.scrollBy({ left: rt.current.clientWidth * 0.7 * d, behavior: 'smooth' });
  const list = extra ? [...REVIEWS, ...extra] : REVIEWS;
  return (
    <section className="sec rvs" id="reviews">
      <div className="hd"><div><span className="num">04 — Reviews</span><h2 className="T">What drivers<br /><b>say</b></h2></div><p>A few words from our customers. Had a great wash? Leave us a review on Google or Trustpilot. We'd love to hear from you.</p></div>
      <div className="rsum">
        <div className="rs g rv"><div className="lg"><svg aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d={GOOGLE_PATH} /></svg></div><div><h3>Google Reviews</h3><div className="st"><span className="g-stars">★★★★★</span></div><small>Rated by customers across our locations</small></div>
          <div className="acts"><a className="p" href={LINKS.googleReviews} target="_blank" rel="noopener">Read reviews</a><a href={LINKS.googleWrite} target="_blank" rel="noopener">Write a review</a></div></div>
        <div className="rs tp rv"><div className="lg"><svg aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d={TRUSTPILOT_PATH} /></svg></div><div><h3>Trustpilot</h3><div className="st"><div className="tp-stars"><i></i><i></i><i></i><i></i><i></i></div></div><small>Independent, verified customer reviews</small></div>
          <div className="acts"><a className="p" href={LINKS.trustpilot} target="_blank" rel="noopener">Read reviews</a><a href={LINKS.trustpilotWrite} target="_blank" rel="noopener">Write a review</a></div></div>
      </div>
      <div className="rtrack" id="rtrack" ref={rt}>
        {list.map(r => (
          <div className="rc" key={r.who}><div className="hdr"><span className="qm">“</span></div><q>{r.q}</q><div className="who"><div className="av">{r.av}</div><div><b>{r.who}</b><span>Majestic1 Carwash customer</span></div></div></div>
        ))}
      </div>
      <div className="rnav"><p>Swipe or use the arrows to see more reviews.</p><div className="btns"><button id="rp" aria-label="Previous" onClick={() => by(-1)}><ArrowL /></button><button id="rn" aria-label="Next" onClick={() => by(1)}><Arrow /></button></div></div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="sec">
      <div className="hd"><div><span className="num">05 — How it works</span><h2 className="T">Simple as<br /><b>one, two, three</b>, four</h2></div><p>Washes take 20–30 minutes. Detailing takes 1–3 hours, so book ahead and go do your shopping.</p></div>
      <div className="tl">
        <div className="ts rv"><span>STEP 01</span><h3>Pick a day</h3><p>Walk in any day from 8am, or book ahead for detailing.</p></div>
        <div className="ts rv"><span>STEP 02</span><h3>Choose a package</h3><p>From a $35 Express to a full Showroom detail.</p></div>
        <div className="ts rv"><span>STEP 03</span><h3>Hand over the keys</h3><p>Our technicians take it from here while you get on with your day.</p></div>
        <div className="ts rv"><span>STEP 04</span><h3>Drive away gleaming</h3><p>Come back to a car that looks, feels and smells brand new.</p></div>
      </div>
    </section>
  );
}

export function Membership() {
  return (
    <section className="mem">
      <div className="im"><Img sizes="(max-width: 900px) 100vw, 50vw" className="ph" src={IMGS.p_interior} alt="Clean leather interior" /></div>
      <div className="tx rv">
        <span className="num">07 — Membership</span>
        <h2 className="T">Majestic<br /><b>Unlimited</b></h2>
        <p>One monthly price for unlimited washes, plus loyalty punch cards and frequent-customer discounts. Ask our team at any location to sign up.</p>
        <ul><li><span>01</span>Unlimited monthly washes</li><li><span>02</span>Loyalty punch cards</li><li><span>03</span>Frequent-customer discounts</li><li><span>04</span>Fleet &amp; business vehicles</li></ul>
        <a href="#book" className="bt w" style={{ alignSelf: 'flex-start' }}>Ask about membership</a>
      </div>
    </section>
  );
}

export function Blog() {
  return (
    <section className="sec" id="blog" style={{ background: '#fff' }}>
      <div className="hd"><div><span className="num">10 — Car care tips</span><h2 className="T">From the<br /><b>blog</b></h2></div><p>Advice from our team on keeping your car looking its best between visits.</p></div>
      <div className="blog">
        {HOME_BLOG.map(b => (
          <Link key={b.href} className="bc rv" to={b.href}><div className="bi"><Img className="ph" src={IMGS[b.img]} alt="" sizes="(max-width: 900px) 100vw, 33vw" /></div><span className="bt2">{b.cat}</span><h3>{b.title}</h3><span className="lnk">Read article <i></i></span></Link>
        ))}
      </div>
      <div style={{ marginTop: 44 }}><Link className="bt d" to="/blog">View all articles</Link></div>
    </section>
  );
}

export function Faq({ items = FAQS, num = '11 — FAQ' }: { items?: [string, string][]; num?: string }) {
  return (
    <section className="sec" id="faq">
      <div className="faq">
        <div><span className="num">{num}</span><h2 className="T" style={{ fontSize: 'clamp(44px,5.4vw,92px)' }}>Good<br /><b style={{ fontWeight: 500, color: 'var(--red)' }}>questions</b></h2></div>
        <div>
          {items.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary><div><span>{String(i + 1).padStart(2, '0')}</span>{q}</div></summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
