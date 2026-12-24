import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, WEB, useTitle } from '../components/PageParts';
import { POSTS } from '../data/blog';

export default function BlogPage() {
  useTitle('Car Care Blog', 'Car care tips from the Majestic1 Carwash team: detailing guides, paint care, ceramic coating, seasonal advice and local guides.');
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
            <div className="bi"><img className="ph" src={feat.img} alt="" /></div>
            <div className="bx"><span className="bf-cat">Featured · {feat.cat}</span><h3>{feat.title}</h3><p>{feat.excerpt}</p><span className="bm">{feat.date} · {feat.read}</span><span className="lnk">Read article <i></i></span></div>
          </Link>
        )}
        <div className="filt blog-cats">{cats.map(c => <button key={c} className={cat === c ? 'on' : undefined} onClick={() => setCat(c)}>{c}</button>)}</div>
        <div className="blog">
          {list.map(p => (
            <Link key={p.slug} className="bc rv" to={'/blog/' + p.slug}>
              <div className="bi"><img className="ph" src={p.img} alt="" /></div>
              <span className="bt2">{p.cat}</span><h4>{p.title}</h4><p className="ex">{p.excerpt}</p><span className="bm">{p.date} · {p.read}</span><span className="lnk">Read article <i></i></span>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 44 }}><a className="bt d" href="https://www.majestic1carwash.com/blogs/" target="_blank" rel="noopener">More on majestic1carwash.com ↗</a></div>
      </section>
    </>
  );
}
