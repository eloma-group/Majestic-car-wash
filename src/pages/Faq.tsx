import { Cta, PageHero, WEB, useTitle } from '../components/PageParts';
import { FAQS } from '../data/site';

const GROUPS: [string, string, [string, string][]][] = [
  ['General', 'questions', FAQS],
  ['Services &', 'timing', [
    ['What’s the difference between a car wash and a detail?', 'A wash removes surface dirt in under an hour. A detail decontaminates, corrects and protects the paint and deep-cleans every interior surface, and takes several hours.'],
    ['Is waxing included in the Top Seller wash?', 'Yes. Every Top Seller wash finishes with a protective wax, after bug, sand and mud removal and a clean of the door jambs.'],
    ['Will hand washing scratch my paint?', 'No. We use soft microfibre mitts, pH-balanced shampoos and scratch-free techniques, never abrasive brushes.'],
    ['Can paint restoration remove all scratches?', 'Light-to-moderate scratches can be removed. Deep scratches that reach the base coat or primer may need further repair.'],
    ['Is engine cleaning safe?', 'Yes. We use gentle, water-controlled methods and safe degreasers to protect electrical and mechanical components. Engine cleaning is part of our Showroom package.'],
    ['How often should I book a detail?', 'As a guide: Mini Detail every 2–4 weeks, Interior Detail every 3–4 months, Perfect Polish every 4–6 months, Detail Deluxe every 6–8 months and Paint Restoring every 6–12 months.'],
    ['Do you detail luxury and performance cars?', 'Yes. Our team is experienced with premium, luxury and performance vehicles.'],
    ['Can you remove pet hair?', 'Yes. Pet hair removal is part of a thorough interior detail. Heavily affected cabins can take longer, so ask our team for a quote.'],
  ]],
  ['Prices &', 'booking', [
    ['Do you charge more for bigger vehicles?', 'Our washes and Mini Detail cost $10 more for SUVs and wagons and $20 more for 4WDs and 7-seaters. Detailing prices are for sedans, and larger vehicles cost extra.'],
    ['Can I get same-day service?', 'Yes. Walk-ins are welcome for washes every day, and same-day detailing is often available. Call your store to check.'],
    ['How do I book online?', 'Choose your store, vehicle and package, pick a date and time, then add your details. You’ll get a booking reference to send to our team on WhatsApp, who will confirm your booking.'],
    ['Should I remove anything from my car before I arrive?', 'Yes, please take out valuables, loose items and rubbish so we can clean every surface properly.'],
    ['Do you look after fleet and business vehicles?', 'Yes. Send us a message through the enquiry form on our locations page and our team will get back to you.'],
    ['Are your prices the same at every store?', 'Our NSW and QLD stores share one price list. Our new Craigieburn store in VIC has its own price board, which you can see on our prices page.'],
  ]],
  ['Ceramic', 'coating', [
    ['Do you offer ceramic coating?', 'Yes. Majestic1 Carwash is a registered Gtechniq partner and our coatings are applied by Gtechniq-accredited technicians, with up to 5 years of protection. Available at select locations, including Craigieburn.'],
    ['Do I need paint correction first?', 'Yes. A coating locks in whatever is underneath it, so we decontaminate and machine polish the paint before coating.'],
    ['How soon can I wash my car after coating?', 'Keep it dry for at least 12 hours, and avoid detergent washes for the first 7 days.'],
    ['Can I use an automatic car wash afterwards?', 'We don’t recommend it. Brush and tunnel washes abrade coatings. A gentle hand wash is best.'],
  ]],
];

export default function FaqPage() {
  useTitle('FAQ', 'Answers to common questions about Majestic1 Carwash: services, timing, prices, booking, memberships and Gtechniq ceramic coating.');
  const total = GROUPS.reduce((a, g) => a + g[2].length, 0);
  return (
    <>
      <PageHero img={WEB('faq-hero')} crumb="FAQ" n={[String(total), 'Answers']}
        title={<>Good<br /><b>questions.</b></>}
        text="Everything you need to know before you visit. Can't find your answer? Message us on WhatsApp or call your nearest store." />
      <section className="sec" id="faq">
        {GROUPS.map(([a, b, items], gi) => (
          <div className="faq-g" key={a + b}>
            <div><span className="num">{String(gi + 1).padStart(2, '0')} — Topic</span><h3 className="T">{a}<br /><b>{b}</b></h3></div>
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
