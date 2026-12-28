import { Ceramic as CeramicSec, Faq } from '../sections/Simple';
import Book from '../sections/Book';
import { Cards, Facts, Head, NumList, PageHero, Split, Steps, WEB, useTitle } from '../components/PageParts';
import { useSite } from '../SiteContext';
import type { MouseEvent } from 'react';

const CERAMIC_FAQ: [string, string][] = [
  ['How long does a ceramic coating last?', 'It depends on the product and how the car is looked after, typically 3–9 years. Our Gtechniq ceramic package gives up to 5 years of protection when the aftercare and inspection requirements are followed.'],
  ['Is a ceramic coating the same as wax?', 'No. Wax sits on top of the paint and lasts a few weeks. A ceramic coating chemically bonds to the clear coat, forming a hard, glass-like layer that lasts years.'],
  ['Will it make my car scratch-proof?', 'No coating is scratch-proof. Ceramic is harder than factory clear coat and resists light wash swirls, but it won’t stop stone chips, key scratches or impacts.'],
  ['Do I need paint correction first?', 'Yes. A coating locks in whatever is underneath it, so swirls and light scratches are machine polished out before the coating goes on.'],
  ['How soon can I wash my car?', 'Keep it dry for at least 12 hours after application, and avoid detergent or shampoo washes for the first 7 days while the coating cures.'],
  ['Can I use an automatic car wash afterwards?', 'We don’t recommend it. Brush and tunnel washes abrade coatings and can affect your guarantee. A gentle hand wash is best, which is exactly what we do.'],
  ['Do I need to come back for inspections?', 'Gtechniq guarantees require a yearly inspection with the accredited detailer who applied the coating. Bring the car in reasonably clean and we’ll check it over.'],
  ['How much does it cost?', 'Ceramic coating is priced by quote, because it depends on vehicle size, paint condition and how much correction is needed. Ask our team for a quote at any location.'],
];

