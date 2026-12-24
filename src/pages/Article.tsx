import { Link, Navigate, useParams } from 'react-router-dom';
import { PageHero, useTitle } from '../components/PageParts';
import { POSTS, getPost } from '../data/blog';
import { LINKS } from '../data/site';
import { WaIcon } from '../components/icons';

export default function ArticlePage() {
  const { slug = '' } = useParams();
  const post = getPost(slug);
  useTitle(post?.title ?? 'Blog', post?.excerpt);
  if (!post) return <Navigate to="/blog" replace />;
  const more = POSTS.filter(p => p.slug !== post.slug).slice(0, 5);
  return (
    <>
      <PageHero img={post.img} crumb={'Blog · ' + post.cat} title={post.title} text={`${post.date} · ${post.read}`}>
        <Link to="/blog" className="bt w">← All articles</Link><a href="#book" className="bt r">Book a wash</a>
      </PageHero>
      <section className="sec">
        <div className="art">
          <article className="art-body">
            <p className="lead">{post.excerpt}</p>
            {post.body.map(b => (
              <div key={b.h}>
                <h2>{b.h}</h2>
                {b.p?.map(t => <p key={t}>{t}</p>)}
                {b.ul && <ul>{b.ul.map(t => <li key={t}>{t}</li>)}</ul>}
              </div>
            ))}
            {post.source && <p className="art-src">Adapted from the original article on <a href={post.source} target="_blank" rel="noopener">majestic1carwash.com ↗</a></p>}
          </article>
          <aside className="art-side">
            <div className="art-box"><h6>Book a wash</h6><p>Walk in at any of our 10 stores, or book ahead for detailing.</p><a href="#book" className="bt r">Book online</a><a href={LINKS.whatsapp} target="_blank" rel="noopener" className="bt wab" style={{ width: '100%', marginTop: 10 }}><WaIcon />WhatsApp</a></div>
            <div className="art-box"><h6>More articles</h6><ul>{more.map(p => <li key={p.slug}><Link to={'/blog/' + p.slug}>{p.title}</Link></li>)}</ul></div>
          </aside>
        </div>
      </section>
    </>
  );
}
