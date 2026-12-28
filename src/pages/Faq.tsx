import { Cta, PageHero, WEB, useTitle } from '../components/PageParts';
import { FAQS } from '../data/site';

const GROUPS: [string, string, [string, string][]][] = [
  ['General', 'questions', FAQS],
  ['Services &', 'timing', [
    ['What’s the difference between a car wash and a detail?', 'A wash removes surface dirt in under an hour. A detail decontaminates, corrects and protects the paint and deep-cleans every interior surface, and takes several hours.'],
    ['What does the Top Seller Wash include?', 'Everything in the Express Wash, plus a vacuum of the mats, carpet, seats and boot, door and boot jambs, interior windows and mirrors, and a dashboard and console wipe.'],
    ['Will hand washing scratch my paint?', 'No. We use soft microfibre mitts, pH-balanced shampoos and scratch-free techniques, never abrasive brushes.'],
    ['Can Paint Protection remove all scratches?', 'It reduces light-to-moderate scratches and swirl marks. Deep scratches that reach the base coat or primer may need further repair.'],
    ['Is engine cleaning safe?', 'Yes. We use gentle, water-controlled methods and safe degreasers to protect electrical and mechanical components. Ask our team to add an engine-bay clean.'],
    ['How often should I book a detail?', 'As a guide: Mini Detail every 2–4 weeks, Interior Detail every 3–4 months, Hand Polish or Showroom Detail every 4–6 months, and Paint Protection every 6–12 months.'],
    ['Do you detail luxury and performance cars?', 'Yes. Our team is experienced with premium, luxury and performance vehicles.'],
    ['Can you remove pet hair?', 'Yes. Pet hair removal is part of a thorough interior detail. Heavily affected cabins can take longer, so ask our team for a quote.'],
  ]],
  ['Prices &', 'booking', [
    ['Do you charge more for bigger vehicles?', 'Yes. Every service has three prices: sedan, SUV or wagon, and 4WD or 7-seater. For example, an Express Wash is $35, $45 or $55. Very heavy soiling may cost extra.'],
    ['Can I get same-day service?', 'Yes. Walk-ins are welcome for washes every day, and same-day detailing is often available. Call your store to check.'],
    ['How do I book online?', 'Choose your store, vehicle and package, pick a date and time, then add your details. Your booking goes straight to our store team and you’ll get a booking reference on screen.'],
    ['Should I remove anything from my car before I arrive?', 'Yes, please take out valuables, loose items and rubbish so we can clean every surface properly.'],
    ['Do you look after fleet and business vehicles?', 'Yes. Send us a message through the enquiry form on our locations page and our team will get back to you.'],
    ['Are your prices the same at every store?', 'Yes. All our stores use the same menu and prices, which you can see on our prices page.'],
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
