import CompareSec from '../sections/Compare';
import Book from '../sections/Book';
import { Cards, Head, PageHero, WEB, useTitle } from '../components/PageParts';

export default function ComparePage() {
  useTitle('Compare Packages', 'Compare Majestic1 Carwash packages side by side: what each wash and detail includes, prices by vehicle size, and approximate times.');
  return (
    <>
      <PageHero img={WEB('compare-hero')} crumb="Compare" n={['17', 'Packages compared']}
        title={<>Compare the<br /><b>packages.</b></>}
        text="See exactly what's included in each package, side by side. Switch store and vehicle size, then book straight from the table." />
      <CompareSec />

      <section className="sec">
        <Head num="Which one is right for me?" title={<>A quick<br /><b>guide</b></>} text="Most cars only need a regular wash, with a detail every few months. Here's how to choose." />
        <Cards cols={3} items={[
          { n: 'Wash', t: 'Just needs a clean', p: 'Regular upkeep every 1–2 weeks keeps grime from building up.', li: ['Express: outside only, 20–30 min', 'Signature: adds vacuum, windows & tyre shine', 'Top Seller: adds bugs, jambs & wax'] },
          { n: 'Refresh', t: 'Looking a bit tired', p: 'When the paint has lost its shine or the cabin needs real attention.', li: ['Mini Detail: spray polish & interior dressing', 'Perfect Polish: clay bar, tar removal & hand polish', 'Interior Detail: steam clean, stains & leather'] },
          { n: 'Restore', t: 'Make it feel new', p: 'Before selling, after a long trip, or once or twice a year.', li: ['Paint Restoring: scratch removal & machine polish', 'Detail Deluxe: polish, interior & wheels', 'Showroom: everything, plus the engine bay'] },
        ]} />
      </section>

      <section className="sec" style={{ background: '#fff' }}>
        <Head num="Wash or detail?" title={<>What's the<br /><b>difference</b></>} />
        <div className="pg-tw"><table className="pg-t">
          <thead><tr><th></th><th>Car wash</th><th>Detail</th></tr></thead>
          <tbody>
            <tr><td>Goal</td><td>Remove surface dirt and keep the car clean</td><td>Clean, correct and protect paint and interior</td></tr>
            <tr><td>Time</td><td>20–45 minutes</td><td>1 hour to a full day</td></tr>
            <tr><td>Paint</td><td>Hand wash and dry, optional wax</td><td>Clay decontamination, polishing, sealant or ceramic</td></tr>
            <tr><td>Interior</td><td>Vacuum and windows</td><td>Steam cleaning, stain removal, leather conditioning</td></tr>
            <tr><td>How often</td><td>Every 1–2 weeks</td><td>Every 4–8 months for most cars</td></tr>
            <tr className="hl"><td>Our pick</td><td>Top Seller wash</td><td>Detail Deluxe or Showroom</td></tr>
          </tbody>
        </table></div>
      </section>
      <Book />
    </>
  );
}
