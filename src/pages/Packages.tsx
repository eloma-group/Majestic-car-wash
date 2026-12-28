import { Packages as PackagesSec, HowItWorks } from '../sections/Simple';
import Book from '../sections/Book';
import { Facts, Head, PageHero, Split, WEB, useTitle } from '../components/PageParts';
import { MENU, VEHICLES } from '../data/site';
import { useSite } from '../SiteContext';

const DETAIL: Record<string, { tag: string; body: string[]; often: string; for: string }> = {
  express: { tag: 'Rinse · shampoo wash · wheels · windows · tyre shine', for: 'Drivers on the go', often: 'Every 1–2 weeks',
    body: ['A quick, careful exterior hand wash and a far gentler alternative to brush machines. A high-pressure rinse and shampoo wash, then the wheels are cleaned and the exterior windows wiped.', 'Tyres are dressed with tyre shine before you drive away. Walk-ins are always welcome.'] },
  top: { tag: 'Express + full vacuum · door jambs · interior glass · dash wipe', for: 'Our most popular all-rounder', often: 'Every 2–4 weeks',
    body: ['Everything in the Express Wash, plus the inside. Mats, carpets, seats and the boot are vacuumed, and door and boot jambs are wiped clean.', 'Interior windows and mirrors are cleaned and the dashboard and console get a wipe-down. The everyday favourite.'] },
  polish: { tag: 'Hybrid liquid polish · clay bar · tar & bug removal', for: 'Dull, tired paint', often: 'Every 4–6 months',
    body: ['Turns dull paint glossy again. A clay bar lifts embedded contaminants, and tar, bugs and road grime are removed.', 'The paint is hand polished with a hybrid liquid polish and finished with a protective hand-applied layer and tyre shine.'] },
  mini: { tag: 'Top Seller + foam wash · spray wax sealant · dash & trims', for: 'Keeping it sharp between details', often: 'Every 2–4 weeks',
    body: ['A fast in-between detail. A full Top Seller Wash with a foam pre-wash, then a protective spray wax sealant for extra gloss.', 'The dashboard and door trims are cleaned and conditioned, and the mats get a deep clean.'] },
  interior: { tag: 'Leather care · carpet extraction · seat shampoo · trims', for: 'Spills, stains, pets and kids', often: 'Every 3–4 months',
    body: ['A deep clean for the cabin. Carpets are extracted and fabric seats shampooed to lift dirt, stains and odours.', 'Leather seats are cleaned and conditioned, and the dashboard, internal trims, console and door surfaces are detailed.'] },
  showroom: { tag: 'Top Seller + polish & clay bar · full interior detail · wheels', for: 'Resale, events, or “new car” feel', often: 'Every 4–6 months',
    body: ['Our complete inside-and-out detail. A Top Seller Wash with foam wash, a hybrid liquid polish and clay bar treatment for the paint.', 'Inside, a full interior detail. Outside, the wheels are detailed and exterior trims conditioned. Our best value package.'] },
  paint: { tag: 'Clay bar · scratch & swirl reduction · compound polish · wheels', for: 'Scratches, swirls & oxidation', often: 'Every 6–12 months',
    body: ['Brings back depth and gloss. After a clay bar treatment, scratches and swirl marks are reduced and the paint is spot-buffed where needed.', 'A hybrid compound polish restores the shine, and the alloy wheels are detailed. Very deep scratches may need panel repair.'] },
  ceramic: { tag: 'Decontamination · paint correction · 9H Gtechniq coating', for: 'Long-term gloss & protection', often: 'Up to 5 years',
    body: ['Applied by Gtechniq-accredited technicians. The car is foam washed, decontaminated and clay barred, then machine polished to correct the paint.', 'After an IPA panel wipe, a 9H ceramic coating goes on the paint and wheels for a hydrophobic, high-gloss finish. Priced by quote at select locations.'] },
};

const ITEMS = MENU.flatMap(g => g.items.map(s => ({ ...s, grp: g.short })));

export default function PackagesPage() {
  useTitle('Packages', 'Hand car wash and detailing packages from Majestic1 Carwash: Express Wash, Top Seller Wash, Hand Polish, Mini Detail, Interior Detail, Showroom Detail, Paint Protection and Gtechniq ceramic coating.');
  const { pickService } = useSite();
  return (
    <>
      <PageHero img={WEB('packages-hero')} crumb="Packages" n={[String(ITEMS.length).padStart(2, '0'), 'Packages · 3 tiers']}
        title={<>Three ways<br />to <b>shine.</b></>}
        text="From a 20-minute Express Wash to a full Showroom Detail and ceramic coating. Pick what your car needs, priced by vehicle size." />
      <Facts items={[['$35', 'Washes from'], ['20–30 min', 'Typical wash'], ['1–3 hrs', 'Detailing'], ['100%', 'Happiness guarantee']]} />
      <PackagesSec />

      <section className="sec" style={{ background: '#fff' }}>
        <Head num="Every package, in detail" title={<>What's <b>included</b></>} text="One menu at every store. Prices are by vehicle size: sedan, SUV, and 4WD or 7-seater." />
        <div>
          {ITEMS.map((s, i) => {
            const d = DETAIL[s.id];
            return (
              <div className="pkg rv" key={s.id}>
                <span className="pk-n">{String(i + 1).padStart(2, '0')} · {s.grp}</span>
                <div><h3 className="T">{s.n}{s.tag && <em>{s.tag}</em>}</h3><p className="pk-tag">{d.tag}</p></div>
                <div className="pk-body">{d.body.map(p => <p key={p}>{p}</p>)}
                  <div className="pk-meta"><span>Time<b>{s.d}</b></span><span>Best for<b>{d.for}</b></span><span>How often<b>{d.often}</b></span></div></div>
                <div className="pk-p">
                  {s.ps
                    ? <><small>{VEHICLES[0].label}</small><b>${s.ps[0]}</b><span>{VEHICLES[1].label} ${s.ps[1]} · 4WD ${s.ps[2]}</span></>
                    : <><small>Price</small><b>Quote</b><span>Select locations</span></>}
                  <button className="bt d" onClick={() => pickService(s.id)}>{s.ps ? 'Book ' + s.n : 'Get a quote'}</button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Split img={WEB('packages-restore')} alt="Machine polishing a bonnet" num="Add-ons" title={<>Make it<br /><b>yours</b></>} dark>
        <p>Need something extra? Add headlight restoration, a machine cut &amp; polish, leather conditioning, deep seat or mat cleaning, pet hair removal or heavy mud and sand extraction.</p>
        <p>Premium upgrades can be added to any service when you book online.</p>
        <a href="#prices" className="bt w">See prices</a>
      </Split>
      <HowItWorks />
      <Book />
    </>
  );
}
