import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, WEB } from '../components/PageParts';
import { POSTS } from '../data/blog';
import Img from '../components/Img';

export default function BlogPage() {
  const cats = ['All', ...Array.from(new Set(POSTS.map(p => p.cat)))];
  const [cat, setCat] = useState('All');
  const [feat, ...rest] = POSTS;
  const list = cat === 'All' ? rest : POSTS.filter(p => p.cat === cat);
  return (
    <>
      <PageHero img={WEB('blog-hero')} crumb="Blog" n={[String(POSTS.length), 'Articles']}
        title={<>From the<br /><b>blog.</b></>}
        text="Advice from our team on keeping your car looking its best between visits: washing, detailing, paint care and protection." />
      <section className="sec" id="blog">
        {cat === 'All' && (
          <Link to={'/blog/' + feat.slug} className="blog-feat rv">
            <div className="bi"><Img className="ph" src={feat.img} alt="" sizes="(max-width: 900px) 100vw, 60vw" /></div>
            <div className="bx"><span className="bf-cat">Featured · {feat.cat}</span><h2>{feat.title}</h2><p>{feat.excerpt}</p><span className="bm">{feat.date} · {feat.read}</span><span className="lnk">Read article <i></i></span></div>
          </Link>
        )}
        <div className="filt blog-cats">{cats.map(c => <button key={c} className={cat === c ? 'on' : undefined} onClick={() => setCat(c)}>{c}</button>)}</div>
        <div className="blog">
          {list.map(p => (
            <Link key={p.slug} className="bc rv" to={'/blog/' + p.slug}>
              <div className="bi"><Img className="ph" src={p.img} alt="" sizes="(max-width: 900px) 100vw, 33vw" /></div>
              <span className="bt2">{p.cat}</span><h3>{p.title}</h3><p className="ex">{p.excerpt}</p><span className="bm">{p.date} · {p.read}</span><span className="lnk">Read article <i></i></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
