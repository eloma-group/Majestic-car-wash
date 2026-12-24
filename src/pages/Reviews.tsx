import { Band, Reviews as ReviewsSec } from '../sections/Simple';
import { Cards, Cta, Head, PageHero, Steps, WEB, useTitle } from '../components/PageParts';
import { LINKS } from '../data/site';

export default function ReviewsPage() {
  useTitle('Reviews', 'What drivers say about Majestic1 Carwash. Read and write reviews on Google and Trustpilot.');
  return (
    <>
      <PageHero img={WEB('reviews-hero')} crumb="Reviews" n={['5,000+', 'Happy customers']}
        title={<>What drivers<br /><b>say.</b></>}
        text="Thousands of cars washed and detailed across our stores. Here's what our customers tell us, and where you can share your own experience.">
        <a className="bt r" href={LINKS.googleReviews} target="_blank" rel="noopener">Read Google reviews</a><a className="bt w" href={LINKS.trustpilot} target="_blank" rel="noopener">Trustpilot</a>
      </PageHero>
      <ReviewsSec />
      <Band />
      <section className="sec">
        <Head num="What customers mention most" title={<>The things<br />we <b>hear</b></>} text="The same few themes come up again and again in what our customers tell us." />
        <Cards cols={4} items={[
          { t: 'Attention to detail', p: 'Door jambs, wheels, glass and trim: the spots other washes skip are where we take our time.' },
          { t: 'Friendly team', p: 'Customers regularly mention our staff by name, and that they always make room for their car.' },
          { t: 'Quick turnaround', p: 'Most washes take 20–30 minutes, so you can finish your shopping and drive straight off.' },
          { t: 'Fair prices', p: 'Clear, competitive pricing for personal and business vehicles, with no surprises at the counter.' },
        ]} />
      </section>
      <section className="sec" style={{ background: '#fff' }}>
        <Head num="Had a great wash?" title={<>Leave us<br />a <b>review</b></>} text="Reviews help other drivers find a car wash they can trust, and they help our team keep improving. It only takes a minute." />
        <Steps items={[
          ['Choose a platform', 'Google is best for your local store; Trustpilot for independent, verified reviews.'],
          ['Name your store', 'Let us know which location you visited and the service you had.'],
          ['Tell it straight', 'What went well, and anything we could do better next time.'],
          ['Not happy?', 'Tell us before you leave. Our 100% Happiness Guarantee means we’ll make it right.'],
        ]} />
        <div className="gq-acts" style={{ marginTop: 44 }}>
          <a className="bt r" href={LINKS.googleWrite} target="_blank" rel="noopener">Write a Google review</a>
          <a className="bt d" href={LINKS.trustpilotWrite} target="_blank" rel="noopener">Write on Trustpilot</a>
        </div>
      </section>
      <Cta img={WEB('work-hero')} title={<>See it for<br /><b>yourself</b></>} text="Walk in at any store, or book ahead for detailing. Then tell us how we did." />
    </>
  );
}
