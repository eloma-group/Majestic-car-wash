import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LINKS } from '../data/site';
import { WaIcon } from './icons';

export const WEB = (n: string) => `/assets/web/${n}.jpg`;

export function useTitle(title: string, description?: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title + ' | Majestic1 Carwash';
    const meta = document.querySelector('meta[name="description"]');
    const prevD = meta?.getAttribute('content');
    if (meta && description) meta.setAttribute('content', description);
    return () => {
      document.title = prev;
      if (meta && prevD) meta.setAttribute('content', prevD);
    };
  }, [title, description]);
}

export function PageHero({ img, crumb, title, text, n, children, pos }: {
  img: string; crumb: string; title: ReactNode; text: ReactNode; n?: [string, string]; children?: ReactNode; pos?: string;
}) {
  return (
    <header className="pg-hero" id="top">
      <img className="ph" src={img} alt="" style={pos ? { objectPosition: pos } : undefined} />
      <div className="hc">
        <div className="crumb"><Link to="/">Home</Link><i></i><span>{crumb}</span></div>
        <h1 className="T">{title}</h1>
        <p>{text}</p>
        <div className="row">{children ?? <><a href="#book" className="bt r">Book a wash</a><a href={LINKS.whatsapp} target="_blank" rel="noopener" className="bt wab"><WaIcon />WhatsApp</a></>}</div>
      </div>
      {n && <div className="pg-n"><b>{n[0]}</b>{n[1]}</div>}
    </header>
  );
}

export function Facts({ items }: { items: [string, string][] }) {
  return <div className="pg-facts">{items.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>;
}

export function Head({ num, title, text }: { num: string; title: ReactNode; text?: ReactNode }) {
  return <div className="hd"><div><span className="num">{num}</span><h2 className="T">{title}</h2></div>{text && <p>{text}</p>}</div>;
}

export function Cards({ items, cols = 4 }: { items: { t: string; p?: string; li?: string[]; n?: string }[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={'pg-cards' + (cols !== 4 ? ' c' + cols : '')}>
      {items.map((c, i) => (
        <div className="pg-card rv" key={c.t}><span>{c.n ?? String(i + 1).padStart(2, '0')}</span><h4>{c.t}</h4>{c.p && <p>{c.p}</p>}{c.li && <ul>{c.li.map(l => <li key={l}>{l}</li>)}</ul>}</div>
      ))}
    </div>
  );
}

export function Split({ img, alt = '', num, title, children, rev, dark }: { img: string; alt?: string; num: string; title: ReactNode; children: ReactNode; rev?: boolean; dark?: boolean }) {
  return (
    <section className={'pg-split' + (rev ? ' rev' : '') + (dark ? ' dark' : '')}>
      <div className="pg-si"><img className="ph par" src={img} alt={alt} /></div>
      <div className="pg-st rv"><span className="num">{num}</span><h2 className="T">{title}</h2>{children}</div>
    </section>
  );
}

export function NumList({ items }: { items: ReactNode[] }) {
  return <ul className="pg-list">{items.map((t, i) => <li key={i}><span>{String(i + 1).padStart(2, '0')}</span><div>{t}</div></li>)}</ul>;
}

export function Steps({ items }: { items: [string, string][] }) {
  return <ol className="pg-steps">{items.map(([b, p]) => <li key={b} className="rv"><b>{b}</b><p>{p}</p></li>)}</ol>;
}

export function Cta({ img, title, text }: { img: string; title: ReactNode; text: string }) {
  return (
    <section className="pg-cta">
      <img className="ph" src={img} alt="" />
      <div className="in rv">
        <div><h2 className="T">{title}</h2><p>{text}</p></div>
        <div className="row"><a href="#book" className="bt r">Book a wash</a><a href={LINKS.whatsapp} target="_blank" rel="noopener" className="bt wab"><WaIcon />WhatsApp us</a><Link to="/locations" className="bt w">Find a store</Link></div>
      </div>
    </section>
  );
}
