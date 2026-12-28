import PricesSec from '../sections/Prices';
import Book from '../sections/Book';
import { Cards, Facts, Head, PageHero, Split, WEB, useTitle } from '../components/PageParts';
import { Membership } from '../sections/Simple';

export default function PricesPage() {
  useTitle('Prices', 'Majestic1 Carwash price list: hand washes from $35, detailing from $149 and full Showroom details from $350. One menu at every store, priced for sedans, SUVs and 4WDs.');
  return (
    <>
      <PageHero img={WEB('prices-hero')} crumb="Prices" n={['$35', 'Hand washes from']}
        title={<>Clear prices.<br /><b>No surprises.</b></>}
        text="One menu at every store. Choose your vehicle and the prices update instantly. Tap any service to start a booking with it already selected." />
      <Facts items={[['$35', 'Express wash'], ['$75', 'Top Seller wash'], ['$130+', 'Polish & detailing'], ['$350', 'Showroom detail']]} />
      <PricesSec />

      <section className="sec">
        <Head num="How pricing works" title={<>Good to<br /><b>know</b></>} text="A few simple rules so you know exactly what you'll pay before you arrive." />
        <Cards cols={4} items={[
          { t: 'Vehicle size', p: 'Every service has three prices: sedan, SUV or wagon, and 4WD or 7-seater. Pick your vehicle on the menu to see yours.' },
          { t: 'Same at every store', p: 'All our NSW, QLD and VIC stores use the same menu, so the price you see is the price you pay at any location.' },
          { t: 'Premium upgrades', p: 'Add extras like headlight restoration, clay bar or leather conditioning to any service. Heavy mud, sand or pet hair is quoted by our team.' },
          { t: 'Ceramic coating', p: 'Priced by quote because it depends on vehicle size, paint condition and the correction needed. Available at select locations.' },
        ]} />
      </section>

      <Split img={WEB('compare-hero')} alt="Two freshly cleaned cars in a garage" num="Not sure?" title={<>Compare<br />side by <b>side</b></>} rev>
        <p>Our comparison table lays out exactly what's included in every package, row by row, so you can see what you gain at each step up.</p>
        <p>Switch between Sedan, SUV and 4WD to see the prices change, and book any package straight from the table.</p>
        <a href="#compare" className="bt d">Compare packages</a>
      </Split>
      <Membership />
      <Book />
    </>
  );
}
