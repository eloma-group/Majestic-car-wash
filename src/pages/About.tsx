import { About as AboutSec, Band, HowItWorks, Membership } from '../sections/Simple';
import { Cards, Cta, Facts, Head, NumList, PageHero, Split, WEB, useTitle } from '../components/PageParts';

export default function AboutPage() {
  useTitle('About Us', 'Majestic1 Carwash hand washes and details every car by hand, with 50+ trained technicians across 10 locations in NSW, QLD and VIC.');
  return (
    <>
      <PageHero img={WEB('about-hero')} crumb="About us" n={['10', 'Locations · 3 states']}
        title={<>Washed by <b>hand.</b><br />Every time.</>}
        text="Majestic1 Carwash brings careful, hand-finished car care to shopping centres across NSW, QLD and VIC, so you can look after your car while you get on with your day." />
      <Facts items={[['5,000+', 'Happy customers'], ['50+', 'Trained technicians'], ['10', 'Locations'], ['7 days', 'Open 8am – 5pm']]} />
      <AboutSec />

      <Split img={WEB('about-team')} alt="Detailer hand washing a car" num="Our story" title={<>The royal<br /><b>treatment</b></>}>
        <p>At Majestic1, we believe a clean car is part of putting your best foot forward. Our trained teams hand wash and detail every vehicle with premium products and proven techniques, whether you need a quick express wash between errands or a full showroom detail before you sell.</p>
        <p>From the Hunter and the Central West to Queensland's coast and now Melbourne's north, we bring the same careful standard to every car, every day. Everyday hatches, family SUVs and 4WDs, work utes and luxury or performance cars all get the same attention.</p>
        <p>Our mission is simple: top-tier car care with speed, precision and a personal touch, so you're back on the road quickly in a car that looks and feels new.</p>
      </Split>

      <section className="sec">
        <Head num="What we stand for" title={<>Four things<br />we <b>never</b> skip</>} text="These values guide every wash and every detail, at every one of our stores." />
        <Cards items={[
          { t: 'Premium quality', p: 'Top-tier products and techniques for a spotless, showroom-level finish on every car that comes through our bays.' },
          { t: 'Customer first', p: 'Your satisfaction comes first. Our team goes the extra mile, and every service is backed by our 100% Happiness Guarantee.' },
          { t: 'Experienced team', p: 'Skilled, trained technicians who handle every vehicle with care and real attention to detail, from paintwork to door jambs.' },
          { t: 'Fast & reliable', p: 'Efficient service without cutting corners. Most washes take 20–30 minutes, so you’re back on the road sooner.' },
        ]} />
      </section>

      <Split img={WEB('about-eco')} alt="Water droplets on a car bonnet" num="Water-wise" title={<>Kinder to<br />the <b>planet</b></>} rev dark>
        <p>Looking after your car shouldn't cost the earth. Every Majestic1 site is set up to clean thoroughly while using as little water and as few harsh chemicals as possible.</p>
        <NumList items={[
          'Biodegradable, non-toxic cleaning products at every store',
          'Water-saving technology and minimal-water techniques',
          'pH-balanced, paint-safe shampoos',
          'Soft microfibre mitts and towels, never abrasive brushes',
        ]} />
      </Split>

      <section className="sec" style={{ background: '#fff' }}>
        <Head num="Why choose us" title={<>Why drivers<br /><b>keep coming back</b></>} />
        <Cards cols={4} items={[
          { t: 'Quality care', p: 'Trained staff using premium products and techniques, inside and out.' },
          { t: 'Quick & friendly', p: 'Efficient service that respects your time. Drive in while you shop and drive out gleaming.' },
          { t: 'Eco-smart', p: 'Water-saving technology and biodegradable cleaning products across our sites.' },
          { t: 'Great value', p: 'Wash and detail packages for every budget, plus memberships, loyalty cards and frequent-customer discounts.' },
        ]} />
      </section>

      <Band />
      <HowItWorks />
      <Membership />
      <Cta img={WEB('packages-hero')} title={<>Come and see<br />the <b>difference</b></>} text="Walk in at any of our 10 stores, or book ahead for detailing. We'll take it from there." />
    </>
  );
}
