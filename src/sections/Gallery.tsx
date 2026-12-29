import { useEffect, useRef } from 'react';
import { IMGS, VIDEOS } from '../data/site';
import Img, { imgAt } from '../components/Img';

const REELS: [keyof typeof VIDEOS, string][] = [
  ['foam', 'Snow foam pre-wash'],
  ['wheels', 'Wheels & tyres by hand'],
  ['enginefoam', 'Engine bay foam'],
  ['engineclean', 'Engine bay finish'],
];

/** Reel: loads its clip when visible, plays/pauses on scroll, tap to pause */
export function Reel({ k, cap, n }: { k: keyof typeof VIDEOS; cap: string; n: number }) {
  const v = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  useEffect(() => {
    const el = v.current!;
    el.muted = true; // autoplay needs muted; set explicitly (some engines ignore the prerendered attribute)
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        if (!el.getAttribute('src')) el.src = VIDEOS[k].src;
        if (!userPaused.current) el.play().catch(() => {});
      } else el.pause();
    }), { threshold: 0.35 });
    io.observe(el);
    // poster image only loads once the reel is getting close to the screen
    const near = new IntersectionObserver(es => {
      if (es[0].isIntersecting) { el.poster = imgAt(VIDEOS[k].poster, 450); near.disconnect(); }
    }, { rootMargin: '600px 0px' });
    near.observe(el);
    return () => { io.disconnect(); near.disconnect(); };
  }, [k]);
  const toggle = () => {
    const el = v.current!;
    userPaused.current = !el.paused;
    if (el.paused) el.play().catch(() => {}); else el.pause();
  };
  return (
    <figure className="reel rv" onClick={toggle}>
      <video ref={v} muted loop playsInline preload="none" suppressHydrationWarning></video>
      <figcaption><span>{String(n).padStart(2, '0')}</span>{cap}</figcaption>
      <span className="pz"><svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg></span>
    </figure>
  );
}

export default function Gallery() {
  return (
    <section className="sec" id="gallery" style={{ paddingTop: 0 }}>
      <div className="hd"><div><span className="num">06 — From our bays</span><h2 className="T">Real work,<br /><b>real results</b></h2></div><p>Filmed at our wash bays: snow foam, hand-cleaned wheels and a full engine bay detail on a Ford Ranger.</p></div>
      <div className="reels">
        {REELS.map(([k, cap], i) => <Reel key={k} k={k} cap={cap} n={i + 1} />)}
      </div>
      <div className="ba2 rv">
        <div className="ba2-h"><h3 className="T">Engine bay <b>detail</b></h3><p>Same Ranger, before and after. Degreased, foamed, hand-cleaned and dressed.</p></div>
        <div className="ba2-g">
          <figure><Img sizes="(max-width: 1000px) 50vw, 30vw" src={IMGS.engineBefore} alt="Dirty engine bay before cleaning" className="ph" /><figcaption className="b">Before</figcaption></figure>
          <figure><Img sizes="(max-width: 1000px) 50vw, 30vw" src={IMGS.engineAfter} alt="Clean engine bay after detailing" className="ph" /><figcaption className="a">After</figcaption></figure>
        </div>
      </div>
    </section>
  );
}