export default function CeramicPage() {
  useTitle('Gtechniq Ceramic Coating', 'Gtechniq ceramic coating applied by accredited technicians at Majestic1 Carwash. 9H protection on paint and wheels, up to 5 years, with full paint correction first.');
  const { pickService } = useSite();
  const quote = (e: MouseEvent) => { e.preventDefault(); pickService('ceramic'); };
  return (
    <>
      <PageHero img={WEB('ceramic-hero')} crumb="Ceramic coating" n={['9H', 'Ceramic hardness']}
        title={<>Gtechniq<br /><b>accredited.</b></>}
        text="Long-lasting gloss and protection, applied by Gtechniq-accredited technicians after full decontamination and paint correction.">
        <a href="#book" className="bt r" onClick={quote}>Book a ceramic quote</a><a className="bt w" href="https://www.guarantee.gtechniq.com.au/" target="_blank" rel="noopener">Guarantee site ↗</a>
      </PageHero>
      <Facts items={[['9H', 'Coating hardness'], ['Up to 5 yrs', 'Protection'], ['Paint + wheels', 'Coated'], ['Accredited', 'Gtechniq technicians']]} />
      <CeramicSec />

      <section className="sec">
        <Head num="Why ceramic" title={<>Protection that<br /><b>lasts years</b></>} text="A ceramic coating is liquid silica that bonds to your car's clear coat and cures into a hard, glossy, water-repellent layer." />
        <Cards cols={3} items={[
          { t: 'Deep, lasting gloss', p: 'A glass-like layer sharpens reflections and colour depth, and keeps it that way for years rather than weeks.' },
          { t: 'Water & dirt repellent', p: 'Strong water beading means rain and grime slide off, so the car stays cleaner for longer.' },
          { t: 'Easier washing', p: 'Bugs, tar, brake dust and bird droppings release with a gentle wash instead of hard scrubbing.' },
          { t: 'UV & chemical defence', p: 'Helps prevent fading and oxidation under the harsh Australian sun, and resists sap and bird-dropping etching.' },
          { t: 'Swirl resistance', p: 'Harder than factory clear coat, so everyday wash marring is reduced.' },
          { t: 'Protects resale value', p: 'Paint that still looks new years later makes a real difference when it’s time to sell.' },
        ]} />
      </section>

      <section className="sec" style={{ background: '#fff' }}>
        <Head num="The process" title={<>Done properly,<br /><b>step by step</b></>} text="Most of the work happens before the coating goes on. Allow a full day; we'll confirm timing when we quote." />
        <Steps items={[
          ['Inspect', 'We check the paint under proper lighting and agree the level of correction with you.'],
          ['Foam & hand wash', 'Touchless snow foam, then a careful hand wash with pH-neutral shampoo.'],
          ['Decontaminate', 'Iron fallout and tar removal, then a clay bar until the paint is glass-smooth.'],
          ['Correct', 'Machine polishing removes swirls and light defects, because the coating locks in what’s underneath.'],
          ['IPA panel wipe', 'Polishing oils are removed so the coating bonds directly to the clear coat.'],
          ['Coat', 'A 9H Gtechniq ceramic coating is applied panel by panel to paint and wheels, then levelled.'],
          ['Cure', 'The car stays dry for at least 12 hours while the coating sets.'],
          ['Handover', 'We walk you through aftercare and how to register your Gtechniq guarantee.'],
        ]} />
      </section>

      <Split img={WEB('ceramic-beading')} alt="Water beading on coated paint" num="Wax vs sealant vs ceramic" title={<>How long<br />it <b>lasts</b></>}>
        <div className="pg-tw" style={{ marginBottom: 10 }}><table className="pg-t" style={{ minWidth: 0 }}>
          <thead><tr><th>Protection</th><th>Typical life</th><th>Bond</th></tr></thead>
          <tbody>
            <tr><td>Carnauba wax</td><td>4–8 weeks</td><td>Sits on top</td></tr>
            <tr><td>Polymer sealant</td><td>3–6 months</td><td>Sits on top</td></tr>
            <tr className="hl"><td>Ceramic coating</td><td>Years</td><td>Bonds to clear coat</td></tr>
          </tbody>
        </table></div>
        <p>Factory clear coat is relatively soft. A cured ceramic coating is far harder and can only be removed by machine polishing, which is why it outlasts wax and sealants by years.</p>
      </Split>

      <Split img={WEB('ceramic-wheels')} alt="Clean alloy wheel" num="Aftercare" title={<>Keep it<br /><b>beading</b></>} rev dark>
        <NumList items={[
          'Keep the car dry and undercover for at least 12 hours after application',
          'No detergent or shampoo washes for the first 7 days',
          'Avoid automatic brush and tunnel washes, and stiff brushes',
          'Wash with a pH-neutral shampoo and the two-bucket method, then dry with a plush microfibre towel',
          'Remove bird droppings and sap promptly, even on a coated car',
          'Return once a year for your guarantee inspection',
        ]} />
        <a href="#book" className="bt w" onClick={quote}>Book a ceramic quote</a>
      </Split>

      <section className="sec">
        <Head num="The guarantee" title={<>Why <b>accreditation</b><br />matters</>} text="Gtechniq's manufacturer guarantee only applies when the coating is installed by an accredited detailer. Terms are set by Gtechniq and vary by coating." />
        <Cards cols={4} items={[
          { t: 'Accredited install', p: 'The coating must be applied by a Gtechniq-accredited detailer, like our technicians.' },
          { t: 'Register it', p: 'Register and check your coating guarantee on the Gtechniq Australia guarantee site.' },
          { t: 'Annual inspection', p: 'Return to the applying detailer every 12 months with the car reasonably clean.' },
          { t: 'Know the limits', p: 'Stone chips, neglect and damage from non-approved products aren’t covered. Ask us for the full terms.' },
        ]} />
        <div className="gq-acts" style={{ marginTop: 40 }}><a className="bt r" href="#book" onClick={quote}>Book a ceramic quote</a><a className="bt d" href="https://www.guarantee.gtechniq.com.au/" target="_blank" rel="noopener">Gtechniq guarantee site ↗</a></div>
      </section>
      <Faq items={CERAMIC_FAQ} num="Ceramic FAQ" />
      <Book />
    </>
  );
}
