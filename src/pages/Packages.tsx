import { Packages as PackagesSec, HowItWorks } from '../sections/Simple';
import Book from '../sections/Book';
import { Facts, Head, PageHero, Split, WEB, useTitle } from '../components/PageParts';
import { SV } from '../data/site';
import { useSite } from '../SiteContext';

const DETAIL: Record<string, { tag: string; label?: string; body: string[]; often: string; for: string }> = {
  express: { tag: 'Hand wash · wheels cleaned · chamois dry', for: 'Drivers on the go', often: 'Every 1–2 weeks',
    body: ['A quick, careful exterior hand wash and a far gentler alternative to brush machines. We hand wash with soft mitts and pH-balanced soap, clean the wheels and lift brake dust, then chamois-dry for a streak-free finish.', 'Mirrors, door frames and chrome get a final check before you drive away. Walk-ins are always welcome.'] },
  signature: { tag: 'Express + full vacuum · windows · tyre shine', for: 'A tidy cabin, fast', often: 'Every 2 weeks',
    body: ['The step up from Express. A microfibre hand wash of the panels, mirrors and handles, then a vacuum of carpets, mats and seats.', 'Glass is cleaned inside and out, tyres and rims are dressed, and the exterior gets a final inspection.'] },
  top: { tag: 'Signature + bug, sand & mud removal · door jambs · wax', label: 'Popular', for: 'Our most popular all-rounder', often: 'Every 2–4 weeks',
    body: ['Car-safe products loosen bugs, sand and mud from bumpers, mirrors and wheel wells. Door jambs, edges and seams are wiped clean.', 'It finishes with a protective wax that adds shine and helps guard against dirt, rain and UV. Ideal after a long highway run.'] },
  mini: { tag: 'Signature + spray polish · interior dressing', for: 'Keeping it sharp between details', often: 'Every 2–4 weeks',
    body: ['A fast in-between detail. A full Signature Wash, then a spray polish to boost gloss.', 'Interior dressing cleans, conditions and protects the dashboard and door panels, followed by a final check for streak-free glass and tyre shine.'] },
  polish: { tag: 'Top Seller + clay treatment · tar removal · hand polish', for: 'Dull, tired paint', often: 'Every 4–6 months',
    body: ['Turns dull paint glossy again. After a Top Seller Wash, a clay bar lifts embedded contaminants, brake dust and road grime, and tar spots are treated.', 'The paint is then hand polished to soften light swirls and oxidation, and sealed with a protective layer. Deeper scratches need our Paint Restoring package.'] },
  interior: { tag: 'Steam-cleaned seats, mats & carpets · stain removal · leather', for: 'Spills, stains, pets and kids', often: 'Every 3–4 months',
    body: ['A deep clean for the cabin. High-temperature steam lifts dust, bacteria and odours from seats, mats and carpets.', 'Fabric-safe treatments tackle spills, food marks and pet stains, and leather is cleaned and conditioned where fitted.'] },
  paint: { tag: 'Top Seller + scratch removal · machine polish', for: 'Scratches, swirls & oxidation', often: 'Every 6–12 months',
    body: ['Removes light-to-moderate scratches, oxidation and dullness. After a Top Seller Wash we work the paint with dual-action polishers and specialist compounds.', 'A machine polish brings back depth and gloss, and a protective sealant guards against UV, contaminants and humidity. Very deep scratches may need panel repair.'] },
  deluxe: { tag: 'Perfect hand polish · interior detail · wheel polish', for: 'Full inside-and-out refresh', often: 'Every 6–8 months',
    body: ['Full inside-and-out restoration: perfect hand polish and paint protection outside, a complete interior detail inside, and polished wheels.', 'Larger SUVs and 4WDs get deeper surface work, so allow extra time for bigger vehicles.'] },
  showroom: { tag: 'Paint restoring · detail deluxe · engine clean', label: 'The works', for: 'Resale, events, or “new car” feel', often: 'Every 4–6 months',
    body: ['Our flagship package. Full paint restoration for oxidation, swirls and scratches, the complete Detail Deluxe inside and out, and a careful engine-bay clean.', 'Engines are cleaned with gentle, water-controlled methods and safe degreasers to protect electrical and mechanical parts, then everything gets a final quality inspection.'] },
};

export default function PackagesPage() {
  useTitle('Packages', 'Hand car wash and detailing packages from Majestic1 Carwash: Express, Signature, Top Seller, Mini Detail, Perfect Polish, Interior Detail, Paint Restoring, Detail Deluxe and Showroom.');
  const { pickStd } = useSite();
  return (
    <>
      <PageHero img={WEB('packages-hero')} crumb="Packages" n={['09', 'Packages · 3 tiers']}
        title={<>Three ways<br />to <b>shine.</b></>}
        text="From a 20-minute Express wash to a full Showroom detail. Every package builds on the one before it, so you only pay for what your car needs." />
      <Facts items={[['$35', 'Washes from'], ['20–30 min', 'Typical wash'], ['1–3 hrs', 'Detailing'], ['100%', 'Happiness guarantee']]} />
      <PackagesSec />

      <section className="sec" style={{ background: '#fff' }}>
        <Head num="Every package, in detail" title={<>What's <b>included</b></>} text="Prices shown are for sedans at our NSW & QLD stores. Washes and Mini Detail cost $10 more for SUVs and $20 more for 4WDs and 7-seaters." />
        <div>
          {SV.map((s, i) => {
            const d = DETAIL[s.id];
            return (
              <div className="pkg rv" key={s.id}>
                <span className="pk-n">{String(i + 1).padStart(2, '0')} · {s.g}</span>
                <div><h3 className="T">{s.n}{d.label && <em>{d.label}</em>}</h3><p className="pk-tag">{d.tag}</p></div>
                <div className="pk-body">{d.body.map(p => <p key={p}>{p}</p>)}
                  <div className="pk-meta"><span>Time<b>{s.d}</b></span><span>Best for<b>{d.for}</b></span><span>How often<b>{d.often}</b></span></div></div>
                <div className="pk-p"><small>{s.k ? 'Sedan from' : 'Sedan'}</small><b>${s.p}</b><span>{s.k ? 'SUV $' + (s.p + 10) + ' · 4WD $' + (s.p + 20) : 'Larger vehicles cost extra'}</span><button className="bt d" onClick={() => pickStd(s.id)}>Book {s.n}</button></div>
              </div>
            );
          })}
        </div>
        <p className="pg-note">Craigieburn (VIC) has its own price board, including Paint Protection and Gtechniq ceramic coating. See the Craigieburn tab on our <a href="#prices" style={{ color: 'var(--red)' }}>prices page</a>.</p>
      </section>

      <Split img={WEB('packages-restore')} alt="Machine polishing a bonnet" num="Add-ons" title={<>Make it<br /><b>yours</b></>} dark>
        <p>Need something extra? Ask our team about engine-bay cleaning, headlight restoration, leather conditioning, deep mat cleaning, pet hair removal and heavy mud or sand extraction.</p>
        <p>At Craigieburn, premium upgrades can be added to any service when you book online.</p>
        <a href="#prices" className="bt w">See prices</a>
      </Split>
      <HowItWorks />
      <Book />
    </>
  );
}
