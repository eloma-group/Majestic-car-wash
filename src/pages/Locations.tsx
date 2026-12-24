import { useState } from 'react';
import LocationsSec from '../sections/Locations';
import Book from '../sections/Book';
import { Facts, Head, PageHero, WEB, useTitle } from '../components/PageParts';
import { LOCATIONS, locAddr, locHours, mapHref, telHref, type Loc } from '../data/site';
import { useSite } from '../SiteContext';

const ABOUT: Record<string, { centre?: string; p: string }> = {
  Craigieburn: { p: 'Our first Victorian store brings the full Majestic1 range to Melbourne’s north: hand washes, premium detailing, paint protection and Gtechniq ceramic coating, with its own Craigieburn price board.' },
  'Salamander Bay': { p: 'Serving Port Stephens and the Tomaree Peninsula. Full washes take around 25–40 minutes, Express washes can be booked ahead online, and luxury detailing is available.' },
  Greenhills: { centre: 'Stockland Green Hills', p: 'Find us in both the rooftop and ground carparks at Stockland Green Hills, East Maitland. Open late until 7pm on Thursdays for late-night shopping.' },
  Forster: { centre: 'Stockland Forster, next to Bunnings', p: 'Coastal humidity, sand and salt air are tough on paint, so regular washes and protection matter here. We happily take 4WDs and larger vehicles.' },
  Orange: { p: 'Looking after cars across the Central West. Walk-ins and same-day appointments are available, and most washes take 20–35 minutes.' },
  Dubbo: { p: 'Enter via Bultje Street. Most packages take around 30 minutes, with online booking and full detailing available for long-distance and highway cars.' },
  'Goulburn Square': { centre: 'Goulburn Square', p: 'On Auburn Street, one of Goulburn’s main streets, and a natural stop on the Sydney–Canberra run. Ideal for clearing bugs and road grime mid-trip.' },
  Bundaberg: { p: 'Strong sun, humidity and coastal air make regular care important. Most services take 25–30 minutes, and you can book online.' },
  'Hervey Bay': { centre: 'Stockland Hervey Bay', p: 'Sedans, SUVs and utes all welcome. A standard wash takes around 25–30 minutes, so it fits neatly into your shopping trip.' },
  Carseldine: { p: 'Serving Brisbane’s northern suburbs. Call the store for directions and to check availability for detailing.' },
};

function Store({ l, onMap }: { l: Loc; onMap: (l: Loc) => void }) {
  const { setBookLoc } = useSite();
  const a = ABOUT[l.name];
  return (
    <div className="store rv">
      <div className="s-top"><div><span>{l.state}</span><h3 className="T">{l.name}{l.isNew && <em>New</em>}</h3></div></div>
      <div className="s-body">
        <p>{a.p}</p>
        <dl>
          <dt>Address</dt><dd>{locAddr(l)}</dd>
          {a.centre && <><dt>Centre</dt><dd>{a.centre}</dd></>}
          <dt>Hours</dt><dd>{locHours(l)}</dd>
          <dt>Phone</dt><dd><a href={telHref(l.phone)}>{l.phone}</a></dd>
        </dl>
      </div>
      <div className="s-acts">
        <a className="p" href="#book" onClick={() => setBookLoc(l.name)}>Book here</a>
        {l.address ? <button onClick={() => onMap(l)}>Show on map</button> : <a href={telHref(l.phone)}>Call store</a>}
        {l.address && <a href={mapHref(l)} target="_blank" rel="noopener">Directions ↗</a>}
      </div>
    </div>
  );
}

export default function LocationsPage() {
  useTitle('Locations', 'Majestic1 Carwash locations: Salamander Bay, East Maitland (Greenhills), Forster, Orange, Dubbo, Goulburn, Bundaberg, Hervey Bay, Carseldine and Craigieburn. Open 7 days.');
  const [map, setMap] = useState<Loc>(LOCATIONS[1]);
  const showMap = (l: Loc) => {
    setMap(l);
    document.getElementById('storemap')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const states: Loc['state'][] = ['NSW', 'QLD', 'VIC'];
  return (
    <>
      <PageHero img={WEB('locations-hero')} crumb="Locations" n={['10', 'Stores · NSW, QLD & VIC']}
        title={<>Find your<br /><b>nearest.</b></>}
        text="Hand car wash and detailing at shopping centres across NSW, QLD and VIC. Drive in while you shop and drive out gleaming." />
      <Facts items={[['6', 'NSW stores'], ['3', 'QLD stores'], ['1', 'New VIC store'], ['8am–5pm', 'Open 7 days']]} />
      <LocationsSec />

      <section className="sec" style={{ background: '#fff' }}>
        <Head num="Store guide" title={<>Every store,<br /><b>at a glance</b></>} text="Addresses, hours and a little local knowledge for each of our stores. Public holiday hours may vary, so call ahead." />
        {states.map(st => (
          <div key={st} style={{ marginBottom: 60 }}>
            <div className="mgrp"><h5 style={{ marginTop: 0, marginBottom: 24 }}>{st === 'NSW' ? 'New South Wales' : st === 'QLD' ? 'Queensland' : 'Victoria'}</h5></div>
            <div className="stores">{LOCATIONS.filter(l => l.state === st).map(l => <Store key={l.name} l={l} onMap={showMap} />)}</div>
          </div>
        ))}
        <div className="pg-map rv" id="storemap">
          <div className="mt"><span className="num">{map.state}</span><h3 className="T">Majestic1<br /><b>{map.name}</b></h3><p>{locAddr(map)}</p><p>{locHours(map)} · <a href={telHref(map.phone)} style={{ color: 'var(--ink)' }}>{map.phone}</a></p>
            <a className="bt d" href={mapHref(map)} target="_blank" rel="noopener" style={{ alignSelf: 'flex-start', marginTop: 10 }}>Get directions ↗</a></div>
          <iframe title={'Map of Majestic1 Carwash ' + map.name} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(map.address)}&output=embed`}></iframe>
        </div>
      </section>
      <Book />
    </>
  );
}
