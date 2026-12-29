import { Cta, PageHero, WEB } from '../components/PageParts';
import { FAQ_GROUPS as GROUPS } from '../data/faq';


export default function FaqPage() {
  const total = GROUPS.reduce((a, g) => a + g[2].length, 0);
  return (
    <>
      <PageHero img={WEB('faq-hero')} crumb="FAQ" n={[String(total), 'Answers']}
        title={<>Good<br /><b>questions.</b></>}
        text="Everything you need to know before you visit. Can't find your answer? Message us on WhatsApp or call your nearest store." />
      <section className="sec" id="faq">
        {GROUPS.map(([a, b, items], gi) => (
          <div className="faq-g" key={a + b}>
            <div><span className="num">{String(gi + 1).padStart(2, '0')} — Topic</span><h2 className="T">{a}<br /><b>{b}</b></h2></div>
            <div className="faq">
              {items.map(([q, ans], i) => (
                <details key={q} open={gi === 0 && i === 0}><summary><div><span>{String(i + 1).padStart(2, '0')}</span>{q}</div></summary><p>{ans}</p></details>
              ))}
            </div>
          </div>
        ))}
      </section>
      <Cta img={WEB('about-hero')} title={<>Still have<br />a <b>question?</b></>} text="Our team is happy to help. Message us on WhatsApp or drop in at any of our stores, 7 days a week." />
    </>
  );
}
