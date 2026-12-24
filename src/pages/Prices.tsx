import PricesSec from '../sections/Prices';
import Book from '../sections/Book';
import { Cards, Facts, Head, PageHero, Split, WEB, useTitle } from '../components/PageParts';
import { Membership } from '../sections/Simple';

export default function PricesPage() {
  useTitle('Prices', 'Majestic1 Carwash price list: hand washes from $35, detailing from $130 and full Showroom details. Prices for sedans, SUVs and 4WDs at NSW, QLD and Craigieburn VIC stores.');
  return (
    <>
      <PageHero img={WEB('prices-hero')} crumb="Prices" n={['$35', 'Hand washes from']}
        title={<>Clear prices.<br /><b>No surprises.</b></>}
        text="Choose your store and vehicle and the menu updates instantly. Tap any service to start a booking with it already selected." />
      <Facts items={[['$35', 'Express wash'], ['$70', 'Top Seller wash'], ['$130+', 'Polish & detailing'], ['$450', 'Showroom detail']]} />
      <PricesSec />

      <section className="sec">
        <Head num="How pricing works" title={<>Good to<br /><b>know</b></>} text="A few simple rules so you know exactly what you'll pay before you arrive." />
        <Cards cols={4} items={[
          { t: 'Vehicle size', p: 'Our washes and Mini Detail are priced by size: SUVs and wagons are $10 more, 4WDs and 7-seaters $20 more than a sedan.' },
          { t: 'Flat-rate details', p: 'Polish and detailing packages are quoted for sedans. Larger vehicles and very heavy soiling cost extra, so ask our team for a quote.' },
          { t: 'Craigieburn board', p: 'Our new Craigieburn store has its own menu with per-vehicle prices, Paint Protection, Gtechniq ceramic coating and premium upgrades.' },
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
